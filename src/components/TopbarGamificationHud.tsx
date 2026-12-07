import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ClipboardList, HelpCircle, Shield, Zap } from 'lucide-react';
import { MAX_MONTHLY_SHIELDS, XP_VALUES } from '../data/gamification';
import type { CourseProgressState } from '../types/course';
import {
  getAvailableShields,
  getLast7DaysActivity,
  getRankProgress,
  normalizeGamificationState,
  toLocalDateKey,
} from '../utils/gamificationEngine';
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
}: TopbarGamificationHudProps) {
  const gamification = normalizeGamificationState(progress.gamification);
  const targetXp = gamification.xp;
  const [displayXp, setDisplayXp] = useState(targetXp);
  const [openMenu, setOpenMenu] = useState<'streak' | 'xp' | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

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

  const now = new Date();
  const todayKey = toLocalDateKey(now);
  const activeToday = gamification.streak.activeDates.includes(todayKey);
  const availableShields = getAvailableShields(gamification.streak, now);
  const rankInfo = getRankProgress(gamification.xp);
  const weekDays = getLast7DaysActivity(gamification.streak, now);

  function toggleMenu(menu: 'streak' | 'xp') {
    playPageFlip();
    setOpenMenu((prev) => (prev === menu ? null : menu));
  }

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

      {/* Anchored Streak Popover — Clean Visual Cards, Zero Button Clutter */}
      {openMenu === 'streak' && (
        <div
          className="hud-popover hud-popover-streak"
          role="dialog"
          aria-label="Daily Streak & Monthly Auto-Shields"
        >
          <div className="hud-popover-banner" data-tone={activeToday ? 'gold' : 'neutral'}>
            <div className="hud-popover-title-row">
              <StreakFlameSvg active={activeToday} size={20} />
              <strong>Daily Streak</strong>
            </div>
            <span className="hud-popover-chip" data-active={activeToday ? 'true' : undefined}>
              {activeToday ? 'Active Today' : 'Earn XP Today'}
            </span>
          </div>

          <div className="hud-popover-body">
            <div className="hud-popover-stats tabular-nums">
              <div className="hud-popover-stat" data-accent="flame">
                <div className="hud-stat-visual" aria-hidden="true">
                  <StreakFlameSvg active={gamification.streak.currentStreak > 0} size={22} />
                </div>
                <strong>{formatDays(gamification.streak.currentStreak)}</strong>
                <span>Current</span>
              </div>

              <div className="hud-popover-stat" data-accent="trophy">
                <div className="hud-stat-visual" aria-hidden="true">
                  <LongestTrophySvg active={gamification.streak.longestStreak > 0} size={22} />
                </div>
                <strong>{formatDays(gamification.streak.longestStreak)}</strong>
                <span>Longest</span>
              </div>

              <div className="hud-popover-stat" data-accent="shield">
                <div className="hud-stat-visual hud-stat-shields" aria-hidden="true">
                  {[0, 1].map((idx) => (
                    <AutoShieldSvg key={idx} filled={idx < availableShields} size={17} />
                  ))}
                </div>
                <strong>
                  {availableShields} / {MAX_MONTHLY_SHIELDS}
                </strong>
                <span>Auto-Shields</span>
              </div>
            </div>

            <div className="hud-week-card">
              <div className="hud-week-row" aria-label="Last 7 days activity">
                {weekDays.map((day) => (
                  <div
                    key={day.dateKey}
                    className="hud-week-day"
                    data-status={day.status}
                    data-today={day.isToday ? 'true' : undefined}
                    title={`${day.dateKey}: ${day.status}`}
                  >
                    <span className="hud-week-dot">
                      {day.status === 'active' ? (
                        <CheckCircle2 size={13} aria-hidden="true" />
                      ) : day.status === 'shielded' ? (
                        <Shield size={12} aria-hidden="true" />
                      ) : (
                        <span className="hud-week-blank" />
                      )}
                    </span>
                    <span className="hud-week-label">{day.weekdayShort}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hud-shield-callout">
              <AutoShieldSvg filled={availableShields > 0} size={16} />
              <p className="hud-popover-note">
                <strong>Auto-Shields:</strong> Up to 2 missed days per month (max 2 overall) are
                saved automatically—no manual activation needed.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Anchored XP & Rank Popover — Collector Rank Crest & Visual XP Feed */}
      {openMenu === 'xp' && (
        <div
          className="hud-popover hud-popover-xp"
          role="dialog"
          aria-label="Experience Points and Product Rank"
        >
          <div className="hud-xp-hero">
            <RankCrestSvg level={rankInfo.current.level} size={48} />
            <div className="hud-xp-hero-meta">
              <span className="hud-xp-hero-kicker">Current Product Rank</span>
              <strong className="hud-xp-hero-title">{rankInfo.current.title}</strong>
            </div>
            <span className="hud-xp-total-pill tabular-nums">
              {gamification.xp.toLocaleString()} XP
            </span>
          </div>

          <div className="hud-popover-body">
            <div className="hud-rank-card tabular-nums">
              <div className="hud-rank-progress-labels">
                <span className="hud-rank-next-label">
                  {rankInfo.next
                    ? `Next · Lv. ${rankInfo.next.level} ${rankInfo.next.title}`
                    : 'Top Rank Unlocked!'}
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
                <span className="hud-recent-heading">Recent XP Gains</span>
                {gamification.xpHistory.slice(0, 4).map((item) => (
                  <div key={item.id} className="hud-recent-row tabular-nums">
                    <span className="hud-recent-dot" aria-hidden="true" />
                    <span className="hud-recent-label">{item.label}</span>
                    <span className="hud-recent-amt">+{item.amount} XP</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="hud-earn-ways">
                <span className="hud-recent-heading">Quick Ways to Earn XP</span>
                <div className="hud-earn-grid tabular-nums">
                  <div className="hud-earn-chip">
                    <ClipboardList size={14} aria-hidden="true" />
                    <span>Practical Example</span>
                    <strong>+{XP_VALUES.practicalExample} XP</strong>
                  </div>
                  <div className="hud-earn-chip">
                    <HelpCircle size={14} aria-hidden="true" />
                    <span>Chapter Quick Check</span>
                    <strong>+{XP_VALUES.quickCheck} XP</strong>
                  </div>
                  <div className="hud-earn-chip">
                    <Zap size={14} aria-hidden="true" />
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
