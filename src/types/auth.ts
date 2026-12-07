import type { BillingCycle, UserPlan } from '../data/subscriptions';

export type { BillingCycle, UserPlan } from '../data/subscriptions';
export type AuthMode = 'signin' | 'signup';
export type AuthProvider = 'email' | 'google';
export type AvatarColor = 'yellow' | 'sky' | 'lime' | 'gold' | 'blush' | 'purple';
export type AuthGateReason = 'lesson-gate' | 'arena-limit' | 'account-required' | 'ai-pro-gate' | null;

export interface PaymentRecord {
  id: string;
  date: string;
  description: string;
  plan: UserPlan;
  billingCycle?: BillingCycle;
  amountCents: number;
  currency: 'USD';
  status: 'active' | 'upgraded' | 'downgraded' | 'free-tier' | 'free-preview' | 'paid' | 'pending';
}

/** Public user profile stored in React state (never contains password credentials). */
export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  photoUrl: string | null;
  avatarColor: AvatarColor;
  provider: AuthProvider;
  plan: UserPlan;
  billingCycle: BillingCycle;
  renewalDate: string | null;
  payments: PaymentRecord[];
  createdAt: string;
  updatedAt: string;
  lastSignInAt: string;
}

export interface RegisterEmailInput {
  email: string;
  password: string;
  confirmPassword: string;
  plan?: UserPlan;
  billingCycle?: BillingCycle;
}

export interface SignInEmailInput {
  email: string;
  password: string;
}

export interface GoogleProfilePayload {
  sub: string;
  email: string;
  firstName: string;
  lastName: string;
  photoUrl?: string | null;
}

export interface UpdateProfileInput {
  firstName: string;
  lastName: string;
  photoUrl: string | null;
  avatarColor?: AvatarColor;
}

export type AuthFieldKey =
  | 'email'
  | 'password'
  | 'confirmPassword'
  | 'firstName'
  | 'lastName'
  | 'form';

export type AuthResult =
  | { ok: true; user: AuthUser; isNewUser: boolean }
  | { ok: false; error: string; field?: AuthFieldKey };
