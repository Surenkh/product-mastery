import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Compass,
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
} from '../state/authStore';
import { playPageFlip } from '../utils/soundEngine';

interface AuthViewProps {
  mode: AuthMode;
  theme: 'light' | 'dark';
  gateReason: AuthGateReason;
  onToggleTheme: () => void;
  onChangeMode: (mode: AuthMode) => void;
  onAuthSuccess: (user: AuthUser, isNewUser: boolean) => void;
  onBack: () => void;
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
  const [resetNotice, setResetNotice] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    setResetNotice(null);
  }, [mode]);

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

  async function handleForgotPassword() {
    if (submitting) return;
    setError(null);
    setResetNotice(null);
    setSubmitting(true);
    const res = await requestPasswordReset(email);
    setSubmitting(false);
    if (!res.ok) {
      setError({ message: res.error, field: res.field });
      return;
    }
    setResetNotice('If an account exists for that email, a password reset link is on its way.');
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
                ? 'Create your free account with email and password. No credit card required.'
                : 'Sign in to pick up right where you left off across all lessons and drills.'}
            </p>
          </div>

          {gateBannerCopy && (
            <div className="auth-gate-banner" role="status">
              <strong>{gateBannerCopy.title}:</strong> {gateBannerCopy.body}
            </div>
          )}

          {error && (
            <div className="auth-error" role="alert">
              {error.message}
            </div>
          )}
          {resetNotice && (
            <div className="auth-gate-banner" role="status">
              {resetNotice}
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

            {mode === 'signin' && (
              <p className="auth-forgot-row">
                <button
                  type="button"
                  className="landing-inline-link"
                  disabled={submitting}
                  onClick={handleForgotPassword}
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
