const ATTRIBUTION_STORAGE_KEY = 'pm_attribution_v1';

export interface AttributionParams {
  utm_source?: string;
  utm_campaign?: string;
  landing_path?: string;
  referrer_host?: string;
}

function cleanAttributionValue(value: string | null): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim().slice(0, 120);
  return trimmed.length > 0 ? trimmed : undefined;
}

function readStoredAttribution(): AttributionParams {
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const source = cleanAttributionValue(
      typeof parsed.utm_source === 'string' ? parsed.utm_source : null
    );
    const campaign = cleanAttributionValue(
      typeof parsed.utm_campaign === 'string' ? parsed.utm_campaign : null
    );
    const landingPath = cleanAttributionValue(
      typeof parsed.landing_path === 'string' ? parsed.landing_path : null
    );
    const referrerHost = cleanAttributionValue(
      typeof parsed.referrer_host === 'string' ? parsed.referrer_host : null
    );
    return {
      ...(source ? { utm_source: source } : {}),
      ...(campaign ? { utm_campaign: campaign } : {}),
      ...(landingPath ? { landing_path: normalizeLandingPath(landingPath) } : {}),
      ...(referrerHost ? { referrer_host: referrerHost } : {}),
    };
  } catch {
    return {};
  }
}

export function normalizeLandingPath(pathname: string): string {
  const raw = pathname || '/';
  const withoutIndex = raw.replace(/\/index\.html$/i, '/');
  return withoutIndex.startsWith('/') ? withoutIndex : `/${withoutIndex}`;
}

/**
 * Collapse referrer domains to a small, PII-free acquisition taxonomy. Unknown
 * external referrers stay as the literal category "other"; no path, query, or
 * subdomain is persisted.
 */
export function normalizeReferrerHost(referrer: string): string {
  if (!referrer) return 'direct';
  let host = '';
  try {
    host = new URL(referrer).hostname.toLowerCase();
  } catch {
    return 'other';
  }
  if (
    !host ||
    host === 'productmastery.app' ||
    host.endsWith('.productmastery.app')
  ) {
    return 'direct';
  }
  const labels = host.split('.');
  if (labels.includes('google')) return 'google.com';
  if (labels.includes('bing')) return 'bing.com';
  if (labels.includes('chatgpt') || host === 'chat.openai.com') return 'chatgpt.com';
  if (labels.includes('perplexity')) return 'perplexity.ai';
  if (labels.includes('claude')) return 'claude.ai';
  if (labels.includes('linkedin') || host === 'lnkd.in') return 'linkedin.com';
  return 'other';
}

/**
 * Capture only the campaign attribution we need for sign-up reporting. This is
 * kept in sessionStorage so email/Google auth redirects in the same tab retain
 * it without introducing persistent identifiers.
 */
export function captureAttributionFromUrl(): void {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams(window.location.search);
  const hashQueryIndex = window.location.hash.indexOf('?');
  const hashParams =
    hashQueryIndex >= 0
      ? new URLSearchParams(window.location.hash.slice(hashQueryIndex + 1))
      : null;
  const source = cleanAttributionValue(
    params.get('utm_source') ?? hashParams?.get('utm_source') ?? null
  );
  const campaign = cleanAttributionValue(
    params.get('utm_campaign') ?? hashParams?.get('utm_campaign') ?? null
  );
  const landingPath = normalizeLandingPath(window.location.pathname);
  const referrerHost = normalizeReferrerHost(document.referrer);

  try {
    const next: AttributionParams = { ...readStoredAttribution() };
    if (source) next.utm_source = source;
    if (campaign) next.utm_campaign = campaign;
    if (!next.landing_path) next.landing_path = landingPath;
    if (!next.referrer_host) next.referrer_host = referrerHost;
    window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Attribution is best-effort and never blocks sign-up.
  }
}

export function getAttributionParams(): AttributionParams {
  if (typeof window === 'undefined') return {};
  return readStoredAttribution();
}
