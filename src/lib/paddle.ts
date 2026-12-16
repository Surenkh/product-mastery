import type { Paddle } from '@paddle/paddle-js';
import type { BillingCycle } from '../types/auth';
import { LAUNCH_OFFER_DEADLINE_ISO } from '../data/subscriptions';

function envValue(value: string | undefined): string {
  return (value ?? '').trim();
}

const clientToken = envValue(import.meta.env.VITE_PADDLE_CLIENT_TOKEN);
const explicitEnvironment = envValue(import.meta.env.VITE_PADDLE_ENV);
const priceIds = {
  monthly: {
    launch: envValue(import.meta.env.VITE_PADDLE_PRICE_MONTHLY_LAUNCH),
    list: envValue(import.meta.env.VITE_PADDLE_PRICE_MONTHLY_LIST),
  },
  yearly: {
    launch: envValue(import.meta.env.VITE_PADDLE_PRICE_YEARLY_LAUNCH),
    list: envValue(import.meta.env.VITE_PADDLE_PRICE_YEARLY_LIST),
  },
} as const;

const bundlePriceCents = {
  monthly: { launch: 899, list: 1399 },
  yearly: { launch: 8628, list: 16788 },
} as const;

type PaddlePriceTier = 'launch' | 'list';

interface SelectedPaddlePrice {
  priceId: string;
  tier: PaddlePriceTier;
}

export interface PaddlePriceDetails extends SelectedPaddlePrice {
  value: number;
  currency: 'USD';
}

export interface PaddlePurchasePriceDetails extends PaddlePriceDetails {
  billingCycle: BillingCycle;
}

let paddlePromise: Promise<Paddle | undefined> | null = null;

function getEnvironment(): 'sandbox' | 'production' {
  if (explicitEnvironment === 'production' || clientToken.startsWith('live_')) {
    return 'production';
  }
  return 'sandbox';
}

function isLaunchCampaignActive(): boolean {
  return Date.now() <= Date.parse(LAUNCH_OFFER_DEADLINE_ISO);
}

function selectPaddlePrice(cycle: BillingCycle): SelectedPaddlePrice | null {
  const campaignActive = isLaunchCampaignActive();
  const pair = priceIds[cycle];
  if (campaignActive) {
    if (pair.launch) return { priceId: pair.launch, tier: 'launch' };
    if (pair.list) return { priceId: pair.list, tier: 'list' };
    return null;
  }
  if (pair.list) return { priceId: pair.list, tier: 'list' };
  if (pair.launch) return { priceId: pair.launch, tier: 'launch' };
  return null;
}

/** Launch prices are used through the campaign window; list prices apply afterward. */
export function getPaddlePriceId(cycle: BillingCycle): string | null {
  return selectPaddlePrice(cycle)?.priceId ?? null;
}

export function getPaddlePriceDetails(cycle: BillingCycle): PaddlePriceDetails | null {
  const selected = selectPaddlePrice(cycle);
  if (!selected) return null;
  return {
    ...selected,
    value: bundlePriceCents[cycle][selected.tier] / 100,
    currency: 'USD',
  };
}

export function getPaddlePurchasePriceDetails(
  priceId: string | null
): PaddlePurchasePriceDetails | null {
  if (!priceId) return null;
  for (const cycle of ['monthly', 'yearly'] as const) {
    for (const tier of ['launch', 'list'] as const) {
      if (priceIds[cycle][tier] === priceId) {
        return {
          priceId,
          billingCycle: cycle,
          tier,
          value: bundlePriceCents[cycle][tier] / 100,
          currency: 'USD',
        };
      }
    }
  }
  return null;
}

export function isPaddleCheckoutConfigured(): boolean {
  return Boolean(
    clientToken &&
      getPaddlePriceId('monthly') &&
      getPaddlePriceId('yearly')
  );
}

async function getPaddle(): Promise<Paddle | undefined> {
  if (!clientToken) return undefined;
  if (!paddlePromise) {
    paddlePromise = import('@paddle/paddle-js')
      .then(({ initializePaddle }) =>
        initializePaddle({
          token: clientToken,
          environment: getEnvironment(),
          checkout: {
            settings: {
              displayMode: 'overlay',
              variant: 'one-page',
              locale: 'en',
            },
          },
        })
      )
      .catch((error) => {
        console.error('Paddle.js initialization failed:', error);
        paddlePromise = null;
        return undefined;
      });
  }
  return paddlePromise;
}

export interface StartPaddleCheckoutInput {
  cycle: BillingCycle;
  userId: string;
  email: string;
}

export interface StartPaddleCheckoutResult {
  ok: boolean;
  error?: string;
  priceId?: string;
  value?: number;
  currency?: 'USD';
  billingCycle?: BillingCycle;
}

export async function startPaddleCheckout({
  cycle,
  userId,
  email,
}: StartPaddleCheckoutInput): Promise<StartPaddleCheckoutResult> {
  const details = getPaddlePriceDetails(cycle);
  if (!clientToken || !details) {
    return { ok: false, error: 'Paddle checkout is not configured yet.' };
  }

  const paddle = await getPaddle();
  if (!paddle) {
    return { ok: false, error: 'Paddle checkout could not be loaded. Please try again.' };
  }

  const successUrl = `${window.location.origin}/?upgrade=success&cycle=${cycle}`;
  const priceId = details.priceId;
  try {
    paddle.Checkout.open({
      items: [{ priceId, quantity: 1 }],
      customer: { email },
      customData: {
        user_id: userId,
        billing_cycle: cycle,
      },
      settings: {
        displayMode: 'overlay',
        variant: 'one-page',
        locale: 'en',
        successUrl,
      },
    });
    return {
      ok: true,
      priceId: details.priceId,
      value: details.value,
      currency: details.currency,
      billingCycle: cycle,
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'Could not open Paddle checkout.',
    };
  }
}
