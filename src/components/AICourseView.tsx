import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  GitBranch,
  Layers,
  Lightbulb,
  Lock,
  Sparkles,
} from 'lucide-react';
import { AI_COURSE_MAP, getTrackForCourse } from '../data/aiHubCatalog';
import { getCachedAiCourseContent, loadAiCourseContent, prefetchAiCourse } from '../data/aiTracks';
import type { AiCourseContent } from '../types/aiHub';
import type { AuthUser, BillingCycle } from '../types/auth';
import type { CourseProgressState } from '../types/course';
import {
  AI_TOTAL_COURSES,
  getAiCourseAccessStatus,
  getNextSequentialAiCourseNumber,
  getPassedAiCourseNumbers,
  isProUser,
} from '../utils/accessControl';
import { playPageFlip } from '../utils/soundEngine';
import { trackValueEvent } from '../lib/analytics';
import { AIProGateCard } from './AIProGateCard';
import { NotebookQuizRunner } from './NotebookQuizRunner';
import { AICourseDiagram } from './visuals/ai/AICourseDiagram';

interface AICourseViewProps {
  courseNumber: number;
  currentUser: AuthUser | null;
  progress: CourseProgressState;
  analyticsReady?: boolean;
  onBackToRoadmap: () => void;
  onSelectCourse: (courseNumber: number) => void;
  onMarkVisualStudied: (courseNumber: number) => void;
  onSelectAiQuizOption: (courseNumber: number, questionId: string, optionId: string) => void;
  onCheckAiQuizQuestion: (courseNumber: number, questionId: string) => void;
  onSelectAndCheckAiQuiz: (courseNumber: number, questionId: string, optionId: string) => void;
  onCheckAllAiQuiz: (courseNumber: number) => void;
  onResetAiQuiz: (courseNumber: number) => void;
  onRequireSignupPro: (cycle: BillingCycle, targetCourseNumber?: number) => void;
  onSignIn: (targetCourseNumber?: number) => void;
  onUpgradeToPro?: (cycle: BillingCycle) => void;
}

type AiCourseTabId = 'guide' | 'quiz';

const SECTION_VARIANTS = ['flashcards', 'marker-tracks', 'sticky-board', 'bridge-split'] as const;
type SectionVariant = (typeof SECTION_VARIANTS)[number];

type ParsedBullet =
  | { kind: 'chain'; steps: string[] }
  | { kind: 'term'; term: string; subtag?: string; desc: string }
  | { kind: 'plain'; text: string };

function parseAiBullet(raw: string): ParsedBullet {
  const colonIdx = raw.indexOf(':');
  const firstArrowIdx = raw.indexOf('→');
  const colonLeadsBullet =
    colonIdx > 1 && colonIdx <= 68 && (firstArrowIdx === -1 || colonIdx < firstArrowIdx);
  if (!colonLeadsBullet) {
    const arrowParts = raw.split(/\s*→\s*/);
    if (arrowParts.length >= 3) {
      return { kind: 'chain', steps: arrowParts };
    }
  }
  if (colonLeadsBullet) {
    const left = raw.slice(0, colonIdx).trim();
    const desc = raw.slice(colonIdx + 1).trim();
    const parenMatch = left.match(/^(.+?)\s*\(([^)]+)\)$/);
    if (parenMatch) {
      return { kind: 'term', term: parenMatch[1].trim(), subtag: parenMatch[2].trim(), desc };
    }
    return { kind: 'term', term: left, desc };
  }
  return { kind: 'plain', text: raw };
}

function renderWithArrows(text: string) {
  if (!text.includes('→')) return text;
  const parts = text.split('→');
  return parts.map((part, idx) => (
    <span key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <span className="ai-inline-arrow" aria-hidden="true">
          →
        </span>
      )}
    </span>
  ));
}

function renderVariantIcon(variant: SectionVariant) {
  switch (variant) {
    case 'flashcards':
      return <Layers size={13} aria-hidden="true" />;
    case 'marker-tracks':
      return <GitBranch size={13} aria-hidden="true" />;
    case 'sticky-board':
      return <Compass size={13} aria-hidden="true" />;
    case 'bridge-split':
      return <Sparkles size={13} aria-hidden="true" />;
  }
}

export function AICourseView({
  courseNumber,
  currentUser,
  progress,
  analyticsReady = true,
  onBackToRoadmap,
  onSelectCourse,
  onMarkVisualStudied,
  onSelectAiQuizOption,
  onCheckAiQuizQuestion,
  onSelectAndCheckAiQuiz,
  onCheckAllAiQuiz,
  onResetAiQuiz,
  onRequireSignupPro,
  onSignIn,
  onUpgradeToPro,
}: AICourseViewProps) {
  const [activeTab, setActiveTab] = useState<AiCourseTabId>('guide');
  const [course, setCourse] = useState<AiCourseContent | null>(
    () => getCachedAiCourseContent(courseNumber) ?? null
  );
  const [loading, setLoading] = useState<boolean>(() => !getCachedAiCourseContent(courseNumber));

  const passedNumbers = getPassedAiCourseNumbers(progress);
  const accessStatus = getAiCourseAccessStatus(currentUser, courseNumber, passedNumbers);
  const userIsPro = isProUser(currentUser);
  const meta = AI_COURSE_MAP[courseNumber];
  const track = getTrackForCourse(courseNumber);
  const nextSeqNumber = getNextSequentialAiCourseNumber(passedNumbers);

  const isLockedAccess = accessStatus === 'pro-locked' || accessStatus === 'sequential-locked';

  useEffect(() => {
    setActiveTab('guide');
  }, [courseNumber]);

  useEffect(() => {
    if (!analyticsReady || isLockedAccess || !meta) return;
    const priorQuiz = progress.aiCourses?.[courseNumber];
    const priorScorePct =
      priorQuiz && priorQuiz.totalQuestions > 0
        ? Math.round((priorQuiz.bestScore / priorQuiz.totalQuestions) * 100)
        : 0;
    trackValueEvent('ai_course_start', {
      content_id: String(courseNumber),
      track_id: meta.trackId,
      score_pct: priorScorePct,
    });
  }, [analyticsReady, courseNumber, isLockedAccess, meta]);

  useEffect(() => {
    if (isLockedAccess) {
      setLoading(false);
      return;
    }

    const cached = getCachedAiCourseContent(courseNumber);
    if (cached) {
      setCourse(cached);
      setLoading(false);
      if (courseNumber < AI_TOTAL_COURSES) prefetchAiCourse(courseNumber + 1);
      return;
    }

    let cancelled = false;
    setLoading(true);
    void loadAiCourseContent(courseNumber).then((loaded) => {
      if (cancelled) return;
      setCourse(loaded);
      setLoading(false);
      if (courseNumber < AI_TOTAL_COURSES) prefetchAiCourse(courseNumber + 1);
    });
    return () => {
      cancelled = true;
    };
  }, [courseNumber, isLockedAccess]);

  const parsedSections = useMemo(
    () =>
      (course?.sections ?? []).map((section) => {
        const parsedBullets = (section.bullets ?? []).map(parseAiBullet);
        const isChainBlock =
          parsedBullets.length >= 3 &&
          parsedBullets.filter((b) => b.kind === 'chain').length >= 3;
        return { section, parsedBullets, isChainBlock };
      }),
    [course]
  );

  if (!meta) {
    return (
      <div className="ai-course-page" data-path="ai">
        <div className="ai-lock-sheet">
          <h1>AI Course Not Found</h1>
          <p>Return to the 30-course AI Knowledge Hub roadmap to continue your sequence.</p>
          <button type="button" className="ai-btn-primary" onClick={onBackToRoadmap}>
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to AI Knowledge Hub</span>
          </button>
        </div>
      </div>
    );
  }

  // Gate 1: Non-Pro trying to open Courses 02–30
  if (accessStatus === 'pro-locked') {
    return (
      <div className="ai-course-page" data-path="ai">
        <div className="ai-course-utility-bar">
          <button type="button" className="ai-back-link" onClick={onBackToRoadmap}>
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to 30-Course Roadmap</span>
          </button>
          <span className="ai-course-num-chip">
            COURSE {String(courseNumber).padStart(2, '0')} OF 30 · {track?.shortLabel}
          </span>
        </div>

        <AIProGateCard
          currentUser={currentUser}
          targetCourseNumber={courseNumber}
          targetCourseTitle={meta.title}
          paywallSource="ai_course"
          analyticsReady={analyticsReady}
          onRequireSignupPro={onRequireSignupPro}
          onSignIn={onSignIn}
          onUpgradeToPro={onUpgradeToPro}
        />
      </div>
    );
  }

  // Gate 2: Pro learner attempting to skip ahead before passing Course N-1
  if (accessStatus === 'sequential-locked') {
    const reqNum = String(courseNumber - 1).padStart(2, '0');
    const activeNumStr = String(nextSeqNumber).padStart(2, '0');
    return (
      <div className="ai-course-page" data-path="ai">
        <div className="ai-course-utility-bar">
          <button type="button" className="ai-back-link" onClick={onBackToRoadmap}>
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to 30-Course Roadmap</span>
          </button>
          <span className="ai-course-num-chip">
            COURSE {String(courseNumber).padStart(2, '0')} OF 30 · LOCKED
          </span>
        </div>

        <section className="ai-lock-sheet">
          <span className="ai-lock-icon-badge" aria-hidden="true">
            <Lock size={22} />
          </span>
          <h1>Complete Course {reqNum} to Unlock Course {String(courseNumber).padStart(2, '0')}</h1>
          <p>
            The AI Knowledge Hub progresses step-by-step so each architecture builds directly on the concepts before it.
            Pass the 5-question mastery gate (4/5) on your current course to unlock the next block—and revisit any
            passed course anytime.
          </p>
          <div className="ai-lock-actions">
            <button
              type="button"
              className="ai-btn-primary"
              onClick={() => onSelectCourse(nextSeqNumber)}
            >
              <span>
                Continue Course {activeNumStr}: {AI_COURSE_MAP[nextSeqNumber]?.shortTitle}
              </span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button type="button" className="ai-btn-quiet" onClick={onBackToRoadmap}>
              View 30-Course Roadmap
            </button>
          </div>
        </section>
      </div>
    );
  }

  if (loading || !course) {
    return (
      <div className="ai-course-page" data-path="ai">
        <div className="ai-lock-sheet">
          <p>Loading Course {String(courseNumber).padStart(2, '0')} visual notebook...</p>
        </div>
      </div>
    );
  }

  const quizProgress = progress.aiCourses?.[courseNumber];
  const isPassed = Boolean(quizProgress?.passed);
  const visualStudied = Boolean(progress.aiVisualsStudied?.[courseNumber]);
  const numStr = String(courseNumber).padStart(2, '0');
  const nextNumber = courseNumber < AI_TOTAL_COURSES ? courseNumber + 1 : null;
  const nextMeta = nextNumber ? AI_COURSE_MAP[nextNumber] : null;

  return (
    <div className="ai-course-page" data-path="ai">
      {/* Top Utility Bar */}
      <div className="ai-course-utility-bar">
        <button type="button" className="ai-back-link" onClick={onBackToRoadmap}>
          <ArrowLeft size={15} aria-hidden="true" />
          <span>30-Course Roadmap</span>
        </button>

        <div className="ai-course-utility-pills">
          <span className="ai-course-num-chip">
            COURSE {numStr} OF 30 · {track?.shortLabel}
          </span>
          {course.isFreePreview && !isPassed && <span className="ai-badge-free">FREE PREVIEW</span>}
          {isPassed && (
            <span className="ai-badge-passed">
              <CheckCircle2 size={12} aria-hidden="true" />
              <span>
                PASSED ({quizProgress?.bestScore ?? 5}/5)
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Dual Sticky Notebook Binder Tabs */}
      <div className="lesson-tabs ai-course-tabs" role="tablist" aria-label="AI course sections">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'guide'}
          className={activeTab === 'guide' ? 'lesson-tab-btn is-active' : 'lesson-tab-btn'}
          onClick={() => {
            playPageFlip();
            setActiveTab('guide');
          }}
        >
          <BookOpen size={15} aria-hidden="true" />
          <span>Visual Guide</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'quiz'}
          className={activeTab === 'quiz' ? 'lesson-tab-btn is-active' : 'lesson-tab-btn'}
          onClick={() => {
            playPageFlip();
            setActiveTab('quiz');
          }}
        >
          <ClipboardCheck size={15} aria-hidden="true" />
          <span>5-Question Mastery Gate</span>
          {isPassed && <CheckCircle2 size={14} className="ai-tab-check" aria-hidden="true" />}
        </button>
      </div>

      {activeTab === 'guide' ? (
        <article key="guide" className="reading-sheet ai-reading-sheet tab-panel-enter">
          <header className="ai-course-header">
            <div className="ai-course-meta-line">
              <span>{track?.title}</span>
              <span>·</span>
              <span>
                <Clock size={13} aria-hidden="true" /> {course.estimatedMinutes} min
              </span>
              <span>·</span>
              <span>{course.sourcePanel}</span>
            </div>
            <h1>{course.title}</h1>
            <p className="ai-course-lead">{course.tagline}</p>

            <div className="ai-builder-why-box">
              <div className="ai-builder-why-label">
                <Lightbulb size={15} aria-hidden="true" />
                <span>Why Product Builders Need This</span>
              </div>
              <p>{course.productBuilderWhy}</p>
            </div>
          </header>

          {/* Interactive Notebook Visual Diagram */}
          <AICourseDiagram
            spec={course.diagram}
            courseNumber={course.number}
            studied={visualStudied}
            showXp={Boolean(currentUser)}
            onInspectVisual={() => onMarkVisualStudied(course.number)}
          />

          {/* Structured Poster Sections — 4 Varied Big Fat Notebook Visual Archetypes */}
          <div className="ai-sections-stack">
            {parsedSections.map(({ section, parsedBullets, isChainBlock }, idx) => {
              const variant = SECTION_VARIANTS[idx % SECTION_VARIANTS.length];

              return (
                <section key={section.id} className="ai-concept-section" data-variant={variant}>
                  <div className="ai-concept-head">
                    <span className="ai-concept-index tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="ai-concept-head-copy">
                      {section.badge && (
                        <span className="ai-concept-badge-row">
                          {renderVariantIcon(variant)}
                          <span>{section.badge}</span>
                        </span>
                      )}
                      <h2>{section.heading}</h2>
                    </div>
                  </div>

                  <p className="ai-concept-body">{renderWithArrows(section.body)}</p>

                  {parsedBullets.length > 0 && isChainBlock ? (
                    <div className="ai-chain-list">
                      {parsedBullets.map((item, bIdx) =>
                        item.kind === 'chain' ? (
                          <div key={bIdx} className="ai-chain-row">
                            {item.steps.map((step, sIdx) => (
                              <span key={sIdx} className="ai-chain-step-wrap">
                                <span
                                  className={
                                    sIdx === 0
                                      ? 'ai-chain-step is-first'
                                      : sIdx === item.steps.length - 1
                                        ? 'ai-chain-step is-last'
                                        : 'ai-chain-step'
                                  }
                                >
                                  {step}
                                </span>
                                {sIdx < item.steps.length - 1 && (
                                  <span className="ai-inline-arrow" aria-hidden="true">
                                    →
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <div key={bIdx} className="ai-chain-row">
                            <span className="ai-chain-step">
                              {item.kind === 'term' ? `${item.term}: ${item.desc}` : item.text}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  ) : parsedBullets.length > 0 && variant === 'flashcards' ? (
                    <div className="ai-flashcard-grid">
                      {parsedBullets.map((item, bIdx) => (
                        <div key={bIdx} className="ai-flashcard" data-accent={String(bIdx % 4)}>
                          <div className="ai-flashcard-top">
                            <span className="ai-flashcard-pip tabular-nums">{bIdx + 1}</span>
                            {item.kind === 'term' ? (
                              <>
                                <h3 className="ai-flashcard-title">{item.term}</h3>
                                {item.subtag && (
                                  <span className="ai-term-subtag">{item.subtag}</span>
                                )}
                              </>
                            ) : (
                              <h3 className="ai-flashcard-title">Key Point {bIdx + 1}</h3>
                            )}
                          </div>
                          <p className="ai-flashcard-desc">
                            {renderWithArrows(
                              item.kind === 'term'
                                ? item.desc
                                : item.kind === 'chain'
                                  ? item.steps.join(' → ')
                                  : item.text
                            )}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : parsedBullets.length > 0 && variant === 'marker-tracks' ? (
                    <div className="ai-ledger-list">
                      {parsedBullets.map((item, bIdx) => (
                        <div key={bIdx} className="ai-ledger-row" data-accent={String(bIdx % 4)}>
                          <div className="ai-ledger-key">
                            <span className="ai-ledger-term">
                              {item.kind === 'term' ? item.term : `Point 0${bIdx + 1}`}
                            </span>
                            {item.kind === 'term' && item.subtag && (
                              <span className="ai-term-subtag">{item.subtag}</span>
                            )}
                          </div>
                          <div className="ai-ledger-val">
                            <span>
                              {renderWithArrows(
                                item.kind === 'term'
                                  ? item.desc
                                  : item.kind === 'chain'
                                    ? item.steps.join(' → ')
                                    : item.text
                              )}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : parsedBullets.length > 0 && variant === 'sticky-board' ? (
                    <div className="ai-sticky-grid">
                      {parsedBullets.map((item, bIdx) => (
                        <div key={bIdx} className="ai-sticky-note" data-slab={String(bIdx % 4)}>
                          <div className="ai-flashcard-top">
                            <h3 className="ai-sticky-title">
                              {item.kind === 'term' ? item.term : `Takeaway ${bIdx + 1}`}
                            </h3>
                            {item.kind === 'term' && item.subtag && (
                              <span className="ai-term-subtag">{item.subtag}</span>
                            )}
                          </div>
                          <p className="ai-sticky-desc">
                            {renderWithArrows(
                              item.kind === 'term'
                                ? item.desc
                                : item.kind === 'chain'
                                  ? item.steps.join(' → ')
                                  : item.text
                            )}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : parsedBullets.length > 0 ? (
                    <div className="ai-bridge-grid" data-pair={parsedBullets.length === 2 ? 'true' : undefined}>
                      {parsedBullets.map((item, bIdx) => (
                        <div key={bIdx} className="ai-bridge-card">
                          <span className="ai-bridge-kicker">
                            {item.kind === 'term' && item.subtag
                              ? item.subtag
                              : `Pillar 0${bIdx + 1}`}
                          </span>
                          <h3 className="ai-flashcard-title">
                            {item.kind === 'term' ? item.term : `Core Concept ${bIdx + 1}`}
                          </h3>
                          <p className="ai-flashcard-desc">
                            {renderWithArrows(
                              item.kind === 'term'
                                ? item.desc
                                : item.kind === 'chain'
                                  ? item.steps.join(' → ')
                                  : item.text
                            )}
                          </p>
                        </div>
                      ))}
                      {parsedBullets.length === 2 && (
                        <span className="ai-bridge-plus" aria-hidden="true">
                          +
                        </span>
                      )}
                    </div>
                  ) : null}

                  {section.callout && (
                    <div className="ai-concept-callout" data-tone={section.callout.tone}>
                      <Lightbulb size={16} className="ai-callout-icon" aria-hidden="true" />
                      <div>
                        <strong>{section.callout.label}: </strong>
                        <span>{renderWithArrows(section.callout.text)}</span>
                      </div>
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Product Decision Takeaway Box */}
          <section className="ai-decision-takeaway">
            <div className="ai-decision-takeaway-head">
              <Sparkles size={15} aria-hidden="true" />
              <span>{course.productDecisionTakeaway.heading}</span>
            </div>
            <p className="ai-decision-rule">{course.productDecisionTakeaway.rule}</p>
            <div className="ai-decision-watchout">
              <AlertTriangle size={14} aria-hidden="true" />
              <span>
                <strong>Watch-out:</strong> {course.productDecisionTakeaway.watchOut}
              </span>
            </div>
          </section>

          {/* Bottom Mastery Gate Handoff */}
          <footer className="ai-course-handoff">
            <div>
              <h3>
                {isPassed
                  ? `Course ${numStr} Mastered — Review or Retake Anytime`
                  : `Ready to take the Course ${numStr} Mastery Gate?`}
              </h3>
              <p>
                {currentUser
                  ? 'Score at least 4 of 5 (80%) on the Mastery Gate to earn +75 XP (+25 XP bonus for 5/5).'
                  : 'Score at least 4 of 5 (80%) on the Mastery Gate to pass.'}
              </p>
            </div>
            <button
              type="button"
              className="ai-btn-primary"
              onClick={() => {
                playPageFlip();
                setActiveTab('quiz');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>{isPassed ? 'Review 5-Question Gate' : 'Start 5-Question Gate'}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </footer>
        </article>
      ) : (
        <div key="quiz" className="ai-quiz-wrap tab-panel-enter">
          <NotebookQuizRunner
            quizKey={`ai-course-${course.number}`}
            title={`Course ${numStr} Mastery Gate`}
            subtitle={
              currentUser
                ? `Answer all 5 questions grounded in "${course.shortTitle}". Pass with 4/5 (80%) to earn +75 XP and unlock the next course.`
                : `Answer all 5 questions grounded in "${course.shortTitle}". Pass with 4/5 (80%) to complete the course.`
            }
            questions={course.quiz.questions}
            passingPercentage={course.quiz.passingPercentage}
            questionPrefix={`C${numStr}-Q`}
            studyClues={{
              conceptual: {
                title: 'AI Architecture Lens',
                copy: 'Anchor on the exact mechanism, trade-off, or protocol layer illustrated in this course visual guide.',
              },
              scenario: {
                title: 'System Design Clue',
                copy: 'Weigh latency, token cost, reliability, and safety boundaries before picking the right AI architecture.',
              },
              'anti-pattern': {
                title: 'Architecture Red Flag',
                copy: 'Spot the hidden failure mode—context bloat, silent retrieval failure, missing sandboxes, or misapplied models.',
              },
            }}
            hintToggleLabels={{
              show: 'Need a visual guide hint?',
              hide: 'Hide visual hint',
            }}
            progress={quizProgress}
            isVisible={activeTab === 'quiz'}
            isSignedIn={Boolean(currentUser)}
            analyticsContext={{
              kind: 'ai_course',
              id: String(course.number),
              trackId: meta.trackId,
            }}
            completionAction={
              isPassed && nextMeta && userIsPro
                ? {
                    label: `Continue to Course ${String(nextMeta.number).padStart(2, '0')}: ${nextMeta.shortTitle}`,
                    onClick: () => onSelectCourse(nextMeta.number),
                  }
                : isPassed
                ? {
                    label: 'Return to 30-Course Roadmap',
                    onClick: onBackToRoadmap,
                  }
                : undefined
            }
            onSelectOption={(qId, optId) => onSelectAiQuizOption(course.number, qId, optId)}
            onCheckQuestion={(qId) => onCheckAiQuizQuestion(course.number, qId)}
            onSelectAndCheck={(qId, optId) => onSelectAndCheckAiQuiz(course.number, qId, optId)}
            onCheckAll={() => onCheckAllAiQuiz(course.number)}
            onReset={() => onResetAiQuiz(course.number)}
          />

          {/* Post-Pass Conversion Gate for Non-Pro Learners Finishing Course 01 */}
          {isPassed && course.number === 1 && !userIsPro && (
            <div className="ai-post-pass-gate">
              <AIProGateCard
                currentUser={currentUser}
                targetCourseNumber={2}
                targetCourseTitle={AI_COURSE_MAP[2]?.title}
                paywallSource="ai_course_post_pass"
                analyticsReady={analyticsReady}
                headline="Course 01 Passed! Unlock Courses 02–30 with Pro"
                subtitle={
                  currentUser
                    ? 'You earned +75 XP and unlocked the AI Pioneer badge. Product Mastery Pro opens Courses 02–30 immediately, including RAG, MCP, Agent Skills, Multi-Agent Teams, and Enterprise AI Infrastructure.'
                    : 'You passed Course 01! Create a free account to save your mastery and unlock the AI Pioneer badge. Product Mastery Pro opens Courses 02–30 immediately, including RAG, MCP, Agent Skills, Multi-Agent Teams, and Enterprise AI Infrastructure.'
                }
                onRequireSignupPro={onRequireSignupPro}
                onSignIn={onSignIn}
                onUpgradeToPro={onUpgradeToPro}
              />
            </div>
          )}

          {/* Post-Pass Next Course Unlock Banner for Pro Users */}
          {isPassed && nextMeta && userIsPro && (
            <div className="ai-next-unlock-banner">
              <div>
                <span className="ai-badge-passed">NEXT COURSE UNLOCKED</span>
                <h3>
                  Course {String(nextMeta.number).padStart(2, '0')}: {nextMeta.title}
                </h3>
                <p>{nextMeta.tagline}</p>
              </div>
              <button
                type="button"
                className="ai-btn-primary"
                onClick={() => onSelectCourse(nextMeta.number)}
              >
                <span>Start Course {String(nextMeta.number).padStart(2, '0')}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
