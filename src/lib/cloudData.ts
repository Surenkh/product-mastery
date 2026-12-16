import type { AuthUser, BillingCycle, UserPlan } from '../types/auth';
import type { CourseProgressState } from '../types/course';
import { normalizeProgressState } from '../state/progressStore';
import { supabase, supabasePublishableKey, supabaseUrl } from './supabase';
import { getCurrentAccessToken } from '../state/authStore';

export type OnboardingGoal = 'pm-foundations' | 'ai-for-pm' | 'practice-drills';

export interface ProfileRow {
  id: string;
  display_name: string | null;
  onboarding_goal: OnboardingGoal | string | null;
  created_at: string;
  updated_at: string;
}

export interface SubscriptionRow {
  user_id: string;
  paddle_customer_id: string | null;
  paddle_subscription_id: string | null;
  status: string | null;
  price_id: string | null;
  billing_cycle: string | null;
  current_period_end: string | null;
  cancel_at_period_end: boolean;
  updated_at: string;
  update_payment_method_url?: string | null;
  cancel_url?: string | null;
}

export interface SubscriptionManagementLinks {
  update_payment_method: string | null;
  cancel: string | null;
}

export interface CloudResult<T> {
  data: T | null;
  error: string | null;
}

function errorMessage(error: unknown, fallback: string): string {
  if (typeof error === 'object' && error !== null && 'message' in error) {
    const message = String((error as { message?: unknown }).message ?? '').trim();
    if (message) return message;
  }
  return fallback;
}

function isMissingTableError(message: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes('could not find the table') ||
    lower.includes('does not exist') ||
    lower.includes('schema cache') ||
    lower.includes('relation')
  );
}

export function formatCloudError(error: unknown, fallback: string): string {
  const message = errorMessage(error, fallback);
  if (isMissingTableError(message)) {
    return 'Cloud tables are not configured yet. Run the Supabase migration SQL.';
  }
  return message;
}

export async function fetchProfile(userId: string): Promise<CloudResult<ProfileRow>> {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, display_name, onboarding_goal, created_at, updated_at')
    .eq('id', userId)
    .maybeSingle();
  if (error) return { data: null, error: formatCloudError(error, 'Could not load your profile.') };
  return { data: (data as ProfileRow | null) ?? null, error: null };
}

export async function saveOnboardingGoal(
  userId: string,
  goal: OnboardingGoal
): Promise<CloudResult<ProfileRow>> {
  const { data, error } = await supabase
    .from('profiles')
    .update({ onboarding_goal: goal })
    .eq('id', userId)
    .select('id, display_name, onboarding_goal, created_at, updated_at')
    .maybeSingle();
  if (error) return { data: null, error: formatCloudError(error, 'Could not save your goal.') };
  return { data: (data as ProfileRow | null) ?? null, error: null };
}

export async function fetchUserProgress(
  userId: string
): Promise<CloudResult<{ progress: CourseProgressState | null }>> {
  const { data, error } = await supabase
    .from('user_progress')
    .select('progress_data, updated_at')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) {
    return { data: null, error: formatCloudError(error, 'Could not load cloud progress.') };
  }
  if (!data) return { data: { progress: null }, error: null };
  const row = data as { progress_data?: Partial<CourseProgressState> | null };
  const progress =
    row.progress_data && typeof row.progress_data === 'object'
      ? normalizeProgressState(row.progress_data)
      : null;
  return { data: { progress }, error: null };
}

export async function saveUserProgress(
  userId: string,
  progress: CourseProgressState
): Promise<{ ok: boolean; error?: string }> {
  const { error } = await supabase.from('user_progress').upsert(
    {
      user_id: userId,
      progress_data: progress,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id' }
  );
  if (error) {
    return { ok: false, error: formatCloudError(error, 'Could not save cloud progress.') };
  }
  return { ok: true };
}

/**
 * Best-effort unload flush. Uses the REST endpoint directly so `keepalive`
 * can be requested; if the payload is too large for a keepalive request, the
 * normal Supabase client path is still attempted.
 */
export function saveUserProgressKeepalive(
  userId: string,
  progress: CourseProgressState
): void {
  const token = getCurrentAccessToken();
  if (!token) return;
  const payload = JSON.stringify({
    user_id: userId,
    progress_data: progress,
    updated_at: new Date().toISOString(),
  });
  if (payload.length > 60_000) {
    void saveUserProgress(userId, progress);
    return;
  }
  void fetch(`${supabaseUrl}/rest/v1/user_progress?on_conflict=user_id`, {
    method: 'POST',
    headers: {
      apikey: supabasePublishableKey,
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates,return=minimal',
    },
    body: payload,
    keepalive: true,
  }).catch(() => {
    // The next page load will merge cloud + local progress again.
  });
}

export async function fetchSubscription(
  userId: string
): Promise<CloudResult<SubscriptionRow>> {
  const { data, error } = await supabase
    .from('subscriptions')
    // select('*') keeps the client compatible if the management-URL migration
    // is applied after this build.
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) {
    return { data: null, error: formatCloudError(error, 'Could not load subscription status.') };
  }
  return { data: (data as SubscriptionRow | null) ?? null, error: null };
}

export async function fetchSubscriptionManagementLinks(): Promise<
  CloudResult<SubscriptionManagementLinks>
> {
  const { data, error } = await supabase.functions.invoke(
    'paddle-subscription-links',
    { method: 'POST' }
  );
  if (error) {
    return {
      data: null,
      error: formatCloudError(error, 'Could not load subscription management links.'),
    };
  }
  const payload = data as { management_urls?: Partial<SubscriptionManagementLinks> } | null;
  const urls = payload?.management_urls;
  if (!urls) {
    return {
      data: null,
      error: 'Paddle did not return subscription management links.',
    };
  }
  return {
    data: {
      update_payment_method: urls.update_payment_method ?? null,
      cancel: urls.cancel ?? null,
    },
    error: null,
  };
}

/**
 * Single source of truth for paid access. active accounts are Pro; trialing
 * accounts are Pro while their period is still open (Paddle trials without an
 * end date retain the previous Pro behavior), and a canceled subscription
 * remains Pro until its paid period actually ends. The Founding Beta pass is a
 * trialing row with a fixed current_period_end and no Paddle subscription id,
 * so it expires automatically here.
 */
export function deriveEntitlement(
  subscription: SubscriptionRow | null,
  now: number = Date.now()
): 'free' | 'pro' {
  if (!subscription) return 'free';
  const status = (subscription.status ?? '').toLowerCase();
  if (status === 'active') return 'pro';
  if (status === 'trialing') {
    if (!subscription.current_period_end) return 'pro';
    const end = Date.parse(subscription.current_period_end);
    return Number.isFinite(end) && end > now ? 'pro' : 'free';
  }
  if (status === 'canceled' || status === 'cancelled') {
    const end = subscription.current_period_end
      ? Date.parse(subscription.current_period_end)
      : Number.NaN;
    return Number.isFinite(end) && end > now ? 'pro' : 'free';
  }
  return 'free';
}

export function applyEntitlementToUser(
  user: AuthUser,
  subscription: SubscriptionRow | null
): AuthUser {
  const isPro = deriveEntitlement(subscription) === 'pro';
  const plan: UserPlan = isPro ? 'bundle' : 'free';
  const billingCycle: BillingCycle =
    subscription?.billing_cycle === 'yearly' ? 'yearly' : 'monthly';
  return {
    ...user,
    plan,
    billingCycle: isPro ? billingCycle : 'monthly',
    renewalDate: isPro ? subscription?.current_period_end ?? null : null,
  };
}

export async function deleteMyAccount(): Promise<{ ok: boolean; error?: string }> {
  const { error } = await supabase.functions.invoke('delete-account', {
    method: 'POST',
  });
  if (error) {
    return {
      ok: false,
      error: formatCloudError(error, 'Could not start account deletion. Please contact support.'),
    };
  }
  return { ok: true };
}
