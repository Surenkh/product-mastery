/** True for the dedicated Paddle verification path, with or without a trailing slash. */
export function isPricingLandingPath(): boolean {
  if (typeof window === 'undefined') return false;
  const pathname = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  return pathname === '/pricing';
}

/** True for #pricing, #/pricing, and hash-router variants such as #pricing?utm=... */
export function isPricingLandingHash(): boolean {
  if (typeof window === 'undefined') return false;
  const hashPath = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  return hashPath === 'pricing';
}

export function isPricingLandingUrl(): boolean {
  return isPricingLandingPath() || isPricingLandingHash();
}

/**
 * The dedicated page should open at the pricing section, but ordinary landing
 * anchors (for example the skip link at /pricing#landing-main-heading) should
 * still work after the page is open.
 */
export function shouldAutoScrollToPricing(): boolean {
  if (isPricingLandingHash()) return true;
  if (!isPricingLandingPath()) return false;
  const hashPath = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  return !hashPath || hashPath === 'home';
}
