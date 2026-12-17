-- ============================================================================
-- Product Mastery - executive KPI queries
-- ============================================================================
-- Run individual queries in the Supabase SQL Editor against the project that
-- has migrations 003 and 005 (and the polar-webhook purchase event)
-- applied. Tables are read as the project owner, so RLS does not restrict these
-- reporting queries.
--
-- Event cohorts are measured from the point each value event was instrumented.
-- sign_up / first_value_achieved cohorts therefore start with the first tracked
-- signup, not with historical auth.users rows that predate this analytics set.
-- All week/date boundaries are UTC.
-- ============================================================================


-- ----------------------------------------------------------------------------
-- 1. North Star Metric: Weekly Active Mastering Learners
-- ----------------------------------------------------------------------------
-- Distinct signed-in learners with at least one mastery_achieved event in the
-- week. mastery_achieved is emitted for lesson quiz passes, AI course
-- completions, and Arena sessions scoring at least 70%.
select
  date_trunc('week', pe.created_at at time zone 'UTC')::date as week_start,
  count(distinct pe.user_id) as active_mastering_learners,
  count(*) as mastery_actions
from public.product_events pe
where pe.event_name = 'mastery_achieved'
group by 1
order by 1 desc;


-- ----------------------------------------------------------------------------
-- 2. Activation Rate by onboarding goal
-- ----------------------------------------------------------------------------
-- % of tracked signups that reach their first mastery milestone within 24
-- hours and within 7 days of signup. The denominator is one row per distinct
-- sign_up event user; the goal comes from the user's profile.
with signups as (
  select
    user_id,
    min(created_at) as signed_up_at
  from public.product_events
  where event_name = 'sign_up'
  group by user_id
),
first_value as (
  select
    user_id,
    min(created_at) as first_value_at
  from public.product_events
  where event_name = 'first_value_achieved'
  group by user_id
)
select
  coalesce(p.onboarding_goal, 'not_selected') as onboarding_goal,
  count(*) as signups,
  count(*) filter (
    where fv.first_value_at >= s.signed_up_at
      and fv.first_value_at <= s.signed_up_at + interval '24 hours'
  ) as activated_24h,
  round(
    100.0 * count(*) filter (
      where fv.first_value_at >= s.signed_up_at
        and fv.first_value_at <= s.signed_up_at + interval '24 hours'
    ) / nullif(count(*), 0),
    1
  ) as activation_rate_24h_pct,
  count(*) filter (
    where fv.first_value_at >= s.signed_up_at
      and fv.first_value_at <= s.signed_up_at + interval '7 days'
  ) as activated_7d,
  round(
    100.0 * count(*) filter (
      where fv.first_value_at >= s.signed_up_at
        and fv.first_value_at <= s.signed_up_at + interval '7 days'
    ) / nullif(count(*), 0),
    1
  ) as activation_rate_7d_pct
from signups s
left join public.profiles p
  on p.id = s.user_id
left join first_value fv
  on fv.user_id = s.user_id
group by 1
order by signups desc, onboarding_goal;


-- ----------------------------------------------------------------------------
-- 3. True Retention Cohorts: D1, D7, and D30 mastery retention by signup week
-- ----------------------------------------------------------------------------
-- D1/D7/D30 mean the learner has a mastery_achieved event on calendar day 1,
-- 7, or 30 after their signup date (UTC). Same-day mastery is day 0 and does
-- not count as D1. Immature cohorts can show 0 until they age into each window.
with signups as (
  select
    user_id,
    min(created_at) as signed_up_at
  from public.product_events
  where event_name = 'sign_up'
  group by user_id
),
cohorts as (
  select
    user_id,
    date_trunc('week', signed_up_at at time zone 'UTC')::date as signup_week,
    (signed_up_at at time zone 'UTC')::date as signup_date
  from signups
),
mastery_days as (
  select
    c.user_id,
    c.signup_week,
    ((pe.created_at at time zone 'UTC')::date - c.signup_date) as day_offset
  from cohorts c
  join public.product_events pe
    on pe.user_id = c.user_id
   and pe.event_name = 'mastery_achieved'
   and pe.created_at >= c.signed_up_at
),
retention_by_user as (
  select
    user_id,
    signup_week,
    bool_or(day_offset = 1) as d1,
    bool_or(day_offset = 7) as d7,
    bool_or(day_offset = 30) as d30
  from mastery_days
  group by user_id, signup_week
)
select
  c.signup_week,
  count(distinct c.user_id) as cohort_size,
  count(distinct r.user_id) filter (where r.d1) as d1_retained,
  round(
    100.0 * count(distinct r.user_id) filter (where r.d1)
    / nullif(count(distinct c.user_id), 0),
    1
  ) as d1_retention_pct,
  count(distinct r.user_id) filter (where r.d7) as d7_retained,
  round(
    100.0 * count(distinct r.user_id) filter (where r.d7)
    / nullif(count(distinct c.user_id), 0),
    1
  ) as d7_retention_pct,
  count(distinct r.user_id) filter (where r.d30) as d30_retained,
  round(
    100.0 * count(distinct r.user_id) filter (where r.d30)
    / nullif(count(distinct c.user_id), 0),
    1
  ) as d30_retention_pct
from cohorts c
left join retention_by_user r
  on r.user_id = c.user_id
 and r.signup_week = c.signup_week
group by 1
order by 1 desc;


-- ----------------------------------------------------------------------------
-- 4. Paywall and Conversion Funnel
-- ----------------------------------------------------------------------------
-- Free-plan learners who saw a paywall, grouped by paywall_source, followed by
-- begin_checkout and the authoritative server-side purchase_confirmed event.
-- A learner who saw more than one paywall source can appear in more than one
-- source row; source rows are intentionally not additive.
with paywall_views as (
  select
    user_id,
    coalesce(event_props ->> 'paywall_source', 'unknown') as paywall_source,
    min(created_at) as first_paywall_view_at
  from public.product_events
  where event_name = 'paywall_view'
    and user_plan = 'free'
  group by user_id, coalesce(event_props ->> 'paywall_source', 'unknown')
),
checkouts as (
  select
    user_id,
    min(created_at) as first_checkout_at
  from public.product_events
  where event_name = 'begin_checkout'
  group by user_id
),
purchases as (
  select
    user_id,
    min(created_at) as first_purchase_at
  from public.product_events
  where event_name = 'purchase_confirmed'
  group by user_id
)
select
  p.paywall_source,
  count(distinct p.user_id) as free_users,
  count(distinct c.user_id) as begin_checkout_users,
  count(distinct pu.user_id) as purchase_confirmed_users,
  round(
    100.0 * count(distinct c.user_id) / nullif(count(distinct p.user_id), 0),
    1
  ) as paywall_to_checkout_pct,
  round(
    100.0 * count(distinct pu.user_id) / nullif(count(distinct p.user_id), 0),
    1
  ) as paywall_to_purchase_pct,
  round(
    100.0 * count(distinct pu.user_id) / nullif(count(distinct c.user_id), 0),
    1
  ) as checkout_to_purchase_pct
from paywall_views p
left join checkouts c
  on c.user_id = p.user_id
 and c.first_checkout_at >= p.first_paywall_view_at
left join purchases pu
  on pu.user_id = p.user_id
 and pu.first_purchase_at >= p.first_paywall_view_at
group by p.paywall_source
order by free_users desc, p.paywall_source;


-- ----------------------------------------------------------------------------
-- 5. Per-User Activity Timeline
-- ----------------------------------------------------------------------------
-- Replace the placeholder UUID with the learner you want to inspect. The
-- timeline includes their events and a final subscription snapshot row.
with params as (
  select '00000000-0000-0000-0000-000000000000'::uuid as target_user_id
),
timeline as (
  select
    pe.created_at as occurred_at,
    pe.event_name,
    pe.user_plan,
    pe.event_props
  from public.product_events pe, params p
  where pe.user_id = p.target_user_id

  union all

  select
    s.updated_at as occurred_at,
    'subscription_snapshot' as event_name,
    'pro' as user_plan,
    jsonb_build_object(
      'subscription_id', coalesce(s.polar_subscription_id, s.paddle_subscription_id),
      'billing_provider', s.billing_provider,
      'polar_subscription_id', s.polar_subscription_id,
      'polar_product_id', s.polar_product_id,
      'status', s.status,
      'billing_cycle', s.billing_cycle,
      'price_id', s.price_id,
      'current_period_end', s.current_period_end,
      'cancel_at_period_end', s.cancel_at_period_end
    ) as event_props
  from public.subscriptions s, params p
  where s.user_id = p.target_user_id
)
select
  t.occurred_at,
  t.event_name,
  t.user_plan,
  case
    when t.event_name in ('sign_up', 'login', 'onboarding_goal_selected')
      then 'acquisition'
    when t.event_name in (
      'lesson_start',
      'quiz_attempt',
      'quiz_pass',
      'ai_course_start',
      'ai_course_complete',
      'arena_session_complete',
      'mastery_achieved',
      'first_value_achieved'
    )
      then 'learning'
    when t.event_name in (
      'paywall_view',
      'begin_checkout',
      'purchase',
      'purchase_confirmed',
      'manage_subscription_click',
      'subscription_snapshot'
    )
      then 'monetization'
    else 'other'
  end as journey_stage,
  t.event_props
from timeline t
order by t.occurred_at asc;


-- ----------------------------------------------------------------------------
-- 6. Acquisition & Activation by Source / AI Engine & Landing Page
-- ----------------------------------------------------------------------------
-- One row per first-touch source + landing page combination. sign_up carries
-- the first-touch utm_source / utm_campaign / landing_path / referrer_host;
-- activation is the first first_value_achieved event within 24 hours or 7 days.
with signups as (
  select distinct on (pe.user_id)
    pe.user_id,
    pe.created_at as signed_up_at,
    coalesce(nullif(pe.event_props->>'referrer_host', ''), 'unknown') as referrer_host,
    coalesce(nullif(pe.event_props->>'landing_path', ''), 'unknown') as landing_path,
    coalesce(nullif(pe.event_props->>'utm_source', ''), '') as utm_source,
    coalesce(nullif(pe.event_props->>'utm_campaign', ''), '') as utm_campaign
  from public.product_events pe
  where pe.event_name = 'sign_up'
  order by pe.user_id, pe.created_at asc
),
first_value as (
  select
    pe.user_id,
    min(pe.created_at) as first_value_at
  from public.product_events pe
  where pe.event_name = 'first_value_achieved'
  group by pe.user_id
)
select
  s.referrer_host,
  s.landing_path,
  s.utm_source,
  s.utm_campaign,
  count(*) as signups,
  count(*) filter (
    where fv.first_value_at is not null
      and fv.first_value_at <= s.signed_up_at + interval '24 hours'
  ) as activated_24h,
  count(*) filter (
    where fv.first_value_at is not null
      and fv.first_value_at <= s.signed_up_at + interval '7 days'
  ) as activated_7d,
  round(
    100.0 * count(*) filter (
      where fv.first_value_at is not null
        and fv.first_value_at <= s.signed_up_at + interval '24 hours'
    ) / nullif(count(*), 0),
    1
  ) as activation_24h_pct,
  round(
    100.0 * count(*) filter (
      where fv.first_value_at is not null
        and fv.first_value_at <= s.signed_up_at + interval '7 days'
    ) / nullif(count(*), 0),
    1
  ) as activation_7d_pct,
  round(
    avg(extract(epoch from (fv.first_value_at - s.signed_up_at)) / 3600.0)
      filter (where fv.first_value_at is not null),
    2
  ) as avg_hours_to_first_value
from signups s
left join first_value fv
  on fv.user_id = s.user_id
group by s.referrer_host, s.landing_path, s.utm_source, s.utm_campaign
order by signups desc, activation_24h_pct desc, s.referrer_host, s.landing_path;
