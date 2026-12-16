-- ============================================================================
-- Product Mastery - Founding Beta full access pass
-- ============================================================================
-- Run this file in the Supabase Dashboard SQL Editor after migrations 001, 002
-- and 003. It is idempotent while the trigger is installed. If you drop the
-- trigger to disable new grants, do not re-run this file unless you intend to
-- re-enable them.
--
-- What it does:
--   * Grants every account created before 2027-01-15T23:59:59Z a server-side
--     Pro pass: subscriptions.status = 'trialing', billing_cycle = 'beta_pass',
--     current_period_end = 2027-01-15T23:59:59Z, and no Paddle identifiers.
--   * Backfills existing accounts created before the cutoff. Existing rows with
--     a real Paddle subscription (paddle_subscription_id is not null) are never
--     modified.
--   * The app's entitlement check treats this row as Pro only while status is
--     trialing and current_period_end is in the future. Progress, XP, streaks
--     and mastery stamps live in user_progress, so they are untouched when the
--     pass expires.
--
-- To stop granting the pass to NEW signups early (for example when Paddle Live
-- is approved), run this one line:
--   drop trigger if exists on_auth_user_created_founding_beta on auth.users;
--
-- That disables new grants immediately. Existing Founding Beta passes remain
-- active through their current_period_end date.
-- ============================================================================

comment on table public.subscriptions is
  'Paddle Billing subscription state per user, plus server-granted Founding Beta full-access passes (trialing, billing_cycle = beta_pass).';
comment on column public.subscriptions.billing_cycle is
  'App-facing billing cycle: monthly, yearly, weekly or daily from Paddle; beta_pass for a Founding Beta grant.';
comment on column public.subscriptions.status is
  'Paddle subscription status or trialing for a Founding Beta pass.';

-- ----------------------------------------------------------------------------
-- New signup grant
-- ----------------------------------------------------------------------------
-- Kept as a dedicated trigger so it can be disabled independently with the
-- one-line DROP TRIGGER shown above, without affecting profile creation.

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
      paddle_customer_id,
      paddle_subscription_id,
      status,
      price_id,
      billing_cycle,
      current_period_end,
      cancel_at_period_end
    )
    values (
      new.id,
      null,
      null,
      'trialing',
      null,
      'beta_pass',
      '2027-01-15T23:59:59Z'::timestamptz,
      false
    )
    on conflict (user_id) do update
      set
        paddle_customer_id = excluded.paddle_customer_id,
        paddle_subscription_id = excluded.paddle_subscription_id,
        status = excluded.status,
        price_id = excluded.price_id,
        billing_cycle = excluded.billing_cycle,
        current_period_end = excluded.current_period_end,
        cancel_at_period_end = excluded.cancel_at_period_end
      where s.paddle_subscription_id is null;
  end if;

  return new;
end;
$$;

comment on function public.grant_founding_beta_access() is
  'AFTER INSERT trigger function that grants a server-side Founding Beta pass to auth users created before 2027-01-15T23:59:59Z. Never overwrites a real Paddle subscription; disabled by dropping the on_auth_user_created_founding_beta trigger.';

drop trigger if exists on_auth_user_created_founding_beta on auth.users;
create trigger on_auth_user_created_founding_beta
  after insert on auth.users
  for each row
  execute function public.grant_founding_beta_access();

revoke all on function public.grant_founding_beta_access() from public, anon, authenticated;

-- ----------------------------------------------------------------------------
-- Backfill existing accounts
-- ----------------------------------------------------------------------------
-- Real Paddle subscriptions have paddle_subscription_id set and are skipped by
-- the ON CONFLICT ... WHERE guard.

insert into public.subscriptions as s (
  user_id,
  paddle_customer_id,
  paddle_subscription_id,
  status,
  price_id,
  billing_cycle,
  current_period_end,
  cancel_at_period_end
)
select
  u.id,
  null,
  null,
  'trialing',
  null,
  'beta_pass',
  '2027-01-15T23:59:59Z'::timestamptz,
  false
from auth.users u
where u.created_at < '2027-01-15T23:59:59Z'::timestamptz
on conflict (user_id) do update
  set
    paddle_customer_id = excluded.paddle_customer_id,
    paddle_subscription_id = excluded.paddle_subscription_id,
    status = excluded.status,
    price_id = excluded.price_id,
    billing_cycle = excluded.billing_cycle,
    current_period_end = excluded.current_period_end,
    cancel_at_period_end = excluded.cancel_at_period_end
  where s.paddle_subscription_id is null;
