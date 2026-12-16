import { ArrowRight, Award, BookOpen, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { ALL_TOPICS, BOOK_CATALOG, CURRICULUM_PILLARS } from '../data/curriculum';
import { getPillarCapstone } from '../data/capstones';
import type { AuthUser } from '../types/auth';
import type { CourseProgressState } from '../types/course';
import { canAccessCapstone, canAccessTopic } from '../utils/accessControl';
import { playPageFlip } from '../utils/soundEngine';
import { BrandEmblem } from './BrandEmblem';

interface CourseOverviewProps {
  progress: CourseProgressState;
  currentUser: AuthUser | null;
  onOpenTopic: (topicId: string) => void;
  onOpenCapstone: (pillarId: string) => void;
}

const PILLAR_META: Record<string, { short: string; tone: string; x: number; y: number }> = {
  'pillar-1': { short: 'Operating Model', tone: 'p1', x: 30, y: 40 },
  'pillar-2': { short: 'Discovery & Value', tone: 'p2', x: 308, y: 40 },
  'pillar-3': { short: 'UX & Habits', tone: 'p3', x: 586, y: 40 },
  'pillar-4': { short: 'Lean & Sprints', tone: 'p4', x: 30, y: 186 },
  'pillar-5': { short: 'Analytics & ML', tone: 'p5', x: 308, y: 186 },
  'pillar-6': { short: 'GTM & Growth', tone: 'p6', x: 586, y: 186 },
  'pillar-7': { short: 'Leadership & EQ', tone: 'p7', x: 16, y: 296 },
};

const STAGE_CONNECTORS: Array<{ x1: number; y1: number; x2: number; y2: number; tone: string }> = [
  { x1: 274, y1: 77, x2: 302, y2: 77, tone: 'p1' },
  { x1: 552, y1: 77, x2: 580, y2: 77, tone: 'p2' },
  { x1: 274, y1: 223, x2: 302, y2: 223, tone: 'p4' },
  { x1: 552, y1: 223, x2: 580, y2: 223, tone: 'p5' },
];

export function CourseOverview({
  progress,
  currentUser,
  onOpenTopic,
  onOpenCapstone,
}: CourseOverviewProps) {
  const completedTopics = ALL_TOPICS.filter((t) => t.status === 'completed');
  const masteredTopics = completedTopics.filter((t) => progress.quizzes[t.id]?.passed);
  const masteryPct =
    completedTopics.length > 0 ? Math.round((masteredTopics.length / completedTopics.length) * 100) : 0;
  const canonicalBooksCount = Object.keys(BOOK_CATALOG).length;

  function scrollToPillar(pillarId: string) {
    playPageFlip();
    const el = document.getElementById(pillarId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="overview-container">
      <aside className="overview-mobile-progress" aria-label="Course mastery progress">
        <div className="overview-mobile-progress-top">
          <span className="overview-mobile-progress-label">COURSE MASTERY</span>
          <span className="overview-mobile-progress-value tabular-nums">
            {masteryPct}% · {masteredTopics.length}/{completedTopics.length} mastered
          </span>
        </div>
        <div
          className="overview-mobile-progress-track"
          role="progressbar"
          aria-valuenow={masteryPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Course mastery"
        >
          <div
            className="overview-mobile-progress-fill"
            style={{ width: `${masteryPct}%` }}
          />
        </div>
      </aside>

      {/* Vivid Overview Hero */}
      <header className="overview-hero">
        <h1 id="main-heading" tabIndex={-1}>
          Product Mastery
        </h1>
        <p>
          A practical product course built directly from {canonicalBooksCount} canonical books across{' '}
          {CURRICULUM_PILLARS.length} topic areas and {ALL_TOPICS.length} ordered lessons. Every lesson pairs visual
          diagrams with book-cited examples and a practice quiz.
        </p>

        <div className="overview-actions">
          {completedTopics[0] && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => onOpenTopic(completedTopics[0].id)}
            >
              <span>Start Lesson {completedTopics[0].id}: Operating Models</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          )}
          <span className="meta-pill tabular-nums">
            <BookOpen size={13} aria-hidden="true" />
            <span>
              {completedTopics.length} of {ALL_TOPICS.length} lessons ready · {masteredTopics.length} passed
            </span>
          </span>
        </div>

        {/* 7-Pillar Semantic Quick-Jump Legend */}
        <div className="overview-pillar-legend" aria-label="Jump to course pillar">
          {CURRICULUM_PILLARS.map((pillar) => {
            const meta = PILLAR_META[pillar.id];
            return (
              <button
                key={pillar.id}
                type="button"
                className="legend-jump-pill"
                data-pillar={pillar.id}
                onClick={() => scrollToPillar(pillar.id)}
              >
                <span className="legend-dot" aria-hidden="true" />
                <span>
                  {String(pillar.number).padStart(2, '0')} {meta.short}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Clean 2-Stage Core Progression + Cross-Cutting Companion Foundation */}
      <section className="study-plate">
        <div className="study-plate-head">
          <div className="section-title-group">
            <BrandEmblem />
            <h2>How the 7 Pillars Connect</h2>
          </div>
          <span className="lab-hint">Click any pillar to jump to its lessons</span>
        </div>
        <p className="study-lead">
          Six core pillars advance across two stages—from team foundations, discovery, and design into lean validation,
          analytics, and growth—supported throughout by Pillar 7 Leadership &amp; Emotional Intelligence.
        </p>

        <div className="visual-stage">
          <svg
            viewBox="0 0 860 366"
            role="img"
            aria-label="Structured 7-pillar Product Management curriculum map: Stage 1 flows from Operating Model through Discovery & Value to UX & Habits; Stage 2 flows from Lean & Sprints through Analytics & Machine Learning to Go-To-Market & Growth; Pillar 7 Leadership & Emotional Intelligence spans underneath as a companion foundation supporting all six pillars."
            style={{ width: '100%', minWidth: 540, height: 'auto', display: 'block' }}
          >
            <title>Product Management 7-Pillar Learning Progression</title>
            <defs>
              <marker
                id="atlas-arrow"
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--color-ink-muted)" />
              </marker>
              <marker
                id="companion-arrow"
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--p7-border)" />
              </marker>
            </defs>

            {/* Stage 1 Container Band */}
            <rect
              x="16"
              y="12"
              width="828"
              height="114"
              rx="12"
              fill="var(--color-surface-sunk)"
              stroke="var(--color-border-quiet)"
              strokeWidth="1.4"
              strokeDasharray="5 4"
            />
            <text
              x="30"
              y="30"
              fill="var(--color-ink-muted)"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              letterSpacing="0.06em"
            >
              STAGE 1 · FOUNDATIONS, DISCOVERY &amp; DESIGN
            </text>

            {/* Stage 1 -> Stage 2 Vertical Transition */}
            <line
              x1="430"
              y1="126"
              x2="430"
              y2="152"
              stroke="var(--color-ink-muted)"
              strokeWidth="2.2"
              markerEnd="url(#atlas-arrow)"
            />
            <text
              x="444"
              y="145"
              fill="var(--color-ink-muted)"
              fontSize="9"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              letterSpacing="0.05em"
            >
              VALIDATED INSIGHTS → BUILD &amp; SCALE
            </text>

            {/* Stage 2 Container Band */}
            <rect
              x="16"
              y="158"
              width="828"
              height="114"
              rx="12"
              fill="var(--color-surface-sunk)"
              stroke="var(--color-border-quiet)"
              strokeWidth="1.4"
              strokeDasharray="5 4"
            />
            <text
              x="30"
              y="176"
              fill="var(--color-ink-muted)"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              letterSpacing="0.06em"
            >
              STAGE 2 · VALIDATION, ANALYTICS &amp; GROWTH
            </text>

            {/* Clean Horizontal Arrows Within Each Stage */}
            {STAGE_CONNECTORS.map((edge, i) => (
              <line
                key={i}
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                stroke={`var(--${edge.tone}-border)`}
                strokeWidth="2.2"
                markerEnd="url(#atlas-arrow)"
              />
            ))}

            {/* Companion Upward Support Ticks (Pillar 07 -> All 6 Pillars) */}
            {[152, 430, 708].map((cx) => (
              <line
                key={cx}
                x1={cx}
                y1="296"
                x2={cx}
                y2="276"
                stroke="var(--p7-border)"
                strokeWidth="1.8"
                strokeDasharray="3 3"
                markerEnd="url(#companion-arrow)"
              />
            ))}

            {/* Pillars 01–06 Core Nodes */}
            {CURRICULUM_PILLARS.filter((p) => p.id !== 'pillar-7').map((pillar) => {
              const meta = PILLAR_META[pillar.id];
              const readyCount = pillar.topics.filter((t) => t.status === 'completed').length;
              const hasActive = readyCount > 0;
              const main = `var(--${meta.tone}-main)`;
              const tint = `var(--${meta.tone}-tint)`;
              const border = `var(--${meta.tone}-border)`;
              const ink = `var(--${meta.tone}-ink)`;

              return (
                <g
                  key={pillar.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Jump to Pillar ${pillar.number}: ${pillar.title}`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => scrollToPillar(pillar.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      scrollToPillar(pillar.id);
                    }
                  }}
                >
                  <rect
                    x={meta.x}
                    y={meta.y}
                    width="244"
                    height="74"
                    rx="10"
                    fill={tint}
                    stroke={hasActive ? 'var(--color-ink-border)' : border}
                    strokeWidth={hasActive ? '2.2' : '1.7'}
                  />
                  {/* Solid Semantic Pillar Badge */}
                  <rect
                    x={meta.x + 12}
                    y={meta.y + 13}
                    width="28"
                    height="22"
                    rx="5"
                    fill={main}
                    stroke="var(--color-ink-border)"
                    strokeWidth="1.4"
                  />
                  <text
                    x={meta.x + 26}
                    y={meta.y + 27.5}
                    textAnchor="middle"
                    fill="var(--pillar-btn-text)"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                  >
                    {String(pillar.number).padStart(2, '0')}
                  </text>
                  <text
                    x={meta.x + 48}
                    y={meta.y + 29}
                    fill={ink}
                    fontSize="15.5"
                    fontWeight="400"
                    fontFamily="var(--font-display)"
                  >
                    {meta.short}
                  </text>
                  {hasActive && (
                    <g>
                      <rect
                        x={meta.x + 194}
                        y={meta.y + 14}
                        width="38"
                        height="18"
                        rx="9"
                        fill="var(--note-lime)"
                        stroke="var(--color-ink-border)"
                        strokeWidth="1.2"
                      />
                      <text
                        x={meta.x + 213}
                        y={meta.y + 26}
                        textAnchor="middle"
                        fill="var(--color-ink-on-sticker)"
                        fontSize="8.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                      >
                        LIVE
                      </text>
                    </g>
                  )}
                  <text
                    x={meta.x + 12}
                    y={meta.y + 57}
                    fill="var(--color-ink-secondary)"
                    fontSize="11.5"
                    fontWeight="600"
                    fontFamily="var(--font-sans)"
                  >
                    {readyCount}/{pillar.topics.length} ready · Topics {pillar.topics[0].id}–
                    {pillar.topics[pillar.topics.length - 1].id}
                  </text>
                </g>
              );
            })}

            {/* Pillar 07 Full-Width Cross-Cutting Companion Foundation Bar */}
            {(() => {
              const p7 = CURRICULUM_PILLARS.find((p) => p.id === 'pillar-7');
              if (!p7) return null;
              const readyCount = p7.topics.filter((t) => t.status === 'completed').length;
              return (
                <g
                  role="button"
                  tabIndex={0}
                  aria-label={`Jump to Pillar 7 Companion Foundation: ${p7.title}`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => scrollToPillar(p7.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      scrollToPillar(p7.id);
                    }
                  }}
                >
                  <rect
                    x="16"
                    y="296"
                    width="828"
                    height="56"
                    rx="11"
                    fill="var(--p7-tint)"
                    stroke="var(--p7-border)"
                    strokeWidth="2"
                  />
                  <rect
                    x="30"
                    y="313"
                    width="30"
                    height="22"
                    rx="5"
                    fill="var(--p7-main)"
                    stroke="var(--color-ink-border)"
                    strokeWidth="1.4"
                  />
                  <text
                    x="45"
                    y="327.5"
                    textAnchor="middle"
                    fill="var(--pillar-btn-text)"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                  >
                    07
                  </text>
                  <text
                    x="72"
                    y="329"
                    fill="var(--p7-ink)"
                    fontSize="16"
                    fontWeight="400"
                    fontFamily="var(--font-display)"
                  >
                    Product Leadership, Influence &amp; Emotional Intelligence
                  </text>
                  <text
                    x="448"
                    y="328"
                    fill="var(--color-ink-secondary)"
                    fontSize="11.5"
                    fontWeight="600"
                    fontFamily="var(--font-sans)"
                  >
                    {readyCount}/{p7.topics.length} ready · Topics 7.1–7.3
                  </text>
                  <rect
                    x="616"
                    y="313"
                    width="214"
                    height="22"
                    rx="11"
                    fill="var(--color-surface)"
                    stroke="var(--p7-border)"
                    strokeWidth="1.3"
                  />
                  <text
                    x="723"
                    y="327"
                    textAnchor="middle"
                    fill="var(--p7-ink)"
                    fontSize="8.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                  >
                    COMPANION FOUNDATION · ALL PILLARS
                  </text>
                </g>
              );
            })()}
          </svg>
        </div>
        <div className="study-mobile-map" aria-label="7-pillar product management curriculum map">
          {CURRICULUM_PILLARS.map((pillar) => {
            const meta = PILLAR_META[pillar.id];
            const readyCount = pillar.topics.filter((topic) => topic.status === 'completed').length;
            return (
              <button
                key={pillar.id}
                type="button"
                className="study-mobile-pillar"
                data-pillar={pillar.id}
                onClick={() => scrollToPillar(pillar.id)}
              >
                <span className="study-mobile-pillar-top">
                  <span className="study-mobile-pillar-num tabular-nums">
                    {String(pillar.number).padStart(2, '0')}
                  </span>
                  <span className="study-mobile-pillar-title">{meta.short}</span>
                </span>
                <span className="study-mobile-pillar-meta">
                  {pillar.companionNote ? 'Companion foundation' : `Stage ${pillar.number <= 3 ? 1 : 2}`}
                  {' · '}
                  {readyCount}/{pillar.topics.length} ready
                </span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </section>

      {/* Complete 7-Pillar Color-Coded Syllabus Atlas */}
      <div className="pillar-catalog">
        {CURRICULUM_PILLARS.map((pillar) => {
          const capstone = getPillarCapstone(pillar.id);
          const capstoneState = progress.capstones[pillar.id];
          const capstonePassed = Boolean(capstoneState?.passed);
          const capstoneAccessible = canAccessCapstone(currentUser, pillar.id);

          return (
            <section key={pillar.id} id={pillar.id} className="pillar-atlas-card" data-pillar={pillar.id}>
              <div className="pillar-atlas-head">
                <div className="pillar-head-title-wrap">
                  <span className="pillar-hero-badge tabular-nums">
                    {String(pillar.number).padStart(2, '0')}
                  </span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p className="pillar-section-subtitle">{pillar.subtitle}</p>
                  </div>
                </div>
                <div className="pillar-head-pills">
                  {pillar.companionNote && (
                    <span className="companion-pill">{pillar.companionNote}</span>
                  )}
                  <span className="pillar-count-pill tabular-nums">{pillar.topics.length} lessons</span>
                </div>
              </div>

              <div>
                {pillar.topics.map((topic) => {
                  const isCompleted = topic.status === 'completed';
                  const quizState = progress.quizzes[topic.id];
                  const isMastered = Boolean(quizState?.passed);
                  const topicAccessible = canAccessTopic(currentUser, topic.id);

                  return (
                    <div key={topic.id} className="pillar-topic-row" data-status={topic.status}>
                      <div className="topic-row-index">
                        <span className="topic-row-num">{topic.id}</span>
                        <span className="topic-row-kind">Lesson</span>
                      </div>

                      <div>
                        <div className="topic-row-title">{topic.title}</div>
                        <p className="topic-row-desc">{topic.skillSummary}</p>
                        <div className="topic-row-sources">
                          {topic.sources.map((src) => (
                            <span key={`${topic.id}-${src.bookId}`} className="source-mini-tag">
                              {BOOK_CATALOG[src.bookId]?.shortTitle ?? src.bookId}
                            </span>
                          ))}
                          {topic.prerequisites.length > 0 && (
                            <span className="prereq-inline tabular-nums">
                              Builds on {topic.prerequisites.join(', ')}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="topic-row-actions">
                        {isCompleted ? (
                          <>
                            <button
                              type="button"
                              className={topicAccessible ? 'btn-primary' : 'btn-secondary'}
                              onClick={() => onOpenTopic(topic.id)}
                              disabled={!topicAccessible && Boolean(currentUser)}
                            >
                              {!topicAccessible && (
                                <Lock size={13} aria-hidden="true" />
                              )}
                              <span>
                                {!topicAccessible
                                  ? currentUser
                                    ? 'Pro required'
                                    : 'Sign up to unlock'
                                  : isMastered
                                    ? 'Review Lesson'
                                    : !currentUser
                                      ? 'Free Preview'
                                      : 'Open Lesson'}
                              </span>
                              <ArrowRight size={14} aria-hidden="true" />
                            </button>
                            {quizState && (
                              <span
                                className="meta-pill tabular-nums"
                                data-tone={isMastered ? 'success' : undefined}
                              >
                                {isMastered ? (
                                  <CheckCircle2 size={12} aria-hidden="true" />
                                ) : (
                                  <Sparkles size={12} aria-hidden="true" />
                                )}
                                <span>
                                  Best {quizState.bestScore}/{quizState.totalQuestions}
                                </span>
                              </span>
                            )}
                          </>
                        ) : (
                          <span className="topic-upcoming-pill">Upcoming</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pillar Synthesis Capstone Milestone */}
              <div className="pillar-capstone-row">
                <div className="pillar-capstone-left">
                  <Award size={16} style={{ color: 'var(--color-ink-on-sticker)', flexShrink: 0 }} aria-hidden="true" />
                  <span>
                    <strong>Pillar {pillar.number} Capstone:</strong> Cross-lesson synthesis connecting{' '}
                    {pillar.topics[0].id}–{pillar.topics[pillar.topics.length - 1].id}
                  </span>
                </div>

                {capstone ? (
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => onOpenCapstone(pillar.id)}
                    disabled={!capstoneAccessible && Boolean(currentUser)}
                  >
                    {!capstoneAccessible && (
                      <Lock size={13} aria-hidden="true" />
                    )}
                    <span>
                      {!capstoneAccessible
                        ? currentUser
                          ? 'Pro required'
                          : 'Sign up to unlock'
                        : capstonePassed
                          ? `Passed (${capstoneState.bestScore}/${capstoneState.totalQuestions})`
                          : 'Take Capstone'}
                    </span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                ) : (
                  <span className="topic-upcoming-pill">
                    Unlocks after Pillar {pillar.number} lessons
                  </span>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
