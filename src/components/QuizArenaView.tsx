import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Check, ChevronDown, Lock, Shuffle, Sparkles, Zap } from 'lucide-react';
import { ALL_ARENA_DRILLS } from '../data/arena/courseQuizPool';
import { TOPIC_MAP } from '../data/curriculum';
import type { AuthUser } from '../types/auth';
import type { QuizQuestion, StandaloneQuizDrill, TopicQuizProgress } from '../types/course';
import {
  canAccessTopic,
  FREE_ACCOUNT_ARENA_DRILL_IDS,
  getVisibleArenaDrills,
  isProUser,
} from '../utils/accessControl';
import { playPageFlip } from '../utils/soundEngine';
import { QuizArenaDoodle } from './graphics/QuizArenaDoodle';
import { NotebookQuizRunner } from './NotebookQuizRunner';

type ArenaFilter = 'all' | 'pillar-1' | 'pillar-2' | 'pillar-3';

const ARENA_SESSION_SIZE = 10;

function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Draws a fast, randomly shuffled 10-question set from the active pool.
 * Prioritizes unsolved drills first so learners naturally cover the full bank,
 * backfilling randomly from solved drills only if fewer than 10 unsolved remain.
 */
function drawRandomSessionDrills(
  pool: readonly StandaloneQuizDrill[],
  progress: TopicQuizProgress | undefined,
  size: number = ARENA_SESSION_SIZE
): StandaloneQuizDrill[] {
  if (pool.length <= size) {
    return shuffleArray(pool);
  }
  const unsolved: StandaloneQuizDrill[] = [];
  const solved: StandaloneQuizDrill[] = [];
  for (const drill of pool) {
    const isSolved =
      Boolean(progress?.checkedQuestions[drill.id]) &&
      progress?.selectedAnswers[drill.id] === drill.correctOptionId;
    if (isSolved) {
      solved.push(drill);
    } else {
      unsolved.push(drill);
    }
  }
  const ordered = [...shuffleArray(unsolved), ...shuffleArray(solved)];
  return ordered.slice(0, size);
}

interface QuizArenaViewProps {
  currentUser: AuthUser | null;
  progress?: TopicQuizProgress;
  onDrillActiveChange?: (active: boolean) => void;
  exitLobbySignal?: number;
  onSelectOption: (questionId: string, optionId: string, questionIds?: string[]) => void;
  onCheckQuestion: (questionId: string, questionIds?: string[]) => void;
  onSelectAndCheck: (
    questionId: string,
    optionId: string,
    questionIds?: string[]
  ) => void;
  onCheckAll: (questionIds?: string[]) => void;
  onReset: (questionIds?: string[]) => void;
  onOpenTopic: (topicId: string) => void;
  onOpenOverview: () => void;
  onRequireSignup: () => void;
}

const DRILL_BY_ID: Record<string, StandaloneQuizDrill> = Object.fromEntries(
  ALL_ARENA_DRILLS.map((d) => [d.id, d])
);

export function QuizArenaView({
  currentUser,
  progress,
  onDrillActiveChange,
  exitLobbySignal = 0,
  onSelectOption,
  onCheckQuestion,
  onSelectAndCheck,
  onCheckAll,
  onReset,
  onOpenTopic,
  onOpenOverview,
  onRequireSignup,
}: QuizArenaViewProps) {
  const [filter, setFilter] = useState<ArenaFilter>('all');
  const [filterMenuOpen, setFilterMenuOpen] = useState(false);
  const [sessionSeed, setSessionSeed] = useState(0);
  const [mobileLobby, setMobileLobby] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );
  const [runnerFocusActive, setRunnerFocusActive] = useState(false);
  const filterWrapRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<TopicQuizProgress | undefined>(progress);
  progressRef.current = progress;
  const isGuest = !currentUser;

  const arenaDrillActive = !mobileLobby && runnerFocusActive;

  useEffect(() => {
    onDrillActiveChange?.(arenaDrillActive);
    return () => {
      if (arenaDrillActive) onDrillActiveChange?.(false);
    };
  }, [arenaDrillActive, onDrillActiveChange]);

  useEffect(() => {
    if (exitLobbySignal > 0) {
      setMobileLobby(true);
    }
  }, [exitLobbySignal]);

  useEffect(() => {
    if (!filterMenuOpen) return;
    function onDocClick(e: MouseEvent) {
      if (filterWrapRef.current && !filterWrapRef.current.contains(e.target as Node)) {
        setFilterMenuOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setFilterMenuOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [filterMenuOpen]);

  const baseVisibleDrills = useMemo(
    () => getVisibleArenaDrills(currentUser, ALL_ARENA_DRILLS),
    [currentUser]
  );

  const filteredPool = useMemo(() => {
    if (isGuest || filter === 'all') return baseVisibleDrills;
    return baseVisibleDrills.filter((d) => d.pillarId === filter);
  }, [baseVisibleDrills, filter, isGuest]);

  const sessionDrills = useMemo(() => {
    if (isGuest) return filteredPool;
    // Reference sessionSeed so clicking "New 10-Drill Set" draws a fresh random set
    void sessionSeed;
    return drawRandomSessionDrills(filteredPool, progressRef.current, ARENA_SESSION_SIZE);
  }, [filteredPool, isGuest, sessionSeed]);

  const sessionIds = useMemo(() => sessionDrills.map((d) => d.id), [sessionDrills]);

  const pillar1Count = baseVisibleDrills.filter((d) => d.pillarId === 'pillar-1').length;
  const pillar2Count = baseVisibleDrills.filter((d) => d.pillarId === 'pillar-2').length;
  const pillar3Count = baseVisibleDrills.filter((d) => d.pillarId === 'pillar-3').length;
  const estMinutes = Math.max(3, Math.round(sessionDrills.length * 0.45));

  const handleDealNewSession = useCallback(() => {
    playPageFlip();
    setSessionSeed((s) => s + 1);
  }, []);

  function selectFilter(next: ArenaFilter) {
    setFilterMenuOpen(false);
    if (next === filter) return;
    playPageFlip();
    setFilter(next);
    setSessionSeed((s) => s + 1);
  }

  const filterOptions: Array<{ id: ArenaFilter; label: string }> = [
    { id: 'all', label: `All (${baseVisibleDrills.length})` },
    { id: 'pillar-1', label: `Pillar 1 (${pillar1Count})` },
    { id: 'pillar-2', label: `Pillar 2 (${pillar2Count})` },
    { id: 'pillar-3', label: `Pillar 3 (${pillar3Count})` },
  ];
  const activeFilterLabel =
    filterOptions.find((opt) => opt.id === filter)?.label ?? `All (${baseVisibleDrills.length})`;

  return (
    <div
      className="arena-container"
      data-mobile-lobby={mobileLobby ? 'true' : 'false'}
      data-mobile-active={mobileLobby ? 'false' : 'true'}
    >
      {/* Compact Unified Arena Header & Pillar Filter / Guest Preview Banner */}
      <header className="arena-compact-header" aria-label="Product Quiz Arena overview and filters">
        <div className="arena-compact-top">
          <div className="arena-compact-title-group">
            <h1 id="main-heading">Product Quiz Arena</h1>
            {isGuest && (
              <span className="arena-compact-sub tabular-nums">
                Free {baseVisibleDrills.length}-drill sample · Same {baseVisibleDrills.length} questions before sign-up
              </span>
            )}
          </div>

          <span
            className="meta-pill tabular-nums"
            style={{ background: 'var(--note-yellow)', color: 'var(--color-ink-on-sticker)' }}
          >
            <Zap size={12} aria-hidden="true" />
            <span>
              {isGuest
                ? `${baseVisibleDrills.length} Starter Sample`
                : isProUser(currentUser)
                  ? `${ALL_ARENA_DRILLS.length} Drills Live`
                  : `${FREE_ACCOUNT_ARENA_DRILL_IDS.length} Free Drills`}
            </span>
          </span>
        </div>

        {isGuest ? (
          <div className="arena-guest-banner">
            <div className="arena-guest-copy">
              <Lock size={15} aria-hidden="true" />
              <span>
                Practice these <strong>{baseVisibleDrills.length} free starter drills</strong> now.
                After finishing Question {baseVisibleDrills.length}, create a free account to unlock
                your fixed set of <strong>{FREE_ACCOUNT_ARENA_DRILL_IDS.length} repeatable drills</strong>.
              </span>
            </div>
            <button
              type="button"
              className="btn-primary arena-unlock-btn"
              onClick={() => {
                playPageFlip();
                onRequireSignup();
              }}
            >
              <span>Unlock {FREE_ACCOUNT_ARENA_DRILL_IDS.length} free drills</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="arena-filter-row" role="region" aria-label="Filter Quiz Arena drills by pillar">
            <div className="arena-filter-dropdown" ref={filterWrapRef}>
              <button
                type="button"
                className="arena-filter-trigger"
                aria-haspopup="listbox"
                aria-expanded={filterMenuOpen}
                onClick={() => {
                  playPageFlip();
                  setFilterMenuOpen((o) => !o);
                }}
              >
                <span>{activeFilterLabel}</span>
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  className={filterMenuOpen ? 'arena-filter-chevron is-open' : 'arena-filter-chevron'}
                />
              </button>

              {filterMenuOpen && (
                <div className="arena-filter-menu" role="listbox" aria-label="Pillar drill pack filter">
                  {filterOptions.map((opt) => {
                    const isSelected = filter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={isSelected ? 'arena-filter-option is-active' : 'arena-filter-option'}
                        onClick={() => selectFilter(opt.id)}
                      >
                        <span>{opt.label}</span>
                        {isSelected && <Check size={14} aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <span className="arena-session-meta tabular-nums">
              {sessionDrills.length}-drill random set · ~{estMinutes} min
            </span>

            <button
              type="button"
              className="arena-study-link"
              onClick={handleDealNewSession}
              title="Shuffle and deal a fresh 10-question set"
            >
              <Shuffle size={13} aria-hidden="true" />
              <span>New {ARENA_SESSION_SIZE}-Drill Set</span>
            </button>
          </div>
        )}
      </header>

      <section className="arena-mobile-start" aria-label="Start a Quiz Arena session">
        <span className="arena-mobile-start-kicker">Focus Session</span>
        <h2>
          {isGuest
            ? `${sessionDrills.length} free starter drills`
            : `${sessionDrills.length} drills ready`}
        </h2>
        <p>
          {isGuest
            ? `Answer one drill at a time. Create a free account after the preview to unlock ${FREE_ACCOUNT_ARENA_DRILL_IDS.length} repeatable drills.`
            : 'Answer one drill at a time with instant explanations. Your progress is saved as you go.'}
        </p>
        <button
          type="button"
          className="btn-primary arena-mobile-start-btn"
          onClick={() => {
            playPageFlip();
            setMobileLobby(false);
          }}
        >
          <span>{isGuest ? 'Start Free Preview' : 'Start Session'}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </section>

      {/* Interactive Uxcel-Style Drill Runner */}
      <div className="arena-runner-wrap">
        <NotebookQuizRunner
        quizKey={isGuest ? 'arena-guest-fixed-5' : `arena-${filter}-s${sessionSeed}`}
        title={
          isGuest
            ? 'Product Quiz Arena · 5-Drill Free Preview'
            : `Product Quiz Arena · ${sessionDrills.length}-Drill Quick Set`
        }
        subtitle="Test real-world product operating decisions, role boundaries, OKR trade-offs, and discovery rigor."
        questions={sessionDrills}
        passingPercentage={80}
        questionPrefix="D"
        progress={progress}
        isVisible={!mobileLobby}
        isSignedIn={!isGuest}
        mobileStickyFooter
        onActiveFocusChange={setRunnerFocusActive}
        analyticsContext={{ kind: 'arena', id: isGuest ? 'guest_preview' : filter }}
        guestGate={
          isGuest
            ? {
                totalBankCount: FREE_ACCOUNT_ARENA_DRILL_IDS.length,
                onRequireSignup,
              }
            : undefined
        }
        completionAction={
          !isGuest
            ? {
                label: `Deal New ${ARENA_SESSION_SIZE}-Drill Set`,
                onClick: handleDealNewSession,
              }
            : undefined
        }
        renderDoodle={(q: QuizQuestion) => {
          const drill = DRILL_BY_ID[q.id];
          return drill ? <QuizArenaDoodle variant={drill.doodleKind} /> : null;
        }}
        renderExtraMeta={(q: QuizQuestion) => {
          const drill = DRILL_BY_ID[q.id];
          if (!drill) return null;
          return (
            <>
              <span className="arena-difficulty-pill" data-level={drill.difficulty}>
                {drill.difficulty}
              </span>
              <span className="arena-skill-text">{drill.skillTag}</span>
            </>
          );
        }}
        renderScenarioFooter={(q: QuizQuestion) => {
          const drill = DRILL_BY_ID[q.id];
          if (!drill) return null;
          const relatedTopic = TOPIC_MAP[drill.topicId];
          if (!relatedTopic || relatedTopic.status !== 'completed') return null;
          const topicAccessible = canAccessTopic(currentUser, drill.topicId);
          return (
            <button
              type="button"
              className="arena-study-link"
              title={
                topicAccessible
                  ? `Review Lesson ${drill.topicId}: ${relatedTopic.title}`
                  : `Create free account to unlock Lesson ${drill.topicId}: ${relatedTopic.title}`
              }
              onClick={() => onOpenTopic(drill.topicId)}
            >
              {topicAccessible ? <BookOpen size={13} aria-hidden="true" /> : <Lock size={12} aria-hidden="true" />}
              <span>Study Lesson {drill.topicId}</span>
              <ArrowRight size={12} aria-hidden="true" />
            </button>
          );
        }}
        onSelectOption={(questionId, optionId) =>
          onSelectOption(questionId, optionId, sessionIds)
        }
        onCheckQuestion={(questionId) => onCheckQuestion(questionId, sessionIds)}
        onSelectAndCheck={(questionId, optionId) =>
          onSelectAndCheck(questionId, optionId, sessionIds)
        }
        onCheckAll={() => onCheckAll(sessionIds)}
        onReset={() => onReset(sessionIds)}
        />
      </div>

      {/* Slim 1-Line Roadmap Footer */}
      <footer className="arena-footer-note" aria-label="Full Quiz Arena roadmap">
        <span className="arena-footer-copy">
          <Sparkles size={14} aria-hidden="true" />
          <span>
            {isGuest
              ? `${FREE_ACCOUNT_ARENA_DRILL_IDS.length} free drills and Lessons 1.2–1.3 unlock with a free account`
              : isProUser(currentUser)
                ? `200+ multi-pillar drills planned · all ${ALL_ARENA_DRILLS.length} live drills in fast ${ARENA_SESSION_SIZE}-question sets`
                : `Your ${FREE_ACCOUNT_ARENA_DRILL_IDS.length} fixed drills are ready; Pro opens all ${ALL_ARENA_DRILLS.length} live drills`}
          </span>
        </span>
        <button type="button" className="arena-study-link" onClick={onOpenOverview}>
          <span>Explore 7-Pillar Map</span>
          <ArrowRight size={13} aria-hidden="true" />
        </button>
      </footer>
    </div>
  );
}

export default QuizArenaView;
