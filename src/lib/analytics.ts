import { getAttributionParams } from './attribution';

export const ANALYTICS_CONSENT_KEY = 'pm_ga_consent_v1';
export const ANALYTICS_CONSENT_EVENT = 'pm-consent-changed';
export const GA4_MEASUREMENT_ID = 'G-SRJ6PRJ5EE';

export type AnalyticsUserPlan = 'free' | 'pro';

export interface AnalyticsIdentity {
  userId: string;
  userPlan: AnalyticsUserPlan;
  signedUpAt: string | null;
}

type EventPropValue = string | number | boolean | undefined;

export interface ValueEventPropsMap {
  sign_up: {
    method: 'email' | 'google';
    utm_source?: string;
    utm_campaign?: string;
    landing_path?: string;
    referrer_host?: string;
  };
  sign_up_started: {
    method: 'email' | 'google';
    entry_point?: string;
  };
  login: {
    method?: 'email' | 'google';
  };
  onboarding_goal_selected: {
    onboarding_goal: string;
  };
  lesson_start: {
    content_id: string;
    pillar_id: string;
  };
  practical_example_opened: {
    content_id: string;
    pillar_id?: string;
    example_key: string;
  };
  quick_check_answered: {
    content_id: string;
    pillar_id?: string;
    chapter_id: string;
    correct: boolean;
  };
  lesson_study_complete: {
    content_id: string;
    pillar_id?: string;
  };
  quiz_started: {
    content_id: string;
    content_path: 'product' | 'ai' | 'arena';
    content_type: 'lesson' | 'capstone' | 'ai_course' | 'arena';
    pillar_id?: string;
    track_id?: string;
  };
  quiz_attempt: {
    content_id: string;
    score_pct: number;
    passed: boolean;
    content_path?: 'product' | 'ai' | 'arena';
    content_type?: 'lesson' | 'capstone' | 'ai_course' | 'arena';
  };
  quiz_pass: {
    content_id: string;
    pillar_id?: string;
    score_pct: number;
    content_path?: 'product' | 'ai' | 'arena';
    content_type?: 'lesson' | 'capstone' | 'ai_course' | 'arena';
  };
  ai_course_start: {
    content_id: string;
    track_id: string;
    score_pct: number;
  };
  ai_course_complete: {
    content_id: string;
    track_id: string;
    score_pct: number;
  };
  ai_visual_studied: {
    content_id: string;
    track_id?: string;
  };
  arena_session_complete: {
    session_size: number;
    score_pct: number;
    passed: boolean;
  };
  mastery_achieved: {
    content_path: 'product' | 'ai' | 'arena';
    content_id: string;
  };
  first_value_achieved: {
    hours_since_signup: number;
    utm_source?: string;
    utm_campaign?: string;
    landing_path?: string;
    referrer_host?: string;
  };
  paywall_view: {
    paywall_source: string;
    content_path?: string;
    content_id?: string;
  };
  begin_checkout: {
    billing_cycle: string;
    price_id: string;
    value: number;
    currency: 'USD';
  };
  purchase: {
    transaction_id: string;
    billing_cycle: string;
    value: number;
    currency: 'USD';
  };
  manage_subscription_click: {
    action: 'manage' | 'cancel' | 'update_payment';
  };
}

export type ValueEventName = keyof ValueEventPropsMap;

interface GtagWindow extends Window {
  gtag?: (...args: unknown[]) => void;
}

const PURCHASE_ONCE_STORAGE_PREFIX = 'pm_purchase_once_';
const FIRST_VALUE_ONCE_STORAGE_PREFIX = 'pm_first_value_once_';
const PENDING_GA_EVENTS_KEY = 'pm_ga_pending_events_v1';
const MAX_PENDING_GA_EVENTS = 40;
const purchaseInFlight = new Set<string>();
const firstValueInFlight = new Set<string>();

let currentIdentity: AnalyticsIdentity | null = null;
let ga4UserIdWasSet = false;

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

/**
 * Set the opaque analytics identity. GA4 receives only the Supabase UUID as
 * user_id, and only when analytics consent is granted. First-party
 * product_events rows are logged independently for signed-in users.
 */
export function setAnalyticsIdentity(identity: AnalyticsIdentity | null): void {
  currentIdentity = identity;
  applyGa4UserId(identity?.userId ?? null);
}

export function getAnalyticsIdentity(): AnalyticsIdentity | null {
  return currentIdentity;
}

function cleanProps(
  props: Record<string, EventPropValue>
): Record<string, string | number | boolean> {
  const cleaned: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(props)) {
    if (value !== undefined) cleaned[key] = value;
  }
  return cleaned;
}

function getGtag(): ((...args: unknown[]) => void) | null {
  const gtag = (window as GtagWindow).gtag;
  return typeof gtag === 'function' ? gtag : null;
}

function applyGa4UserId(userId: string | null): void {
  if (!hasAnalyticsConsent()) return;
  const gtag = getGtag();
  if (!gtag) return;
  if (userId) {
    gtag('set', { user_id: userId });
    gtag('set', 'user_properties', {
      user_plan: currentIdentity?.userPlan ?? 'free',
    });
    ga4UserIdWasSet = true;
  } else if (ga4UserIdWasSet) {
    // Clear a previous user's User-ID on sign-out; never send one for a
    // visitor who has not signed in.
    gtag('set', { user_id: null });
    gtag('set', 'user_properties', { user_plan: null });
    ga4UserIdWasSet = false;
  }
}

function trackGaEvent(name: string, props: Record<string, string | number | boolean>): void {
  if (!hasAnalyticsConsent()) return;
  const gtag = getGtag();
  if (!gtag) return;
  gtag('event', name, props);
}

type PendingGaEvent = {
  name: string;
  props: Record<string, string | number | boolean>;
};

function readPendingGaEvents(): PendingGaEvent[] {
  try {
    const raw = window.localStorage.getItem(PENDING_GA_EVENTS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is PendingGaEvent =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as PendingGaEvent).name === 'string' &&
        typeof (item as PendingGaEvent).props === 'object'
    );
  } catch {
    return [];
  }
}

/**
 * Value events that happen before consent is granted stay local until the
 * visitor opts in (or declines). They are never sent to Google while consent
 * is denied. After "Accept analytics" the queued events are replayed once so a
 * later consent choice can still attribute the sign-up / first action that
 * brought the visitor into the product.
 */
function queuePendingGaEvent(
  name: string,
  props: Record<string, string | number | boolean>
): void {
  try {
    const pending = readPendingGaEvents();
    pending.push({ name, props });
    window.localStorage.setItem(
      PENDING_GA_EVENTS_KEY,
      JSON.stringify(pending.slice(-MAX_PENDING_GA_EVENTS))
    );
  } catch {
    // Storage can be unavailable (private mode, quota); analytics is optional.
  }
}

export function flushPendingGaEvents(): void {
  if (!hasAnalyticsConsent()) return;
  const gtag = getGtag();
  if (!gtag) return;
  const pending = readPendingGaEvents();
  if (pending.length === 0) return;
  try {
    window.localStorage.removeItem(PENDING_GA_EVENTS_KEY);
  } catch {
    return;
  }
  for (const item of pending) {
    gtag('event', item.name, item.props);
  }
}

async function insertProductEvent(
  identity: AnalyticsIdentity,
  eventName: string,
  eventProps: Record<string, string | number | boolean>,
  userPlan: AnalyticsUserPlan
): Promise<void> {
  try {
    const { supabase } = await import('./supabase');
    const { error } = await supabase.from('product_events').insert({
      user_id: identity.userId,
      event_name: eventName,
      event_props: eventProps,
      user_plan: userPlan,
    });
    // Duplicate once-events are expected to be blocked by the partial unique
    // indexes in migration 003. Every other failure is intentionally silent so
    // analytics never interrupts a learning action.
    if (error && error.code !== '23505') {
      return;
    }
  } catch {
    // First-party analytics is best-effort; never break learning UX.
  }
}

function readOnceMarker(key: string): boolean {
  try {
    return window.localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

function markOnce(key: string): void {
  try {
    window.localStorage.setItem(key, '1');
  } catch {
    // Dedupe is best-effort when storage is unavailable; the database unique
    // indexes remain the authoritative guard.
  }
}

async function productEventExists(
  identity: AnalyticsIdentity,
  eventName: string,
  transactionId?: string
): Promise<boolean> {
  try {
    const { supabase } = await import('./supabase');
    let query = supabase
      .from('product_events')
      .select('id')
      .eq('user_id', identity.userId)
      .eq('event_name', eventName);
    if (transactionId) {
      query = query.contains('event_props', { transaction_id: transactionId });
    }
    const { data, error } = await query.limit(1);
    if (error) return false;
    return Boolean(data && data.length > 0);
  } catch {
    return false;
  }
}

function emitValueEvent<K extends ValueEventName>(
  name: K,
  props: ValueEventPropsMap[K],
  identity: AnalyticsIdentity | null
): void {
  const eventProps = cleanProps(props as Record<string, EventPropValue>);
  if (identity) {
    eventProps.user_plan = identity.userPlan;
  }

  if (hasAnalyticsConsent()) {
    trackGaEvent(name, eventProps);
  } else {
    queuePendingGaEvent(name, eventProps);
  }
  if (identity) {
    void insertProductEvent(identity, name, eventProps, identity.userPlan);
  }

  if (name === 'mastery_achieved') {
    void maybeTrackFirstValueAchieved(identity);
  }
}

/**
 * The single value-event entry point. GA4 receives the clean event only with
 * consent; signed-in users also get a first-party product_events row.
 */
export function trackValueEvent<K extends ValueEventName>(
  name: K,
  props: ValueEventPropsMap[K]
): void {
  emitValueEvent(name, props, currentIdentity);
}

async function maybeTrackFirstValueAchieved(identity: AnalyticsIdentity | null): Promise<void> {
  if (!identity) return;
  const markerKey = `${FIRST_VALUE_ONCE_STORAGE_PREFIX}${identity.userId}`;
  if (readOnceMarker(markerKey) || firstValueInFlight.has(identity.userId)) return;
  firstValueInFlight.add(identity.userId);

  try {
    if (await productEventExists(identity, 'first_value_achieved')) {
      markOnce(markerKey);
      return;
    }

    const signedUpAt = identity.signedUpAt ? Date.parse(identity.signedUpAt) : Number.NaN;
    const rawHours = Number.isFinite(signedUpAt)
      ? Math.max(0, (Date.now() - signedUpAt) / 3_600_000)
      : 0;
    const hoursSinceSignup = Math.round(rawHours * 100) / 100;

    emitValueEvent(
      'first_value_achieved',
      { hours_since_signup: hoursSinceSignup, ...getAttributionParams() },
      identity
    );
    markOnce(markerKey);
  } finally {
    firstValueInFlight.delete(identity.userId);
  }
}

/**
 * Client-side purchase event with idempotency across refreshes and tabs. The
 * server-side purchase_confirmed event is written by polar-webhook.
 */
export async function trackPurchaseOnce(
  props: ValueEventPropsMap['purchase']
): Promise<void> {
  const identity = currentIdentity;
  if (!identity || !props.transaction_id) return;

  const markerKey = `${PURCHASE_ONCE_STORAGE_PREFIX}${identity.userId}_${props.transaction_id}`;
  if (readOnceMarker(markerKey) || purchaseInFlight.has(markerKey)) return;
  purchaseInFlight.add(markerKey);

  try {
    if (await productEventExists(identity, 'purchase', props.transaction_id)) {
      markOnce(markerKey);
      return;
    }
    emitValueEvent('purchase', props, identity);
    markOnce(markerKey);
  } finally {
    purchaseInFlight.delete(markerKey);
  }
}

/**
 * Sends a route-aware SPA page view without raw hash tokens or query strings.
 * Page views remain optional GA4 analytics; product_events tracks the value
 * events above instead.
 */
export function trackPageView(input: { path: string; view: string }): void {
  if (!hasAnalyticsConsent()) return;
  const location = window.location;
  const sanitizedPath = input.path.startsWith('/') ? input.path : `/${input.path}`;
  const pageLocation = `${location.origin}${sanitizedPath}`;
  trackGaEvent('page_view', {
    page_title: document.title,
    page_location: pageLocation,
    page_path: sanitizedPath,
    route_view: input.view,
  });
}
