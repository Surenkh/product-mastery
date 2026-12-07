import type { GoogleProfilePayload } from '../types/auth';

interface GoogleCredentialResponse {
  credential?: string;
}

interface GoogleAccountsId {
  initialize: (config: {
    client_id: string;
    callback: (response: GoogleCredentialResponse) => void;
    auto_select?: boolean;
    cancel_on_tap_outside?: boolean;
  }) => void;
  renderButton: (
    parent: HTMLElement,
    options: {
      theme?: 'outline' | 'filled_blue' | 'filled_black';
      size?: 'large' | 'medium' | 'small';
      text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin';
      shape?: 'rectangular' | 'pill' | 'circle' | 'square';
      width?: number;
      logo_alignment?: 'left' | 'center';
    }
  ) => void;
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: GoogleAccountsId;
      };
    };
  }
}

export const SAMPLE_GOOGLE_ACCOUNTS: GoogleProfilePayload[] = [
  {
    sub: 'google-sample-maya-chen',
    email: 'maya.chen@gmail.com',
    firstName: 'Maya',
    lastName: 'Chen',
    photoUrl: null,
  },
  {
    sub: 'google-sample-david-okafor',
    email: 'david.okafor@gmail.com',
    firstName: 'David',
    lastName: 'Okafor',
    photoUrl: null,
  },
];

let gsiLoadPromise: Promise<void> | null = null;

export function getGoogleClientId(): string {
  return (import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '').trim();
}

export function isLiveGoogleSsoConfigured(): boolean {
  return Boolean(getGoogleClientId());
}

function loadGsiScript(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Google Sign-In requires a browser window.'));
  }
  if (window.google?.accounts?.id) {
    return Promise.resolve();
  }
  if (gsiLoadPromise) {
    return gsiLoadPromise;
  }

  gsiLoadPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-google-gsi="true"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener(
        'error',
        () => reject(new Error('Failed to load Google Sign-In script.')),
        { once: true }
      );
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.dataset.googleGsi = 'true';
    script.onload = () => resolve();
    script.onerror = () => {
      gsiLoadPromise = null;
      reject(new Error('Could not reach Google Sign-In service.'));
    };
    document.head.appendChild(script);
  });

  return gsiLoadPromise;
}

function decodeJwtPayload(token: string): Record<string, unknown> {
  const parts = token.split('.');
  if (parts.length < 2) {
    throw new Error('Invalid Google ID token.');
  }
  const base64Url = parts[1].replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64Url.padEnd(Math.ceil(base64Url.length / 4) * 4, '=');
  const binary = window.atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json) as Record<string, unknown>;
}

export async function renderLiveGoogleButton(
  container: HTMLElement,
  onSuccess: (payload: GoogleProfilePayload) => void,
  onError: (message: string) => void
): Promise<void> {
  const clientId = getGoogleClientId();
  if (!clientId) {
    onError('Google client ID is not configured.');
    return;
  }

  await loadGsiScript();
  const googleId = window.google?.accounts?.id;
  if (!googleId) {
    throw new Error('Google Identity Services failed to initialize.');
  }

  googleId.initialize({
    client_id: clientId,
    callback: (response) => {
      try {
        if (!response.credential) {
          onError('Google did not return a credential.');
          return;
        }
        const claims = decodeJwtPayload(response.credential);
        const sub = String(claims.sub ?? '');
        const email = String(claims.email ?? '').trim().toLowerCase();
        if (!sub || !email) {
          onError('Google profile is missing required email details.');
          return;
        }
        const givenName = String(claims.given_name ?? '').trim();
        const familyName = String(claims.family_name ?? '').trim();
        const fullName = String(claims.name ?? '').trim();
        const [fallbackFirst = email.split('@')[0], ...restNames] = fullName.split(/\s+/);

        onSuccess({
          sub,
          email,
          firstName: givenName || fallbackFirst,
          lastName: familyName || restNames.join(' ') || 'Learner',
          photoUrl: typeof claims.picture === 'string' ? claims.picture : null,
        });
      } catch (err) {
        onError(err instanceof Error ? err.message : 'Google Sign-In failed.');
      }
    },
    cancel_on_tap_outside: true,
  });

  container.innerHTML = '';
  const width = Math.min(Math.max(container.clientWidth || 340, 240), 380);
  googleId.renderButton(container, {
    theme: 'outline',
    size: 'large',
    text: 'continue_with',
    shape: 'rectangular',
    width,
    logo_alignment: 'left',
  });
}
