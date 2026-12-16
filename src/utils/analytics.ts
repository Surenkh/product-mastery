export const ANALYTICS_CONSENT_KEY = 'pm_ga_consent_v1';
export const ANALYTICS_CONSENT_EVENT = 'pm-consent-changed';

export type AnalyticsEventName =
  | 'page_view'
  | 'sign_up'
  | 'login'
  | 'onboarding_goal_selected'
  | 'lesson_start'
  | 'lesson_complete'
  | 'quiz_attempt'
  | 'quiz_pass'
  | 'ai_course_complete'
  | 'paywall_view'
  | 'begin_checkout'
  | 'manage_subscription_click';

type AnalyticsParamValue = string | number | boolean | undefined;
type AnalyticsParams = Record<string, AnalyticsParamValue>;

interface GtagWindow extends Window {
  gtag?: (...args: unknown[]) => void;
}

export function hasAnalyticsConsent(): boolean {
  try {
    return window.localStorage.getItem(ANALYTICS_CONSENT_KEY) === 'granted';
  } catch {
    return false;
  }
}

export function subscribeAnalyticsConsent(
  listener: (granted: boolean) => void
): () => void {
  const onConsentChange = (event: Event) => {
    const detail = (event as CustomEvent<{ granted?: boolean }>).detail;
    listener(Boolean(detail?.granted));
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === ANALYTICS_CONSENT_KEY) {
      listener(event.newValue === 'granted');
    }
  };

  window.addEventListener(ANALYTICS_CONSENT_EVENT, onConsentChange);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(ANALYTICS_CONSENT_EVENT, onConsentChange);
    window.removeEventListener('storage', onStorage);
  };
}

export function trackEvent(
  name: AnalyticsEventName,
  params: AnalyticsParams = {}
): void {
  if (!hasAnalyticsConsent()) return;
  const gtag = (window as GtagWindow).gtag;
  if (typeof gtag !== 'function') return;
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined)
  );
  gtag('event', name, cleanParams);
}

/**
 * Sends a route-aware SPA page view without raw hash tokens or query strings.
 * The caller supplies a sanitized path (for example "/#topic/1.1").
 */
export function trackPageView(input: { path: string; view: string }): void {
  if (!hasAnalyticsConsent()) return;
  const location = window.location;
  const sanitizedPath = input.path.startsWith('/') ? input.path : `/${input.path}`;
  const pageLocation = `${location.origin}${sanitizedPath}`;
  trackEvent('page_view', {
    page_title: document.title,
    page_location: pageLocation,
    page_path: sanitizedPath,
    route_view: input.view,
  });
}
