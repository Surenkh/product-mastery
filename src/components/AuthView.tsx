import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Compass,
  Eye,
  EyeOff,
  Moon,
  Plus,
  Sun,
  X,
} from 'lucide-react';
import { getPriceSummary, SUBSCRIPTION_TIERS } from '../data/subscriptions';
import type {
  AuthFieldKey,
  AuthGateReason,
  AuthMode,
  AuthUser,
  BillingCycle,
  GoogleProfilePayload,
} from '../types/auth';
import {
  listLocalGoogleAccounts,
  registerWithEmail,
  signInWithEmail,
  signInWithGoogle,
} from '../state/authStore';
import {
  isLiveGoogleSsoConfigured,
  renderLiveGoogleButton,
  SAMPLE_GOOGLE_ACCOUNTS,
} from '../utils/googleSso';
import { playPageFlip } from '../utils/soundEngine';
import { UserAvatar } from './UserAvatar';

interface AuthViewProps {
  mode: AuthMode;
  theme: 'light' | 'dark';
  gateReason: AuthGateReason;
  selectedPlan: 'course' | 'bundle' | null;
  selectedCycle: BillingCycle;
  hasGuestProgress: boolean;
  onToggleTheme: () => void;
  onChangeMode: (mode: AuthMode) => void;
  onAuthSuccess: (user: AuthUser, isNewUser: boolean, carryOverGuest: boolean) => void;
  onBack: () => void;
}

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export function AuthView({
  mode,
  theme,
  gateReason,
  selectedPlan,
  selectedCycle,
  hasGuestProgress,
  onToggleTheme,
  onChangeMode,
  onAuthSuccess,
  onBack,
}: AuthViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [carryOverGuest, setCarryOverGuest] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<{ message: string; field?: AuthFieldKey } | null>(null);

  // Local Google Account Chooser state (used automatically when VITE_GOOGLE_CLIENT_ID is unset)
  const [googleChooserOpen, setGoogleChooserOpen] = useState(false);
  const [customGoogleMode, setCustomGoogleMode] = useState(false);
  const [googleFirstName, setGoogleFirstName] = useState('');
  const [googleLastName, setGoogleLastName] = useState('');
  const [googleEmail, setGoogleEmail] = useState('');
  const [googleDialogError, setGoogleDialogError] = useState<string | null>(null);

  const liveGsi = isLiveGoogleSsoConfigured();
  const gsiContainerRef = useRef<HTMLDivElement>(null);
  const chooserDialogRef = useRef<HTMLDialogElement>(null);

  const googleAccounts: GoogleProfilePayload[] = (() => {
    const existing = listLocalGoogleAccounts();
    const seen = new Set(existing.map((a) => a.email));
    return [...existing, ...SAMPLE_GOOGLE_ACCOUNTS.filter((sample) => !seen.has(sample.email))];
  })();

  useEffect(() => {
    setError(null);
  }, [mode]);

  useEffect(() => {
    const dialog = chooserDialogRef.current;
    if (!dialog) return;
    if (googleChooserOpen && !dialog.open) {
      dialog.showModal();
    } else if (!googleChooserOpen && dialog.open) {
      dialog.close();
    }
  }, [googleChooserOpen]);

  useEffect(() => {
    if (!liveGsi || !gsiContainerRef.current) return;
    let active = true;
    renderLiveGoogleButton(
      gsiContainerRef.current,
      async (payload) => {
        if (!active) return;
        setSubmitting(true);
        const res = await signInWithGoogle(payload);
        setSubmitting(false);
        if (!res.ok) {
          setError({ message: res.error, field: res.field });
          return;
        }
        playPageFlip();
        onAuthSuccess(res.user, res.isNewUser, mode === 'signup' && carryOverGuest);
      },
      (msg) => {
        if (active) setError({ message: msg, field: 'form' });
      }
    ).catch((err: unknown) => {
      if (active) {
        setError({
          message: err instanceof Error ? err.message : 'Google Sign-In could not be loaded.',
          field: 'form',
        });
      }
    });
    return () => {
      active = false;
    };
  }, [liveGsi, mode, carryOverGuest, onAuthSuccess]);

  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);

    const res =
      mode === 'signup'
        ? await registerWithEmail({
            email,
            password,
            confirmPassword,
            plan: selectedPlan ?? 'free',
            billingCycle: selectedCycle,
          })
        : await signInWithEmail({ email, password });

    setSubmitting(false);
    if (!res.ok) {
      setError({ message: res.error, field: res.field });
      return;
    }

    playPageFlip();
    onAuthSuccess(res.user, res.isNewUser, mode === 'signup' && carryOverGuest);
  }

  async function handlePickGoogleProfile(payload: GoogleProfilePayload) {
    setSubmitting(true);
    setGoogleDialogError(null);
    const res = await signInWithGoogle(payload);
    setSubmitting(false);
    if (!res.ok) {
      setGoogleDialogError(res.error);
      return;
    }
    setGoogleChooserOpen(false);
    playPageFlip();
    onAuthSuccess(res.user, res.isNewUser, carryOverGuest);
  }

  async function handleCustomGoogleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const fName = googleFirstName.trim();
    const lName = googleLastName.trim();
    const gEmail = googleEmail.trim().toLowerCase();
    if (!fName || !lName || !gEmail.includes('@')) {
      setGoogleDialogError('Enter your name, surname, and a valid Google email.');
      return;
    }
    await handlePickGoogleProfile({
      sub: `google-local-${gEmail}`,
      email: gEmail,
      firstName: fName,
      lastName: lName,
      photoUrl: null,
    });
  }

  const selectedTierSpec = selectedPlan ? SUBSCRIPTION_TIERS[selectedPlan] : null;
  const selectedPriceSummary = selectedPlan ? getPriceSummary(selectedPlan, selectedCycle) : null;

  const gateBannerCopy =
    gateReason === 'lesson-gate'
      ? {
          title: 'Free Lesson 1.1 preview complete',
          body: 'Create a free account to unlock Lesson 1.2 and all 7 live lessons — your progress carries over automatically.',
        }
      : gateReason === 'arena-limit'
        ? {
            title: 'You finished the 5 free starter drills',
            body: 'Create a free account to unlock all 30 book-cited Quiz Arena drills and track your mastery.',
          }
        : gateReason === 'ai-pro-gate'
          ? {
              title: 'Unlock all 30 Visual AI Knowledge Hub courses',
              body: 'Create your account with Product Mastery Pro to unlock AI Courses 02–30, plus the full Product Course and Quiz Arena.',
            }
          : null;

  return (
    <div className="auth-shell">
      <a href="#auth-heading" className="skip-link">
        Skip to sign in form
      </a>

      {/* Slim Distraction-Free Top Bar */}
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <button
            type="button"
            className="brand-mark"
            onClick={() => {
              playPageFlip();
              onBack();
            }}
          >
            <span className="brand-emblem" aria-hidden="true">
              <Compass size={17} />
            </span>
            <span className="brand-text-stack">
              <span className="brand-title">Product Mastery</span>
              <span className="brand-sub">BIG FAT PRODUCT NOTES</span>
            </span>
          </button>

          <div className="landing-nav-actions">
            <button
              type="button"
              className="theme-toggle-btn"
              aria-label={theme === 'dark' ? 'Switch to light notebook desk' : 'Switch to dark night desk'}
              title={theme === 'dark' ? 'Switch to light notebook desk' : 'Switch to dark night desk'}
              onClick={onToggleTheme}
            >
              {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            </button>

            <button
              type="button"
              className="nav-signin-btn"
              onClick={() => {
                playPageFlip();
                onBack();
              }}
            >
              <ArrowLeft size={14} aria-hidden="true" style={{ marginRight: 5 }} />
              <span>Back</span>
            </button>
          </div>
        </div>
      </header>

      <main className="auth-main">
        <section className="auth-card" aria-labelledby="auth-heading">
          {/* Sign Up / Sign In Segmented Switch */}
          <div className="auth-mode-tabs" role="tablist" aria-label="Account access mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              data-active={mode === 'signup' ? 'true' : undefined}
              className="auth-mode-tab"
              onClick={() => {
                if (mode !== 'signup') {
                  playPageFlip();
                  onChangeMode('signup');
                }
              }}
            >
              Sign Up
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signin'}
              data-active={mode === 'signin' ? 'true' : undefined}
              className="auth-mode-tab"
              onClick={() => {
                if (mode !== 'signin') {
                  playPageFlip();
                  onChangeMode('signin');
                }
              }}
            >
              Sign In
            </button>
          </div>

          <div className="auth-head">
            <h1 id="auth-heading">
              {mode === 'signup' ? 'Create Your Free Account' : 'Welcome Back'}
            </h1>
            <p className="auth-sub">
              {mode === 'signup'
                ? 'Just your email and password (or Google SSO) — no personal details or two-factor hassle.'
                : 'Sign in to pick up right where you left off across all lessons and drills.'}
            </p>
          </div>

          {gateBannerCopy && (
            <div className="auth-gate-banner" role="status">
              <strong>{gateBannerCopy.title}:</strong> {gateBannerCopy.body}
            </div>
          )}

          {selectedTierSpec && selectedPriceSummary && (
            <div className="auth-offer-pill">
              <strong>{selectedTierSpec.name}:</strong>{' '}
              <span className="tabular-nums">
                {selectedPriceSummary.strikethroughMonthly && (
                  <>
                    <s>{selectedPriceSummary.strikethroughMonthly}</s>{' '}
                  </>
                )}
                {selectedPriceSummary.monthlyDisplay}/mo
              </span>{' '}
              ({selectedPriceSummary.savingsBadge ? `${selectedPriceSummary.savingsBadge} · ` : ''}
              {selectedCycle === 'yearly' ? 'Annual +20% Off' : 'Monthly Launch Rate'})
            </div>
          )}

          {/* Google SSO Single-Sign-On Button */}
          {liveGsi ? (
            <div ref={gsiContainerRef} className="auth-live-gsi" />
          ) : (
            <button
              type="button"
              className="auth-google-btn"
              disabled={submitting}
              onClick={() => {
                playPageFlip();
                setCustomGoogleMode(false);
                setGoogleDialogError(null);
                setGoogleChooserOpen(true);
              }}
            >
              <GoogleMark />
              <span>Continue with Google</span>
            </button>
          )}

          <div className="auth-divider" aria-hidden="true">
            <span>or with email</span>
          </div>

          {error && (
            <div className="auth-error" role="alert">
              {error.message}
            </div>
          )}

          <form className="auth-form" onSubmit={handleEmailSubmit} noValidate>
            <div className="notebook-field">
              <label htmlFor="auth-email">Email</label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                className="notebook-input"
                aria-invalid={error?.field === 'email'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
              />
            </div>

            <div className="notebook-field">
              <label htmlFor="auth-password">Password</label>
              <div className="notebook-password-wrap">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  className="notebook-input notebook-input-password"
                  aria-invalid={error?.field === 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === 'signup' ? 'At least 6 characters' : 'Your password'}
                  required
                />
                <button
                  type="button"
                  className="notebook-eye-btn"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                </button>
              </div>
            </div>

            {mode === 'signup' && (
              <div className="notebook-field">
                <label htmlFor="auth-confirm-password">Confirm Password</label>
                <div className="notebook-password-wrap">
                  <input
                    id="auth-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    className="notebook-input notebook-input-password"
                    aria-invalid={error?.field === 'confirmPassword'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    required
                  />
                  <button
                    type="button"
                    className="notebook-eye-btn"
                    aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                    onClick={() => setShowConfirmPassword((v) => !v)}
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={16} aria-hidden="true" />
                    ) : (
                      <Eye size={16} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {mode === 'signup' && hasGuestProgress && (
              <label className="auth-guest-carry">
                <input
                  type="checkbox"
                  checked={carryOverGuest}
                  onChange={(e) => setCarryOverGuest(e.target.checked)}
                />
                <span>Save my current browser lesson &amp; quiz progress into this account</span>
              </label>
            )}

            <button
              type="submit"
              className="btn-primary auth-submit-btn"
              disabled={submitting}
            >
              <span>
                {submitting
                  ? 'Please wait…'
                  : mode === 'signup'
                    ? 'Create Free Account'
                    : 'Sign In'}
              </span>
            </button>
          </form>

          <p className="auth-switch-note">
            {mode === 'signup' ? (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  className="landing-inline-link"
                  onClick={() => onChangeMode('signin')}
                >
                  Sign in
                </button>
              </>
            ) : (
              <>
                New to Product Mastery?{' '}
                <button
                  type="button"
                  className="landing-inline-link"
                  onClick={() => onChangeMode('signup')}
                >
                  Create a free account
                </button>
              </>
            )}
          </p>
        </section>
      </main>

      {/* Clean Dev Google Account Chooser Dialog (active when VITE_GOOGLE_CLIENT_ID is unset) */}
      <dialog
        ref={chooserDialogRef}
        className="google-chooser-dialog"
        aria-labelledby="google-chooser-title"
        onCancel={(e) => {
          e.preventDefault();
          setGoogleChooserOpen(false);
        }}
        onClick={(e) => {
          if (e.target === chooserDialogRef.current) {
            setGoogleChooserOpen(false);
          }
        }}
      >
        <div className="google-chooser-card">
          <div className="google-chooser-head">
            <div className="google-chooser-brand">
              <GoogleMark />
              <h2 id="google-chooser-title">Choose a Google Account</h2>
            </div>
            <button
              type="button"
              className="icon-action-btn"
              aria-label="Close Google sign-in dialog"
              onClick={() => setGoogleChooserOpen(false)}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <p className="google-chooser-sub">
            Sign in to Product Mastery with one click. Progress stays isolated per account.
          </p>

          {googleDialogError && (
            <div className="auth-error" role="alert">
              {googleDialogError}
            </div>
          )}

          {!customGoogleMode ? (
            <div className="google-chooser-list">
              {googleAccounts.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  className="google-account-row"
                  disabled={submitting}
                  onClick={() => handlePickGoogleProfile(acc)}
                >
                  <UserAvatar
                    firstName={acc.firstName}
                    lastName={acc.lastName}
                    email={acc.email}
                    photoUrl={acc.photoUrl}
                    size="md"
                  />
                  <span className="google-account-meta">
                    <strong>
                      {acc.firstName} {acc.lastName}
                    </strong>
                    <span>{acc.email}</span>
                  </span>
                </button>
              ))}

              <button
                type="button"
                className="google-account-row google-account-add"
                onClick={() => {
                  setGoogleDialogError(null);
                  setCustomGoogleMode(true);
                }}
              >
                <span className="google-add-icon" aria-hidden="true">
                  <Plus size={16} />
                </span>
                <span className="google-account-meta">
                  <strong>Use another Google account</strong>
                  <span>Enter any Gmail address for isolated local sign-in</span>
                </span>
              </button>
            </div>
          ) : (
            <form className="auth-form" onSubmit={handleCustomGoogleSubmit}>
              <div className="auth-name-grid">
                <div className="notebook-field">
                  <label htmlFor="g-first-name">First Name</label>
                  <input
                    id="g-first-name"
                    type="text"
                    className="notebook-input"
                    value={googleFirstName}
                    onChange={(e) => setGoogleFirstName(e.target.value)}
                    placeholder="Jordan"
                    required
                  />
                </div>
                <div className="notebook-field">
                  <label htmlFor="g-last-name">Last Name</label>
                  <input
                    id="g-last-name"
                    type="text"
                    className="notebook-input"
                    value={googleLastName}
                    onChange={(e) => setGoogleLastName(e.target.value)}
                    placeholder="Patel"
                    required
                  />
                </div>
              </div>
              <div className="notebook-field">
                <label htmlFor="g-email">Google Email</label>
                <input
                  id="g-email"
                  type="email"
                  className="notebook-input"
                  value={googleEmail}
                  onChange={(e) => setGoogleEmail(e.target.value)}
                  placeholder="jordan.patel@gmail.com"
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setCustomGoogleMode(false)}
                >
                  Back
                </button>
                <button type="submit" className="btn-primary" disabled={submitting}>
                  Continue
                </button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </div>
  );
}

export default AuthView;
