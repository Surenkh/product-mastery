import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Compass,
  Cpu,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { AI_TRACKS } from '../data/aiHubCatalog';
import { CURRICULUM_PILLARS } from '../data/curriculum';
import {
  getOrCreateOfferDeadline,
  getPriceSummary,
  splitRemainingTime,
  SUBSCRIPTION_TIERS,
} from '../data/subscriptions';
import type { AuthMode, AuthUser, BillingCycle } from '../types/auth';
import { getUserDisplayName } from '../utils/avatarImage';
import { playPageFlip } from '../utils/soundEngine';
import { LandingAnimatedShowcaseSvg } from './graphics/LandingAnimatedShowcaseSvg';
import { LandingAiHubMotionSvg } from './graphics/LandingAiHubMotionSvg';
import { UserAvatar } from './UserAvatar';

interface LandingPageProps {
  theme: 'light' | 'dark';
  soundEnabled: boolean;
  currentUser: AuthUser | null;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onStartLesson: (topicId: string) => void;
  onOpenHub: () => void;
  onOpenOverview: () => void;
  onOpenAiHub: () => void;
  onOpenAiCourse: (courseNumber: number) => void;
  onOpenArena: () => void;
  onOpenAuth: (mode: AuthMode, plan?: 'course' | 'bundle', cycle?: BillingCycle) => void;
  onOpenAccount: () => void;
}

type PreviewTabId = 'course' | 'ai' | 'drills';

const PREVIEW_TABS: Array<{ id: PreviewTabId; label: string; caption: string }> = [
  {
    id: 'course',
    label: 'Product Course (25 Lessons)',
    caption:
      '7 connected pillars and 25 ordered lessons covering empowered operating models, customer discovery, product strategy, worked Practical Examples, and Pillar Capstones.',
  },
  {
    id: 'ai',
    label: 'AI Knowledge Hub (30 Courses)',
    caption:
      '30 step-by-step visual AI courses—from ML fundamentals, RAG, and CoALA agent memory to MCP, Agent Skills, A2A, Multi-Agent Teams, and Enterprise AI Infrastructure.',
  },
  {
    id: 'drills',
    label: 'Quiz Arena (5-Min Drills)',
    caption:
      'Sharpen real product judgment in 5 minutes a day with realistic workplace scenarios, shuffled choices, keyboard hotkeys, and instant citations on every option.',
  },
];

/* Verbatim 1:1 match with index.html FAQPage JSON-LD for Google Rich Results eligibility */
const LANDING_FAQS: Array<{ question: string; answer: string }> = [
  {
    question: 'Who is Product Mastery built for?',
    answer:
      'Product Mastery is built for practicing Product Managers refreshing their craft, engineers or designers moving into the Product Manager role, AI Product Managers shipping LLM and agent features, and founders building repeatable discovery and strategy habits.',
  },
  {
    question: 'What is inside the 30-course AI Knowledge Hub, and how does sequential unlocking work?',
    answer:
      'The AI Knowledge Hub features 30 structured visual courses grouped into 5 progressive tracks covering Machine Learning fundamentals, RAG and long context, CoALA agent memory, Model Context Protocol (MCP), Agent Skills, Agent2Agent (A2A), Multi-Agent teams, Spec-Driven Development, Human-in-the-Loop guardrails, and Enterprise AI Infrastructure. Course 01 is completely free for all visitors, while Courses 02 through 30 are exclusive to Product Mastery Pro and unlock step-by-step after passing each 5-question mastery gate (4/5 or higher), with all passed courses permanently open to revisit.',
  },
  {
    question: 'How do the 3 paths work together without getting overwhelming?',
    answer:
      'Product Course, AI Knowledge Hub, and Product Quiz Arena live as three equal, color-coded paths inside one distraction-free notebook workspace. Use the Quiz Arena for 5-minute daily judgment reps, advance through the 7-pillar Product Course for core product craft, and progress sequentially through the 30-course AI Knowledge Hub—all sharing one unified XP score, Rank ladder, Daily Streak with 2 monthly Auto-Shields, and 18 Achievements.',
  },
  {
    question: 'What is free today, and how do the monthly and yearly subscription plans work?',
    answer:
      'Without signing up, anyone can complete Product Lesson 1.1, AI Knowledge Hub Course 01, and 5 starter Quiz Arena drills free. Creating a free account unlocks all 7 Open Beta product lessons and 30 live drills right now. Early launch subscriptions offer 50% off monthly ($4.99/month vs. $9.99 regular for Product Course; $7.99/month vs. $13.99 regular for Product Mastery Pro with all 30 AI courses) plus an extra 20% off when billed yearly ($3.99/month billed $47.88/year and $6.39/month billed $76.68/year), and you can upgrade or downgrade anytime in My Account.',
  },
  {
    question: 'How is this different from generic video courses or blog summaries?',
    answer:
      'Passive videos are hard to apply on Monday morning. Product Mastery teaches rare, high-leverage product operating models and real production AI architectures through interactive visual diagrams, worked workplace artifacts, 5-question unlock gates, and pencil action playbooks.',
  },
];

function scrollToAnchor(id: string) {
  playPageFlip();
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function LandingPage({
  theme,
  soundEnabled,
  currentUser,
  onToggleTheme,
  onToggleSound,
  onStartLesson,
  onOpenHub,
  onOpenOverview,
  onOpenAiHub,
  onOpenAiCourse,
  onOpenArena,
  onOpenAuth,
  onOpenAccount,
}: LandingPageProps) {
  const [activePreviewTab, setActivePreviewTab] = useState<PreviewTabId>('ai');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('yearly');
  const [deadlineMs, setDeadlineMs] = useState<number>(() => getOrCreateOfferDeadline());
  const [msLeft, setMsLeft] = useState<number>(() => Math.max(0, deadlineMs - Date.now()));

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
  const displayName = currentUser ? getUserDisplayName(currentUser) : '';
  const coursePricing = getPriceSummary('course', billingCycle);
  const bundlePricing = getPriceSummary('bundle', billingCycle);
  const currentPreview =
    PREVIEW_TABS.find((t) => t.id === activePreviewTab) ?? PREVIEW_TABS[0];

  return (
    <div className="landing-shell">
      <a href="#landing-main-heading" className="skip-link">
        Skip to content
      </a>

      {/* Clean Sticky Top Bar with 3-Path Links & Auth Actions */}
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <button
            type="button"
            className="brand-mark"
            onClick={() => {
              playPageFlip();
              window.scrollTo({ top: 0, behavior: 'smooth' });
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

          <nav className="landing-nav-links" aria-label="Landing page sections">
            <button
              type="button"
              className="landing-nav-link"
              onClick={() => scrollToAnchor('landing-curriculum')}
            >
              Product Course
            </button>
            <button type="button" className="landing-nav-link" onClick={onOpenAiHub}>
              <span>AI Hub</span>
              <span className="landing-ai-chip">30 COURSES</span>
            </button>
            <button type="button" className="landing-nav-link" onClick={onOpenArena}>
              <span>Quiz Arena</span>
              <span className="landing-beta-chip">30 LIVE</span>
            </button>
            <button
              type="button"
              className="landing-nav-link"
              onClick={() => scrollToAnchor('landing-pricing')}
            >
              Pricing
            </button>
          </nav>

          <div className="landing-nav-actions">
            <button
              type="button"
              className="theme-toggle-btn nav-sound-btn"
              data-active={soundEnabled ? 'true' : undefined}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Mute notebook sound effects' : 'Enable notebook sound effects'}
              title={soundEnabled ? 'Notebook sound effects: ON' : 'Notebook sound effects: OFF'}
              onClick={onToggleSound}
            >
              {soundEnabled ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
            </button>

            <button
              type="button"
              className="theme-toggle-btn"
              aria-label={theme === 'dark' ? 'Switch to light notebook desk' : 'Switch to dark night desk'}
              title={theme === 'dark' ? 'Switch to light notebook desk' : 'Switch to dark night desk'}
              onClick={onToggleTheme}
            >
              {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            </button>

            <span className="nav-actions-divider" aria-hidden="true" />

            {currentUser ? (
              <>
                <button
                  type="button"
                  className="nav-user-chip"
                  title="Open account settings"
                  aria-label={`Account: ${displayName}`}
                  onClick={() => {
                    playPageFlip();
                    onOpenAccount();
                  }}
                >
                  <UserAvatar
                    firstName={currentUser.firstName}
                    lastName={currentUser.lastName}
                    email={currentUser.email}
                    photoUrl={currentUser.photoUrl}
                    avatarColor={currentUser.avatarColor}
                    size="sm"
                  />
                  <span className="nav-user-name">{displayName}</span>
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={onOpenHub}
                >
                  <span>Learning Hub</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="nav-signin-btn"
                  onClick={() => {
                    playPageFlip();
                    onOpenAuth('signin');
                  }}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    playPageFlip();
                    onOpenAuth('signup');
                  }}
                >
                  <span>Sign Up</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="landing-main">
        {/* 1. Centered Hero + 3-Path Preview Showcase */}
        <section className="landing-hero-centered" aria-labelledby="landing-main-heading">
          <div className="landing-hero-stack">
            <h1 id="landing-main-heading" className="landing-hero-title">
              Master Modern <br />
              <span className="marker-highlight">Product Management</span> &amp; AI Skills
            </h1>

            <p className="landing-hero-sub">
              Interactive Product Management course and 30-course AI Knowledge Hub built for
              ambitious Product Managers. Build rare discovery, strategy, and applied AI skills in
              5 minutes a day—and accelerate your product career.
            </p>

            <div className="landing-hero-ctas">
              <button type="button" className="btn-primary" onClick={onOpenHub}>
                <span>{currentUser ? 'Open Learning Hub' : 'Explore All 3 Paths Free'}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
              <button type="button" className="btn-secondary" onClick={() => onOpenAiCourse(1)}>
                <Cpu size={15} aria-hidden="true" />
                <span>Start AI Course 01 Free</span>
              </button>
            </div>

            <p className="landing-trust-line">
              Lesson 1.1, AI Course 01 &amp; 5 Quiz Drills free with zero sign-up
            </p>
          </div>

          <div className="landing-preview-stage">
            <div className="landing-preview-frame">
              <LandingAnimatedShowcaseSvg />
            </div>

            <div className="landing-preview-tabs" role="tablist" aria-label="Three learning paths">
              {PREVIEW_TABS.map((tab) => {
                const isActive = tab.id === activePreviewTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-active={isActive ? 'true' : undefined}
                    className="landing-preview-tab"
                    onClick={() => {
                      if (!isActive) {
                        playPageFlip();
                        setActivePreviewTab(tab.id);
                      }
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <p className="landing-preview-caption">{currentPreview.caption}</p>
          </div>
        </section>

        {/* 2. Equal-Weight 3-Path Entry Section */}
        <section className="landing-section" aria-labelledby="landing-why-heading">
          <div className="landing-section-head landing-section-head-centered">
            <h2 id="landing-why-heading">3 Distinct Paths. One Complete Product Edge.</h2>
            <p className="landing-section-lead">
              Product craft, production AI architecture, and rapid decision practice—clearly
              separated so every session has one crisp goal.
            </p>
          </div>

          <div className="landing-value-grid">
            <article className="landing-caption-card landing-path-card" data-path="course">
              <div className="landing-path-card-top">
                <div className="landing-value-icon" aria-hidden="true">
                  <BookOpen size={16} />
                </div>
                <span className="ai-badge-free">LESSON 1.1 FREE</span>
              </div>
              <h3>Product Course</h3>
              <p>
                7 connected pillars and 25 ordered lessons covering empowered operating models,
                discovery, strategy, worked Practical Examples, and Pillar Capstones.
              </p>
              <button
                type="button"
                className="landing-path-card-btn"
                onClick={() => onStartLesson('1.1')}
              >
                <span>Start Lesson 1.1 Free</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </article>

            <article className="landing-caption-card landing-path-card" data-path="ai">
              <div className="landing-path-card-top">
                <div className="landing-value-icon" aria-hidden="true">
                  <Cpu size={16} />
                </div>
                <span className="ai-badge-free">COURSE 01 FREE</span>
              </div>
              <h3>AI Knowledge Hub</h3>
              <p>
                30 sequential visual AI courses with interactive diagrams and 5-question mastery
                gates—from ML fundamentals and RAG to MCP, Agent Skills, and Multi-Agent Systems.
              </p>
              <button
                type="button"
                className="landing-path-card-btn"
                onClick={() => onOpenAiCourse(1)}
              >
                <span>Start AI Course 01 Free</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </article>

            <article className="landing-caption-card landing-path-card" data-path="arena">
              <div className="landing-path-card-top">
                <div className="landing-value-icon" aria-hidden="true">
                  <Zap size={16} />
                </div>
                <span className="ai-badge-free">5 DRILLS FREE</span>
              </div>
              <h3>Product Quiz Arena</h3>
              <p>
                Build sharp product judgment in 5 minutes a day with realistic team dilemmas,
                shuffled choices, keyboard hotkeys, and instant citations on every option.
              </p>
              <button type="button" className="landing-path-card-btn" onClick={onOpenArena}>
                <span>Try 5 Free Drills</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </article>
          </div>

          <p className="landing-unified-caption">
            All 3 paths feed one unified XP score, Rank ladder, Daily Streak (+2 monthly
            Auto-Shields), and 18 Achievements.
          </p>
        </section>

        {/* 3A. AI Knowledge Hub 5-Track Visual Syllabus Preview (High-Intent AI SEO & Entry Point) */}
        <section
          id="landing-ai-hub"
          className="landing-section"
          aria-labelledby="landing-ai-hub-heading"
        >
          <div className="landing-section-head landing-section-head-centered">
            <h2 id="landing-ai-hub-heading">AI Knowledge Hub: 30 Visual Courses Across 5 Tracks</h2>
            <p className="landing-section-lead">
              Built for Product Managers and builders shipping real AI features. Study Course 01
              free right now; unlock Courses 02–30 sequentially with Product Mastery Pro.
            </p>
          </div>

          <LandingAiHubMotionSvg />

          <div className="landing-ai-tracks-grid">
            {AI_TRACKS.map((track) => (
              <article key={track.id} className="landing-ai-track-card">
                <div className="landing-ai-track-top tabular-nums">
                  <span>TRACK {String(track.number).padStart(2, '0')}</span>
                  <span>
                    Courses {String(track.courseNumbers[0]).padStart(2, '0')}–
                    {String(track.courseNumbers[track.courseNumbers.length - 1]).padStart(2, '0')}
                  </span>
                </div>
                <h3>{track.title}</h3>
                <p>{track.subtitle}</p>
              </article>
            ))}
          </div>

          <div className="landing-ai-cta-strip">
            <button type="button" className="ai-btn-primary" onClick={() => onOpenAiCourse(1)}>
              <Sparkles size={15} aria-hidden="true" />
              <span>Try Course 01: ML, AI &amp; Deep Learning Free</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
            <button type="button" className="btn-secondary" onClick={onOpenAiHub}>
              <span>Browse All 30 AI Courses</span>
            </button>
          </div>
        </section>

        {/* 3B. Compact 7-Pillar Product Course Curriculum */}
        <section
          id="landing-curriculum"
          className="landing-section"
          aria-labelledby="landing-curriculum-heading"
        >
          <div className="landing-section-head landing-section-head-centered">
            <h2 id="landing-curriculum-heading">Product Course: 7 Connected Pillars</h2>
            <p className="landing-section-lead">
              Pillars 1 and 2 (7 full lessons) are live today; Pillars 3 through 7 unlock in
              sequence.{' '}
              <button type="button" className="landing-inline-link" onClick={onOpenOverview}>
                Browse full course map &rarr;
              </button>
            </p>
          </div>

          <div className="landing-pillars-grid">
            {CURRICULUM_PILLARS.map((pillar) => {
              const readyTopics = pillar.topics.filter((t) => t.status === 'completed');
              const isLive = readyTopics.length > 0;
              return (
                <article
                  key={pillar.id}
                  className="landing-pillar-card"
                  data-pillar={pillar.id}
                >
                  <div className="landing-pillar-top">
                    <span className="landing-pillar-num tabular-nums">
                      PILLAR {String(pillar.number).padStart(2, '0')}
                    </span>
                    <span className="landing-pillar-status" data-live={isLive ? 'true' : undefined}>
                      {isLive
                        ? `${readyTopics.length} Lessons · Live Now`
                        : `${pillar.topics.length} Lessons · ${pillar.companionNote ? 'Companion · ' : ''}Upcoming`}
                    </span>
                  </div>

                  <h3>{pillar.title}</h3>
                  <p>{pillar.subtitle}</p>

                  <div className="landing-pillar-links">
                    {pillar.topics.map((topic) =>
                      topic.status === 'completed' ? (
                        <button
                          key={topic.id}
                          type="button"
                          className="landing-topic-chip"
                          onClick={() => onStartLesson(topic.id)}
                          title={`Open Lesson ${topic.id}: ${topic.title}`}
                        >
                          {topic.id} · {topic.title.split('&')[0].trim()}
                        </button>
                      ) : (
                        <span
                          key={topic.id}
                          className="landing-topic-chip"
                          style={{ opacity: 0.62, cursor: 'default' }}
                        >
                          {topic.id}
                        </span>
                      )
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 4. Monthly / Yearly (-20%) Subscription Tiers + Free Preview Strip */}
        <section
          id="landing-pricing"
          className="landing-section"
          aria-labelledby="landing-pricing-heading"
        >
          <div className="landing-section-head landing-section-head-centered">
            <h2 id="landing-pricing-heading">Early Launch Offer — Save Up to 60%</h2>
            <p className="landing-section-lead">
              Lock in discounted launch pricing—unlock all 30 Visual AI Courses, the full Product
              Course, and Quiz Arena with Pro.
            </p>
          </div>

          {/* Persistent Scarcity Countdown Banner */}
          <div className="landing-offer-banner">
            <div className="landing-offer-copy">
              <Clock size={16} aria-hidden="true" />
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

          {/* Monthly / Yearly (+ Extra 20% Off) Segmented Billing Toggle */}
          <div className="billing-cycle-wrap">
            <div className="billing-cycle-toggle" role="group" aria-label="Billing interval">
              <button
                type="button"
                className="billing-cycle-btn"
                data-active={billingCycle === 'monthly' ? 'true' : undefined}
                aria-pressed={billingCycle === 'monthly'}
                onClick={() => {
                  if (billingCycle !== 'monthly') {
                    playPageFlip();
                    setBillingCycle('monthly');
                  }
                }}
              >
                Monthly
              </button>
              <button
                type="button"
                className="billing-cycle-btn"
                data-active={billingCycle === 'yearly' ? 'true' : undefined}
                aria-pressed={billingCycle === 'yearly'}
                onClick={() => {
                  if (billingCycle !== 'yearly') {
                    playPageFlip();
                    setBillingCycle('yearly');
                  }
                }}
              >
                <span>Yearly</span>
                <span className="billing-save-chip">+20% Off</span>
              </button>
            </div>
          </div>

          {/* Spacious 2-Card Primary Subscription Grid */}
          <div className="landing-pricing-grid">
            {/* Tier 1: Product Course ($9.99 -> $4.99/mo or $3.99/mo billed yearly) */}
            <article className="landing-plan-card">
              <div className="landing-plan-top">
                <h3>{SUBSCRIPTION_TIERS.course.name}</h3>
                {coursePricing.savingsBadge && (
                  <span className="landing-save-pill">{coursePricing.savingsBadge}</span>
                )}
              </div>
              <div className="landing-plan-price-row tabular-nums">
                {coursePricing.strikethroughMonthly && (
                  <span
                    className="landing-plan-original"
                    aria-label={coursePricing.regularPriceLabel ?? undefined}
                  >
                    {coursePricing.strikethroughMonthly}
                  </span>
                )}
                <span className="landing-plan-price">{coursePricing.monthlyDisplay}</span>
                <span className="landing-plan-cadence">/mo</span>
              </div>
              <span className="landing-plan-subnote">{coursePricing.billedNote}</span>

              <button
                type="button"
                className="btn-secondary landing-plan-btn"
                onClick={() =>
                  currentUser
                    ? onOpenAccount()
                    : onOpenAuth('signup', 'course', billingCycle)
                }
              >
                <span>
                  {currentUser
                    ? 'Manage Plan in Account'
                    : billingCycle === 'yearly'
                      ? 'Get Yearly Offer'
                      : 'Get Monthly Offer'}
                </span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>

              <ul className="landing-plan-list">
                {SUBSCRIPTION_TIERS.course.features.map((feat) => (
                  <li key={feat}>
                    <Check size={15} className="outcomes-check" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Tier 2: Product Mastery Pro — All 3 Paths ($13.99 -> $7.99/mo or $6.39/mo yearly) */}
            <article className="landing-plan-card" data-featured="true">
              <span className="landing-plan-sticker">
                {bundlePricing.savingsBadge
                  ? `All 3 Paths · ${bundlePricing.savingsBadge}`
                  : 'All 3 Paths · Best Value'}
              </span>
              <div className="landing-plan-top">
                <h3>{SUBSCRIPTION_TIERS.bundle.name}</h3>
              </div>
              <div className="landing-plan-price-row tabular-nums">
                {bundlePricing.strikethroughMonthly && (
                  <span
                    className="landing-plan-original"
                    aria-label={bundlePricing.regularPriceLabel ?? undefined}
                  >
                    {bundlePricing.strikethroughMonthly}
                  </span>
                )}
                <span className="landing-plan-price">{bundlePricing.monthlyDisplay}</span>
                <span className="landing-plan-cadence">/mo</span>
              </div>
              <span className="landing-plan-subnote">
                {bundlePricing.billedNote} · Upgrade or downgrade anytime
              </span>

              <button
                type="button"
                className="btn-primary landing-plan-btn"
                onClick={() =>
                  currentUser
                    ? onOpenAccount()
                    : onOpenAuth('signup', 'bundle', billingCycle)
                }
              >
                <Sparkles size={15} aria-hidden="true" />
                <span>
                  {currentUser
                    ? 'Manage Pro in Account'
                    : billingCycle === 'yearly'
                      ? 'Unlock Pro Yearly'
                      : 'Unlock Pro Monthly'}
                </span>
              </button>

              <ul className="landing-plan-list">
                {SUBSCRIPTION_TIERS.bundle.features.map((feat, idx) => (
                  <li key={feat}>
                    <Check size={15} className="outcomes-check" aria-hidden="true" />
                    {idx === 0 ? <strong>{feat}</strong> : <span>{feat}</span>}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {/* Slim Horizontal Free Preview Strip */}
          <div className="landing-free-strip">
            <div className="landing-free-copy">
              <ShieldCheck size={18} style={{ color: 'var(--color-success)', flexShrink: 0 }} aria-hidden="true" />
              <span>
                <strong>Try all 3 paths free</strong> — Lesson 1.1, AI Course 01 &amp; 5 Quiz Arena
                drills open with zero sign-up · Switch or cancel anytime
              </span>
            </div>
            <button type="button" className="btn-secondary" onClick={onOpenHub}>
              <span>Explore Hub Free</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* 5. Compact Collapsed FAQs + Slim Centered Final CTA */}
        <section id="landing-faq" className="landing-section" aria-labelledby="landing-faq-heading">
          <div className="landing-section-head landing-section-head-centered">
            <h2 id="landing-faq-heading">Frequently Asked Questions</h2>
          </div>

          <div className="landing-faq-list">
            {LANDING_FAQS.map((faq) => (
              <details
                key={faq.question}
                className="landing-faq-item"
                onToggle={() => playPageFlip()}
              >
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>

          <section className="landing-final-cta" aria-labelledby="landing-final-heading">
            <div className="landing-final-copy">
              <h2 id="landing-final-heading">Ready to Master Product &amp; Applied AI?</h2>
              <p>Start free across all 3 paths right now—or sign up in seconds to save your XP and streaks.</p>
            </div>
            <div className="landing-hero-ctas">
              <button
                type="button"
                className="btn-primary"
                onClick={() => (currentUser ? onOpenHub() : onOpenAuth('signup'))}
              >
                <span>{currentUser ? 'Open Learning Hub' : 'Create Free Account'}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn-secondary"
                style={{ background: 'var(--color-surface)', color: 'var(--color-ink)', borderColor: 'var(--color-ink-border)' }}
                onClick={() => onOpenAiCourse(1)}
              >
                <Cpu size={15} aria-hidden="true" />
                <span>Start AI Course 01 Free</span>
              </button>
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}
