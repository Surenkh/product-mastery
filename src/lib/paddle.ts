import { initializePaddle, type Paddle } from '@paddle/paddle-js';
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

let paddlePromise: Promise<Paddle | undefined> | null = null;

function getEnvironment(): 'sandbox' | 'production' {
  if (explicitEnvironment === 'production' || clientToken.startsWith('live_')) {
    return 'production';
  }
  return 'sandbox';
}

/** Launch prices are used through the campaign window; list prices apply afterward. */
export function getPaddlePriceId(cycle: BillingCycle): string | null {
  const campaignActive = Date.now() <= Date.parse(LAUNCH_OFFER_DEADLINE_ISO);
  const pair = priceIds[cycle];
  const preferred = campaignActive ? pair.launch : pair.list;
  const candidate = preferred || (campaignActive ? pair.list : pair.launch);
  return candidate || null;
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
    paddlePromise = initializePaddle({
      token: clientToken,
      environment: getEnvironment(),
      checkout: {
        settings: {
          displayMode: 'overlay',
          variant: 'one-page',
          locale: 'en',
        },
      },
    }).catch((error) => {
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

export async function startPaddleCheckout({
  cycle,
  userId,
  email,
}: StartPaddleCheckoutInput): Promise<{ ok: boolean; error?: string }> {
  const priceId = getPaddlePriceId(cycle);
  if (!clientToken || !priceId) {
    return { ok: false, error: 'Paddle checkout is not configured yet.' };
  }

  const paddle = await getPaddle();
  if (!paddle) {
    return { ok: false, error: 'Paddle checkout could not be loaded. Please try again.' };
  }

  const successUrl = `${window.location.origin}/?upgrade=success&cycle=${cycle}`;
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
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'Could not open Paddle checkout.',
    };
  }
}
