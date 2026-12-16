import { useEffect, useState } from 'react';
import { CheckCircle2, LoaderCircle, X } from 'lucide-react';
import { deriveEntitlement, fetchSubscription, type SubscriptionRow } from '../lib/cloudData';

interface CheckoutConfirmationProps {
  userId: string;
  onConfirmed: (subscription: SubscriptionRow) => void;
  onClose: () => void;
}

type PollStatus = 'checking' | 'confirmed' | 'timeout';

const POLL_INTERVAL_MS = 2000;
const MAX_ATTEMPTS = 25;

export function CheckoutConfirmation({
  userId,
  onConfirmed,
  onClose,
}: CheckoutConfirmationProps) {
  const [status, setStatus] = useState<PollStatus>('checking');
  const [attemptKey, setAttemptKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let attempts = 0;
    let timer: number | undefined;
    setStatus('checking');

    async function poll() {
      if (cancelled) return;
      attempts += 1;
      const result = await fetchSubscription(userId);
      if (cancelled) return;
      if (result.data && isConfirmedPaddleSubscription(result.data)) {
        setStatus('confirmed');
        onConfirmed(result.data);
        return;
      }
      if (attempts >= MAX_ATTEMPTS) {
        setStatus('timeout');
        return;
      }
      timer = window.setTimeout(() => {
        void poll();
      }, POLL_INTERVAL_MS);
    }

    void poll();
    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
    };
  }, [attemptKey, onConfirmed, userId]);

  return (
    <div className="onboarding-overlay">
      <section
        className="onboarding-card checkout-confirmation-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-confirmation-heading"
      >
        <div className="checkout-confirmation-top">
          <div className="onboarding-kicker">
            <span>Product Mastery Pro</span>
          </div>
          <button
            type="button"
            className="icon-action-btn"
            aria-label="Close confirmation"
            onClick={onClose}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {status === 'confirmed' ? (
          <>
            <CheckCircle2 size={34} aria-hidden="true" />
            <h2 id="checkout-confirmation-heading">Pro access confirmed</h2>
            <p className="onboarding-lead">
              Your Product Mastery Pro subscription is active. Every live learning path is now
              available.
            </p>
            <button type="button" className="btn-primary" onClick={onClose}>
              Continue learning
            </button>
          </>
        ) : (
          <>
            <LoaderCircle
              size={34}
              className={status === 'checking' ? 'checkout-spinner' : undefined}
              aria-hidden="true"
            />
            <h2 id="checkout-confirmation-heading">
              {status === 'checking'
                ? 'Confirming your Pro access…'
                : 'Still confirming your payment'}
            </h2>
            <p className="onboarding-lead">
              {status === 'checking'
                ? 'Paddle has accepted your checkout. We are waiting for the subscription confirmation, which usually takes a few seconds.'
                : 'The confirmation has not reached us yet. If you were charged, your access will appear shortly. You can check again or contact support.'}
            </p>
            {status === 'timeout' && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setAttemptKey((key) => key + 1)}
                >
                  Check again
                </button>
                <a className="btn-secondary" href="/contact.html">
                  Contact support
                </a>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

/**
 * A Founding Beta row is already Pro before checkout, so confirmation must wait
 * for the real Paddle subscription written by the webhook (a non-null
 * paddle_subscription_id) rather than for the first pro-entitled row it sees.
 */
function isConfirmedPaddleSubscription(subscription: SubscriptionRow): boolean {
  const status = (subscription.status ?? '').toLowerCase();
  return (
    Boolean(subscription.paddle_subscription_id) &&
    (status === 'active' || status === 'trialing') &&
    deriveEntitlement(subscription) === 'pro'
  );
}
