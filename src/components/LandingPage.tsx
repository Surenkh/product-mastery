import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Cpu,
  Moon,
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
import { shouldAutoScrollToPricing } from '../utils/landingLocation';
import { trackValueEvent } from '../lib/analytics';
import { playPageFlip } from '../utils/soundEngine';
import { BrandEmblem } from './BrandEmblem';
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
  onOpenOverview: () => void;
  onOpenAiHub: () => void;
  onOpenAiCourse: (courseNumber: number) => void;
  onOpenArena: () => void;
  onOpenAuth: (mode: AuthMode, plan?: 'course' | 'bundle', cycle?: BillingCycle) => void;
  onOpenAccount: () => void;
  onStartCheckout?: (cycle: BillingCycle) => void;
  isPro?: boolean;
  entitlementReady?: boolean;
}

type PreviewTabId = 'course' | 'ai' | 'drills';

const PREVIEW_TABS: Array<{ id: PreviewTabId; label: string; caption: string }> = [
  {
    id: 'course',
    label: 'Product Course (Pillars 1–3 Live)',
    caption:
      'Pillars 1–3 are live with 10 lessons on operating models, customer discovery, and human-centered design. Pillars 4–7 are in development.',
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
    question: 'What is inside the 30-course AI Knowledge Hub?',
    answer:
      'The AI Knowledge Hub features 30 structured visual courses grouped into 5 tracks covering Machine Learning fundamentals, RAG and long context, CoALA agent memory, Model Context Protocol (MCP), Agent Skills, Agent2Agent (A2A), Multi-Agent teams, Spec-Driven Development, Human-in-the-Loop guardrails, and Enterprise AI Infrastructure. AI Course 01 is free, while Courses 02 through 30 are included with Product Mastery Pro and available immediately.',
  },
  {
    question: 'How do the 3 paths work together without getting overwhelming?',
    answer:
      'Product Course, AI Knowledge Hub, and Product Quiz Arena live as three equal, color-coded paths inside one distraction-free notebook workspace. Use the Quiz Arena for 5-minute daily judgment reps, advance through the 7-pillar Product Course for core product craft, and study the 30-course AI Knowledge Hub—all sharing one unified XP score, Rank ladder, Daily Streak with 2 monthly Auto-Shields, and 19 Achievements.',
  },
  {
    question: 'What is free, and how does Product Mastery Pro pricing work?',
    answer:
      'Lesson 1.1 can be read without an account, and visitors can try the free starter Arena drills. A free account includes Product Course Pillar 1 (lessons 1.1–1.3 plus the Pillar 1 capstone), AI Course 01, and 10 fixed repeatable Arena drills. Product Mastery Pro includes all 30 AI courses, all 131 live Arena drills, and every live Product Course lesson with sequential unlocking. Launch pricing is $8.99/month or $7.19/month when billed yearly ($86.28/year), shown against a $13.99 monthly list price. The launch offer ends 31 January 2027.',
  },
  {
    question: 'How is this different from generic video courses or blog summaries?',
    answer:
      'Passive videos are hard to apply on Monday morning. Product Mastery teaches rare, high-leverage product operating models and real production AI architectures through interactive visual diagrams, worked workplace artifacts, 5-question unlock gates, and pencil action playbooks.',
  },
];

const STARTER_PLAN_FEATURES = [
  'Full Product Course Pillar 1 (Lessons 1.1 to 1.3 + Pillar 1 Capstone)',
  'AI Knowledge Hub Course 01',
  '10 fixed repeatable Product Quiz Arena drills',
  'Cloud progress sync, XP, streaks, and mastery stamps',
];

const PRO_PLAN_FEATURES = [
  'All 30 visual AI courses, available immediately',
  'All live Product Course lessons: Pillars 1 to 3 now, Pillars 4 to 7 included as released',
  'All 131 Product Quiz Arena drills',
  'Unified XP, mastery tracking, streaks, and achievements',
];

function scrollToAnchor(id: string) {
  playPageFlip();
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function OfferCountdownTimer() {
  const [deadlineMs, setDeadlineMs] = useState<number>(() => getOrCreateOfferDeadline());
  const [msLeft, setMsLeft] = useState<number>(() => Math.max(0, deadlineMs - Date.now()));

  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.hidden) return;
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

  return (
    <div
      className="landing-countdown"
      aria-live="off"
      aria-label="Launch offer countdown timer"
      suppressHydrationWarning
    >
      <span className="landing-countdown-prefix">Ends in</span>
      <span className="landing-timer-chip" suppressHydrationWarning>{timer.days}d</span>
      <span className="landing-timer-sep" aria-hidden="true">:</span>
      <span className="landing-timer-chip" suppressHydrationWarning>{timer.hours}h</span>
      <span className="landing-timer-sep" aria-hidden="true">:</span>
      <span className="landing-timer-chip" suppressHydrationWarning>{timer.mins}m</span>
      <span className="landing-timer-sep" aria-hidden="true">:</span>
      <span className="landing-timer-chip" suppressHydrationWarning>{timer.secs}s</span>
    </div>
  );
}

export function LandingPage({
  theme,
  soundEnabled,
  currentUser,
  onToggleTheme,
  onToggleSound,
  onStartLesson,
  onOpenOverview,
  onOpenAiHub,
  onOpenAiCourse,
  onOpenArena,
  onOpenAuth,
  onOpenAccount,
  onStartCheckout,
  isPro = false,
  entitlementReady = true,
}: LandingPageProps) {
  const [activePreviewTab, setActivePreviewTab] = useState<PreviewTabId>('ai');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('yearly');
  const pricingSectionRef = useRef<HTMLElement | null>(null);
  const pricingViewTrackedRef = useRef(false);

  const displayName = currentUser ? getUserDisplayName(currentUser) : '';
  const bundlePricing = getPriceSummary('bundle', billingCycle);
  const currentPreview =
    PREVIEW_TABS.find((t) => t.id === activePreviewTab) ?? PREVIEW_TABS[0];

  // The review/pricing path /pricing should open on the pricing section.
  // Also handle in-app hash changes to #pricing without a full page reload.
  useEffect(() => {
    let rafId: number | null = null;
    let settleTimer: number | null = null;

    function jumpToPricing() {
      const pricing = document.getElementById('pricing');
      if (pricing) pricing.scrollIntoView({ behavior: 'auto', block: 'start' });
    }

    function schedulePricingJump() {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (settleTimer !== null) window.clearTimeout(settleTimer);
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        jumpToPricing();
        // A second pass catches layout shifts after fonts and lazy visuals settle.
        settleTimer = window.setTimeout(() => {
          settleTimer = null;
          jumpToPricing();
        }, 150);
      });
    }

    function onLocationChange() {
      if (shouldAutoScrollToPricing()) schedulePricingJump();
    }

    onLocationChange();
    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('load', onLocationChange);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (settleTimer !== null) window.clearTimeout(settleTimer);
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('load', onLocationChange);
    };
  }, []);

  useEffect(() => {
    const section = pricingSectionRef.current;
    if (!section || !entitlementReady || isPro || pricingViewTrackedRef.current) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || pricingViewTrackedRef.current) {
          return;
        }
        pricingViewTrackedRef.current = true;
        trackValueEvent('paywall_view', {
          paywall_source: 'landing_pricing',
          content_path: 'all',
          content_id: 'product_mastery_pro',
        });
        observer.disconnect();
      },
      { threshold: 0.25 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [entitlementReady, isPro]);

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
            <BrandEmblem />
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
              AI Hub
            </button>
            <button type="button" className="landing-nav-link" onClick={onOpenArena}>
              Quiz Arena
            </button>
            <button
              type="button"
              className="landing-nav-link"
              onClick={() => scrollToAnchor('pricing')}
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
                  onClick={onOpenOverview}
                >
                  <span>Product Course</span>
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
                  <span>Try Free</span>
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
              Interactive Product Management course, 30 visual AI courses, and 131 scenario
              drills. Build discovery, strategy, and applied AI judgment in 5 minutes a day.
            </p>

            <div className="landing-hero-ctas">
              <button type="button" className="btn-primary" onClick={onOpenOverview}>
                <span>{currentUser ? 'Open Product Course' : 'Explore Product Course Free'}</span>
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
              </div>
              <h3>Product Course</h3>
              <p>
                Pillars 1–3 are live with 10 lessons covering empowered operating models,
                discovery, and human-centered design. Pillars 4–7 are in development.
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
              </div>
              <h3>AI Knowledge Hub</h3>
              <p>
                30 visual AI courses with interactive diagrams and 5-question mastery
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

          <figure className="landing-raster-preview">
            <img
              src="/og-image.webp"
              alt="Product Mastery overview: interactive Product Management course, 30 visual AI courses, and 131 scenario drills for product managers"
              width={1200}
              height={630}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              One learning workspace for Product Management foundations, visual AI courses, and
              scenario-based product judgment practice.
            </figcaption>
          </figure>

          <p className="landing-unified-caption">
            All 3 paths feed one unified XP score, Rank ladder, Daily Streak (+2 monthly
            Auto-Shields), and 19 Achievements.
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
              free right now; Courses 02–30 open immediately with Product Mastery Pro.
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
              Pillars 1, 2, and 3 (10 full lessons) are live today; Pillars 4 through 7 unlock in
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
                          style={{ cursor: 'default' }}
                          title="Upcoming lesson"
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
          id="pricing"
          ref={pricingSectionRef}
          className="landing-section"
          aria-labelledby="landing-pricing-heading"
        >
          <div className="landing-section-head landing-section-head-centered">
            <h2 id="landing-pricing-heading">Start free. Go Pro when you want every path.</h2>
            <p className="landing-section-lead">
              Starter is free forever. Product Mastery Pro adds all 30 AI courses, every live
              Product Course lesson, and all 131 Quiz Arena drills. Founding Launch pricing runs
              through 31 January 2027.
            </p>
          </div>

          {/* Persistent Scarcity Countdown Banner */}
          <div className="landing-offer-banner">
            <div className="landing-offer-copy">
              <Clock size={16} aria-hidden="true" />
              <span className="landing-offer-label">Launch Offer</span>
              <span>$8.99/month or $7.19/month billed yearly</span>
            </div>

            <OfferCountdownTimer />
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

          {/* Starter + Pro comparison */}
          <div className="landing-pricing-grid">
            <article className="landing-plan-card landing-plan-card-free">
              <div className="landing-plan-top">
                <h3>Starter</h3>
                <span className="landing-save-pill">Free forever</span>
              </div>
              <div className="landing-plan-price-row tabular-nums">
                <span className="landing-plan-price">$0</span>
                <span className="landing-plan-cadence">/ forever</span>
              </div>
              <span className="landing-plan-subnote">
                Explore the active learning loop with zero commitment.
              </span>

              <button
                type="button"
                className="btn-secondary landing-plan-btn landing-plan-btn-free"
                onClick={() => {
                  if (currentUser) {
                    onOpenOverview();
                  } else {
                    playPageFlip();
                    onOpenAuth('signup');
                  }
                }}
              >
                <span>{currentUser ? 'Open Product Course' : 'Try Free'}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>

              <ul className="landing-plan-list">
                {STARTER_PLAN_FEATURES.map((feat, idx) => (
                  <li key={feat}>
                    <Check size={15} className="outcomes-check" aria-hidden="true" />
                    {idx === 0 ? <strong>{feat}</strong> : <span>{feat}</span>}
                  </li>
                ))}
              </ul>
            </article>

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
              <span className="landing-plan-launch-note">
                Founding Launch through 31 Jan 2027
              </span>

              <button
                type="button"
                className="btn-primary landing-plan-btn"
                onClick={() => {
                  if (currentUser && !isPro && onStartCheckout) {
                    onStartCheckout(billingCycle);
                  } else if (currentUser) {
                    onOpenAccount();
                  } else {
                    onOpenAuth('signup');
                  }
                }}
              >
                <Sparkles size={15} aria-hidden="true" />
                <span>
                  {currentUser && !isPro && onStartCheckout
                    ? `Continue with Pro (${billingCycle === 'yearly' ? 'Yearly' : 'Monthly'})`
                    : currentUser
                      ? isPro
                        ? 'Pro Active · Open Account'
                        : 'Open Your Account'
                      : 'Create a Free Account'}
                </span>
              </button>

              <ul className="landing-plan-list">
                {PRO_PLAN_FEATURES.map((feat, idx) => (
                  <li key={feat}>
                    <Check size={15} className="outcomes-check" aria-hidden="true" />
                    {idx === 0 ? <strong>{feat}</strong> : <span>{feat}</span>}
                  </li>
                ))}
              </ul>
            </article>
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
              <p>
                Create a free account to unlock Pillar 1, AI Course 01, and 10 Arena drills, and
                save your XP and streaks.
              </p>
            </div>
            <div className="landing-hero-ctas">
              <button
                type="button"
                className="btn-primary"
                onClick={() => (currentUser ? onOpenOverview() : onOpenAuth('signup'))}
              >
                <span>{currentUser ? 'Open Product Course' : 'Create Free Account'}</span>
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
          <p>
            © 2026 Product Mastery · Operated by Suren Khachatryan, Individual, Yerevan, Republic of Armenia ·{' '}
            <a href="mailto:support@productmastery.app">support@productmastery.app</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
