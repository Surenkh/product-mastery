import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Moon,
  Sun,
} from 'lucide-react';
import type {
  AuthFieldKey,
  AuthGateReason,
  AuthMode,
  AuthUser,
} from '../types/auth';
import {
  registerWithEmail,
  requestPasswordReset,
  signInWithEmail,
  signInWithGoogle,
} from '../state/authStore';
import { playPageFlip } from '../utils/soundEngine';
import { trackValueEvent } from '../lib/analytics';
import { BrandEmblem } from './BrandEmblem';

interface AuthViewProps {
  mode: AuthMode;
  theme: 'light' | 'dark';
  gateReason: AuthGateReason;
  onToggleTheme: () => void;
  onChangeMode: (mode: AuthMode) => void;
  onAuthSuccess: (user: AuthUser, isNewUser: boolean) => void;
  onBack: () => void;
}

const GOOGLE_AUTH_ENABLED = import.meta.env.VITE_ENABLE_GOOGLE_AUTH !== 'false';

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        fill="#4285F4"
        d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.4c-.5 2.9-2.2 5.4-4.8 7.1l7.7 6c4.5-4.2 6.8-10.3 6.8-17.1z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.1 1.4-4.7 2.2-8.2 2.2-6.3 0-11.6-4.2-13.5-9.9l-8 6.2C6.5 42.6 14.6 48 24 48z"
      />
      <path
        fill="#FBBC05"
        d="M10.5 28.5c-.5-1.4-.8-2.9-.8-4.5s.3-3.1.8-4.5l-8-6.2C.9 16.5 0 20.1 0 24s.9 7.5 2.5 10.7l8-6.2z"
      />
      <path
        fill="#EA4335"
        d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.9 2.4 30.5 0 24 0 14.6 0 6.5 5.4 2.5 13.3l8 6.2C12.4 13.7 17.7 9.5 24 9.5z"
      />
    </svg>
  );
}

export function AuthView({
  mode,
  theme,
  gateReason,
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
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<{ message: string; field?: AuthFieldKey } | null>(null);
  const [forgotMode, setForgotMode] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const forgotRouteHandledRef = useRef(false);

  useEffect(() => {
    setError(null);
    setResetSent(false);
    if (mode !== 'signin') setForgotMode(false);
  }, [mode]);

  useEffect(() => {
    if (forgotRouteHandledRef.current) return;
    forgotRouteHandledRef.current = true;
    try {
      if (window.sessionStorage.getItem('pm_open_forgot_password') === '1') {
        window.sessionStorage.removeItem('pm_open_forgot_password');
        setForgotMode(true);
      }
    } catch {
      // Ignore storage access errors.
    }
  }, []);

  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    if (mode === 'signup') {
      trackValueEvent('sign_up_started', {
        method: 'email',
        entry_point: gateReason ?? 'direct',
      });
    }

    const res =
      mode === 'signup'
          ? await registerWithEmail({
            email,
            password,
            confirmPassword,
          })
        : await signInWithEmail({ email, password });

    setSubmitting(false);
    if (!res.ok) {
      setError({ message: res.error, field: res.field });
      return;
    }

    playPageFlip();
    onAuthSuccess(res.user, res.isNewUser);
  }

  async function handleForgotPasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    const res = await requestPasswordReset(email);
    setSubmitting(false);
    if (!res.ok) {
      setError({ message: res.error, field: res.field });
      return;
    }
    setResetSent(true);
  }

  function openForgotPassword() {
    if (submitting) return;
    setError(null);
    setResetSent(false);
    setForgotMode(true);
  }

  function backToSignInFromForgot() {
    if (submitting) return;
    setForgotMode(false);
    setResetSent(false);
    setError(null);
    if (mode !== 'signin') onChangeMode('signin');
  }

  async function handleGoogleSignIn() {
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    if (mode === 'signup') {
      trackValueEvent('sign_up_started', {
        method: 'google',
        entry_point: gateReason ?? 'direct',
      });
    }
    try {
      window.sessionStorage.setItem('pm_google_auth_pending', '1');
    } catch {
      // The redirect still works without the analytics hint.
    }
    const res = await signInWithGoogle();
    setSubmitting(false);
    if (!res.ok) {
      try {
        window.sessionStorage.removeItem('pm_google_auth_pending');
      } catch {
        // Ignore storage errors.
      }
      setError({ message: res.error, field: res.field ?? 'form' });
    }
  }

  const gateBannerCopy =
    gateReason === 'lesson-gate'
      ? {
          title: 'Lesson 1.1 is the free visitor preview',
          body: 'Create a free account to unlock Pillar 1 (Lessons 1.2–1.3 and the Pillar 1 capstone), AI Course 01, and 10 fixed Arena drills.',
        }
      : gateReason === 'arena-limit'
        ? {
            title: 'You finished the free starter drills',
            body: 'Create a free account to unlock your fixed set of 10 repeatable Arena drills and track your mastery.',
          }
        : gateReason === 'ai-pro-gate'
          ? {
              title: 'AI Course 01 is free; Courses 02–30 are Pro',
              body: 'Create a free account to start AI Course 01. Product Mastery Pro opens all 30 AI courses.',
            }
          : null;

  return (
    <div className="auth-shell">
      <a href="#auth-heading" className="skip-link">
        Skip to account form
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
            <BrandEmblem />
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
          {/* Try Free / Sign In Segmented Switch */}
          {!forgotMode && (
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
                Try Free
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
          )}

          <div className="auth-head">
            <h1 id="auth-heading">
              {forgotMode
                ? 'Reset Your Password'
                : mode === 'signup'
                  ? 'Create Your Free Account'
                  : 'Welcome Back'}
            </h1>
            <p className="auth-sub">
              {forgotMode
                ? 'Enter the email linked to your account and we will send you a secure reset link.'
                : mode === 'signup'
                  ? 'Create your free account with email and password. No credit card required.'
                  : 'Sign in to pick up right where you left off across all lessons and drills.'}
            </p>
          </div>

          {!forgotMode && gateBannerCopy && (
            <div className="auth-gate-banner" role="status">
              <strong>{gateBannerCopy.title}:</strong> {gateBannerCopy.body}
            </div>
          )}

          {error && (
            <div className="auth-error" role="alert">
              {error.message}
            </div>
          )}

          {forgotMode ? (
            resetSent ? (
              <div className="auth-gate-banner" role="status">
                <strong>Check your inbox.</strong> If an account exists for {email}, a password
                reset link is on its way. Check your inbox and spam folder.
              </div>
            ) : (
              <form className="auth-form" onSubmit={handleForgotPasswordSubmit} noValidate>
                <div className="notebook-field">
                  <label htmlFor="auth-reset-email">Email</label>
                  <input
                    id="auth-reset-email"
                    type="email"
                    autoComplete="email"
                    className="notebook-input"
                    aria-invalid={error?.field === 'email'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    required
                    autoFocus
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary auth-submit-btn"
                  disabled={submitting}
                >
                  <span>{submitting ? 'Sending…' : 'Send Reset Link'}</span>
                </button>
              </form>
            )
          ) : (
            <>
              {GOOGLE_AUTH_ENABLED && (
                <>
                  <button
                    type="button"
                    className="auth-google-btn"
                    disabled={submitting}
                    onClick={handleGoogleSignIn}
                  >
                    <GoogleMark />
                    <span>Continue with Google</span>
                  </button>
                  <div className="auth-divider" role="separator" aria-label="or">
                    <span>or continue with email</span>
                  </div>
                </>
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
                      {showPassword ? (
                        <EyeOff size={16} aria-hidden="true" />
                      ) : (
                        <Eye size={16} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {mode === 'signin' && (
                  <p className="auth-forgot-row">
                    <button
                      type="button"
                      className="landing-inline-link"
                      disabled={submitting}
                      onClick={openForgotPassword}
                    >
                      Forgot password?
                    </button>
                  </p>
                )}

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
                        aria-label={
                          showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                        }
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
            </>
          )}

          <p className="auth-switch-note">
            {forgotMode ? (
              <>
                Remembered your password?{' '}
                <button
                  type="button"
                  className="landing-inline-link"
                  disabled={submitting}
                  onClick={backToSignInFromForgot}
                >
                  Back to Sign In
                </button>
              </>
            ) : mode === 'signup' ? (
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

      <footer className="landing-site-footer">
        <div className="landing-site-footer-inner">
          <nav className="landing-site-footer-links" aria-label="Legal and contact">
            <a href="/terms.html">Terms of Service</a>
            <a href="/privacy.html">Privacy Policy</a>
            <a href="/refund.html">Refund Policy</a>
            <a href="/contact.html">Contact</a>
            <button
              type="button"
              className="landing-site-footer-button"
              onClick={() => {
                const consentWindow = window as unknown as { pmOpenConsent?: () => void };
                consentWindow.pmOpenConsent?.();
              }}
            >
              Cookie settings
            </button>
          </nav>
          <p>© 2026 Product Mastery · Operated by Suren Khachatryan, Individual, Yerevan, Republic of Armenia</p>
        </div>
      </footer>
    </div>
  );
}

export default AuthView;
