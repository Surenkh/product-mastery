import { useEffect } from 'react';
import { Award, CheckCircle2, Sparkles, X } from 'lucide-react';
import type { GamificationToastItem } from '../utils/gamificationEngine';
import {
  AchievementBadgeSvg,
  AutoShieldSvg,
  StreakFlameSvg,
  XpSparkSvg,
} from './graphics/AchievementBadgeSvg';

interface GamificationFeedbackOverlayProps {
  notifications: GamificationToastItem[];
  onDismiss: (id: string) => void;
  onOpenAchievements: () => void;
}

export function GamificationFeedbackOverlay({
  notifications,
  onDismiss,
  onOpenAchievements,
}: GamificationFeedbackOverlayProps) {
  const visible = notifications.slice(0, 2);
  const headId = visible[0]?.id ?? null;

  useEffect(() => {
    if (!headId) return;
    const timer = window.setTimeout(() => {
      onDismiss(headId);
    }, 4800);
    return () => window.clearTimeout(timer);
  }, [headId, onDismiss]);

  if (visible.length === 0) return null;

  return (
    <aside className="gamification-toast-stack" aria-label="Learning rewards and milestones">
      {visible.map((item) => {
        if (item.kind === 'progress-merged') {
          return (
            <div
              key={item.id}
              className="gamification-toast"
              data-kind="progress-merged"
              role="status"
              aria-live="polite"
            >
              <div className="gamification-toast-icon-chip">
                <CheckCircle2 size={24} aria-hidden="true" />
              </div>
              <div className="gamification-toast-body">
                <div className="gamification-toast-kicker">
                  <span>Progress saved</span>
                </div>
                <p className="gamification-toast-desc">{item.message}</p>
              </div>
              <button
                type="button"
                className="gamification-toast-close"
                aria-label="Dismiss notification"
                onClick={() => onDismiss(item.id)}
              >
                <X size={14} aria-hidden="true" />
              </button>
              <div className="toast-countdown-bar" aria-hidden="true" />
            </div>
          );
        }

        if (item.kind === 'streak-reset') {
          return (
            <div
              key={item.id}
              className="gamification-toast"
              data-kind="streak-reset"
              role="status"
              aria-live="polite"
            >
              <div className="gamification-toast-icon-chip">
                <StreakFlameSvg active={false} size={26} />
              </div>
              <div className="gamification-toast-body">
                <div className="gamification-toast-kicker">
                  <span>Welcome back</span>
                </div>
                <strong className="gamification-toast-title">
                  Your {item.previousStreak}-day streak ended
                </strong>
                <p className="gamification-toast-desc">
                  No pressure — today is a fresh page. One lesson or one quick drill starts a new
                  streak.
                </p>
              </div>
              <button
                type="button"
                className="gamification-toast-close"
                aria-label="Dismiss notification"
                onClick={() => onDismiss(item.id)}
              >
                <X size={14} aria-hidden="true" />
              </button>
              <div className="toast-countdown-bar" aria-hidden="true" />
            </div>
          );
        }

        if (item.kind === 'password-updated') {
          return (
            <div
              key={item.id}
              className="gamification-toast"
              data-kind="password-updated"
              role="status"
              aria-live="polite"
            >
              <div className="gamification-toast-icon-chip">
                <CheckCircle2 size={24} aria-hidden="true" />
              </div>
              <div className="gamification-toast-body">
                <div className="gamification-toast-kicker">
                  <span>Account security</span>
                </div>
                <strong className="gamification-toast-title">Password updated!</strong>
                <p className="gamification-toast-desc">
                  You&apos;re signed in with your new password. Welcome back.
                </p>
              </div>
              <button
                type="button"
                className="gamification-toast-close"
                aria-label="Dismiss notification"
                onClick={() => onDismiss(item.id)}
              >
                <X size={14} aria-hidden="true" />
              </button>
              <div className="toast-countdown-bar" aria-hidden="true" />
            </div>
          );
        }

        if (item.kind === 'achievement') {
          return (
            <div
              key={item.id}
              className="gamification-toast"
              data-kind="achievement"
              role="status"
              aria-live="polite"
            >
              <div className="gamification-toast-media">
                <AchievementBadgeSvg art={item.achievement.id} unlocked={true} size={50} />
              </div>
              <div className="gamification-toast-body">
                <div className="gamification-toast-kicker">
                  <Award size={12} aria-hidden="true" />
                  <span>Achievement Unlocked</span>
                </div>
                <strong className="gamification-toast-title">{item.achievement.title}</strong>
                <p className="gamification-toast-desc">{item.achievement.description}</p>
                <button
                  type="button"
                  className="gamification-toast-link"
                  onClick={() => {
                    onDismiss(item.id);
                    onOpenAchievements();
                  }}
                >
                  View all badges
                </button>
              </div>
              <button
                type="button"
                className="gamification-toast-close"
                aria-label="Dismiss notification"
                onClick={() => onDismiss(item.id)}
              >
                <X size={14} aria-hidden="true" />
              </button>
              <div className="toast-countdown-bar" aria-hidden="true" />
            </div>
          );
        }

        if (item.kind === 'rank-up') {
          return (
            <div
              key={item.id}
              className="gamification-toast"
              data-kind="rank-up"
              role="status"
              aria-live="polite"
            >
              <div className="gamification-toast-icon-chip">
                <XpSparkSvg size={26} />
              </div>
              <div className="gamification-toast-body">
                <div className="gamification-toast-kicker">
                  <Sparkles size={12} aria-hidden="true" />
                  <span>Rank Up · Level {item.rank.level}</span>
                </div>
                <strong className="gamification-toast-title">{item.rank.title}</strong>
                <p className="gamification-toast-desc">
                  Your Product Mastery notebook rank just leveled up!
                </p>
              </div>
              <button
                type="button"
                className="gamification-toast-close"
                aria-label="Dismiss notification"
                onClick={() => onDismiss(item.id)}
              >
                <X size={14} aria-hidden="true" />
              </button>
              <div className="toast-countdown-bar" aria-hidden="true" />
            </div>
          );
        }

        if (item.kind === 'shield-applied') {
          return (
            <div
              key={item.id}
              className="gamification-toast"
              data-kind="shield-applied"
              role="status"
              aria-live="polite"
            >
              <div className="gamification-toast-icon-chip">
                <AutoShieldSvg filled={true} size={26} />
              </div>
              <div className="gamification-toast-body">
                <div className="gamification-toast-kicker">
                  <span>Auto-Shield Applied</span>
                </div>
                <strong className="gamification-toast-title">
                  {item.currentStreak}-Day Streak Protected!
                </strong>
                <p className="gamification-toast-desc">
                  {item.shieldsUsedNow} monthly shield used automatically ·{' '}
                  {item.remainingShields}/2 left this month.
                </p>
              </div>
              <button
                type="button"
                className="gamification-toast-close"
                aria-label="Dismiss notification"
                onClick={() => onDismiss(item.id)}
              >
                <X size={14} aria-hidden="true" />
              </button>
              <div className="toast-countdown-bar" aria-hidden="true" />
            </div>
          );
        }

        return (
          <div
            key={item.id}
            className="gamification-toast"
            data-kind="streak-ignited"
            role="status"
            aria-live="polite"
          >
            <div className="gamification-toast-icon-chip">
              <StreakFlameSvg active={true} size={26} />
            </div>
            <div className="gamification-toast-body">
              <div className="gamification-toast-kicker">
                <span>Daily Streak</span>
              </div>
              <strong className="gamification-toast-title">
                Day {item.streakDays} Ignited!
              </strong>
              <p className="gamification-toast-desc">
                +{item.bonusXp} XP streak bonus added to your notebook.
              </p>
            </div>
            <button
              type="button"
              className="gamification-toast-close"
              aria-label="Dismiss notification"
              onClick={() => onDismiss(item.id)}
            >
              <X size={14} aria-hidden="true" />
            </button>
            <div className="toast-countdown-bar" aria-hidden="true" />
          </div>
        );
      })}
    </aside>
  );
}
