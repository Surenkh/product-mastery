import type { User } from '@supabase/supabase-js';
import type {
  AuthResult,
  AuthUser,
  AvatarColor,
  RegisterEmailInput,
  SignInEmailInput,
  UpdateProfileInput,
} from '../types/auth';
import { pickAvatarColor } from '../utils/avatarImage';
import { supabase } from '../lib/supabase';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const AVATAR_COLORS: AvatarColor[] = ['yellow', 'sky', 'lime', 'gold', 'blush', 'purple'];

let cachedAuthUser: AuthUser | null = null;
let authSubscriptionStarted = false;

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
 * The browser never reads paid-plan claims from user-editable metadata. Until
 * Paddle entitlements are implemented server-side, signed-in accounts are free.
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
 * Load the persisted Supabase session before the app renders, and keep an
 * in-memory copy for synchronous access during the rest of the session.
 */
export async function initializeAuth(): Promise<AuthUser | null> {
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      cachedAuthUser = null;
    } else {
      cachedAuthUser = data.session?.user ? mapSupabaseUser(data.session.user) : null;
    }
  } catch {
    cachedAuthUser = null;
  }

  if (!authSubscriptionStarted) {
    authSubscriptionStarted = true;
    supabase.auth.onAuthStateChange((_event, session) => {
      cachedAuthUser = session?.user ? mapSupabaseUser(session.user) : null;
    });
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
    return { ok: true, user: cachedAuthUser, isNewUser: false };
  } catch (error) {
    return { ok: false, error: authError(error, 'Could not sign you in.'), field: 'form' };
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
    return { ok: true, user: cachedAuthUser, isNewUser: false };
  } catch (error) {
    return { ok: false, error: authError(error, 'Could not save your profile.'), field: 'form' };
  }
}

export function signOutSession(): void {
  cachedAuthUser = null;
  void supabase.auth.signOut().catch(() => {
    // The local cached session is already cleared; a failed network sign-out
    // will be retried by the next page load.
  });
}
