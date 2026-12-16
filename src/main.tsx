import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/base.css';
import './styles/animations.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/platform.css';
import './styles/ai-hub.css';
import App from './App';
import { setAnalyticsIdentity } from './lib/analytics';
import { captureAttributionFromUrl } from './lib/attribution';
import { normalizeStaticSeoPathToAppHash } from './utils/seoDeepLink';
import {
  capturePasswordRecoveryIntentFromUrl,
  initializeAuth,
  markPasswordRecoveryPending,
} from './state/authStore';

async function start() {
  captureAttributionFromUrl();
  normalizeStaticSeoPathToAppHash();
  // Must happen synchronously before the auth client or hash router can touch
  // the URL. Legacy implicit recovery tokens and PKCE ?code= links both count.
  capturePasswordRecoveryIntentFromUrl();
  try {
    if (window.sessionStorage.getItem('pm_password_recovery') === '1') {
      markPasswordRecoveryPending();
    }
  } catch {
    // Ignore storage access errors.
  }
  const user = await initializeAuth();
  setAnalyticsIdentity(
    user
      ? {
          userId: user.id,
          userPlan: user.plan === 'bundle' ? 'pro' : 'free',
          signedUpAt: user.createdAt,
        }
      : null
  );
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

void start();
