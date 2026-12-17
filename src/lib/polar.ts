import type { BillingCycle } from '../types/auth';
import { supabase } from './supabase';

export const POLAR_MONTHLY_LAUNCH_DEADLINE_ISO = '2027-01-31T23:59:59Z';
export const POLAR_YEARLY_LAUNCH_DEADLINE_ISO = '2027-01-31T23:59:59Z';

export type PolarPriceTier = 'launch' | 'list';

const bundlePriceCents = {
  monthly: { launch: 899, list: 1399 },
  yearly: { launch: 8628, list: 16788 },
} as const;

export interface PolarPriceDetails {
  billingCycle: BillingCycle;
  tier: PolarPriceTier;
  value: number;
  currency: 'USD';
  /** Synthetic analytics price id; real Polar product ids stay server-side. */
  priceId: string;
}

/**
 * Billing UI is hidden until Polar approves the organization. Set
 * VITE_BILLING_ENABLED=true locally (with the Sandbox project/secrets) or in
 * production after approval.
 */
export function isBillingEnabled(): boolean {
  return (import.meta.env.VITE_BILLING_ENABLED ?? '').trim().toLowerCase() === 'true';
}

function launchDeadlineMs(cycle: BillingCycle): number {
  return Date.parse(
    cycle === 'monthly'
      ? POLAR_MONTHLY_LAUNCH_DEADLINE_ISO
      : POLAR_YEARLY_LAUNCH_DEADLINE_ISO
  );
}

/** Mirrors the server-side product selection in polar-checkout. */
export function getPolarPriceDetails(
  cycle: BillingCycle,
  now: number = Date.now()
): PolarPriceDetails {
  const tier: PolarPriceTier = now <= launchDeadlineMs(cycle) ? 'launch' : 'list';
  return {
    billingCycle: cycle,
    tier,
    value: bundlePriceCents[cycle][tier] / 100,
    currency: 'USD',
    priceId: `polar_${cycle}_${tier}`,
  };
}

async function readFunctionError(error: unknown, fallback: string): Promise<string> {
  const context =
    typeof error === 'object' && error !== null && 'context' in error
      ? (error as { context?: unknown }).context
      : null;
  if (context instanceof Response) {
    try {
      const payload: unknown = await context.clone().json();
      if (typeof payload === 'object' && payload !== null && 'error' in payload) {
        const message = (payload as { error?: unknown }).error;
        if (typeof message === 'string' && message.trim()) return message.trim();
      }
    } catch {
      // Fall back to the generic message below.
    }
  }
  if (error instanceof Error && error.message.trim()) return error.message;
  return fallback;
}

export interface StartPolarCheckoutResult {
  ok: boolean;
  url?: string;
  error?: string;
  priceDetails?: PolarPriceDetails;
}

/**
 * Creates a server-side Polar Checkout Session for the signed-in user and
 * returns the hosted checkout URL. Product ids and the Polar access token never
 * reach the browser.
 */
export async function startPolarCheckout(
  cycle: BillingCycle
): Promise<StartPolarCheckoutResult> {
  if (!isBillingEnabled()) {
    return { ok: false, error: 'Billing is not enabled yet.' };
  }
  try {
    const { data, error } = await supabase.functions.invoke('polar-checkout', {
      method: 'POST',
      body: {
        billingCycle: cycle,
        origin: window.location.origin,
      },
    });
    if (error) {
      return {
        ok: false,
        error: await readFunctionError(
          error,
          'Could not start Polar checkout. Please try again.'
        ),
      };
    }
    const url = (data as { url?: unknown } | null)?.url;
    if (typeof url !== 'string' || !url) {
      return { ok: false, error: 'Polar checkout did not return a checkout URL.' };
    }
    return { ok: true, url, priceDetails: getPolarPriceDetails(cycle) };
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error ? error.message : 'Could not start Polar checkout. Please try again.',
    };
  }
}
