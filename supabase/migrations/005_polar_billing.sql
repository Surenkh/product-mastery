-- ============================================================================
-- Product Mastery - Polar Billing migration (005)
-- ============================================================================
-- Run this file in the Supabase Dashboard SQL Editor after migrations 001, 002,
-- 003 and 004. The migration is additive: it never drops columns, tables, rows
-- or existing Founding Beta passes. Legacy Paddle identifiers stay in place for
-- historical rows and are never overwritten by the Founding Beta guard.
--
-- What it does:
--   * Extends public.subscriptions with Polar identifiers and billing_provider.
--   * Adds public.billing_webhook_events, a service-role-only idempotency ledger.
--   * Replaces public.grant_founding_beta_access() so it never overwrites a row
--     that has a real Polar or legacy Paddle subscription id.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Extend public.subscriptions (additive, existing data preserved)
-- ----------------------------------------------------------------------------

alter table public.subscriptions
  add column if not exists billing_provider text,
  add column if not exists polar_customer_id text,
  add column if not exists polar_subscription_id text,
  add column if not exists polar_product_id text;

-- Backfill a provider only for rows that were payment-provider subscriptions.
-- Founding Beta rows (billing_cycle = 'beta_pass') stay NULL: they have no
-- payment provider and no Polar or Paddle identifiers.
update public.subscriptions as s
set billing_provider = case
  when s.paddle_subscription_id is not null then 'paddle'
  else coalesce(s.billing_provider, 'polar')
end
where s.billing_cycle is distinct from 'beta_pass'
  and s.billing_provider is null;

update public.subscriptions as s
set billing_provider = 'paddle'
where s.paddle_subscription_id is not null
  and s.billing_provider is distinct from 'paddle';

update public.subscriptions as s
set billing_provider = null
where s.billing_cycle = 'beta_pass'
  and s.polar_subscription_id is null
  and s.paddle_subscription_id is null
  and s.billing_provider is not null;

alter table public.subscriptions
  alter column billing_provider set default 'polar';

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'subscriptions_billing_provider_check'
      and conrelid = 'public.subscriptions'::regclass
  ) then
    alter table public.subscriptions
      add constraint subscriptions_billing_provider_check
      check (
        billing_provider is null
        or billing_provider in ('polar', 'paddle', 'beta_pass')
      );
  end if;
end;
$$;

-- One Polar subscription can belong to at most one app user. Partial so the
-- column stays NULL for Founding Beta passes and legacy rows.
create unique index if not exists subscriptions_polar_subscription_id_uidx
  on public.subscriptions (polar_subscription_id)
  where polar_subscription_id is not null;

create index if not exists subscriptions_polar_customer_id_idx
  on public.subscriptions (polar_customer_id)
  where polar_customer_id is not null;

comment on table public.subscriptions is
  'Subscription state per user: Polar Billing (or legacy Paddle rows) plus server-granted Founding Beta full-access passes (trialing, billing_cycle = beta_pass).';
comment on column public.subscriptions.billing_provider is
  'Payment provider for this subscription: polar or paddle; NULL for a server-granted Founding Beta pass.';
comment on column public.subscriptions.polar_customer_id is
  'Polar customer id from subscription webhooks; used to create customer portal sessions.';
comment on column public.subscriptions.polar_subscription_id is
  'Polar subscription id. Non-null marks a real paid Polar subscription; Founding Beta rows keep this NULL.';
comment on column public.subscriptions.polar_product_id is
  'Polar product id for the active subscription.';
comment on column public.subscriptions.status is
  'Billing provider subscription status (for example active, trialing or canceled), or trialing for a Founding Beta pass.';
comment on column public.subscriptions.billing_cycle is
  'App-facing billing cycle: monthly, yearly, weekly or daily from the billing provider; beta_pass for a Founding Beta grant.';

-- ----------------------------------------------------------------------------
-- 2. Billing webhook idempotency ledger (service_role only)
-- ----------------------------------------------------------------------------

create table if not exists public.billing_webhook_events (
  provider text not null default 'polar',
  event_id text not null,
  event_type text,
  payload jsonb,
  processed_at timestamptz not null default now(),
  primary key (provider, event_id)
);

comment on table public.billing_webhook_events is
  'Idempotency ledger for billing webhook deliveries keyed by (provider, event_id). RLS is enabled with no policies and all client privileges are revoked; service_role only.';

alter table public.billing_webhook_events enable row level security;

-- Defense in depth on top of RLS: clients have no privileges at all.
revoke all on table public.billing_webhook_events from public, anon, authenticated;
grant select, insert, update, delete on table public.billing_webhook_events to service_role;

-- ----------------------------------------------------------------------------
-- 3. Founding Beta trigger: never overwrite a real Polar or Paddle subscription
-- ----------------------------------------------------------------------------

create or replace function public.grant_founding_beta_access()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.created_at < '2027-01-15T23:59:59Z'::timestamptz then
    insert into public.subscriptions as s (
      user_id,
      status,
      price_id,
      billing_cycle,
      current_period_end,
      cancel_at_period_end,
      billing_provider
    )
    values (
      new.id,
      'trialing',
      null,
      'beta_pass',
      '2027-01-15T23:59:59Z'::timestamptz,
      false,
      null
    )
    on conflict (user_id) do update
      set
        status = excluded.status,
        price_id = excluded.price_id,
        billing_cycle = excluded.billing_cycle,
        current_period_end = excluded.current_period_end,
        cancel_at_period_end = excluded.cancel_at_period_end,
        billing_provider = excluded.billing_provider
      where s.polar_subscription_id is null
        and s.paddle_subscription_id is null;
  end if;

  return new;
end;
$$;

comment on function public.grant_founding_beta_access() is
  'AFTER INSERT trigger function that grants a server-side Founding Beta pass to auth users created before 2027-01-15T23:59:59Z. Never overwrites a row with a real Polar or legacy Paddle subscription id; disabled by dropping the on_auth_user_created_founding_beta trigger.';

drop trigger if exists on_auth_user_created_founding_beta on auth.users;
create trigger on_auth_user_created_founding_beta
  after insert on auth.users
  for each row
  execute function public.grant_founding_beta_access();

revoke all on function public.grant_founding_beta_access() from public, anon, authenticated;
