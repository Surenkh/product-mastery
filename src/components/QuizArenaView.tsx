import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Check, ChevronDown, Lock, Sparkles, Zap } from 'lucide-react';
import { STARTER_ARENA_DRILLS } from '../data/arena/starterDrills';
import { TOPIC_MAP } from '../data/curriculum';
import type { AuthUser } from '../types/auth';
import type { QuizQuestion, StandaloneQuizDrill, TopicQuizProgress } from '../types/course';
import { canAccessTopic, getVisibleArenaDrills } from '../utils/accessControl';
import { playPageFlip } from '../utils/soundEngine';
import { QuizArenaDoodle } from './graphics/QuizArenaDoodle';
import { NotebookQuizRunner } from './NotebookQuizRunner';

type ArenaFilter = 'all' | 'pillar-1' | 'pillar-2';

interface QuizArenaViewProps {
  currentUser: AuthUser | null;
  progress?: TopicQuizProgress;
  onSelectOption: (questionId: string, optionId: string) => void;
  onCheckQuestion: (questionId: string) => void;
  onSelectAndCheck: (questionId: string, optionId: string) => void;
  onCheckAll: (questionIds?: string[]) => void;
  onReset: (questionIds?: string[]) => void;
  onOpenTopic: (topicId: string) => void;
  onOpenOverview: () => void;
  onRequireSignup: () => void;
}

const DRILL_BY_ID: Record<string, StandaloneQuizDrill> = Object.fromEntries(
  STARTER_ARENA_DRILLS.map((d) => [d.id, d])
);

export function QuizArenaView({
  currentUser,
  progress,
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
  const filterWrapRef = useRef<HTMLDivElement>(null);
  const isGuest = !currentUser;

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
    () => getVisibleArenaDrills(currentUser, STARTER_ARENA_DRILLS),
    [currentUser]
  );

  const filteredDrills = useMemo(() => {
    if (isGuest || filter === 'all') return baseVisibleDrills;
    return baseVisibleDrills.filter((d) => d.pillarId === filter);
  }, [baseVisibleDrills, filter, isGuest]);

  const filteredIds = useMemo(() => filteredDrills.map((d) => d.id), [filteredDrills]);

  const pillar1Count = baseVisibleDrills.filter((d) => d.pillarId === 'pillar-1').length;
  const pillar2Count = baseVisibleDrills.filter((d) => d.pillarId === 'pillar-2').length;
  const estMinutes = Math.max(3, Math.round(filteredDrills.length * 0.45));

  function selectFilter(next: ArenaFilter) {
    setFilterMenuOpen(false);
    if (next === filter) return;
    playPageFlip();
    setFilter(next);
  }

  const filterOptions: Array<{ id: ArenaFilter; label: string }> = [
    { id: 'all', label: `All (${baseVisibleDrills.length})` },
    { id: 'pillar-1', label: `Pillar 1 (${pillar1Count})` },
    { id: 'pillar-2', label: `Pillar 2 (${pillar2Count})` },
  ];
  const activeFilterLabel =
    filterOptions.find((opt) => opt.id === filter)?.label ?? `All (${baseVisibleDrills.length})`;

  return (
    <div className="arena-container">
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
                : `${STARTER_ARENA_DRILLS.length} Drills Live`}
            </span>
          </span>
        </div>

        {isGuest ? (
          <div className="arena-guest-banner">
            <div className="arena-guest-copy">
              <Lock size={15} aria-hidden="true" />
              <span>
                Practice these <strong>{baseVisibleDrills.length} free starter drills</strong> now —
                after finishing Question {baseVisibleDrills.length}, create a free account to unlock
                all <strong>{STARTER_ARENA_DRILLS.length} drills</strong>.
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
              <span>Unlock all {STARTER_ARENA_DRILLS.length} drills</span>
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
              ~{estMinutes} min set · Open Beta Unlocked
            </span>
          </div>
        )}
      </header>

      {/* Interactive Uxcel-Style Drill Runner */}
      <NotebookQuizRunner
        quizKey={isGuest ? 'arena-guest-fixed-5' : `arena-${filter}`}
        title={isGuest ? 'Product Quiz Arena — 5-Drill Free Preview' : 'Product Quiz Arena — Full Pack'}
        subtitle="Test real-world product operating decisions, role boundaries, OKR trade-offs, and discovery rigor."
        questions={filteredDrills}
        passingPercentage={80}
        questionPrefix="D"
        progress={progress}
        isVisible={true}
        guestGate={
          isGuest
            ? {
                totalBankCount: STARTER_ARENA_DRILLS.length,
                onRequireSignup,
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
        onSelectOption={onSelectOption}
        onCheckQuestion={onCheckQuestion}
        onSelectAndCheck={onSelectAndCheck}
        onCheckAll={() => onCheckAll(filteredIds)}
        onReset={() => onReset(filteredIds)}
      />

      {/* Slim 1-Line Roadmap Footer */}
      <footer className="arena-footer-note" aria-label="Full Quiz Arena roadmap">
        <span className="arena-footer-copy">
          <Sparkles size={14} aria-hidden="true" />
          <span>
            {isGuest
              ? `${STARTER_ARENA_DRILLS.length - baseVisibleDrills.length} more live drills & Lessons 1.2–2.4 unlock free after sign-up`
              : `200+ multi-pillar drills coming soon across all 22 books · All ${STARTER_ARENA_DRILLS.length} starter drills & 7 lessons open today`}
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
