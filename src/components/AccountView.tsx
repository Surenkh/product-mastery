import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  Download,
  LogOut,
  Shield,
  Trash2,
} from 'lucide-react';
import { MAX_MONTHLY_SHIELDS } from '../data/gamification';
import type { AuthUser, BillingCycle } from '../types/auth';
import type { CourseProgressState } from '../types/course';
import { updateProfile } from '../state/authStore';
import { clearProgress } from '../state/progressStore';
import {
  deleteMyAccount,
  fetchProfile,
  fetchSubscription,
  fetchSubscriptionManagementLinks,
  type SubscriptionManagementLinks,
  type SubscriptionRow,
} from '../lib/cloudData';
import { compressAvatarFile } from '../utils/avatarImage';
import { trackValueEvent } from '../lib/analytics';
import {
  FOUNDING_BETA_BADGE,
  FOUNDING_BETA_COPY,
  FOUNDING_BETA_END_LABEL,
  isFoundingBetaPass,
} from '../lib/foundingBeta';
import { useLocalNow } from '../utils/useLocalNow';
import {
  evaluateAchievements,
  getAvailableShields,
  getThisWeekActivity,
  getRankProgress,
  normalizeGamificationState,
  toLocalDateKey,
} from '../utils/gamificationEngine';
import { playEraserSwoosh, playHighlighterSwipe, playPageFlip } from '../utils/soundEngine';
import {
  AchievementBadgeSvg,
  AutoShieldSvg,
  LongestTrophySvg,
  RankCrestSvg,
  StreakFlameSvg,
  XpSparkSvg,
} from './graphics/AchievementBadgeSvg';
import { UserAvatar } from './UserAvatar';

interface AccountViewProps {
  user: AuthUser;
  progress: CourseProgressState;
  onUpdateUser: (updated: AuthUser) => void;
  onLogout: () => void;
  onBackToCourse: () => void;
  onOpenAllAchievements: () => void;
  onStartCheckout?: (cycle: BillingCycle) => void;
  subscription: SubscriptionRow | null;
}

export function AccountView({
  user,
  progress,
  onUpdateUser,
  onLogout,
  onBackToCourse,
  onOpenAllAchievements,
  onStartCheckout,
  subscription,
}: AccountViewProps) {
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [photoUrl, setPhotoUrl] = useState<string | null>(user.photoUrl);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [privacyBusy, setPrivacyBusy] = useState(false);
  const [privacyError, setPrivacyError] = useState<string | null>(null);
  const [privacyMessage, setPrivacyMessage] = useState<string | null>(null);
  const [managementLinks, setManagementLinks] =
    useState<SubscriptionManagementLinks | null>(null);
  const [managementError, setManagementError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const hasPaddleSubscription = Boolean(subscription?.paddle_subscription_id);

  useEffect(() => {
    setFirstName(user.firstName);
    setLastName(user.lastName);
    setPhotoUrl(user.photoUrl);
    setError(null);
  }, [user]);

  useEffect(() => {
    if (user.plan !== 'bundle' || !hasPaddleSubscription) {
      setManagementLinks(null);
      setManagementError(null);
      return;
    }

    let cancelled = false;
    const stored: SubscriptionManagementLinks | null = subscription
      ? {
          update_payment_method: subscription.update_payment_method_url ?? null,
          cancel: subscription.cancel_url ?? null,
        }
      : null;
    const hasStoredLinks = Boolean(
      stored?.update_payment_method || stored?.cancel
    );
    if (stored && hasStoredLinks) setManagementLinks(stored);
    setManagementError(null);

    void fetchSubscriptionManagementLinks().then((result) => {
      if (cancelled) return;
      if (result.data && (result.data.update_payment_method || result.data.cancel)) {
        setManagementLinks(result.data);
        setManagementError(null);
      } else if (!hasStoredLinks) {
        setManagementError(
          result.error ?? 'Subscription management links are not available yet.'
        );
      }
    });

    return () => {
      cancelled = true;
    };
  }, [
    user.id,
    user.plan,
    hasPaddleSubscription,
    subscription?.update_payment_method_url,
    subscription?.cancel_url,
  ]);

  const isDirty =
    firstName.trim() !== user.firstName ||
    lastName.trim() !== user.lastName ||
    photoUrl !== user.photoUrl;

  async function handlePhotoSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError(null);
    setSavedNotice(false);
    try {
      const compressed = await compressAvatarFile(file);
      playPageFlip();
      setPhotoUrl(compressed);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not process image.');
    }
  }

  function handleRemovePhoto() {
    playEraserSwoosh();
    setPhotoUrl(null);
    setSavedNotice(false);
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return;
    setError(null);
    setSavedNotice(false);
    setSaving(true);

    const res = await updateProfile(user.id, {
      firstName,
      lastName,
      photoUrl,
      avatarColor: user.avatarColor,
    });

    setSaving(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }

    playHighlighterSwipe();
    onUpdateUser(res.user);
    setSavedNotice(true);
  }

  async function handleExportData() {
    setPrivacyError(null);
    setPrivacyMessage(null);
    setPrivacyBusy(true);
    try {
      const [subscription, profile] = await Promise.all([
        fetchSubscription(user.id),
        fetchProfile(user.id),
      ]);
      const payload = {
        exported_at: new Date().toISOString(),
        account: {
          id: user.id,
          first_name: user.firstName,
          last_name: user.lastName,
          email: user.email,
          created_at: user.createdAt,
          plan: user.plan,
        },
        subscription: subscription.data
          ? {
              status: subscription.data.status,
              billing_cycle: subscription.data.billing_cycle,
              current_period_end: subscription.data.current_period_end,
              cancel_at_period_end: subscription.data.cancel_at_period_end,
              price_id: subscription.data.price_id,
            }
          : null,
        profile: profile.data
          ? {
              display_name: profile.data.display_name,
              onboarding_goal: profile.data.onboarding_goal,
              created_at: profile.data.created_at,
              updated_at: profile.data.updated_at,
            }
          : null,
        progress,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `product-mastery-export-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      setPrivacyMessage('Your data export has been downloaded.');
    } catch (exportError) {
      setPrivacyError(
        exportError instanceof Error ? exportError.message : 'Could not export your data.'
      );
    } finally {
      setPrivacyBusy(false);
    }
  }

  async function handleDeleteAccount() {
    setPrivacyError(null);
    setPrivacyMessage(null);
    const confirmed = window.confirm(
      isFoundingBetaPass(subscription)
        ? 'Delete your Product Mastery account and cloud progress? This cannot be undone. Your Founding Beta access ends immediately.'
        : 'Delete your Product Mastery account and cloud progress? This cannot be undone. If you have an active Pro subscription, cancel it in the Paddle customer portal first.'
    );
    if (!confirmed) return;
    setPrivacyBusy(true);
    const result = await deleteMyAccount();
    setPrivacyBusy(false);
    if (!result.ok) {
      setPrivacyError(result.error ?? 'Could not delete your account.');
      return;
    }
    clearProgress(user.id);
    onLogout();
  }

  const now = useLocalNow();
  const gamification = normalizeGamificationState(progress.gamification, now);
  const rank = getRankProgress(gamification.xp);
  const shieldsLeft = getAvailableShields(gamification.streak, now);
  const activeToday = gamification.streak.activeDates.includes(toLocalDateKey(now));
  const weekDays = getThisWeekActivity(gamification.streak, now);
  const subscriptionStatus = (subscription?.status ?? '').toLowerCase();
  const isFoundingBeta = user.plan === 'bundle' && isFoundingBetaPass(subscription, now);
  const cancellationScheduled =
    user.plan === 'bundle' &&
    (subscriptionStatus === 'canceled' ||
      subscriptionStatus === 'cancelled' ||
      Boolean(subscription?.cancel_at_period_end));
  const periodEndIso = user.renewalDate ?? subscription?.current_period_end ?? null;
  const periodEndFormatted =
    periodEndIso && !Number.isNaN(Date.parse(periodEndIso))
      ? new Date(periodEndIso).toLocaleDateString(undefined, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        })
      : null;
  const periodEndLabel =
    subscriptionStatus === 'trialing'
      ? 'Trial ends'
      : cancellationScheduled
        ? 'Access ends'
        : 'Renews';
  const allAchievements = evaluateAchievements(progress, now);
  const unlockedBadges = allAchievements.filter((a) => a.unlocked);
  const lockedByProgress = allAchievements
    .filter((a) => !a.unlocked)
    .sort((a, b) => b.pct - a.pct);
  const previewBadges = [...unlockedBadges.slice(0, 4), ...lockedByProgress].slice(0, 4);

  return (
    <div className="account-container">
      {/* Header Row */}
      <header className="account-header">
        <div>
          <h1 id="main-heading" tabIndex={-1}>
            Your Account
          </h1>
          <p className="account-lead">
            Manage your profile, streaks, and badges.
          </p>
        </div>

        <div className="account-header-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              playPageFlip();
              onBackToCourse();
            }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Course</span>
          </button>

          <button
            type="button"
            className="btn-logout"
            onClick={() => {
              playPageFlip();
              onLogout();
            }}
          >
            <LogOut size={15} aria-hidden="true" />
            <span>Log Out</span>
          </button>
        </div>
      </header>

      {/* 0. Plan Section (server-derived entitlement) */}
      <section className="account-card" aria-labelledby="account-plan-heading">
        <div className="account-card-head">
          <h2 id="account-plan-heading">Plan</h2>
          <span className="account-plan-pill" data-plan={user.plan}>
            {isFoundingBeta
              ? FOUNDING_BETA_BADGE
              : user.plan === 'bundle'
                ? 'Product Mastery Pro'
                : 'Starter (Free)'}
          </span>
        </div>
        {user.plan === 'bundle' ? (
          isFoundingBeta ? (
            <>
              <div className="account-plan-details">
                <div>
                  <span>Plan</span>
                  <strong>Product Mastery Pro</strong>
                </div>
                <div>
                  <span>Access</span>
                  <strong>Founding Beta</strong>
                </div>
                <div>
                  <span>Beta ends</span>
                  <strong>{FOUNDING_BETA_END_LABEL}</strong>
                </div>
              </div>
              <p className="account-lead">{FOUNDING_BETA_COPY}</p>
            </>
          ) : (
            <>
              <div className="account-plan-details">
                <div>
                  <span>Plan</span>
                  <strong>Product Mastery Pro</strong>
                </div>
                <div>
                  <span>Billing cycle</span>
                  <strong>{user.billingCycle === 'yearly' ? 'Yearly' : 'Monthly'}</strong>
                </div>
                <div>
                  <span>{periodEndLabel}</span>
                  <strong>{periodEndFormatted ?? '—'}</strong>
                </div>
              </div>
              {cancellationScheduled && periodEndFormatted ? (
                <p className="account-plan-note">
                  Your subscription is set to cancel. Pro access remains active until{' '}
                  {periodEndFormatted}.
                </p>
              ) : null}
              <p className="account-lead">
                All live Product Course lessons, all 30 visual AI courses, and all Arena drills are
                available.
              </p>
              {hasPaddleSubscription ? (
                <>
                  <div className="account-plan-links">
                    {managementLinks?.cancel ? (
                      <a
                        className="btn-primary"
                        href={managementLinks.cancel}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackValueEvent('manage_subscription_click', { action: 'cancel' })
                        }
                      >
                        Manage / Cancel Subscription
                      </a>
                    ) : null}
                    {managementLinks?.update_payment_method ? (
                      <a
                        className="btn-secondary"
                        href={managementLinks.update_payment_method}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackValueEvent('manage_subscription_click', {
                            action: 'update_payment',
                          })
                        }
                      >
                        Update Payment Method
                      </a>
                    ) : null}
                  </div>
                  {!managementLinks && !managementError ? (
                    <p className="account-plan-note">Loading subscription management links…</p>
                  ) : null}
                  {!managementLinks && managementError ? (
                    <p className="account-plan-note" role="status">
                      Subscription management links could not be loaded right now. Please try again
                      shortly or contact support@productmastery.app.
                    </p>
                  ) : null}
                </>
              ) : null}
            </>
          )
        ) : (
          <>
            <p className="account-lead">
              You are on Starter (Free): Pillar 1, AI Course 01, and 10 fixed Arena drills. Upgrade
              to Pro to unlock all three learning paths.
            </p>
            {onStartCheckout && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onStartCheckout('yearly')}
                >
                  Upgrade to Pro — Yearly
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => onStartCheckout('monthly')}
                >
                  Upgrade to Pro — Monthly
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* 1. Profile Section (Top of Account Page) */}
      <section className="account-card" aria-labelledby="account-profile-heading">
        <div className="account-card-head">
          <h2 id="account-profile-heading">Profile</h2>
        </div>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <form className="account-form" onSubmit={handleSaveProfile}>
          <div className="account-avatar-row">
            <UserAvatar
              firstName={firstName || user.firstName}
              lastName={lastName || user.lastName}
              email={user.email}
              photoUrl={photoUrl}
              avatarColor={user.avatarColor}
              size="lg"
            />

            <div className="account-avatar-controls">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="account-file-input"
                  tabIndex={-1}
                  aria-hidden="true"
                  onChange={handlePhotoSelected}
                />
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera size={14} aria-hidden="true" />
                  <span>{photoUrl ? 'Change photo' : 'Upload photo'}</span>
                </button>
                {photoUrl && (
                  <button
                    type="button"
                    className="btn-logout"
                    onClick={handleRemovePhoto}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
              <span className="account-hint">JPG, PNG, or WebP · automatically resized</span>
            </div>
          </div>

          <div className="account-fields-grid">
            <div className="notebook-field">
              <label htmlFor="acc-first-name">First Name (Optional)</label>
              <input
                id="acc-first-name"
                type="text"
                className="notebook-input"
                placeholder="Optional first name"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                  setSavedNotice(false);
                }}
              />
            </div>

            <div className="notebook-field">
              <label htmlFor="acc-last-name">Last Name (Optional)</label>
              <input
                id="acc-last-name"
                type="text"
                className="notebook-input"
                placeholder="Optional last name"
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value);
                  setSavedNotice(false);
                }}
              />
            </div>
          </div>

          <div className="notebook-field">
            <label>Account Email</label>
            <div className="account-email-badge">
              <span>{user.email}</span>
              <span className="account-provider-pill">
                {user.provider === 'google' ? 'Google SSO' : 'Email'}
              </span>
            </div>
          </div>

          <div className="account-save-row">
            {savedNotice ? (
              <span className="account-saved-pill" role="status">
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Changes saved</span>
              </span>
            ) : (
              <span />
            )}

            <button
              type="submit"
              className="btn-primary"
              disabled={!isDirty || saving}
            >
              <span>{saving ? 'Saving…' : 'Save Changes'}</span>
            </button>
          </div>
        </form>
      </section>

      {/* 2. Compact Streaks & Achievements Section */}
      <section className="account-card account-momentum-card" aria-labelledby="account-momentum-heading">
        <div className="account-momentum-banner">
          <div className="account-momentum-title-wrap">
            <RankCrestSvg level={rank.current.level} size={36} />
            <div>
              <h2 id="account-momentum-heading">Streaks &amp; Achievements</h2>
              <span className="account-momentum-rank-sub tabular-nums">
                Lv. {rank.current.level} · {rank.current.title}
                {rank.next ? ` · ${rank.xpRemaining.toLocaleString()} XP to ${rank.next.title}` : ' · Max Rank'}
              </span>
            </div>
          </div>
          <span className="account-xp-sticker tabular-nums">
            <XpSparkSvg size={13} />
            <span>{gamification.xp.toLocaleString()} XP</span>
          </span>
        </div>

        <div className="account-momentum-body">
          <div className="account-momentum-kpis tabular-nums">
            <div className="account-kpi-tile" data-accent="flame">
              <div className="account-kpi-top">
                <StreakFlameSvg active={activeToday} size={16} />
                <span>Streak</span>
              </div>
              <div className="account-kpi-val-row">
                <strong>
                  {gamification.streak.currentStreak}d
                </strong>
                <span className="account-kpi-sub">
                  {activeToday ? 'Today ✓' : 'Log today'}
                </span>
              </div>
            </div>

            <div className="account-kpi-tile" data-accent="trophy">
              <div className="account-kpi-top">
                <LongestTrophySvg active={gamification.streak.longestStreak > 0} size={16} />
                <span>Best</span>
              </div>
              <div className="account-kpi-val-row">
                <strong>{gamification.streak.longestStreak}d</strong>
                <span className="account-kpi-sub">All-time</span>
              </div>
            </div>

            <div className="account-kpi-tile" data-accent="shield">
              <div className="account-kpi-top">
                <div className="account-kpi-shields" aria-hidden="true">
                  {[0, 1].map((idx) => (
                    <AutoShieldSvg key={idx} filled={idx < shieldsLeft} size={13} />
                  ))}
                </div>
                <span>Shields</span>
              </div>
              <div className="account-kpi-val-row">
                <strong>
                  {shieldsLeft}/{MAX_MONTHLY_SHIELDS}
                </strong>
                <span className="account-kpi-sub">Auto/mo</span>
              </div>
            </div>

            <div className="account-kpi-tile" data-accent="xp">
              <div className="account-kpi-top">
                <XpSparkSvg size={14} />
                <span>Rank</span>
              </div>
              <div className="account-kpi-val-row">
                <strong>{rank.pct}%</strong>
                <div className="account-kpi-bar" aria-hidden="true">
                  <div className="account-kpi-bar-fill" style={{ width: `${Math.max(8, rank.pct)}%` }} />
                </div>
              </div>
            </div>
          </div>

          <div className="account-week-row" aria-label="This week learning activity, Sunday to Saturday">
            <span className="account-week-label">This week</span>
            <div className="account-week-pills">
              {weekDays.map((day) => (
                <span
                  key={day.dateKey}
                  className="account-week-pill"
                  data-status={day.status}
                  data-today={day.isToday ? 'true' : undefined}
                  data-future={day.isFuture ? 'true' : undefined}
                  title={`${day.dateKey}: ${
                    day.isFuture ? 'upcoming' : day.isToday ? 'today' : day.status
                  }`}
                >
                  <span>{day.weekdayShort}</span>
                  {day.status === 'active' ? (
                    <CheckCircle2 size={10} aria-hidden="true" />
                  ) : day.status === 'shielded' ? (
                    <Shield size={10} aria-hidden="true" />
                  ) : null}
                </span>
              ))}
            </div>
          </div>

          <div className="account-achievements-sub">
            <div className="account-achievements-subhead">
              <span className="account-achievements-title tabular-nums">
                Badges · {unlockedBadges.length} / {allAchievements.length} unlocked
              </span>
              <button
                type="button"
                className="btn-secondary account-view-all-btn"
                onClick={() => {
                  playPageFlip();
                  onOpenAllAchievements();
                }}
              >
                <span>View all ({allAchievements.length})</span>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
            </div>

            <div className="account-achievements-preview">
              {previewBadges.map((badge, idx) => (
                <button
                  key={badge.definition.id}
                  type="button"
                  className="account-badge-mini stagger-item"
                  style={{ '--stagger-i': idx } as React.CSSProperties}
                  data-unlocked={badge.unlocked ? 'true' : 'false'}
                  data-slot={idx}
                  onClick={() => {
                    playPageFlip();
                    onOpenAllAchievements();
                  }}
                >
                  <AchievementBadgeSvg
                    art={badge.definition.id}
                    unlocked={badge.unlocked}
                    size={36}
                  />
                  <span className="account-badge-mini-meta">
                    <span className="account-badge-mini-top">
                      <strong>{badge.definition.title}</strong>
                      <span className="account-badge-mini-count tabular-nums">
                        {badge.unlocked ? '✓' : `${badge.current}/${badge.target}`}
                      </span>
                    </span>
                    <span className="account-badge-mini-bar" aria-hidden="true">
                      <span
                        className="account-badge-mini-bar-fill"
                        data-complete={badge.unlocked ? 'true' : 'false'}
                        style={{ width: `${badge.unlocked ? 100 : Math.max(badge.pct, badge.current > 0 ? 12 : 0)}%` }}
                      />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>


      <section className="account-card" aria-labelledby="account-privacy-heading">
        <div className="account-card-head">
          <h2 id="account-privacy-heading">Data &amp; privacy</h2>
        </div>
        <p className="account-lead">
          {isFoundingBeta
            ? 'Download a JSON copy of your account and learning data, or permanently delete your account. Deletion also removes your progress and ends your Founding Beta access immediately.'
            : 'Download a JSON copy of your account and learning data, or permanently delete your account. Deletion also removes your progress; cancel any active Paddle subscription first.'}
        </p>
        {privacyError && (
          <div className="auth-error" role="alert">
            {privacyError}
          </div>
        )}
        {privacyMessage && (
          <div className="auth-gate-banner" role="status">
            {privacyMessage}
          </div>
        )}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="btn-secondary"
            disabled={privacyBusy}
            onClick={() => {
              void handleExportData();
            }}
          >
            <Download size={14} aria-hidden="true" />
            <span>Export my data (JSON)</span>
          </button>
          <button
            type="button"
            className="btn-logout"
            disabled={privacyBusy}
            onClick={() => {
              void handleDeleteAccount();
            }}
          >
            <Trash2 size={14} aria-hidden="true" />
            <span>Delete account</span>
          </button>
        </div>
      </section>

      {/* Bottom Calm Log Out Row */}
      <footer className="account-footer-bar">
        <span>
          Your progress is saved in this browser for {user.email}. ·{' '}
          <button
            type="button"
            className="account-cookie-settings"
            onClick={() => {
              const consentWindow = window as unknown as { pmOpenConsent?: () => void };
              consentWindow.pmOpenConsent?.();
            }}
          >
            Cookie settings
          </button>
        </span>
        <button
          type="button"
          className="btn-logout"
          onClick={() => {
            playPageFlip();
            onLogout();
          }}
        >
          <LogOut size={15} aria-hidden="true" />
          <span>Log Out</span>
        </button>
      </footer>
    </div>
  );
}

export default AccountView;
