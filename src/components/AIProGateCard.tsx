import { useEffect, useState } from 'react';
import { ArrowRight, Check, Clock, Lock, Sparkles, X } from 'lucide-react';
import {
  getOrCreateOfferDeadline,
  getPriceSummary,
  splitRemainingTime,
  type BillingCycle,
} from '../data/subscriptions';
import type { AuthUser } from '../types/auth';
import { playHighlighterSwipe } from '../utils/soundEngine';

interface AIProGateCardProps {
  currentUser: AuthUser | null;
  targetCourseNumber?: number;
  targetCourseTitle?: string;
  headline?: string;
  subtitle?: string;
  onRequireSignupPro: (cycle: BillingCycle, targetCourseNumber?: number) => void;
  onSignIn: (targetCourseNumber?: number) => void;
  onUpgradeToPro: (cycle: BillingCycle) => void;
  onClose?: () => void;
}

export function AIProGateCard({
  currentUser,
  targetCourseNumber,
  targetCourseTitle,
  headline,
  subtitle,
  onRequireSignupPro,
  onSignIn,
  onUpgradeToPro,
  onClose,
}: AIProGateCardProps) {
  const [cycle, setCycle] = useState<BillingCycle>('yearly');
  const [deadline] = useState<number>(() => getOrCreateOfferDeadline());
  const [msLeft, setMsLeft] = useState<number>(() => Math.max(0, deadline - Date.now()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setMsLeft(Math.max(0, deadline - Date.now()));
    }, 1000);
    return () => window.clearInterval(id);
  }, [deadline]);

  const time = splitRemainingTime(msLeft);
  const price = getPriceSummary('bundle', cycle);

  const resolvedHeadline =
    headline ??
    (targetCourseNumber && targetCourseTitle
      ? `Unlock Course ${String(targetCourseNumber).padStart(2, '0')}: ${targetCourseTitle}`
      : 'Unlock All 30 Visual AI Knowledge Hub Courses');

  const resolvedSubtitle =
    subtitle ??
    'Course 01 is free for every learner. Courses 02–30 are exclusive to Product Mastery Pro—bundled with the full 7-Pillar Product Course and unlimited Quiz Arena drills.';

  function handlePrimaryClick() {
    playHighlighterSwipe();
    if (currentUser) {
      onUpgradeToPro(cycle);
    } else {
      onRequireSignupPro(cycle, targetCourseNumber);
    }
  }

  return (
    <section className="ai-pro-gate-card" aria-label="Product Mastery Pro upgrade">
      <div className="ai-pro-gate-banner">
        <span className="ai-pro-gate-pill">
          <Sparkles size={13} aria-hidden="true" />
          <span>PRODUCT MASTERY PRO · ALL 3 PATHS</span>
        </span>
        <div className="ai-pro-gate-banner-right">
          <span className="ai-pro-gate-timer tabular-nums">
            <Clock size={13} aria-hidden="true" />
            <span>
              Offer ends {time.days}d : {time.hours}h : {time.mins}m : {time.secs}s
            </span>
          </span>
          {onClose && (
            <button
              type="button"
              className="icon-action-btn"
              aria-label="Close upgrade prompt"
              onClick={onClose}
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="ai-pro-gate-body">
        <div className="ai-pro-gate-head">
          <span className="ai-pro-gate-lock" aria-hidden="true">
            <Lock size={18} />
          </span>
          <div>
            <h2>{resolvedHeadline}</h2>
            <p>{resolvedSubtitle}</p>
          </div>
        </div>

        <div className="ai-pro-gate-pricing-row">
          <div className="ai-pro-cycle-toggle" role="group" aria-label="Billing cycle">
            <button
              type="button"
              className={cycle === 'yearly' ? 'ai-pro-cycle-btn is-active' : 'ai-pro-cycle-btn'}
              onClick={() => setCycle('yearly')}
            >
              <span>Yearly</span>
              <span className="ai-pro-cycle-tag">Save 54%</span>
            </button>
            <button
              type="button"
              className={cycle === 'monthly' ? 'ai-pro-cycle-btn is-active' : 'ai-pro-cycle-btn'}
              onClick={() => setCycle('monthly')}
            >
              <span>Monthly</span>
              <span className="ai-pro-cycle-tag">Save 43%</span>
            </button>
          </div>

          <div className="ai-pro-price-display tabular-nums">
            {price.strikethroughMonthly && (
              <span className="ai-pro-price-old">{price.strikethroughMonthly}</span>
            )}
            <strong className="ai-pro-price-now">{price.monthlyDisplay}/mo</strong>
            <span className="ai-pro-price-note">{price.billedNote}</span>
          </div>
        </div>

        <ul className="ai-pro-gate-list">
          <li>
            <Check size={15} aria-hidden="true" />
            <span>
              <strong>All 30 Visual AI Knowledge Hub Courses</strong> — step-by-step interactive diagrams &amp; 5-question mastery gates
            </span>
          </li>
          <li>
            <Check size={15} aria-hidden="true" />
            <span>
              <strong>Full 7-Pillar Product Course</strong> — 25 book-cited lessons, Practical Examples &amp; Capstones
            </span>
          </li>
          <li>
            <Check size={15} aria-hidden="true" />
            <span>
              <strong>Unlimited Product Quiz Arena</strong> — daily 5-minute drills, unified XP, Streaks &amp; 18 Achievements
            </span>
          </li>
        </ul>

        <div className="ai-pro-gate-actions">
          <button type="button" className="ai-pro-gate-cta" onClick={handlePrimaryClick}>
            <span>
              {currentUser
                ? `Upgrade to Pro (${price.monthlyDisplay}/mo)`
                : `Unlock Pro — ${price.monthlyDisplay}/mo`}
            </span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>

          {!currentUser && (
            <button
              type="button"
              className="ai-pro-gate-signin"
              onClick={() => onSignIn(targetCourseNumber)}
            >
              Already have Pro? Sign in
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
