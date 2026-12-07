import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  CreditCard,
  LogOut,
  Shield,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { MAX_MONTHLY_SHIELDS } from '../data/gamification';
import {
  getOrCreateOfferDeadline,
  getPriceSummary,
  splitRemainingTime,
  SUBSCRIPTION_TIER_ORDER,
  SUBSCRIPTION_TIERS,
} from '../data/subscriptions';
import type { AuthUser, BillingCycle, UserPlan } from '../types/auth';
import type { CourseProgressState } from '../types/course';
import { updateProfile, updateSubscription } from '../state/authStore';
import { compressAvatarFile } from '../utils/avatarImage';
import {
  evaluateAchievements,
  getAvailableShields,
  getLast7DaysActivity,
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
}

function formatShortDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return iso.slice(0, 10);
  }
}

export function AccountView({
  user,
  progress,
  onUpdateUser,
  onLogout,
  onBackToCourse,
  onOpenAllAchievements,
}: AccountViewProps) {
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [photoUrl, setPhotoUrl] = useState<string | null>(user.photoUrl);
  const [selectedCycle, setSelectedCycle] = useState<BillingCycle>(user.billingCycle);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [planNotice, setPlanNotice] = useState<string | null>(null);
  const [historyExpanded, setHistoryExpanded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deadlineMs, setDeadlineMs] = useState<number>(() => getOrCreateOfferDeadline());
  const [msLeft, setMsLeft] = useState<number>(() => Math.max(0, deadlineMs - Date.now()));
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      const now = Date.now();
      let diff = deadlineMs - now;
      if (diff <= 0) {
        const refreshed = getOrCreateOfferDeadline();
        setDeadlineMs(refreshed);
        diff = refreshed - now;
      }
      setMsLeft(Math.max(0, diff));
    }, 1000);
    return () => window.clearInterval(id);
  }, [deadlineMs]);

  const timer = splitRemainingTime(msLeft);

  useEffect(() => {
    setFirstName(user.firstName);
    setLastName(user.lastName);
    setPhotoUrl(user.photoUrl);
    setSelectedCycle(user.billingCycle);
    setError(null);
  }, [user]);

  function handleSelectSubscription(targetPlan: UserPlan, overrideCycle?: BillingCycle) {
    setError(null);
    const cycleToApply: BillingCycle =
      targetPlan === 'free' ? 'monthly' : (overrideCycle ?? selectedCycle);
    const res = updateSubscription(user.id, targetPlan, cycleToApply);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    playHighlighterSwipe();
    onUpdateUser(res.user);
    const tierName = SUBSCRIPTION_TIERS[targetPlan].name;
    setPlanNotice(
      targetPlan === 'free'
        ? `Switched to ${tierName}`
        : `${tierName} (${cycleToApply === 'yearly' ? 'Yearly · 20% off' : 'Monthly'}) active`
    );
  }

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

  const now = new Date();
  const gamification = normalizeGamificationState(progress.gamification, now);
  const rank = getRankProgress(gamification.xp);
  const shieldsLeft = getAvailableShields(gamification.streak, now);
  const activeToday = gamification.streak.activeDates.includes(toLocalDateKey(now));
  const weekDays = getLast7DaysActivity(gamification.streak, now);
  const allAchievements = evaluateAchievements(progress, now);
  const unlockedBadges = allAchievements.filter((a) => a.unlocked);
  const lockedByProgress = allAchievements
    .filter((a) => !a.unlocked)
    .sort((a, b) => b.pct - a.pct);
  const previewBadges = [...unlockedBadges.slice(0, 4), ...lockedByProgress].slice(0, 4);

  const visiblePayments = historyExpanded ? user.payments : user.payments.slice(0, 2);

  return (
    <div className="account-container">
      {/* Header Row */}
      <header className="account-header">
        <div>
          <h1 id="main-heading" tabIndex={-1}>
            Your Account
          </h1>
          <p className="account-lead">
            Manage your profile, streaks, badges, and subscription.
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

      {/* 2. Narrow Pro Upgrade Suggestion Strip (Limited Offer $7.99 + Live Countdown) */}
      {user.plan !== 'bundle' && (
        <aside className="account-pro-promo" aria-label="Limited Pro upgrade offer">
          <div className="account-pro-promo-left">
            <span className="account-pro-pill">
              <Sparkles size={12} aria-hidden="true" />
              <span>Limited Offer</span>
            </span>
            <div className="account-pro-copy">
              <strong>Upgrade to Pro · 30 AI Courses + Full Course + Arena</strong>
              <span className="account-pro-price tabular-nums">
                <span className="landing-plan-original">$13.99</span>
                <span className="account-pro-new">$7.99/mo</span>
              </span>
            </div>
          </div>

          <div className="account-pro-promo-right">
            <div className="landing-countdown tabular-nums" aria-live="off" aria-label="Limited offer countdown">
              <span className="landing-timer-chip">{timer.days}d</span>
              <span className="landing-timer-sep" aria-hidden="true">:</span>
              <span className="landing-timer-chip">{timer.hours}h</span>
              <span className="landing-timer-sep" aria-hidden="true">:</span>
              <span className="landing-timer-chip">{timer.mins}m</span>
              <span className="landing-timer-sep" aria-hidden="true">:</span>
              <span className="landing-timer-chip">{timer.secs}s</span>
            </div>

            <button
              type="button"
              className="btn-primary account-pro-cta"
              onClick={() => handleSelectSubscription('bundle', 'monthly')}
            >
              <span>Upgrade to Pro</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </aside>
      )}

      {/* 3. Colorful Streaks & Achievements Subsection */}
      <section className="account-card account-momentum-card" aria-labelledby="account-momentum-heading">
        <div className="account-momentum-banner">
          <div className="account-momentum-title-wrap">
            <RankCrestSvg level={rank.current.level} size={46} />
            <div>
              <h2 id="account-momentum-heading">Streaks &amp; Achievements</h2>
              <span className="account-momentum-rank-sub tabular-nums">
                Lv. {rank.current.level} · {rank.current.title}
                {rank.next ? ` · ${rank.xpRemaining.toLocaleString()} XP to ${rank.next.title}` : ' · Max Rank'}
              </span>
            </div>
          </div>
          <span className="account-xp-sticker tabular-nums">
            <XpSparkSvg size={14} />
            <span>{gamification.xp.toLocaleString()} XP</span>
          </span>
        </div>

        <div className="account-momentum-body">
          <div className="account-momentum-kpis tabular-nums">
            <div className="account-kpi-tile" data-accent="flame">
              <div className="account-kpi-top">
                <StreakFlameSvg active={activeToday} size={20} />
                <span>Current Streak</span>
              </div>
              <strong>
                {gamification.streak.currentStreak}{' '}
                {gamification.streak.currentStreak === 1 ? 'day' : 'days'}
              </strong>
              <span className="account-kpi-sub">
                {activeToday ? 'Logged today' : 'Earn XP today'}
              </span>
            </div>

            <div className="account-kpi-tile" data-accent="trophy">
              <div className="account-kpi-top">
                <LongestTrophySvg active={gamification.streak.longestStreak > 0} size={20} />
                <span>Longest Streak</span>
              </div>
              <strong>
                {gamification.streak.longestStreak}{' '}
                {gamification.streak.longestStreak === 1 ? 'day' : 'days'}
              </strong>
              <span className="account-kpi-sub">All-time best</span>
            </div>

            <div className="account-kpi-tile" data-accent="shield">
              <div className="account-kpi-top">
                <div className="account-kpi-shields" aria-hidden="true">
                  {[0, 1].map((idx) => (
                    <AutoShieldSvg key={idx} filled={idx < shieldsLeft} size={15} />
                  ))}
                </div>
                <span>Auto-Shields</span>
              </div>
              <strong>
                {shieldsLeft} / {MAX_MONTHLY_SHIELDS}
              </strong>
              <span className="account-kpi-sub">Auto-applied · Max 2/mo</span>
            </div>

            <div className="account-kpi-tile" data-accent="xp">
              <div className="account-kpi-top">
                <XpSparkSvg size={17} />
                <span>Rank Progress</span>
              </div>
              <strong>{rank.pct}%</strong>
              <div className="account-kpi-bar" aria-hidden="true">
                <div className="account-kpi-bar-fill" style={{ width: `${Math.max(8, rank.pct)}%` }} />
              </div>
            </div>
          </div>

          <div className="account-week-row" aria-label="Last 7 days learning streak">
            <span className="account-week-label">Last 7 days</span>
            <div className="account-week-pills">
              {weekDays.map((day) => (
                <span
                  key={day.dateKey}
                  className="account-week-pill"
                  data-status={day.status}
                  data-today={day.isToday ? 'true' : undefined}
                  title={`${day.dateKey}: ${day.status}`}
                >
                  <span>{day.weekdayShort}</span>
                  {day.status === 'active' ? (
                    <CheckCircle2 size={11} aria-hidden="true" />
                  ) : day.status === 'shielded' ? (
                    <Shield size={11} aria-hidden="true" />
                  ) : null}
                </span>
              ))}
            </div>
          </div>

          <div className="account-achievements-sub">
            <div className="account-achievements-subhead">
              <span className="account-achievements-title tabular-nums">
                Achievements · {unlockedBadges.length} / {allAchievements.length} unlocked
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
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>

            <div className="account-achievements-preview">
              {previewBadges.map((badge, idx) => (
                <button
                  key={badge.definition.id}
                  type="button"
                  className="account-badge-mini"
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
                    size={44}
                  />
                  <span className="account-badge-mini-meta">
                    <strong>{badge.definition.title}</strong>
                    <span className="tabular-nums">
                      {badge.unlocked ? 'Unlocked' : `${badge.current} / ${badge.target}`}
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

      {/* 4. Subscription & Billing (Self-Serve Upgrade / Downgrade + Expandable Billing History) */}
      <section className="account-card" aria-labelledby="account-payments-heading">
        <div className="account-card-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <CreditCard size={18} aria-hidden="true" />
            <h2 id="account-payments-heading">Subscription &amp; Billing</h2>
          </div>
          <span className="account-plan-badge">
            {SUBSCRIPTION_TIERS[user.plan].name}
            {user.plan !== 'free'
              ? ` · ${user.billingCycle === 'yearly' ? 'Yearly (-20%)' : 'Monthly'}`
              : ''}
          </span>
        </div>

        <div className="account-plan-summary">
          <strong>
            Active tier: {SUBSCRIPTION_TIERS[user.plan].name}
            {user.plan !== 'free' && user.renewalDate
              ? ` · Next simulated renewal ${formatShortDate(user.renewalDate)}`
              : ''}
          </strong>
          <span>
            All 7 live lessons and 30 Quiz Arena drills are unlocked for your registered Open Beta
            account. Switch tiers or billing cadence anytime with zero real card charges.
          </span>
        </div>

        <div className="account-offer-strip">
          <div className="landing-offer-copy">
            <Clock size={15} aria-hidden="true" />
            <span className="landing-offer-label">Launch Offer</span>
            <span>Up to 50% off monthly + extra 20% off yearly</span>
          </div>
          <div className="landing-countdown" aria-live="off" aria-label="Launch offer countdown timer">
            <span className="landing-countdown-prefix">Ends in</span>
            <span className="landing-timer-chip">{timer.days}d</span>
            <span className="landing-timer-sep" aria-hidden="true">:</span>
            <span className="landing-timer-chip">{timer.hours}h</span>
            <span className="landing-timer-sep" aria-hidden="true">:</span>
            <span className="landing-timer-chip">{timer.mins}m</span>
            <span className="landing-timer-sep" aria-hidden="true">:</span>
            <span className="landing-timer-chip">{timer.secs}s</span>
          </div>
        </div>

        <div className="account-billing-bar">
          <div className="billing-cycle-toggle" role="group" aria-label="Choose billing cadence">
            <button
              type="button"
              className="billing-cycle-btn"
              data-active={selectedCycle === 'monthly' ? 'true' : undefined}
              aria-pressed={selectedCycle === 'monthly'}
              onClick={() => {
                if (selectedCycle !== 'monthly') {
                  playPageFlip();
                  setSelectedCycle('monthly');
                }
              }}
            >
              Monthly
            </button>
            <button
              type="button"
              className="billing-cycle-btn"
              data-active={selectedCycle === 'yearly' ? 'true' : undefined}
              aria-pressed={selectedCycle === 'yearly'}
              onClick={() => {
                if (selectedCycle !== 'yearly') {
                  playPageFlip();
                  setSelectedCycle('yearly');
                }
              }}
            >
              <span>Yearly</span>
              <span className="billing-save-chip">+20% Off</span>
            </button>
          </div>

          {planNotice && (
            <span className="account-saved-pill" role="status">
              <CheckCircle2 size={14} aria-hidden="true" />
              <span>{planNotice}</span>
            </span>
          )}
        </div>

        <div className="account-tier-grid">
          {SUBSCRIPTION_TIER_ORDER.map((planId) => {
            const tier = SUBSCRIPTION_TIERS[planId];
            const currentTier = SUBSCRIPTION_TIERS[user.plan];
            const pricing = getPriceSummary(planId, selectedCycle);
            const isExactCurrent =
              user.plan === planId && (planId === 'free' || user.billingCycle === selectedCycle);
            const isSamePlanCycleSwitch =
              user.plan === planId && planId !== 'free' && user.billingCycle !== selectedCycle;
            const isUpgrade = tier.rank > currentTier.rank;

            const shortTierLabel = planId === 'bundle' ? 'Pro' : planId === 'course' ? 'Course' : 'Free';

            let actionLabel = 'Current Plan';
            let buttonClass = 'btn-secondary account-tier-btn';
            if (isSamePlanCycleSwitch) {
              actionLabel = selectedCycle === 'yearly' ? 'Switch to Yearly' : 'Switch to Monthly';
              buttonClass = 'btn-primary account-tier-btn';
            } else if (isUpgrade) {
              actionLabel = `Upgrade to ${shortTierLabel}`;
              buttonClass = 'btn-primary account-tier-btn';
            } else if (!isExactCurrent) {
              actionLabel = `Switch to ${shortTierLabel}`;
              buttonClass = 'btn-secondary account-tier-btn';
            }

            return (
              <article
                key={planId}
                className="account-tier-card"
                data-current={user.plan === planId ? 'true' : undefined}
                data-featured={planId === 'bundle' ? 'true' : undefined}
              >
                <div className="account-tier-head">
                  <strong>{tier.name}</strong>
                  {user.plan === planId ? (
                    <span className="account-tier-current-pill">Active</span>
                  ) : pricing.savingsBadge ? (
                    <span className="landing-save-pill">{pricing.savingsBadge}</span>
                  ) : null}
                </div>

                <div className="account-offer-prices tabular-nums">
                  {pricing.strikethroughMonthly && (
                    <span className="landing-plan-original">{pricing.strikethroughMonthly}</span>
                  )}
                  <span className="account-offer-current">
                    {pricing.monthlyDisplay}
                    {planId !== 'free' ? '/mo' : ''}
                  </span>
                </div>
                <span className="account-offer-note">{pricing.billedNote}</span>

                <ul className="account-tier-features">
                  {tier.features.slice(0, 3).map((item) => (
                    <li key={item}>
                      <Check size={13} className="outcomes-check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={buttonClass}
                  disabled={isExactCurrent}
                  onClick={() => handleSelectSubscription(planId)}
                >
                  {isUpgrade && <ArrowUpRight size={14} aria-hidden="true" />}
                  {!isExactCurrent && !isUpgrade && !isSamePlanCycleSwitch && (
                    <ArrowDownRight size={14} aria-hidden="true" />
                  )}
                  <span>{actionLabel}</span>
                </button>
              </article>
            );
          })}
        </div>

        <div className="account-history">
          <div className="account-history-head">
            <span className="example-zone-heading">
              Billing History{user.payments.length > 0 ? ` (${user.payments.length})` : ''}
            </span>
            <button
              type="button"
              className="account-history-toggle"
              aria-expanded={historyExpanded}
              onClick={() => {
                playPageFlip();
                setHistoryExpanded((prev) => !prev);
              }}
            >
              <span>{historyExpanded ? 'Show less' : 'View all'}</span>
              {historyExpanded ? (
                <ChevronUp size={13} aria-hidden="true" />
              ) : (
                <ChevronDown size={13} aria-hidden="true" />
              )}
            </button>
          </div>

          {user.payments.length > 0 ? (
            <div className="account-history-list">
              {visiblePayments.map((payment) => (
                <div key={payment.id} className="account-history-row tabular-nums">
                  <div>
                    <div className="account-history-desc">{payment.description}</div>
                    <div className="account-history-date">{formatShortDate(payment.date)}</div>
                  </div>
                  <div className="account-history-right">
                    <strong>${(payment.amountCents / 100).toFixed(2)}</strong>
                    <span className="account-provider-pill">{payment.status}</span>
                  </div>
                </div>
              ))}
              {!historyExpanded && user.payments.length > 2 && (
                <span className="account-history-more-note">
                  Showing latest 2 of {user.payments.length} billing events.
                </span>
              )}
            </div>
          ) : (
            <p className="account-empty-payments">
              {historyExpanded
                ? 'No billing events recorded yet. Upgrades, downgrades, and renewal receipts will appear here in full.'
                : 'No billing events yet — you are on the free Open Beta plan.'}
            </p>
          )}
        </div>
      </section>

      {/* Bottom Calm Log Out Row */}
      <footer className="account-footer-bar">
        <span>Progress in your browser is saved separately for {user.email}.</span>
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
