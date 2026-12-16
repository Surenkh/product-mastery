import { StrictMode } from 'react';
import type { Root } from 'react-dom/client';
import App from './App';
import { setAnalyticsIdentity } from './lib/analytics';
import { normalizeStaticSeoPathToAppHash } from './utils/seoDeepLink';
import {
  capturePasswordRecoveryIntentFromUrl,
  initializeAuth,
  markPasswordRecoveryPending,
} from './state/authStore';

/**
 * Loads the full authenticated workspace only after the visitor asks for it.
 * Initial landing traffic is handled by LandingEntry without importing App,
 * Supabase, or the course data behind the app workspace.
 */
export async function startReactApp(root: Root): Promise<void> {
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

  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
