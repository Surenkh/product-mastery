import { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { updatePassword } from '../state/authStore';
import { playPageFlip } from '../utils/soundEngine';

interface ResetPasswordViewProps {
  initialError?: string | null;
  onComplete: () => void;
  onRequestNewResetLink: () => void;
  onBackToSignIn: () => void;
}

export function ResetPasswordView({
  initialError,
  onComplete,
  onRequestNewResetLink,
  onBackToSignIn,
}: ResetPasswordViewProps) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(initialError ?? null);
  const [linkInvalid, setLinkInvalid] = useState(Boolean(initialError));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    const result = await updatePassword(password, confirmPassword);
    setSubmitting(false);
    if (!result.ok) {
      setError(result.error);
      const lower = result.error.toLowerCase();
      const isFieldValidation =
        lower.startsWith('password must') || lower.startsWith('passwords do not match');
      if (
        !isFieldValidation &&
        (lower.includes('session') ||
          lower.includes('expired') ||
          lower.includes('invalid') ||
          lower.includes('auth'))
      ) {
        setLinkInvalid(true);
      }
      return;
    }
    playPageFlip();
    onComplete();
  }

  return (
    <div className="auth-shell">
      <main className="auth-main">
        <section className="auth-card" aria-labelledby="reset-password-heading">
          <div className="auth-head">
            <h1 id="reset-password-heading">Set New Password</h1>
            <p className="auth-sub">
              Choose a password with at least 6 characters. You will stay signed in after saving
              it.
            </p>
          </div>

          {linkInvalid ? (
            <>
              <div className="auth-error" role="alert">
                {error ??
                  'This password reset link is invalid or has expired. Request a new reset link to continue.'}
              </div>
              <button
                type="button"
                className="btn-primary auth-submit-btn"
                onClick={onRequestNewResetLink}
              >
                Request a new reset link
              </button>
            </>
          ) : (
            <>
              {error && (
                <div className="auth-error" role="alert">
                  {error}
                </div>
              )}
              <form className="auth-form" onSubmit={handleSubmit} noValidate>
                <div className="notebook-field">
                  <label htmlFor="reset-password">New password</label>
                  <div className="notebook-password-wrap">
                    <input
                      id="reset-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      className="notebook-input notebook-input-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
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

                <div className="notebook-field">
                  <label htmlFor="reset-confirm-password">Confirm new password</label>
                  <div className="notebook-password-wrap">
                    <input
                      id="reset-confirm-password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      className="notebook-input notebook-input-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your new password"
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

                <button
                  type="submit"
                  className="btn-primary auth-submit-btn"
                  disabled={submitting}
                >
                  <Lock size={15} aria-hidden="true" />
                  <span>{submitting ? 'Updating…' : 'Update password'}</span>
                </button>
              </form>
            </>
          )}

          <p className="auth-switch-note">
            <button
              type="button"
              className="landing-inline-link"
              onClick={onBackToSignIn}
            >
              Back to sign in
            </button>
          </p>
        </section>
      </main>
    </div>
  );
}
