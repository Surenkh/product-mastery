import {
  formatCents,
  normalizeUserPlan,
  SUBSCRIPTION_TIERS,
  type BillingCycle,
  type UserPlan,
} from '../data/subscriptions';
import type {
  AuthResult,
  AuthUser,
  GoogleProfilePayload,
  PaymentRecord,
  RegisterEmailInput,
  SignInEmailInput,
  UpdateProfileInput,
} from '../types/auth';
import { pickAvatarColor } from '../utils/avatarImage';

export const AUTH_ACCOUNTS_KEY = 'pm_mastery_auth_accounts_v1';
export const AUTH_SESSION_KEY = 'pm_mastery_auth_session_v1';

interface StoredAccountRecord extends AuthUser {
  passwordHash?: string;
  passwordSalt?: string;
  googleSub?: string;
}

interface StoredSession {
  userId: string;
  signedInAt: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

async function hashSecret(password: string, salt: string): Promise<string> {
  const payload = `${salt}:${password}`;
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const bytes = new TextEncoder().encode(payload);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback for non-HTTPS LAN origins lacking crypto.subtle
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b1;
  for (let i = 0; i < payload.length; i += 1) {
    const code = payload.charCodeAt(i);
    h1 ^= code;
    h1 = Math.imul(h1, 0x01000193) >>> 0;
    h2 ^= code + i;
    h2 = Math.imul(h2, 0x85ebca6b) >>> 0;
  }
  return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`;
}

function readAccounts(): StoredAccountRecord[] {
  try {
    const raw = window.localStorage.getItem(AUTH_ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredAccountRecord[]) : [];
  } catch {
    return [];
  }
}

function writeAccounts(accounts: StoredAccountRecord[]): void {
  try {
    window.localStorage.setItem(AUTH_ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

function writeSession(userId: string | null): void {
  try {
    if (!userId) {
      window.localStorage.removeItem(AUTH_SESSION_KEY);
      return;
    }
    const session: StoredSession = {
      userId,
      signedInAt: new Date().toISOString(),
    };
    window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage errors
  }
}

function computeNextRenewalIso(plan: UserPlan, cycle: BillingCycle, fromMs = Date.now()): string | null {
  if (plan === 'free') return null;
  const days = cycle === 'yearly' ? 365 : 30;
  return new Date(fromMs + days * 24 * 60 * 60 * 1000).toISOString();
}

function sanitizeUser(record: StoredAccountRecord): AuthUser {
  const normalizedPlan = normalizeUserPlan(record.plan);
  const normalizedCycle: BillingCycle = record.billingCycle === 'yearly' ? 'yearly' : 'monthly';
  return {
    id: record.id,
    firstName: (record.firstName ?? '').trim(),
    lastName: (record.lastName ?? '').trim(),
    email: record.email,
    photoUrl: record.photoUrl ?? null,
    avatarColor: record.avatarColor ?? pickAvatarColor(record.email),
    provider: record.provider,
    plan: normalizedPlan,
    billingCycle: normalizedCycle,
    renewalDate: normalizedPlan === 'free' ? null : record.renewalDate ?? null,
    payments: Array.isArray(record.payments) ? record.payments : [],
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
    lastSignInAt: record.lastSignInAt,
  };
}

function createInitialPlanPayment(
  now: string,
  plan: UserPlan,
  cycle: BillingCycle
): PaymentRecord[] {
  const tier = SUBSCRIPTION_TIERS[plan];
  if (plan === 'free') {
    return [
      {
        id: generateId('pay'),
        date: now,
        description: 'Starter Free Plan (Open Beta Unlocked)',
        plan: 'free',
        billingCycle: 'monthly',
        amountCents: 0,
        currency: 'USD',
        status: 'free-tier',
      },
    ];
  }
  const amountCents = cycle === 'yearly' ? tier.yearlyTotalCents : tier.monthlyCents;
  const cycleLabel = cycle === 'yearly' ? 'Annual · Save 20%' : 'Monthly';
  return [
    {
      id: generateId('pay'),
      date: now,
      description: `${tier.name} (${cycleLabel} — Open Beta Simulated)`,
      plan,
      billingCycle: cycle,
      amountCents,
      currency: 'USD',
      status: 'active',
    },
  ];
}

export function loadCurrentSessionUser(): AuthUser | null {
  try {
    const rawSession = window.localStorage.getItem(AUTH_SESSION_KEY);
    if (!rawSession) return null;
    const session = JSON.parse(rawSession) as Partial<StoredSession>;
    if (!session.userId) return null;
    const match = readAccounts().find((acc) => acc.id === session.userId);
    if (!match) {
      writeSession(null);
      return null;
    }
    return sanitizeUser(match);
  } catch {
    return null;
  }
}

export function listLocalGoogleAccounts(): GoogleProfilePayload[] {
  return readAccounts()
    .filter((acc) => acc.provider === 'google' || Boolean(acc.googleSub))
    .map((acc) => ({
      sub: acc.googleSub || `google-${acc.id}`,
      email: acc.email,
      firstName: acc.firstName,
      lastName: acc.lastName,
      photoUrl: acc.photoUrl ?? null,
    }));
}

export async function registerWithEmail(input: RegisterEmailInput): Promise<AuthResult> {
  const email = normalizeEmail(input.email);
  const password = input.password;
  const confirmPassword = input.confirmPassword;

  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.', field: 'email' };
  }
  if (password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters.', field: 'password' };
  }
  if (password !== confirmPassword) {
    return { ok: false, error: 'Passwords do not match. Re-enter both fields.', field: 'confirmPassword' };
  }

  const accounts = readAccounts();
  if (accounts.some((acc) => acc.email === email)) {
    return {
      ok: false,
      error: 'An account with this email already exists. Sign in instead.',
      field: 'email',
    };
  }

  const now = new Date().toISOString();
  const initialPlan: UserPlan = normalizeUserPlan(input.plan);
  const initialCycle: BillingCycle = input.billingCycle === 'yearly' ? 'yearly' : 'monthly';
  const salt = generateId('salt');
  const passwordHash = await hashSecret(password, salt);

  const newRecord: StoredAccountRecord = {
    id: generateId('usr'),
    firstName: '',
    lastName: '',
    email,
    photoUrl: null,
    avatarColor: pickAvatarColor(email),
    provider: 'email',
    plan: initialPlan,
    billingCycle: initialCycle,
    renewalDate: computeNextRenewalIso(initialPlan, initialCycle),
    payments: createInitialPlanPayment(now, initialPlan, initialCycle),
    createdAt: now,
    updatedAt: now,
    lastSignInAt: now,
    passwordSalt: salt,
    passwordHash,
  };

  writeAccounts([...accounts, newRecord]);
  writeSession(newRecord.id);

  return { ok: true, user: sanitizeUser(newRecord), isNewUser: true };
}

export async function signInWithEmail(input: SignInEmailInput): Promise<AuthResult> {
  const email = normalizeEmail(input.email);
  const password = input.password;

  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.', field: 'email' };
  }
  if (!password) {
    return { ok: false, error: 'Please enter your password.', field: 'password' };
  }

  const accounts = readAccounts();
  const idx = accounts.findIndex((acc) => acc.email === email);
  if (idx < 0) {
    return { ok: false, error: 'No account found with this email.', field: 'email' };
  }

  const record = accounts[idx];
  if (!record.passwordHash || !record.passwordSalt) {
    return {
      ok: false,
      error: 'This account uses Google Sign-In. Click "Continue with Google" above.',
      field: 'form',
    };
  }

  const attemptHash = await hashSecret(password, record.passwordSalt);
  if (attemptHash !== record.passwordHash) {
    return { ok: false, error: 'Incorrect password. Please try again.', field: 'password' };
  }

  const now = new Date().toISOString();
  const updated: StoredAccountRecord = {
    ...record,
    lastSignInAt: now,
  };
  accounts[idx] = updated;
  writeAccounts(accounts);
  writeSession(updated.id);

  return { ok: true, user: sanitizeUser(updated), isNewUser: false };
}

export async function signInWithGoogle(payload: GoogleProfilePayload): Promise<AuthResult> {
  const email = normalizeEmail(payload.email);
  const firstName = payload.firstName.trim() || email.split('@')[0];
  const lastName = payload.lastName.trim() || 'Learner';
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: 'Google account has an invalid email.', field: 'form' };
  }

  const accounts = readAccounts();
  const now = new Date().toISOString();
  const existingIdx = accounts.findIndex(
    (acc) => (payload.sub && acc.googleSub === payload.sub) || acc.email === email
  );

  if (existingIdx >= 0) {
    const existing = accounts[existingIdx];
    const updated: StoredAccountRecord = {
      ...existing,
      googleSub: payload.sub || existing.googleSub,
      photoUrl: existing.photoUrl || payload.photoUrl || null,
      lastSignInAt: now,
    };
    accounts[existingIdx] = updated;
    writeAccounts(accounts);
    writeSession(updated.id);
    return { ok: true, user: sanitizeUser(updated), isNewUser: false };
  }

  const newRecord: StoredAccountRecord = {
    id: generateId('usr'),
    firstName,
    lastName,
    email,
    photoUrl: payload.photoUrl ?? null,
    avatarColor: pickAvatarColor(email),
    provider: 'google',
    googleSub: payload.sub,
    plan: 'free',
    billingCycle: 'monthly',
    renewalDate: null,
    payments: createInitialPlanPayment(now, 'free', 'monthly'),
    createdAt: now,
    updatedAt: now,
    lastSignInAt: now,
  };

  writeAccounts([...accounts, newRecord]);
  writeSession(newRecord.id);

  return { ok: true, user: sanitizeUser(newRecord), isNewUser: true };
}

export async function updateProfile(
  userId: string,
  input: UpdateProfileInput
): Promise<AuthResult> {
  const firstName = input.firstName.trim();
  const lastName = input.lastName.trim();

  const accounts = readAccounts();
  const idx = accounts.findIndex((acc) => acc.id === userId);
  if (idx < 0) {
    return { ok: false, error: 'Session expired. Please sign in again.', field: 'form' };
  }

  const updated: StoredAccountRecord = {
    ...accounts[idx],
    firstName,
    lastName,
    photoUrl: input.photoUrl,
    avatarColor: input.avatarColor ?? accounts[idx].avatarColor,
    updatedAt: new Date().toISOString(),
  };

  accounts[idx] = updated;
  writeAccounts(accounts);

  return { ok: true, user: sanitizeUser(updated), isNewUser: false };
}

export function updateSubscription(
  userId: string,
  nextPlan: UserPlan,
  nextCycle: BillingCycle
): AuthResult {
  const accounts = readAccounts();
  const idx = accounts.findIndex((acc) => acc.id === userId);
  if (idx < 0) {
    return { ok: false, error: 'Session expired. Please sign in again.', field: 'form' };
  }

  const current = accounts[idx];
  const currentPlan = normalizeUserPlan(current.plan);
  const currentCycle: BillingCycle = current.billingCycle === 'yearly' ? 'yearly' : 'monthly';
  const normalizedNextCycle: BillingCycle = nextPlan === 'free' ? 'monthly' : nextCycle;

  if (currentPlan === nextPlan && currentCycle === normalizedNextCycle) {
    return { ok: true, user: sanitizeUser(current), isNewUser: false };
  }

  const now = new Date().toISOString();
  const prevRank = SUBSCRIPTION_TIERS[currentPlan].rank;
  const nextRank = SUBSCRIPTION_TIERS[nextPlan].rank;
  const nextTier = SUBSCRIPTION_TIERS[nextPlan];

  let actionLabel = 'Updated subscription';
  let status: PaymentRecord['status'] = 'active';
  if (nextPlan === 'free') {
    actionLabel = `Downgraded to ${nextTier.name}`;
    status = 'downgraded';
  } else if (nextRank > prevRank) {
    actionLabel = `Upgraded to ${nextTier.name}`;
    status = 'upgraded';
  } else if (nextRank < prevRank) {
    actionLabel = `Downgraded to ${nextTier.name}`;
    status = 'downgraded';
  } else {
    actionLabel = `Switched ${nextTier.name} to ${
      normalizedNextCycle === 'yearly' ? 'Annual billing (20% off)' : 'Monthly billing'
    }`;
    status = 'active';
  }

  const amountCents =
    nextPlan === 'free'
      ? 0
      : normalizedNextCycle === 'yearly'
        ? nextTier.yearlyTotalCents
        : nextTier.monthlyCents;

  const cycleTag =
    nextPlan === 'free'
      ? 'Free Tier'
      : normalizedNextCycle === 'yearly'
        ? `Annual · ${formatCents(nextTier.yearlyMonthlyCents)}/mo`
        : 'Monthly';

  const newEntry: PaymentRecord = {
    id: generateId('pay'),
    date: now,
    description: `${actionLabel} (${cycleTag}) — Open Beta Simulated`,
    plan: nextPlan,
    billingCycle: normalizedNextCycle,
    amountCents,
    currency: 'USD',
    status,
  };

  const existingPayments = Array.isArray(current.payments) ? current.payments : [];
  const updated: StoredAccountRecord = {
    ...current,
    plan: nextPlan,
    billingCycle: normalizedNextCycle,
    renewalDate: computeNextRenewalIso(nextPlan, normalizedNextCycle),
    payments: [newEntry, ...existingPayments].slice(0, 12),
    updatedAt: now,
  };

  accounts[idx] = updated;
  writeAccounts(accounts);

  return { ok: true, user: sanitizeUser(updated), isNewUser: false };
}

export function signOutSession(): void {
  writeSession(null);
}
