/**
 * Auth URL inspection helpers used before React renders and before any hash
 * router can replace the callback URL.
 *
 * Keeping this module free of browser globals makes the recovery detection
 * deterministic and directly testable.
 */

export interface AuthLocationSnapshot {
  pathname: string;
  search: string;
  hash: string;
}

export interface AuthUrlInspection {
  normalizedPath: string;
  isRecoveryPath: boolean;
  hasRecoveryType: boolean;
  isRecoveryIntent: boolean;
  implicitAccessToken: string | null;
  implicitRefreshToken: string | null;
  pkceCode: string | null;
  errorCode: string | null;
  errorDescription: string | null;
  hasAuthCallbackParams: boolean;
}

export const PASSWORD_RESET_PATH = '/reset-password';

export function normalizeAuthPath(pathname: string): string {
  const withoutTrailingSlash = (pathname || '/').replace(/\/+$/, '');
  if (!withoutTrailingSlash) return '/';
  return withoutTrailingSlash.startsWith('/')
    ? withoutTrailingSlash
    : `/${withoutTrailingSlash}`;
}

export function getPasswordResetRedirectUrl(origin: string): string {
  return `${origin.replace(/\/+$/, '')}${PASSWORD_RESET_PATH}`;
}

export function inspectAuthUrl(location: AuthLocationSnapshot): AuthUrlInspection {
  const normalizedPath = normalizeAuthPath(location.pathname);
  const search = location.search.startsWith('?')
    ? location.search.slice(1)
    : location.search;
  const hash = location.hash.startsWith('#') ? location.hash.slice(1) : location.hash;
  const searchParams = new URLSearchParams(search);
  const hashParams = new URLSearchParams(hash);

  const type = hashParams.get('type') ?? searchParams.get('type');
  const hasRecoveryType = type?.toLowerCase() === 'recovery';
  const isRecoveryPath = normalizedPath === PASSWORD_RESET_PATH;

  const implicitAccessToken =
    hashParams.get('access_token') ?? searchParams.get('access_token');
  const implicitRefreshToken =
    hashParams.get('refresh_token') ?? searchParams.get('refresh_token');
  const pkceCode = searchParams.get('code') ?? hashParams.get('code');

  const errorDescription =
    hashParams.get('error_description') ?? searchParams.get('error_description');
  const errorCode =
    hashParams.get('error_code') ??
    searchParams.get('error_code') ??
    hashParams.get('error') ??
    searchParams.get('error');

  const errorText = `${errorCode ?? ''} ${errorDescription ?? ''}`;
  const looksLikeRecoveryError =
    /password reset|recovery|email link|otp_expired|one[\s-]?time token/i.test(errorText);
  const isRecoveryIntent =
    isRecoveryPath || hasRecoveryType || looksLikeRecoveryError;

  const hasAuthCallbackParams = Boolean(
    implicitAccessToken ||
      implicitRefreshToken ||
      pkceCode ||
      errorCode ||
      errorDescription ||
      hasRecoveryType
  );

  return {
    normalizedPath,
    isRecoveryPath,
    hasRecoveryType,
    isRecoveryIntent,
    implicitAccessToken,
    implicitRefreshToken,
    pkceCode,
    errorCode,
    errorDescription,
    hasAuthCallbackParams,
  };
}

export function describePasswordRecoveryError(
  errorCode?: string | null,
  errorDescription?: string | null
): string {
  const errorText = `${errorCode ?? ''} ${errorDescription ?? ''}`.toLowerCase();

  if (
    errorText.includes('expired') ||
    errorText.includes('invalid') ||
    errorText.includes('missing') ||
    errorText.includes('not found') ||
    errorText.includes('otp_expired')
  ) {
    return 'This password reset link is invalid or has expired. Request a new reset link to continue.';
  }

  if (errorText.trim()) {
    return 'This password reset link could not be verified. Request a new reset link to continue.';
  }

  return 'This password reset link is invalid or has expired. Request a new reset link to continue.';
}
