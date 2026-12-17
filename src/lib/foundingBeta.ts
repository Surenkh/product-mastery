import type { SubscriptionRow } from './cloudData';

export const FOUNDING_BETA_BILLING_CYCLE = 'beta_pass';
export const FOUNDING_BETA_END_LABEL = '15 Jan 2027';
export const FOUNDING_BETA_BADGE = 'Founding Beta — Full Access';
export const FOUNDING_BETA_COPY =
  'You have full Pro access unlocked free through 15 Jan 2027 as an early Founding Beta member. All your progress and mastery stamps stay saved permanently; after 15 Jan 2027, Free Tier remains open or you can upgrade to Pro.';

/**
 * A Founding Beta pass is a server-granted trialing subscription with no Polar
 * (or legacy Paddle) subscription id. The access period must still be open;
 * once the cutoff passes the learner returns to Free Tier even though the
 * historical row remains.
 */
export function isFoundingBetaPass(
  subscription: SubscriptionRow | null,
  now: number | Date = Date.now()
): boolean {
  if (!subscription) return false;
  if (subscription.polar_subscription_id || subscription.paddle_subscription_id) return false;
  if ((subscription.status ?? '').toLowerCase() !== 'trialing') return false;
  if (subscription.billing_cycle !== FOUNDING_BETA_BILLING_CYCLE) return false;
  const end = subscription.current_period_end
    ? Date.parse(subscription.current_period_end)
    : Number.NaN;
  const nowMs = typeof now === 'number' ? now : now.getTime();
  return Number.isFinite(end) && end > nowMs;
}
