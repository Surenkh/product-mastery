import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, ClipboardList, HelpCircle, Info, Shield, Zap } from 'lucide-react';
import { MAX_MONTHLY_SHIELDS, XP_VALUES } from '../data/gamification';
import type { CourseProgressState } from '../types/course';
import {
  getAvailableShields,
  getThisWeekActivity,
  getRankProgress,
  normalizeGamificationState,
  toLocalDateKey,
} from '../utils/gamificationEngine';
import { useLocalNow } from '../utils/useLocalNow';
import { playPageFlip } from '../utils/soundEngine';
import {
  AutoShieldSvg,
  LongestTrophySvg,
  RankCrestSvg,
  StreakFlameSvg,
  XpSparkSvg,
} from './graphics/AchievementBadgeSvg';

export interface XpBurstState {
  id: number;
  amount: number;
  label: string;
}

interface TopbarGamificationHudProps {
  progress: CourseProgressState;
  recentXpBurst: XpBurstState | null;
  isGuest?: boolean;
  onOpenAccount?: () => void;
  onOpenAllAchievements?: () => void;
  onOpenSignIn?: () => void;
}

function formatDays(n: number): string {
  return n === 1 ? '1 day' : `${n} days`;
}

export function TopbarGamificationHud({
  progress,
  recentXpBurst,
  isGuest = false,
}: TopbarGamificationHudProps) {
  const gamification = useMemo(
    () => normalizeGamificationState(progress.gamification),
    [progress.gamification]
  );
  const targetXp = gamification.xp;
  const [displayXp, setDisplayXp] = useState(targetXp);
  const [openMenu, setOpenMenu] = useState<'streak' | 'xp' | null>(null);
  const [shieldTipOpen, setShieldTipOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const now = useLocalNow();

  // Smooth rolling XP counter
  useEffect(() => {
    if (displayXp === targetXp) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayXp(targetXp);
      return;
    }
    const startVal = displayXp;
    const delta = targetXp - startVal;
    const duration = 420;
    const startTs = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTs) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayXp(Math.round(startVal + delta * eased));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [targetXp]);

  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openMenu]);

  const rankInfo = useMemo(() => getRankProgress(gamification.xp), [gamification.xp]);
  const { activeToday, availableShields, weekDays } = useMemo(() => {
    const todayKey = toLocalDateKey(now);
    return {
      activeToday: gamification.streak.activeDates.includes(todayKey),
      availableShields: getAvailableShields(gamification.streak, now),
      weekDays: getThisWeekActivity(gamification.streak, now),
    };
  }, [gamification.streak, now]);

  function toggleMenu(menu: 'streak' | 'xp') {
    playPageFlip();
    setShieldTipOpen(false);
    setOpenMenu((prev) => (prev === menu ? null : menu));
  }

  // Streaks, XP and rank are registered-account features only.
  if (isGuest) return null;

  return (
    <div className="topbar-gamification-hud" ref={wrapRef}>
      {/* Daily Streak & Auto-Shield Pill */}
      <button
        type="button"
        className="hud-pill hud-streak-pill tabular-nums"
        data-active-today={activeToday ? 'true' : 'false'}
        data-open={openMenu === 'streak' ? 'true' : undefined}
        aria-expanded={openMenu === 'streak'}
        aria-label={`Learning streak: ${formatDays(gamification.streak.currentStreak)}, ${availableShields} of ${MAX_MONTHLY_SHIELDS} monthly auto-shields left`}
        title="View daily streak and monthly auto-shields"
        onClick={() => toggleMenu('streak')}
      >
        <StreakFlameSvg active={activeToday} size={17} />
        <span className="hud-pill-value">{gamification.streak.currentStreak}d</span>
        <span className="hud-shield-pips" aria-hidden="true">
          {[0, 1].map((idx) => (
            <AutoShieldSvg key={idx} filled={idx < availableShields} size={12} />
          ))}
        </span>
      </button>

      {/* XP & Rank Pill + Anchored Floating Burst */}
      <div className="hud-xp-anchor">
        <button
          type="button"
          className="hud-pill hud-xp-pill tabular-nums"
          data-open={openMenu === 'xp' ? 'true' : undefined}
          data-pulsing={recentXpBurst ? 'true' : undefined}
          aria-expanded={openMenu === 'xp'}
          aria-label={`Experience points: ${gamification.xp} XP, Level ${rankInfo.current.level} ${rankInfo.current.title}`}
          title={`Lv. ${rankInfo.current.level} · ${rankInfo.current.title}`}
          onClick={() => toggleMenu('xp')}
        >
          <XpSparkSvg size={16} />
          <span className="hud-pill-value">{displayXp.toLocaleString()}</span>
          <span className="hud-xp-unit">XP</span>
          <span className="hud-rank-meter" aria-hidden="true">
            <span className="hud-rank-meter-fill" style={{ width: `${Math.max(8, rankInfo.pct)}%` }} />
          </span>
        </button>

        {recentXpBurst && recentXpBurst.amount > 0 && (
          <div key={recentXpBurst.id} className="hud-xp-float tabular-nums" aria-hidden="true">
            +{recentXpBurst.amount} XP
          </div>
        )}
      </div>

      {/* Anchored Streak Popover — Compact, Tight & Animated with Inline Auto-Shield Info */}
      {openMenu === 'streak' && (
        <div
          className="hud-popover hud-popover-streak"
          role="dialog"
          aria-label="Daily Streak & Monthly Auto-Shields"
        >
          <div className="hud-popover-banner" data-tone={activeToday ? 'gold' : 'neutral'}>
            <div className="hud-popover-title-row">
              <StreakFlameSvg active={activeToday} size={18} />
              <strong>Daily Streak</strong>
            </div>
            <span className="hud-popover-chip" data-active={activeToday ? 'true' : undefined}>
              {activeToday ? 'Active Today' : 'Earn XP Today'}
            </span>
          </div>

          <div className="hud-popover-body">
            <div className="hud-popover-stats tabular-nums">
              <div
                className="hud-popover-stat stagger-item"
                style={{ '--stagger-i': 0 } as React.CSSProperties}
                data-accent="flame"
              >
                <div className="hud-stat-visual" aria-hidden="true">
                  <StreakFlameSvg active={gamification.streak.currentStreak > 0} size={19} />
                </div>
                <strong>{formatDays(gamification.streak.currentStreak)}</strong>
                <span>Current</span>
              </div>

              <div
                className="hud-popover-stat stagger-item"
                style={{ '--stagger-i': 1 } as React.CSSProperties}
                data-accent="trophy"
              >
                <div className="hud-stat-visual" aria-hidden="true">
                  <LongestTrophySvg active={gamification.streak.longestStreak > 0} size={19} />
                </div>
                <strong>{formatDays(gamification.streak.longestStreak)}</strong>
                <span>Longest</span>
              </div>

              <div
                className="hud-popover-stat hud-popover-stat-shield stagger-item"
                style={{ '--stagger-i': 2 } as React.CSSProperties}
                data-accent="shield"
              >
                <div className="hud-stat-visual hud-stat-shields" aria-hidden="true">
                  {[0, 1].map((idx) => (
                    <AutoShieldSvg key={idx} filled={idx < availableShields} size={15} />
                  ))}
                </div>
                <strong>
                  {availableShields} / {MAX_MONTHLY_SHIELDS}
                </strong>
                <span className="hud-shield-label-row">
                  <span>Shields</span>
                  <button
                    type="button"
                    className="hud-info-trigger"
                    aria-label="How Auto-Shields work"
                    aria-expanded={shieldTipOpen}
                    onClick={() => setShieldTipOpen((v) => !v)}
                    onMouseEnter={() => setShieldTipOpen(true)}
                    onMouseLeave={() => setShieldTipOpen(false)}
                    onFocus={() => setShieldTipOpen(true)}
                    onBlur={() => setShieldTipOpen(false)}
                  >
                    <Info size={11} aria-hidden="true" />
                  </button>
                </span>
                {shieldTipOpen && (
                  <div className="hud-shield-tooltip" role="tooltip">
                    <strong>Auto-Shields:</strong> Up to 2 missed days/month (max 2 overall) are
                    saved automatically—no manual activation needed.
                  </div>
                )}
              </div>
            </div>

            <div className="hud-week-card">
              <span className="hud-week-caption">This week</span>
              <div className="hud-week-row" aria-label="This week activity, Sunday to Saturday">
                {weekDays.map((day, idx) => (
                  <div
                    key={day.dateKey}
                    className="hud-week-day stagger-item"
                    style={{ '--stagger-i': idx } as React.CSSProperties}
                    data-status={day.status}
                    data-today={day.isToday ? 'true' : undefined}
                    data-future={day.isFuture ? 'true' : undefined}
                    title={`${day.dateKey}: ${
                      day.isFuture ? 'upcoming' : day.isToday ? 'today' : day.status
                    }`}
                  >
                    <span className="hud-week-dot">
                      {day.status === 'active' ? (
                        <CheckCircle2 size={12} aria-hidden="true" />
                      ) : day.status === 'shielded' ? (
                        <Shield size={11} aria-hidden="true" />
                      ) : (
                        <span className="hud-week-blank" />
                      )}
                    </span>
                    <span className="hud-week-label">{day.weekdayShort}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Anchored XP & Rank Popover — Sleek, Minimalistic & Compact */}
      {openMenu === 'xp' && (
        <div
          className="hud-popover hud-popover-xp"
          role="dialog"
          aria-label="Experience Points and Product Rank"
        >
          <div className="hud-xp-hero">
            <RankCrestSvg level={rankInfo.current.level} size={38} />
            <div className="hud-xp-hero-meta">
              <span className="hud-xp-hero-kicker">Lv. {rankInfo.current.level} · Product Rank</span>
              <strong className="hud-xp-hero-title">{rankInfo.current.title}</strong>
            </div>
            <span className="hud-xp-total-pill tabular-nums">
              {gamification.xp.toLocaleString()} XP
            </span>
          </div>

          <div className="hud-popover-body hud-popover-body-tight">
            <div className="hud-rank-inline tabular-nums">
              <div className="hud-rank-progress-labels">
                <span className="hud-rank-next-label">
                  {rankInfo.next
                    ? `Next: Lv. ${rankInfo.next.level} ${rankInfo.next.title}`
                    : 'Top Rank Unlocked'}
                </span>
                <span className="hud-rank-pct-pill">{rankInfo.pct}%</span>
              </div>
              <div className="hud-rank-progress-track">
                <div
                  className="hud-rank-progress-fill"
                  style={{ width: `${Math.max(rankInfo.pct, gamification.xp > 0 ? 8 : 0)}%` }}
                />
              </div>
              <div className="hud-rank-sub-row">
                <span>{rankInfo.current.minXp.toLocaleString()} XP</span>
                <span>
                  {rankInfo.next
                    ? `${rankInfo.xpRemaining.toLocaleString()} XP to level up`
                    : 'Mastery Complete'}
                </span>
              </div>
            </div>

            {gamification.xpHistory.length > 0 ? (
              <div className="hud-recent-list">
                <span className="hud-recent-heading">Recent XP</span>
                <div className="hud-compact-feed">
                  {gamification.xpHistory.slice(0, 4).map((item, idx) => (
                    <div
                      key={item.id}
                      className="hud-recent-row stagger-item tabular-nums"
                      style={{ '--stagger-i': idx } as React.CSSProperties}
                    >
                      <span className="hud-recent-dot" aria-hidden="true" />
                      <span className="hud-recent-label">{item.label}</span>
                      <span className="hud-recent-amt">+{item.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="hud-earn-ways">
                <span className="hud-recent-heading">Earn XP</span>
                <div className="hud-compact-feed tabular-nums">
                  <div className="hud-earn-chip">
                    <ClipboardList size={13} aria-hidden="true" />
                    <span>Practical Example</span>
                    <strong>+{XP_VALUES.practicalExample} XP</strong>
                  </div>
                  <div className="hud-earn-chip">
                    <HelpCircle size={13} aria-hidden="true" />
                    <span>Quick Check</span>
                    <strong>+{XP_VALUES.quickCheck} XP</strong>
                  </div>
                  <div className="hud-earn-chip">
                    <Zap size={13} aria-hidden="true" />
                    <span>Quiz Arena Drill</span>
                    <strong>+{XP_VALUES.arenaDrill} XP</strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
