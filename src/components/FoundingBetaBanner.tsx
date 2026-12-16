import { useEffect, useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import type { SubscriptionRow } from '../lib/cloudData';
import {
  FOUNDING_BETA_BADGE,
  FOUNDING_BETA_COPY,
  isFoundingBetaPass,
} from '../lib/foundingBeta';

interface FoundingBetaBannerProps {
  userId: string | null;
  subscription: SubscriptionRow | null;
}

const DISMISSED_PREFIX = 'pm_founding_beta_banner_dismissed_v1:';

function readDismissed(storageKey: string): boolean {
  try {
    return window.localStorage.getItem(storageKey) === '1';
  } catch {
    return false;
  }
}

export function FoundingBetaBanner({ userId, subscription }: FoundingBetaBannerProps) {
  const storageKey = userId ? `${DISMISSED_PREFIX}${userId}` : null;
  const [dismissed, setDismissed] = useState<boolean>(() =>
    storageKey ? readDismissed(storageKey) : false
  );

  useEffect(() => {
    setDismissed(storageKey ? readDismissed(storageKey) : false);
  }, [storageKey]);

  if (!userId || !isFoundingBetaPass(subscription) || dismissed) return null;

  return (
    <div className="founding-beta-banner" role="status">
      <span className="founding-beta-badge">
        <Sparkles size={13} aria-hidden="true" />
        {FOUNDING_BETA_BADGE}
      </span>
      <p>{FOUNDING_BETA_COPY}</p>
      <button
        type="button"
        className="founding-beta-dismiss"
        aria-label="Dismiss Founding Beta banner"
        onClick={() => {
          setDismissed(true);
          if (storageKey) {
            try {
              window.localStorage.setItem(storageKey, '1');
            } catch {
              // Dismissal is best-effort; keep it hidden for this mount.
            }
          }
        }}
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
