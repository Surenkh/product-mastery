-- ============================================================================
-- Product Mastery - initial Supabase schema
-- ============================================================================
-- Run this file in the Supabase Dashboard SQL Editor (top to bottom).
-- It targets a Supabase project and assumes auth.users and the built-in
-- roles anon, authenticated and service_role already exist.
--
-- Tables:
--   public.profiles              - app profile per auth user (auto-created)
--   public.user_progress         - synced course progress per auth user
--   public.subscriptions         - Paddle Billing state per auth user
--   public.paddle_webhook_events - webhook idempotency ledger, service-role only
--
-- Security model:
--   * RLS is enabled on every table.
--   * authenticated users can only read/write their own app rows.
--   * anon has no table privileges.
--   * subscriptions and paddle_webhook_events are written only by the
--     service-role Edge Functions (service_role bypasses RLS).
--   * Deleting an auth user cascades to profiles, user_progress and
--     subscriptions.
--
-- The script is safe to re-run for this schema (IF NOT EXISTS / OR REPLACE),
-- but it is intended as a one-time initial migration.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Tables
-- ----------------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  onboarding_goal text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_onboarding_goal_check
    check (
      onboarding_goal is null
      or onboarding_goal in ('pm-foundations', 'ai-for-pm', 'practice-drills')
    )
);

comment on table public.profiles is
  'App profile, one row per auth.users row. Rows are created by public.handle_new_user().';
comment on column public.profiles.onboarding_goal is
  'Selected onboarding path, or NULL before onboarding is completed.';

create table if not exists public.user_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  progress_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

comment on table public.user_progress is
  'Synced course progress, one row per auth.users row.';

create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users (id) on delete cascade,
  paddle_customer_id text,
  paddle_subscription_id text,
  status text,
  price_id text,
  billing_cycle text,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  updated_at timestamptz not null default now()
);

comment on table public.subscriptions is
  'Paddle Billing subscription state per user, reconciled by the paddle-webhook Edge Function.';
comment on column public.subscriptions.status is
  'Paddle subscription status, e.g. active, trialing, past_due, paused or canceled.';
comment on column public.subscriptions.billing_cycle is
  'App-facing billing cycle derived from Paddle billing_cycle.interval: monthly, yearly, weekly or daily.';
comment on column public.subscriptions.cancel_at_period_end is
  'True when Paddle has a scheduled_change with action = cancel.';

-- One Paddle subscription can belong to at most one app user. Partial so the
-- column can stay NULL before the first webhook arrives.
create unique index if not exists subscriptions_paddle_subscription_id_uidx
  on public.subscriptions (paddle_subscription_id)
  where paddle_subscription_id is not null;

create table if not exists public.paddle_webhook_events (
  event_id text primary key,
  event_type text,
  payload jsonb,
  processed_at timestamptz not null default now()
);

comment on table public.paddle_webhook_events is
  'Idempotency ledger keyed by Paddle event_id. Service-role access only; intentionally has no RLS policies.';

-- ----------------------------------------------------------------------------
-- Shared updated_at trigger function
-- ----------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := pg_catalog.now();
  return new;
end;
$$;

comment on function public.set_updated_at() is
  'BEFORE UPDATE trigger function that stamps updated_at.';

-- ----------------------------------------------------------------------------
-- Auto-create a profile row for each new auth user
-- ----------------------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      nullif(btrim(new.raw_user_meta_data ->> 'display_name'), ''),
      nullif(btrim(new.raw_user_meta_data ->> 'full_name'), ''),
      nullif(btrim(new.raw_user_meta_data ->> 'name'), ''),
      nullif(
        btrim(
          pg_catalog.concat_ws(
            ' ',
            nullif(btrim(new.raw_user_meta_data ->> 'first_name'), ''),
            nullif(btrim(new.raw_user_meta_data ->> 'last_name'), '')
          )
        ),
        ''
      )
    )
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

comment on function public.handle_new_user() is
  'SECURITY DEFINER trigger function that creates a profile for a new auth user, copying display_name from user metadata when available.';

-- ----------------------------------------------------------------------------
-- Triggers
-- ----------------------------------------------------------------------------

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row
  execute function public.set_updated_at();

drop trigger if exists user_progress_set_updated_at on public.user_progress;
create trigger user_progress_set_updated_at
  before update on public.user_progress
  for each row
  execute function public.set_updated_at();

drop trigger if exists subscriptions_set_updated_at on public.subscriptions;
create trigger subscriptions_set_updated_at
  before update on public.subscriptions
  for each row
  execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- One-time backfill for auth users that already exist
-- ----------------------------------------------------------------------------

insert into public.profiles (id, display_name)
select
  u.id,
  coalesce(
    nullif(btrim(u.raw_user_meta_data ->> 'display_name'), ''),
    nullif(btrim(u.raw_user_meta_data ->> 'full_name'), ''),
    nullif(btrim(u.raw_user_meta_data ->> 'name'), ''),
    nullif(
      btrim(
        pg_catalog.concat_ws(
          ' ',
          nullif(btrim(u.raw_user_meta_data ->> 'first_name'), ''),
          nullif(btrim(u.raw_user_meta_data ->> 'last_name'), '')
        )
      ),
      ''
    )
  )
from auth.users as u
on conflict (id) do nothing;

-- ----------------------------------------------------------------------------
-- Row Level Security
-- ----------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.user_progress enable row level security;
alter table public.subscriptions enable row level security;
alter table public.paddle_webhook_events enable row level security;

-- profiles: a signed-in user can read and update only their own row.
-- There is deliberately no client INSERT or DELETE policy: rows are created by
-- the auth.users trigger / backfill and removed by the auth.users cascade.
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles
  for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- user_progress: SELECT / INSERT / UPDATE only on the caller's own row.
-- This supports the app's upsert(..., { onConflict: 'user_id' }). No DELETE
-- policy is provided; rows are removed when the auth user is deleted.
drop policy if exists "user_progress_select_own" on public.user_progress;
create policy "user_progress_select_own"
  on public.user_progress
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "user_progress_insert_own" on public.user_progress;
create policy "user_progress_insert_own"
  on public.user_progress
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "user_progress_update_own" on public.user_progress;
create policy "user_progress_update_own"
  on public.user_progress
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- subscriptions: read-only for the owning user. Writes happen only through the
-- service-role paddle-webhook function, so there are no INSERT/UPDATE/DELETE
-- policies here.
drop policy if exists "subscriptions_select_own" on public.subscriptions;
create policy "subscriptions_select_own"
  on public.subscriptions
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- paddle_webhook_events: RLS enabled with zero policies. No client role can
-- read or write it; service_role bypasses RLS.

-- ----------------------------------------------------------------------------
-- Table privileges (defense in depth on top of RLS)
-- ----------------------------------------------------------------------------

-- profiles: authenticated may read/update; inserts come from the trigger and
-- backfill, deletes from the auth.users cascade.
revoke all on table public.profiles from public, anon, authenticated;
grant select, update on table public.profiles to authenticated;

-- user_progress: authenticated may read/insert/update for upsert support.
revoke all on table public.user_progress from public, anon, authenticated;
grant select, insert, update on table public.user_progress to authenticated;

-- subscriptions: clients may only read their own row (enforced by RLS).
revoke all on table public.subscriptions from public, anon, authenticated;
grant select on table public.subscriptions to authenticated;

-- paddle_webhook_events: clients have no privileges at all.
revoke all on table public.paddle_webhook_events from public, anon, authenticated;

-- service_role (Edge Functions) needs full DML for reconciliation and cleanup.
grant select, insert, update, delete on table public.profiles to service_role;
grant select, insert, update, delete on table public.user_progress to service_role;
grant select, insert, update, delete on table public.subscriptions to service_role;
grant select, insert, update, delete on table public.paddle_webhook_events to service_role;

-- Trigger functions are not callable through the API. They still fire normally
-- for the triggers above after EXECUTE is revoked from client roles.
revoke all on function public.set_updated_at() from public, anon, authenticated;
revoke all on function public.handle_new_user() from public, anon, authenticated;
