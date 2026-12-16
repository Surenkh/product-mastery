import type { User } from '@supabase/supabase-js';
import type {
  AuthResult,
  AuthFieldKey,
  AuthUser,
  AvatarColor,
  RegisterEmailInput,
  SignInEmailInput,
  UpdateProfileInput,
} from '../types/auth';
import { pickAvatarColor } from '../utils/avatarImage';
import {
  describePasswordRecoveryError,
  getPasswordResetRedirectUrl,
  inspectAuthUrl,
} from '../utils/authRecovery';
import { supabase } from '../lib/supabase';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const AVATAR_COLORS: AvatarColor[] = ['yellow', 'sky', 'lime', 'gold', 'blush', 'purple'];

let cachedAuthUser: AuthUser | null = null;
let cachedAccessToken: string | null = null;
let authSubscriptionStarted = false;
let passwordRecoveryPending = false;
let passwordRecoveryError: string | null = null;
const passwordRecoveryListeners = new Set<(pending: boolean) => void>();

function notifyPasswordRecovery() {
  for (const listener of passwordRecoveryListeners) listener(passwordRecoveryPending);
}

export function markPasswordRecoveryPending(error?: string | null): void {
  passwordRecoveryPending = true;
  if (error !== undefined) passwordRecoveryError = error;
  notifyPasswordRecovery();
}

export function clearPasswordRecoveryPending(): void {
  passwordRecoveryPending = false;
  passwordRecoveryError = null;
  notifyPasswordRecovery();
}

export function isPasswordRecoveryPending(): boolean {
  return passwordRecoveryPending;
}

export function getPasswordRecoveryError(): string | null {
  return passwordRecoveryError;
}

export function subscribePasswordRecovery(
  listener: (pending: boolean) => void
): () => void {
  passwordRecoveryListeners.add(listener);
  return () => {
    passwordRecoveryListeners.delete(listener);
  };
}

export function getCurrentAccessToken(): string | null {
  return cachedAccessToken;
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function isAvatarColor(value: unknown): value is AvatarColor {
  return typeof value === 'string' && AVATAR_COLORS.includes(value as AvatarColor);
}

function stringMetadata(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * Map a Supabase auth user into the shape the UI expects.
 *
 * The browser never reads paid-plan claims from user-editable metadata here.
 * App.tsx later replaces this initial free plan with the entitlement derived
 * from the server-owned subscriptions row.
 */
function mapSupabaseUser(user: User): AuthUser {
  const metadata = (user.user_metadata ?? {}) as Record<string, unknown>;
  const email = user.email ?? '';
  const firstName = stringMetadata(metadata.first_name) || email.split('@')[0] || 'Learner';
  const lastName = stringMetadata(metadata.last_name);
  const now = new Date().toISOString();
  const provider = user.app_metadata?.provider === 'google' ? 'google' : 'email';
  const avatarColor = isAvatarColor(metadata.avatar_color)
    ? metadata.avatar_color
    : pickAvatarColor(email || user.id);

  return {
    id: user.id,
    firstName,
    lastName,
    email,
    photoUrl: stringMetadata(metadata.photo_url) || null,
    avatarColor,
    provider,
    plan: 'free',
    billingCycle: 'monthly',
    renewalDate: null,
    payments: [],
    createdAt: user.created_at || now,
    updatedAt: user.updated_at || now,
    lastSignInAt: user.last_sign_in_at || now,
  };
}

/** Human-friendly auth errors for the common Supabase cases. */
function authError(error: unknown, fallback: string): string {
  const message =
    typeof error === 'object' && error !== null && 'message' in error
      ? String((error as { message?: unknown }).message ?? '')
      : '';

  const lower = message.toLowerCase();
  if (lower.includes('invalid login credentials')) return 'Incorrect email or password.';
  if (lower.includes('email not confirmed')) {
    return 'Please confirm your email address, then sign in.';
  }
  if (lower.includes('user already registered')) {
    return 'An account with this email already exists. Sign in instead.';
  }
  if (lower.includes('password should be at least')) {
    return 'Password must be at least 6 characters.';
  }
  if (lower.includes('unable to validate email address')) {
    return 'Please enter a valid email address.';
  }
  if (lower.includes('email address is invalid')) {
    return 'Please enter a valid email address.';
  }
  if (lower.includes('signups not allowed')) {
    return 'New sign-ups are temporarily disabled. Please try again later.';
  }
  if (lower.includes('rate limit')) {
    return 'Too many attempts. Please wait a minute and try again.';
  }
  return message ? `${fallback} (${message})` : fallback;
}

/**
 * Capture a recovery link before React or any hash router can replace the URL.
 * This handles both the legacy implicit hash callback and PKCE links on
 * /reset-password, including Supabase's expired-link error redirects.
 */
export function capturePasswordRecoveryIntentFromUrl(): boolean {
  if (typeof window === 'undefined') return passwordRecoveryPending;

  const info = inspectAuthUrl(window.location);
  if (!info.isRecoveryIntent) return false;

  const recoveryError =
    info.errorDescription || info.errorCode
      ? describePasswordRecoveryError(info.errorCode, info.errorDescription)
      : null;
  markPasswordRecoveryPending(recoveryError);
  try {
    window.sessionStorage.setItem('pm_password_recovery', '1');
  } catch {
    // Ignore storage access errors.
  }
  return true;
}

function cleanupAuthCallbackUrl(isRecovery: boolean): void {
  if (typeof window === 'undefined') return;
  const target = isRecovery ? '/reset-password' : window.location.pathname || '/';
  try {
    window.history.replaceState(null, '', target);
  } catch {
    // If history is unavailable, at least remove the sensitive hash.
    window.location.hash = '';
  }
}

async function processAuthCallbackFromUrl(): Promise<void> {
  if (typeof window === 'undefined') return;

  const info = inspectAuthUrl(window.location);
  if (!info.hasAuthCallbackParams) return;

  const recoveryIntent = info.isRecoveryIntent;
  if (recoveryIntent && (info.errorDescription || info.errorCode)) {
    passwordRecoveryError = describePasswordRecoveryError(
      info.errorCode,
      info.errorDescription
    );
  }

  try {
    if (info.implicitAccessToken && info.implicitRefreshToken) {
      const { error } = await supabase.auth.setSession({
        access_token: info.implicitAccessToken,
        refresh_token: info.implicitRefreshToken,
      });
      if (error && recoveryIntent) {
        passwordRecoveryError = describePasswordRecoveryError(null, error.message);
      }
    } else if (info.implicitAccessToken || info.implicitRefreshToken) {
      if (recoveryIntent) {
        passwordRecoveryError = describePasswordRecoveryError(
          null,
          'The recovery link is missing its session tokens.'
        );
      }
    } else if (info.pkceCode) {
      const { data, error } = await supabase.auth.exchangeCodeForSession(info.pkceCode);
      if (error) {
        if (recoveryIntent) {
          passwordRecoveryError = describePasswordRecoveryError(null, error.message);
        }
      } else {
        const redirectType = (data as { redirectType?: string | null }).redirectType;
        if (redirectType === 'recovery' || recoveryIntent) {
          markPasswordRecoveryPending();
        }
      }
    }
  } catch (error) {
    if (recoveryIntent) {
      passwordRecoveryError = describePasswordRecoveryError(
        null,
        error instanceof Error ? error.message : null
      );
    }
  } finally {
    cleanupAuthCallbackUrl(recoveryIntent);
  }
}

/**
 * Load the persisted Supabase session before the app renders, and keep an
 * in-memory copy for synchronous access during the rest of the session.
 */
export async function initializeAuth(): Promise<AuthUser | null> {
  capturePasswordRecoveryIntentFromUrl();
  if (typeof window !== 'undefined') {
    try {
      if (window.sessionStorage.getItem('pm_password_recovery') === '1') {
        markPasswordRecoveryPending();
      }
    } catch {
      // Ignore storage access errors.
    }
  }

  if (!authSubscriptionStarted) {
    authSubscriptionStarted = true;
    supabase.auth.onAuthStateChange((event, session) => {
      cachedAuthUser = session?.user ? mapSupabaseUser(session.user) : null;
      cachedAccessToken = session?.access_token ?? null;
      if (event === 'PASSWORD_RECOVERY') {
        passwordRecoveryPending = true;
        notifyPasswordRecovery();
      }
    });
  }

  await processAuthCallbackFromUrl();

  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      cachedAuthUser = null;
      cachedAccessToken = null;
    } else {
      cachedAuthUser = data.session?.user ? mapSupabaseUser(data.session.user) : null;
      cachedAccessToken = data.session?.access_token ?? null;
    }
  } catch {
    cachedAuthUser = null;
    cachedAccessToken = null;
  }

  return cachedAuthUser;
}

/** Synchronous snapshot used during App initialization after initializeAuth(). */
export function loadCurrentSessionUser(): AuthUser | null {
  return cachedAuthUser;
}

export async function registerWithEmail(input: RegisterEmailInput): Promise<AuthResult> {
  const email = normalizeEmail(input.email);
  const password = input.password;

  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.', field: 'email' };
  }
  if (password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters.', field: 'password' };
  }
  if (password !== input.confirmPassword) {
    return {
      ok: false,
      error: 'Passwords do not match. Re-enter both fields.',
      field: 'confirmPassword',
    };
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: '',
          last_name: '',
        },
        emailRedirectTo: `${window.location.origin}/`,
      },
    });

    if (error) {
      return { ok: false, error: authError(error, 'Could not create your account.'), field: 'form' };
    }
    if (!data.user) {
      return { ok: false, error: 'Could not create your account. Please try again.', field: 'form' };
    }
    if (!data.session) {
      return {
        ok: false,
        error: 'Account created. Check your email to confirm it, then sign in.',
        field: 'form',
      };
    }

    cachedAuthUser = mapSupabaseUser(data.user);
    cachedAccessToken = data.session.access_token;
    return { ok: true, user: cachedAuthUser, isNewUser: true };
  } catch (error) {
    return { ok: false, error: authError(error, 'Could not create your account.'), field: 'form' };
  }
}

export async function signInWithEmail(input: SignInEmailInput): Promise<AuthResult> {
  const email = normalizeEmail(input.email);

  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.', field: 'email' };
  }
  if (!input.password) {
    return { ok: false, error: 'Enter your password.', field: 'password' };
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: input.password,
    });

    if (error) {
      return { ok: false, error: authError(error, 'Could not sign you in.'), field: 'form' };
    }
    if (!data.user) {
      return { ok: false, error: 'Could not sign you in. Please try again.', field: 'form' };
    }

    cachedAuthUser = mapSupabaseUser(data.user);
    cachedAccessToken = data.session?.access_token ?? cachedAccessToken;
    return { ok: true, user: cachedAuthUser, isNewUser: false };
  } catch (error) {
    return { ok: false, error: authError(error, 'Could not sign you in.'), field: 'form' };
  }
}

export async function signInWithGoogle(): Promise<{
  ok: true;
} | { ok: false; error: string; field?: AuthFieldKey }> {
  try {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });
    if (error) {
      return {
        ok: false,
        error: authError(error, 'Could not start Google sign-in.'),
        field: 'form',
      };
    }
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: authError(error, 'Could not start Google sign-in.'),
      field: 'form',
    };
  }
}

export async function updateProfile(
  _userId: string,
  input: UpdateProfileInput
): Promise<AuthResult> {
  const firstName = input.firstName.trim();
  const lastName = input.lastName.trim();

  try {
    const { data, error } = await supabase.auth.updateUser({
      data: {
        first_name: firstName,
        last_name: lastName,
        photo_url: input.photoUrl,
        avatar_color: input.avatarColor,
      },
    });

    if (error) {
      return { ok: false, error: authError(error, 'Could not save your profile.'), field: 'form' };
    }
    if (!data.user) {
      return { ok: false, error: 'Could not save your profile. Please try again.', field: 'form' };
    }

    cachedAuthUser = mapSupabaseUser(data.user);
    cachedAccessToken = (await supabase.auth.getSession()).data.session?.access_token ?? cachedAccessToken;
    return { ok: true, user: cachedAuthUser, isNewUser: false };
  } catch (error) {
    return { ok: false, error: authError(error, 'Could not save your profile.'), field: 'form' };
  }
}

export async function signOutSession(): Promise<void> {
  cachedAuthUser = null;
  cachedAccessToken = null;
  await supabase.auth.signOut().catch(() => {
    // The local cached session is already cleared; a failed network sign-out
    // will be retried by the next page load.
  });
}

export async function requestPasswordReset(
  emailInput: string
): Promise<{ ok: true } | { ok: false; error: string; field?: 'email' | 'form' }> {
  const email = normalizeEmail(emailInput);
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.', field: 'email' };
  }
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: getPasswordResetRedirectUrl(window.location.origin),
    });
    if (error) {
      return {
        ok: false,
        error: authError(error, 'Could not send the reset email.'),
        field: 'form',
      };
    }
    return { ok: true };
  } catch (error) {
    return { ok: false, error: authError(error, 'Could not send the reset email.'), field: 'form' };
  }
}

export async function updatePassword(
  password: string,
  confirmPassword: string
): Promise<{ ok: true } | { ok: false; error: string; field?: 'password' | 'confirmPassword' | 'form' }> {
  if (password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters.', field: 'password' };
  }
  if (password !== confirmPassword) {
    return {
      ok: false,
      error: 'Passwords do not match. Re-enter both fields.',
      field: 'confirmPassword',
    };
  }
  try {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      return { ok: false, error: authError(error, 'Could not update your password.'), field: 'form' };
    }
    return { ok: true };
  } catch (error) {
    return { ok: false, error: authError(error, 'Could not update your password.'), field: 'form' };
  }
}
