import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ListChecks,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { QuestionCategory, QuizQuestion, TopicQuizProgress } from '../types/course';
import { shuffleOptions } from '../utils/shuffleOptions';
import {
  playEraserSwoosh,
  playHighlighterSwipe,
  playPageFlip,
  playStampSlam,
  playWrongThud,
} from '../utils/soundEngine';
import { CitationList } from './CitationList';
import { trackValueEvent } from '../lib/analytics';

export type QuizAnalyticsContext = {
  kind: 'lesson' | 'capstone' | 'ai_course' | 'arena';
  id?: string;
  pillarId?: string;
  trackId?: string;
};

export interface QuizCategoryMeta {
  key: QuestionCategory;
  badge: string;
  title: string;
  subtitle: string;
}

interface NotebookQuizRunnerProps {
  quizKey: string;
  title: string;
  subtitle: string;
  questions: QuizQuestion[];
  passingPercentage: number;
  questionPrefix?: string;
  categories?: QuizCategoryMeta[];
  progress?: TopicQuizProgress;
  isVisible?: boolean;
  isSignedIn?: boolean;
  mobileStickyFooter?: boolean;
  onActiveFocusChange?: (active: boolean) => void;
  guestGate?: {
    totalBankCount: number;
    onRequireSignup: () => void;
  };
  completionAction?: {
    label: string;
    onClick: () => void;
  };
  renderDoodle?: (question: QuizQuestion) => ReactNode;
  renderExtraMeta?: (question: QuizQuestion) => ReactNode;
  renderScenarioFooter?: (question: QuizQuestion) => ReactNode;
  studyClues?: Record<QuestionCategory, { title: string; copy: string }>;
  hintToggleLabels?: { show: string; hide: string };
  analyticsContext?: QuizAnalyticsContext;
  onSelectOption: (questionId: string, optionId: string) => void;
  onCheckQuestion: (questionId: string) => void;
  onSelectAndCheck: (questionId: string, optionId: string) => void;
  onCheckAll: () => void;
  onReset: () => void;
}

const DEFAULT_CATEGORY_LABEL: Record<QuestionCategory, string> = {
  conceptual: 'Key Concept',
  scenario: 'Real-World Scenario',
  'anti-pattern': 'Spot the Mistake',
};

function stripExplanationPrefix(text: string): string {
  return text.replace(/^Why this (?:fails|works):\s*/i, '');
}

const DEFAULT_STUDY_CLUE: Record<QuestionCategory, { title: string; copy: string }> = {
  conceptual: {
    title: 'Notebook Lens',
    copy: 'Contrast how the canonical authors define this mechanism — watch out for factory-mindset phrasing disguised as product language.',
  },
  scenario: {
    title: 'Team Decision Clue',
    copy: 'Weigh real customer value, business viability, and cross-functional team ownership before committing to an action.',
  },
  'anti-pattern': {
    title: 'Red-Flag Hunt',
    copy: 'Spot the hidden assumption that drags a product team back into output theater, late validation, or split accountability.',
  },
};

function CategoryDoodle({ category }: { category: QuestionCategory }) {
  if (category === 'conceptual') {
    return (
      <svg
        width="184"
        height="88"
        viewBox="0 0 184 88"
        role="img"
        aria-label="Hand-drawn lightbulb and open notebook doodle"
        style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
      >
        {/* Highlighter sun rays */}
        <line x1="50" y1="10" x2="50" y2="18" stroke="var(--color-ink-border)" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="25" y1="20" x2="31" y2="25" stroke="var(--color-ink-border)" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="75" y1="20" x2="69" y2="25" stroke="var(--color-ink-border)" strokeWidth="2.2" strokeLinecap="round" />
        {/* Lightbulb */}
        <path
          d="M 35 42 C 35 28, 65 28, 65 42 C 65 50, 58 54, 57 61 L 43 61 C 42 54, 35 50, 35 42 Z"
          fill="var(--note-yellow)"
          stroke="var(--color-ink-border)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <rect x="44" y="61" width="12" height="6" rx="2" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="2" />
        <line x1="46" y1="71" x2="54" y2="71" stroke="var(--color-ink-border)" strokeWidth="2.2" strokeLinecap="round" />
        {/* Hand-drawn arrow */}
        <path
          d="M 76 48 Q 88 42, 98 48"
          fill="none"
          stroke="var(--color-ink-border)"
          strokeWidth="2"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
        {/* Open notebook */}
        <rect x="104" y="24" width="62" height="46" rx="5" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="2.2" />
        <line x1="135" y1="24" x2="135" y2="70" stroke="var(--color-ink-border)" strokeWidth="2" />
        <line x1="112" y1="36" x2="128" y2="36" stroke="#181d18" strokeWidth="2" strokeLinecap="round" />
        <line x1="112" y1="45" x2="126" y2="45" stroke="#181d18" strokeWidth="2" strokeLinecap="round" />
        <line x1="142" y1="36" x2="158" y2="36" stroke="#181d18" strokeWidth="2" strokeLinecap="round" />
        <line x1="142" y1="45" x2="156" y2="45" stroke="#181d18" strokeWidth="2" strokeLinecap="round" />
        <rect x="142" y="53" width="16" height="8" rx="2" fill="var(--note-lime)" stroke="#181d18" strokeWidth="1.5" />
      </svg>
    );
  }

  if (category === 'scenario') {
    return (
      <svg
        width="184"
        height="88"
        viewBox="0 0 184 88"
        role="img"
        aria-label="Hand-drawn cross-functional product trio at a whiteboard"
        style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
      >
        {/* Mini whiteboard */}
        <rect x="92" y="14" width="76" height="54" rx="6" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="2.2" />
        <rect x="100" y="22" width="24" height="16" rx="3" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
        <rect x="134" y="22" width="24" height="16" rx="3" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
        <line x1="124" y1="30" x2="133" y2="30" stroke="var(--color-ink-border)" strokeWidth="1.8" />
        <rect x="104" y="46" width="52" height="12" rx="3" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
        {/* Trio badges (Product, UX, Eng) */}
        <circle cx="34" cy="30" r="11" fill="var(--note-gold)" stroke="var(--color-ink-border)" strokeWidth="2" />
        <path d="M 20 62 C 20 48, 48 48, 48 62 Z" fill="var(--note-gold)" stroke="var(--color-ink-border)" strokeWidth="2" />
        <circle cx="64" cy="36" r="10" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="2" />
        <path d="M 52 66 C 52 54, 76 54, 76 66 Z" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="2" />
        <text x="34" y="34" textAnchor="middle" fill="#181d18" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          P
        </text>
        <text x="64" y="40" textAnchor="middle" fill="#181d18" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          E
        </text>
      </svg>
    );
  }

  return (
    <svg
      width="184"
      height="88"
      viewBox="0 0 184 88"
      role="img"
      aria-label="Hand-drawn magnifying glass spotting a mistake on a feature plan"
      style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
    >
      {/* Flawed plan slip */}
      <rect x="26" y="16" width="84" height="58" rx="6" fill="var(--note-blush)" stroke="var(--color-ink-border)" strokeWidth="2.2" />
      <line x1="36" y1="30" x2="72" y2="30" stroke="var(--color-ink-border)" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="36" y1="42" x2="80" y2="42" stroke="var(--color-ink-border)" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="36" y1="54" x2="66" y2="54" stroke="var(--color-ink-border)" strokeWidth="2.2" strokeLinecap="round" />
      {/* Bold Red-Pencil X */}
      <line x1="84" y1="24" x2="100" y2="40" stroke="var(--color-error)" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="100" y1="24" x2="84" y2="40" stroke="var(--color-error)" strokeWidth="3.2" strokeLinecap="round" />
      {/* Magnifying glass */}
      <circle cx="132" cy="38" r="18" fill="var(--note-sky)" fillOpacity="0.45" stroke="var(--color-ink-border)" strokeWidth="2.5" />
      <line x1="145" y1="52" x2="162" y2="69" stroke="var(--color-ink-border)" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="145" y1="52" x2="162" y2="69" stroke="var(--note-yellow)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function NotebookQuizRunner({
  quizKey,
  title,
  subtitle,
  questions,
  passingPercentage,
  questionPrefix = 'Q',
  categories,
  progress,
  isVisible = true,
  isSignedIn = false,
  mobileStickyFooter = false,
  onActiveFocusChange,
  guestGate,
  completionAction,
  renderDoodle,
  renderScenarioFooter,
  studyClues,
  hintToggleLabels,
  analyticsContext,
  onSelectOption,
  onCheckQuestion,
  onSelectAndCheck,
  onCheckAll,
  onReset,
}: NotebookQuizRunnerProps) {
  const orderedQuestions = useMemo(() => {
    if (!categories || categories.length === 0) return questions;
    const flat: QuizQuestion[] = [];
    for (const cat of categories) {
      flat.push(...questions.filter((q) => q.category === cat.key));
    }
    return flat.length === questions.length ? flat : questions;
  }, [questions, categories]);

  const selectedAnswers = useMemo(
    () => progress?.selectedAnswers ?? {},
    [progress?.selectedAnswers]
  );
  const checkedQuestions = useMemo(
    () => progress?.checkedQuestions ?? {},
    [progress?.checkedQuestions]
  );
  const attemptSeed = progress?.attemptSeed ?? 0;

  const [mode, setMode] = useState<'focus' | 'review'>('focus');
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    const firstUnchecked = orderedQuestions.findIndex((q) => !checkedQuestions[q.id]);
    return firstUnchecked >= 0 ? firstUnchecked : 0;
  });
  const [showCompletion, setShowCompletion] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showClue, setShowClue] = useState<boolean>(true);
  const [lastWrongId, setLastWrongId] = useState<string | null>(null);

  // Reset runner view cleanly when switching lessons or capstones
  useEffect(() => {
    const firstUnchecked = orderedQuestions.findIndex((q) => !checkedQuestions[q.id]);
    setCurrentIndex(firstUnchecked >= 0 ? firstUnchecked : 0);
    setShowCompletion(false);
    setShowHint(false);
    setShowClue(true);
    setLastWrongId(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizKey]);

  // Keep index within bounds if questions change
  const safeIndex = Math.min(currentIndex, Math.max(0, orderedQuestions.length - 1));
  const currentQ = orderedQuestions[safeIndex];

  useEffect(() => {
    setShowClue(true);
  }, [currentQ?.id]);

  const isActiveFocus = mode === 'focus' && Boolean(currentQ) && !showCompletion;
  useEffect(() => {
    onActiveFocusChange?.(isActiveFocus);
  }, [isActiveFocus, onActiveFocusChange]);

  const { checkedCount, correctCount, answeredUncheckedCount } = useMemo(() => {
    let checked = 0;
    let correct = 0;
    let answeredUnchecked = 0;
    for (const q of orderedQuestions) {
      const isChecked = Boolean(checkedQuestions[q.id]);
      const picked = selectedAnswers[q.id];
      if (isChecked) {
        checked += 1;
        if (picked === q.correctOptionId) {
          correct += 1;
        }
      } else if (picked) {
        answeredUnchecked += 1;
      }
    }
    return {
      checkedCount: checked,
      correctCount: correct,
      answeredUncheckedCount: answeredUnchecked,
    };
  }, [orderedQuestions, checkedQuestions, selectedAnswers]);

  const pct = orderedQuestions.length > 0 ? Math.round((correctCount / orderedQuestions.length) * 100) : 0;
  const progressPct =
    orderedQuestions.length > 0 ? Math.round((checkedCount / orderedQuestions.length) * 100) : 0;
  const allChecked = checkedCount === orderedQuestions.length && orderedQuestions.length > 0;
  const passed = allChecked && pct >= passingPercentage;
  const previousAllCheckedRef = useRef(allChecked);
  const quizStartedKeyRef = useRef<string | null>(null);
  const analyticsKind = analyticsContext?.kind;
  const analyticsId = analyticsContext?.id ?? 'unknown';
  const analyticsPillarId = analyticsContext?.pillarId;
  const analyticsTrackId = analyticsContext?.trackId;

  // A quiz "starts" when its runner actually becomes visible (the first
  // question screen), not when a hidden tab mounts. This gives the learning
  // funnels a real drop-off step between opening a path and completing it.
  useEffect(() => {
    if (!analyticsKind || !isVisible) return;
    if (quizStartedKeyRef.current === quizKey) return;
    quizStartedKeyRef.current = quizKey;
    trackValueEvent('quiz_started', {
      content_id: analyticsId,
      content_path:
        analyticsKind === 'ai_course' ? 'ai' : analyticsKind === 'arena' ? 'arena' : 'product',
      content_type: analyticsKind,
      ...(analyticsPillarId ? { pillar_id: analyticsPillarId } : {}),
      ...(analyticsTrackId ? { track_id: analyticsTrackId } : {}),
    });
  }, [
    analyticsKind,
    analyticsId,
    analyticsPillarId,
    analyticsTrackId,
    isVisible,
    quizKey,
  ]);

  // Report a completed attempt once per all-checked transition. Persisted
  // completed attempts do not re-fire when the learner reopens the quiz.
  useEffect(() => {
    const wasAllChecked = previousAllCheckedRef.current;
    previousAllCheckedRef.current = allChecked;
    if (!analyticsContext || !allChecked || wasAllChecked) return;

    const contentId = analyticsContext.id ?? 'unknown';
    const contentPath =
      analyticsContext.kind === 'ai_course'
        ? 'ai'
        : analyticsContext.kind === 'arena'
          ? 'arena'
          : 'product';

    if (analyticsContext.kind === 'arena') {
      trackValueEvent('arena_session_complete', {
        session_size: orderedQuestions.length,
        score_pct: pct,
        passed,
      });
      if (pct >= 70) {
        trackValueEvent('mastery_achieved', {
          content_path: 'arena',
          content_id: contentId,
        });
      }
      return;
    }

    trackValueEvent('quiz_attempt', {
      content_id: contentId,
      score_pct: pct,
      passed,
      content_path: contentPath,
      content_type: analyticsContext.kind,
    });
    if (!passed) return;

    trackValueEvent('quiz_pass', {
      content_id: contentId,
      pillar_id: analyticsContext.pillarId,
      score_pct: pct,
      content_path: contentPath,
      content_type: analyticsContext.kind,
    });

    if (analyticsContext.kind === 'ai_course') {
      if (analyticsContext.trackId) {
        trackValueEvent('ai_course_complete', {
          content_id: contentId,
          track_id: analyticsContext.trackId,
          score_pct: pct,
        });
      }
      trackValueEvent('mastery_achieved', {
        content_path: 'ai',
        content_id: contentId,
      });
      return;
    }

    if (analyticsContext.kind === 'lesson') {
      trackValueEvent('mastery_achieved', {
        content_path: 'product',
        content_id: contentId,
      });
    }
  }, [allChecked, analyticsContext, correctCount, orderedQuestions.length, passed, pct]);

  const questionNumbers = useMemo(() => {
    const map: Record<string, number> = {};
    orderedQuestions.forEach((q, idx) => {
      map[q.id] = idx + 1;
    });
    return map;
  }, [orderedQuestions]);

  const reviewShuffledMap = useMemo(() => {
    const map: Record<string, ReturnType<typeof shuffleOptions<QuizQuestion['options'][number]>>> = {};
    for (const q of orderedQuestions) {
      map[q.id] = shuffleOptions(q.id, q.options, attemptSeed);
    }
    return map;
  }, [orderedQuestions, attemptSeed]);

  const currentShuffled = useMemo(() => {
    if (!currentQ) return [];
    return shuffleOptions(currentQ.id, currentQ.options, attemptSeed);
  }, [currentQ, attemptSeed]);

  const currentSelected = currentQ ? selectedAnswers[currentQ.id] : undefined;
  const currentChecked = currentQ ? Boolean(checkedQuestions[currentQ.id]) : false;
  const currentIsCorrect = Boolean(currentQ && currentChecked && currentSelected === currentQ.correctOptionId);

  function goToQuestion(idx: number) {
    if (idx < 0 || idx >= orderedQuestions.length) return;
    playPageFlip();
    setShowCompletion(false);
    setShowHint(false);
    setLastWrongId(null);
    setCurrentIndex(idx);
  }

  function handleFocusPick(optionId: string) {
    if (!currentQ || currentChecked) return;
    const isRight = optionId === currentQ.correctOptionId;
    if (isRight) {
      playHighlighterSwipe();
      setLastWrongId(null);
    } else {
      playWrongThud();
      setLastWrongId(optionId);
    }
    onSelectAndCheck(currentQ.id, optionId);
  }

  function handleContinue() {
    if (!currentQ) return;
    if (safeIndex < orderedQuestions.length - 1) {
      goToQuestion(safeIndex + 1);
      return;
    }
    const nextUnchecked = orderedQuestions.findIndex((q) => !checkedQuestions[q.id]);
    if (nextUnchecked >= 0) {
      goToQuestion(nextUnchecked);
      return;
    }
    if (guestGate) {
      playPageFlip();
      guestGate.onRequireSignup();
      return;
    }
    setShowCompletion(true);
    if (pct >= passingPercentage) {
      playStampSlam();
    } else {
      playPageFlip();
    }
  }

  function handleResetAll() {
    playEraserSwoosh();
    setShowCompletion(false);
    setShowHint(false);
    setLastWrongId(null);
    setCurrentIndex(0);
    onReset();
  }

  // Scoped keyboard navigation for Uxcel Focus Mode (1–4 / A–D to answer, Enter / Arrows to step)
  useEffect(() => {
    if (!isVisible || mode !== 'focus' || showCompletion || !currentQ) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (!currentChecked) {
        const keyLower = e.key.toLowerCase();
        const keyMap: Record<string, number> = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
          a: 0,
          b: 1,
          c: 2,
          d: 3,
        };
        const idx = keyMap[keyLower];
        if (idx !== undefined && currentShuffled[idx]) {
          e.preventDefault();
          handleFocusPick(currentShuffled[idx].option.id);
          return;
        }
      }

      if (e.key === 'Enter' && currentChecked) {
        if (target && (target.tagName === 'BUTTON' || target.tagName === 'SUMMARY' || target.tagName === 'A')) {
          return;
        }
        e.preventDefault();
        handleContinue();
      } else if (e.key === 'ArrowRight' && currentChecked) {
        e.preventDefault();
        handleContinue();
      } else if (e.key === 'ArrowLeft' && safeIndex > 0) {
        e.preventDefault();
        goToQuestion(safeIndex - 1);
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible, mode, showCompletion, currentQ, currentChecked, currentShuffled, safeIndex, pct]);

  const currentCorrectIndex = currentShuffled.findIndex(
    (item) => currentQ && item.option.id === currentQ.correctOptionId
  );
  const currentCorrectOption = currentCorrectIndex >= 0 ? currentShuffled[currentCorrectIndex].option : undefined;
  const currentPickedIndex = currentShuffled.findIndex((item) => item.option.id === currentSelected);
  const currentPickedOption = currentPickedIndex >= 0 ? currentShuffled[currentPickedIndex].option : undefined;

  const uniqueHintBooks = currentQ
    ? Array.from(new Set(currentQ.citations.map((c) => c.bookShortTitle)))
    : [];

  return (
    <div className="tabpanel-inner">
      {/* Unified Single-Row Top Mode Switcher, Segmented Progress Track & Stepper */}
      <div className="quiz-mode-bar quiz-runner-bar tabular-nums">
        <div className="quiz-mode-switch" role="group" aria-label="Quiz layout mode">
          <button
            type="button"
            className="quiz-mode-btn"
            data-active={mode === 'focus' ? 'true' : undefined}
            aria-pressed={mode === 'focus'}
            onClick={() => {
              if (mode !== 'focus') {
                playPageFlip();
                setMode('focus');
              }
            }}
          >
            <Sparkles size={14} aria-hidden="true" />
            <span>Focus Mode</span>
          </button>
          <button
            type="button"
            className="quiz-mode-btn"
            data-active={mode === 'review' ? 'true' : undefined}
            aria-pressed={mode === 'review'}
            onClick={() => {
              if (mode !== 'review') {
                playPageFlip();
                setMode('review');
              }
            }}
          >
            <ListChecks size={14} aria-hidden="true" />
            <span>Review All</span>
          </button>
        </div>

        <div className="uxcel-progress-wrap">
          {mode === 'focus' && orderedQuestions.length > 0 ? (
            <div
              className="uxcel-seg-track"
              role="navigation"
              aria-label={`Jump to question (${checkedCount} of ${orderedQuestions.length} answered)`}
              style={{ gridTemplateColumns: `repeat(${orderedQuestions.length}, minmax(0, 1fr))` }}
            >
              {orderedQuestions.map((q, idx) => {
                const isDone = Boolean(checkedQuestions[q.id]);
                const isRight = isDone && selectedAnswers[q.id] === q.correctOptionId;
                const state = !isDone ? 'pending' : isRight ? 'correct' : 'wrong';
                return (
                  <button
                    key={q.id}
                    type="button"
                    className="uxcel-seg-btn"
                    data-state={state}
                    data-current={!showCompletion && idx === safeIndex ? 'true' : undefined}
                    aria-label={`${questionPrefix}${idx + 1}${isDone ? (isRight ? ' (correct)' : ' (incorrect)') : ' (unanswered)'}`}
                    title={`${questionPrefix}${idx + 1}${isDone ? (isRight ? ' · Correct' : ' · Needs review') : ''}`}
                    onClick={() => goToQuestion(idx)}
                  />
                );
              })}
              <div
                className="quiz-threshold-pin"
                style={{ left: `${passingPercentage}%` }}
                title={`Pass threshold: ${passingPercentage}%`}
              />
            </div>
          ) : (
            <div
              className="uxcel-progress-track"
              role="progressbar"
              aria-label="Quiz progress"
              aria-valuenow={mode === 'focus' ? progressPct : pct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="uxcel-progress-fill"
                data-passed={passed ? 'true' : undefined}
                style={{ width: `${mode === 'focus' ? progressPct : pct}%` }}
              />
              <div
                className="quiz-threshold-pin"
                style={{ left: `${passingPercentage}%` }}
                title={`Pass threshold: ${passingPercentage}%`}
              />
            </div>
          )}
        </div>

        <div className="quiz-runner-actions" data-all-checked={allChecked ? 'true' : undefined}>
          {mode === 'focus' && currentQ && (
            <div className="uxcel-stepper" role="group" aria-label="Step between questions">
              <button
                type="button"
                className="uxcel-stepper-btn"
                disabled={safeIndex === 0}
                aria-label="Previous question"
                onClick={() => goToQuestion(safeIndex - 1)}
              >
                <ChevronLeft size={15} aria-hidden="true" />
              </button>
              <span className="uxcel-stepper-count tabular-nums">
                {questionPrefix}
                {safeIndex + 1} / {orderedQuestions.length}
              </span>
              <button
                type="button"
                className="uxcel-stepper-btn"
                disabled={safeIndex >= orderedQuestions.length - 1}
                aria-label="Next question"
                onClick={() => goToQuestion(safeIndex + 1)}
              >
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            </div>
          )}

          {mode === 'focus' && allChecked && (
            <button
              type="button"
              className="quiz-mode-btn"
              data-active={showCompletion ? 'true' : undefined}
              onClick={() => {
                playPageFlip();
                setShowCompletion(true);
              }}
            >
              <Trophy size={14} aria-hidden="true" />
              <span>Results</span>
            </button>
          )}

          {mode === 'review' && answeredUncheckedCount > 0 && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                playHighlighterSwipe();
                onCheckAll();
              }}
            >
              Grade {answeredUncheckedCount} selected
            </button>
          )}

          {(checkedCount > 0 || answeredUncheckedCount > 0) && (
            <button
              type="button"
              className="btn-secondary uxcel-reset-btn"
              title="Reset current quiz attempt and reshuffle options"
              onClick={handleResetAll}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* ─── MODE 1: UXCEL-STYLE SINGLE-QUESTION FOCUS RUNNER ─── */}
      {mode === 'focus' && currentQ && (
        <>

          <section className="uxcel-sheet" aria-live="polite">
            {showCompletion ? (
              <div className="uxcel-complete-card">
                <div className="uxcel-complete-banner" data-passed={passed ? 'true' : 'false'}>
                  {passed ? (
                    <div className="mastered-stamp">
                      <Award size={22} aria-hidden="true" />
                      <span>MASTERED! · {pct}%</span>
                    </div>
                  ) : (
                    <div
                      className="uxcel-complete-score-title"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.8rem',
                        textTransform: 'uppercase',
                      }}
                    >
                      Scored {pct}% — Almost There!
                    </div>
                  )}

                  <p style={{ fontSize: '1.15rem', maxWidth: '46ch' }}>
                    {passed
                      ? `You nailed ${correctCount} of ${orderedQuestions.length} questions (pass mark: ${passingPercentage}%). Your mastery stamp is saved ${isSignedIn ? 'to your account' : 'in your browser'}.`
                      : `You got ${correctCount} of ${orderedQuestions.length} right and need ${passingPercentage}% to pass. Review the book-cited explanations and try a fresh shuffled run!`}
                  </p>

                  {categories && categories.length > 0 && (
                    <div className="uxcel-part-stickers tabular-nums">
                      {categories.map((cat) => {
                        const catQs = orderedQuestions.filter((q) => q.category === cat.key);
                        if (catQs.length === 0) return null;
                        const catCorrect = catQs.filter(
                          (q) => checkedQuestions[q.id] && selectedAnswers[q.id] === q.correctOptionId
                        ).length;
                        return (
                          <span key={cat.key} className="uxcel-part-sticker">
                            {cat.title}: {catCorrect}/{catQs.length}
                          </span>
                        );
                      })}
                    </div>
                  )}

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
                    {guestGate ? (
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => {
                          playPageFlip();
                          guestGate.onRequireSignup();
                        }}
                      >
                        <span>Create Free Account to Unlock All {guestGate.totalBankCount} Drills</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>
                    ) : completionAction ? (
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => {
                          playPageFlip();
                          completionAction.onClick();
                        }}
                      >
                        <span>{completionAction.label}</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>
                    ) : null}
                    <button
                      type="button"
                      className={guestGate || completionAction ? 'btn-secondary' : 'btn-primary'}
                      onClick={() => {
                        playPageFlip();
                        setMode('review');
                      }}
                    >
                      <ListChecks size={15} aria-hidden="true" />
                      <span>Review All Explanations</span>
                    </button>
                    <button type="button" className="btn-secondary" onClick={handleResetAll}>
                      <RotateCcw size={14} aria-hidden="true" />
                      <span>Practice Again</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div key={currentQ.id} className="uxcel-sheet-body">
                  <div className="uxcel-q-head">
                    <div className="uxcel-q-meta">
                      <span className="quiz-part-pill" data-cat={currentQ.category}>
                        {categories?.find((c) => c.key === currentQ.category)?.title ??
                          DEFAULT_CATEGORY_LABEL[currentQ.category]}
                      </span>
                    </div>
                    <h2 className="uxcel-q-prompt">{currentQ.prompt}</h2>
                  </div>

                  <div className="uxcel-grid">
                    {/* Left Column: Hand-Drawn Sketch + Scenario / Clue Card */}
                    <aside className="uxcel-scenario-card">
                      <div className="uxcel-scenario-top">
                        <span className="uxcel-scenario-kicker">
                          {categories?.find((category) => category.key === currentQ.category)?.title ??
                            DEFAULT_CATEGORY_LABEL[currentQ.category]}
                        </span>
                        <button
                          type="button"
                          className="uxcel-clue-toggle"
                          aria-expanded={showClue}
                          aria-controls={`uxcel-clue-${currentQ.id}`}
                          onClick={(event) => {
                            event.stopPropagation();
                            playPageFlip();
                            setShowClue((visible) => !visible);
                          }}
                        >
                          {showClue ? 'Hide Clue' : 'Show Clue'}
                        </button>
                      </div>
                      <div className="uxcel-sketch-frame">
                        {renderDoodle ? renderDoodle(currentQ) : <CategoryDoodle category={currentQ.category} />}
                      </div>

                      {currentQ.contextBox ? (
                        <div
                          className="uxcel-clue-box"
                          id={`uxcel-clue-${currentQ.id}`}
                          hidden={!showClue}
                        >
                          <span className="uxcel-clue-title">{currentQ.contextBox.label}</span>
                          <p>{currentQ.contextBox.content}</p>
                        </div>
                      ) : (
                        <div
                          className="uxcel-clue-box"
                          id={`uxcel-clue-${currentQ.id}`}
                          hidden={!showClue}
                        >
                          <span className="uxcel-clue-title">
                            {(studyClues ?? DEFAULT_STUDY_CLUE)[currentQ.category].title}
                          </span>
                          <p>{(studyClues ?? DEFAULT_STUDY_CLUE)[currentQ.category].copy}</p>
                        </div>
                      )}

                      <div className="uxcel-scenario-footer">
                        {!currentChecked ? (
                          <div>
                            <button
                              type="button"
                              className="uxcel-hint-toggle"
                              aria-expanded={showHint}
                              onClick={() => {
                                playPageFlip();
                                setShowHint((h) => !h);
                              }}
                            >
                              {showHint
                                ? (hintToggleLabels?.hide ?? 'Hide book hint')
                                : (hintToggleLabels?.show ?? 'Need a book hint?')}
                            </button>
                            {showHint && (
                              <p
                                style={{
                                  marginTop: 6,
                                  fontSize: '0.95rem',
                                  color: 'var(--color-ink-secondary)',
                                }}
                              >
                                Grounded in: <strong>{uniqueHintBooks.join(' · ')}</strong>
                              </p>
                            )}
                          </div>
                        ) : (
                          <CitationList citations={currentQ.citations} />
                        )}
                        {renderScenarioFooter?.(currentQ)}
                      </div>
                    </aside>

                    {/* Right Column: 4 Numbered Ink Option Cards */}
                    <div className="uxcel-options-col">
                      {currentShuffled.map(({ option: opt }, idx) => {
                        const isPicked = currentSelected === opt.id;
                        const isRight = opt.id === currentQ.correctOptionId;
                        let gradeAttr: string | undefined;
                        if (currentChecked) {
                          if (isRight) gradeAttr = 'correct';
                          else if (isPicked) gradeAttr = 'wrong-selected';
                          else gradeAttr = 'dimmed';
                        }

                        const shouldNudge = currentChecked && lastWrongId === opt.id && !isRight;

                        return (
                          <button
                            key={`${currentQ.id}-${opt.id}`}
                            type="button"
                            className={`uxcel-opt-card stagger-item${shouldNudge ? ' animate-wrong-nudge' : ''}`}
                            style={{ '--stagger-i': idx } as CSSProperties}
                            data-grade={gradeAttr}
                            disabled={currentChecked}
                            onClick={() => handleFocusPick(opt.id)}
                          >
                            <span
                              className={`uxcel-keycap${currentChecked && isRight ? ' uxcel-keycap-spark' : ''}`}
                              aria-hidden="true"
                            >
                              {currentChecked && isRight ? (
                                <svg width="16" height="16" viewBox="0 0 24 24">
                                  <path className="ink-draw-check" pathLength={100} d="M4 12.5 L9.5 18 L20 6" />
                                </svg>
                              ) : currentChecked && isPicked && !isRight ? (
                                <svg width="16" height="16" viewBox="0 0 24 24">
                                  <path className="ink-draw-x1" pathLength={100} d="M6 6 L18 18" />
                                  <path className="ink-draw-x2" pathLength={100} d="M18 6 L6 18" />
                                </svg>
                              ) : (
                                idx + 1
                              )}
                            </span>
                            <div>
                              <div>{opt.label}</div>
                              {currentChecked && isPicked && !isRight && (
                                <div
                                  style={{
                                    marginTop: 6,
                                    paddingTop: 6,
                                    borderTop: '1.5px dashed var(--color-ink-border)',
                                    fontSize: '0.95rem',
                                  }}
                                >
                                  <strong style={{ color: 'var(--color-error-ink)' }}>Why this fails: </strong>
                                  {stripExplanationPrefix(opt.explanation)}
                                </div>
                              )}
                            </div>
                          </button>
                        );
                      })}

                      {currentChecked && (
                        <details className="uxcel-distractor-details">
                          <summary>
                            Why the other options fail ({currentShuffled.length - 1})
                          </summary>
                          <ul className="uxcel-distractor-list">
                            {currentShuffled.map(({ option: opt }, idx) => {
                              if (opt.id === currentQ.correctOptionId) return null;
                              return (
                                <li key={opt.id}>
                                  <strong>Option {idx + 1}:</strong> {stripExplanationPrefix(opt.explanation)}
                                </li>
                              );
                            })}
                          </ul>
                        </details>
                      )}
                    </div>
                  </div>
                </div>

                {/* Sticky Bottom Uxcel Feedback & Continue Footer */}
                <div
                  className="uxcel-feedback-footer"
                  data-state={currentChecked ? (currentIsCorrect ? 'correct' : 'wrong') : undefined}
                  data-mobile-sticky={mobileStickyFooter ? 'true' : undefined}
                >
                  {!currentChecked ? (
                    <>
                      <div className="uxcel-feedback-copy">
                        <span
                          className="uxcel-feedback-tip uxcel-feedback-tip--desktop"
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            color: 'var(--color-ink-muted)',
                          }}
                        >
                          Tip: Press keys 1–4 to pick an answer
                        </span>
                        <span className="uxcel-feedback-tip uxcel-feedback-tip--mobile">
                          Tap an answer to check it.
                        </span>
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        {safeIndex > 0 && (
                          <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => goToQuestion(safeIndex - 1)}
                          >
                            <ArrowLeft size={14} aria-hidden="true" />
                            <span>Prev</span>
                          </button>
                        )}
                        {safeIndex < orderedQuestions.length - 1 && (
                          <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => goToQuestion(safeIndex + 1)}
                          >
                            <span>Skip</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="uxcel-feedback-copy">
                        <span style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true">
                          {currentIsCorrect ? (
                            <CheckCircle2 size={22} />
                          ) : (
                            <XCircle size={22} />
                          )}
                        </span>
                        <div>
                          <div className="uxcel-feedback-title">
                            {currentIsCorrect
                              ? 'Spot on!'
                              : `Not quite — Option ${currentCorrectIndex + 1} is right`}
                          </div>
                          <p className="uxcel-feedback-text">
                            {stripExplanationPrefix(
                              currentCorrectOption?.explanation ?? currentPickedOption?.explanation ?? ''
                            )}
                          </p>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: 8 }}>
                        {safeIndex > 0 && (
                          <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => goToQuestion(safeIndex - 1)}
                          >
                            <ArrowLeft size={14} aria-hidden="true" />
                            <span>Prev</span>
                          </button>
                        )}
                        <button type="button" className="btn-primary" onClick={handleContinue}>
                          <span>
                            {safeIndex < orderedQuestions.length - 1
                              ? (
                                  <>
                                    <span className="uxcel-next-desktop">Continue</span>
                                    <span className="uxcel-next-mobile">Next</span>
                                  </>
                                )
                              : !allChecked
                                ? 'Next Unanswered'
                                : guestGate
                                  ? `Finish & Unlock All ${guestGate.totalBankCount} Drills`
                                  : 'See Results'}
                          </span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </>
            )}
          </section>
        </>
      )}

      {/* ─── MODE 2: REVIEW ALL LIST VIEW (FULL EXPLANATIONS & CATEGORIES) ─── */}
      {mode === 'review' && (
        <>
          <div className="quiz-scoreboard" data-status={passed ? 'passed' : 'active'} aria-live="polite">
            <div className="quiz-score-top">
              <div className="quiz-score-readout tabular-nums">
                <span className="quiz-score-badge">
                  {passed && <Trophy size={16} style={{ marginRight: 6 }} aria-hidden="true" />}
                  {correctCount} / {orderedQuestions.length}
                </span>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                    {checkedCount === 0
                      ? title
                      : passed
                        ? `${title} Passed (${pct}%)`
                        : allChecked
                          ? `Scored ${pct}% — Review & Try Again`
                          : `${checkedCount} of ${orderedQuestions.length} Checked (${pct}%)`}
                  </div>
                  <div style={{ fontSize: 'var(--text-sm)', opacity: 0.9 }}>
                    {checkedCount === 0
                      ? subtitle
                      : passed
                        ? isSignedIn
                          ? 'Great work — your score is saved to your account.'
                          : 'Great work — your score is saved in your browser.'
                        : allChecked
                          ? `You need ${passingPercentage}% to pass. Read the book-cited explanations below and try again.`
                          : `Aim for at least ${passingPercentage}% correct to pass.`}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="quiz-meter-track"
              role="progressbar"
              aria-label="Mastery score percentage"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="quiz-meter-fill" style={{ width: `${pct}%` }} />
              <div
                className="quiz-threshold-pin"
                style={{ left: `${passingPercentage}%` }}
                title={`Mastery threshold: ${passingPercentage}%`}
              />
            </div>
          </div>

          {(categories && categories.length > 0
            ? categories.map((cat) => ({
                key: cat.key,
                header: cat,
                items: orderedQuestions.filter((q) => q.category === cat.key),
              }))
            : [{ key: 'all', header: null, items: orderedQuestions }]
          ).map((group) => {
            if (group.items.length === 0) return null;
            return (
              <section key={group.key} className="quiz-category-block">
                {group.header && (
                  <div className="quiz-category-header">
                    <span className="quiz-part-pill" data-cat={group.header.key}>
                      {group.header.badge}
                    </span>
                    <h2>{group.header.title}</h2>
                    <p className="quiz-category-sub">{group.header.subtitle}</p>
                  </div>
                )}

                {group.items.map((q) => {
                  const selected = selectedAnswers[q.id];
                  const isChecked = Boolean(checkedQuestions[q.id]);
                  const isCorrect = isChecked && selected === q.correctOptionId;
                  const qNum = questionNumbers[q.id];
                  const shuffled = reviewShuffledMap[q.id] ?? [];
                  const correctDisplayLetter =
                    shuffled.find((item) => item.option.id === q.correctOptionId)?.displayLetter ??
                    q.correctOptionId.toUpperCase();

                  return (
                    <article key={q.id} className="quiz-question-card">
                      <fieldset className="quiz-fieldset">
                        <legend className="quiz-legend">
                          <span className="quiz-q-num">
                            {questionPrefix}
                            {qNum}
                          </span>
                          {q.prompt}
                        </legend>

                        {q.contextBox && (
                          <div className="quiz-context-excerpt">
                            <span className="quiz-context-label">{q.contextBox.label}</span>
                            <p>{q.contextBox.content}</p>
                          </div>
                        )}

                        <div className="quiz-options">
                          {shuffled.map(({ option: opt, displayLetter }) => {
                            const inputId = `rev-${q.id}-${opt.id}`;
                            const isSelected = selected === opt.id;
                            const isRight = opt.id === q.correctOptionId;
                            let gradeAttr: string | undefined;
                            if (isChecked) {
                              if (isRight) gradeAttr = 'correct';
                              else if (isSelected) gradeAttr = 'wrong-selected';
                            }

                            return (
                              <label
                                key={opt.id}
                                htmlFor={inputId}
                                className="quiz-option-card"
                                data-selected={!isChecked && isSelected ? 'true' : undefined}
                                data-grade={gradeAttr}
                              >
                                <input
                                  id={inputId}
                                  type="radio"
                                  name={`rev-${q.id}`}
                                  value={opt.id}
                                  className="quiz-radio"
                                  checked={isSelected}
                                  disabled={isChecked}
                                  onChange={() => onSelectOption(q.id, opt.id)}
                                />
                                <div>
                                  <div className="quiz-option-text">
                                    <span className="quiz-option-letter">{displayLetter}</span>
                                    {opt.label}
                                  </div>

                                  {isChecked && (
                                    <div className="quiz-option-expl">
                                      <strong
                                        style={{
                                          color: isRight
                                            ? 'var(--color-ink-on-sticker)'
                                            : 'var(--color-error-ink)',
                                        }}
                                      >
                                        {isRight ? 'Why this works: ' : 'Why this fails: '}
                                      </strong>
                                      {stripExplanationPrefix(opt.explanation)}
                                    </div>
                                  )}
                                </div>
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>

                      <div className="quiz-actions-row">
                        {!isChecked ? (
                          <button
                            type="button"
                            className="btn-primary"
                            disabled={!selected}
                            onClick={() => {
                              if (selected === q.correctOptionId) {
                                playHighlighterSwipe();
                              } else {
                                playWrongThud();
                              }
                              onCheckQuestion(q.id);
                            }}
                          >
                            Check answer
                          </button>
                        ) : (
                          <div className="quiz-verdict-pill" data-correct={isCorrect} aria-live="polite">
                            {isCorrect ? (
                              <>
                                <CheckCircle2 size={15} aria-hidden="true" />
                                <span>Correct — Option {correctDisplayLetter}</span>
                              </>
                            ) : (
                              <>
                                <XCircle size={15} aria-hidden="true" />
                                <span>
                                  Incorrect — Correct answer is Option {correctDisplayLetter}
                                </span>
                              </>
                            )}
                          </div>
                        )}
                      </div>

                      {isChecked && <CitationList citations={q.citations} />}
                    </article>
                  );
                })}
              </section>
            );
          })}
        </>
      )}
    </div>
  );
}
