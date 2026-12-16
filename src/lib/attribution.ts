const ATTRIBUTION_STORAGE_KEY = 'pm_attribution_v1';

export interface AttributionParams {
  utm_source?: string;
  utm_campaign?: string;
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
    return {
      ...(source ? { utm_source: source } : {}),
      ...(campaign ? { utm_campaign: campaign } : {}),
    };
  } catch {
    return {};
  }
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
  if (!source && !campaign) return;

  try {
    const next: AttributionParams = {
      ...readStoredAttribution(),
      ...(source ? { utm_source: source } : {}),
      ...(campaign ? { utm_campaign: campaign } : {}),
    };
    window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Attribution is best-effort and never blocks sign-up.
  }
}

export function getAttributionParams(): AttributionParams {
  if (typeof window === 'undefined') return {};
  return readStoredAttribution();
}
