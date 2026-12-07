import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Award, BookOpen, CheckCircle2, ChevronDown, Clock, HelpCircle, X } from 'lucide-react';
import { BOOK_CATALOG } from '../data/curriculum';
import type { CurriculumTopic, LessonContent, TopicQuizProgress } from '../types/course';
import { StudyTab } from './StudyTab';
import { MasteryTestTab } from './MasteryTestTab';

export type LessonTabId = 'study' | 'test';

interface LessonViewProps {
  topic: CurriculumTopic;
  lesson: LessonContent;
  activeTab: LessonTabId;
  isGuest?: boolean;
  onChangeTab: (tab: LessonTabId) => void;
  quizProgress?: TopicQuizProgress;
  playbookChecks: Record<string, boolean>;
  quickChecks: Record<string, string>;
  quickCheckSeeds: Record<string, number>;
  openedExamples?: Record<string, boolean>;
  awardedKeys?: Record<string, number>;
  onInspectPracticalExample?: (exampleTitle: string) => void;
  onTogglePlaybookItem: (itemId: string) => void;
  onSelectQuickCheck: (checkId: string, optionId: string) => void;
  onResetQuickCheck: (checkId: string) => void;
  onSelectQuizOption: (questionId: string, optionId: string) => void;
  onCheckQuizQuestion: (questionId: string) => void;
  onSelectAndCheckQuiz: (questionId: string, optionId: string) => void;
  onCheckAllQuiz: () => void;
  onResetQuiz: () => void;
  onSelectTopic: (topicId: string) => void;
}

export function LessonView({
  topic,
  lesson,
  activeTab,
  isGuest = false,
  onChangeTab,
  quizProgress,
  playbookChecks,
  quickChecks,
  quickCheckSeeds,
  openedExamples,
  awardedKeys,
  onInspectPracticalExample,
  onTogglePlaybookItem,
  onSelectQuickCheck,
  onResetQuickCheck,
  onSelectQuizOption,
  onCheckQuizQuestion,
  onSelectAndCheckQuiz,
  onCheckAllQuiz,
  onResetQuiz,
  onSelectTopic,
}: LessonViewProps) {
  const studyTabRef = useRef<HTMLButtonElement>(null);
  const testTabRef = useRef<HTMLButtonElement>(null);
  const studyPanelRef = useRef<HTMLDivElement>(null);
  const testPanelRef = useRef<HTMLDivElement>(null);
  const sourcesWrapRef = useRef<HTMLDivElement>(null);
  const [sourcesOpen, setSourcesOpen] = useState(false);

  useEffect(() => {
    setSourcesOpen(false);
  }, [topic.id]);

  useEffect(() => {
    if (!sourcesOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (sourcesWrapRef.current && !sourcesWrapRef.current.contains(event.target as Node)) {
        setSourcesOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSourcesOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [sourcesOpen]);

  // Sync hidden="until-found" attribute & beforematch find-in-page auto-switch (per modern-web-guidance `tabs`)
  useLayoutEffect(() => {
    const studyEl = studyPanelRef.current;
    const testEl = testPanelRef.current;

    function applyUntilFound(el: HTMLDivElement | null, isActive: boolean) {
      if (!el) return;
      if (isActive) {
        el.removeAttribute('hidden');
      } else {
        el.setAttribute('hidden', 'until-found');
      }
    }

    applyUntilFound(studyEl, activeTab === 'study');
    applyUntilFound(testEl, activeTab === 'test');

    const onStudyMatch = () => onChangeTab('study');
    const onTestMatch = () => onChangeTab('test');

    studyEl?.addEventListener('beforematch', onStudyMatch);
    testEl?.addEventListener('beforematch', onTestMatch);
    return () => {
      studyEl?.removeEventListener('beforematch', onStudyMatch);
      testEl?.removeEventListener('beforematch', onTestMatch);
    };
  }, [activeTab, onChangeTab]);

  // Selection follows focus with roving tabindex & Arrow/Home/End keys
  function handleTabKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, current: LessonTabId) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next: LessonTabId = current === 'study' ? 'test' : 'study';
      onChangeTab(next);
      (next === 'study' ? studyTabRef.current : testTabRef.current)?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      onChangeTab('study');
      studyTabRef.current?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      onChangeTab('test');
      testTabRef.current?.focus();
    }
  }

  const totalQuestions = lesson.masteryCheck.questions.length;
  const bestScore = quizProgress?.bestScore ?? 0;
  const passed = Boolean(quizProgress?.passed);

  const quickCheckTotal = lesson.chapters.filter((c) => Boolean(c.quickCheck)).length;
  const quickCheckSolved = lesson.chapters.filter(
    (c) => c.quickCheck && quickChecks[c.quickCheck.id] === c.quickCheck.correctOptionId
  ).length;
  const checklistTotal = lesson.actionChecklist.items.length;
  const checklistDone = lesson.actionChecklist.items.filter((i) => playbookChecks[i.id]).length;

  const combinedPct = Math.round(
    ((quickCheckSolved + checklistDone + bestScore) /
      Math.max(1, quickCheckTotal + checklistTotal + totalQuestions)) *
      100
  );

  return (
    <article className="lesson-container" data-pillar={topic.pillarId}>
      <header className="chapter-hero">
        <div className="chapter-hero-inner">
          <div className="chapter-heading-row">
            <span className="chapter-id-badge">{topic.id}</span>
            <h1 id="main-heading" className="chapter-heading" tabIndex={-1}>
              {topic.title}
            </h1>
          </div>

          <p className="chapter-tagline">{lesson.tagline}</p>

          <div className="chapter-meta-row tabular-nums">
            <div className="hero-meta-strip">
              <span className="hero-meta-item">
                <Clock size={14} className="meta-icon-primary" aria-hidden="true" />
                <span>{lesson.readingTimeMinutes} min read</span>
              </span>

              <span className="hero-meta-sep" aria-hidden="true">·</span>

              {passed ? (
                <span className="meta-pill" data-tone="success">
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>
                    Quiz passed ({bestScore}/{totalQuestions})
                  </span>
                </span>
              ) : (
                <span className="hero-meta-item">
                  <HelpCircle size={14} className="meta-icon-success" aria-hidden="true" />
                  <span>{totalQuestions} quiz questions</span>
                </span>
              )}

              <span className="hero-meta-sep" aria-hidden="true">·</span>

              <div className="source-books-wrap" ref={sourcesWrapRef}>
                <button
                  type="button"
                  className="meta-pill meta-pill-btn"
                  data-tone="pillar"
                  aria-expanded={sourcesOpen}
                  onClick={() => setSourcesOpen((prev) => !prev)}
                >
                  <BookOpen size={14} className="meta-icon-primary" aria-hidden="true" />
                  <span>{topic.sources.length} source books</span>
                  <ChevronDown
                    size={13}
                    aria-hidden="true"
                    style={{
                      transform: sourcesOpen ? 'rotate(180deg)' : undefined,
                      transition: 'transform 160ms ease',
                    }}
                  />
                </button>

                {sourcesOpen && (
                  <div className="source-books-popover" role="dialog" aria-label="Lesson source books">
                    <div className="source-books-popover-head">
                      <span>Canonical Sources ({topic.id})</span>
                      <button
                        type="button"
                        className="icon-action-btn"
                        style={{ width: 24, height: 24 }}
                        aria-label="Close source books list"
                        onClick={() => setSourcesOpen(false)}
                      >
                        <X size={13} aria-hidden="true" />
                      </button>
                    </div>
                    <ul className="source-books-list">
                      {topic.sources.map((src) => {
                        const meta = BOOK_CATALOG[src.bookId];
                        return (
                          <li key={`${src.bookId}-${src.chapters}`}>
                            <strong>{meta?.shortTitle ?? src.bookId}</strong>
                            <span>
                              {meta?.author ?? ''} · {src.chapters}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="chapter-progress-capsule">
              <span className="chapter-progress-label">Lesson progress</span>
              <span className="chapter-progress-pct">{combinedPct}%</span>
              <div className="chapter-progress-bar" aria-hidden="true">
                <div
                  className="chapter-progress-fill"
                  data-complete={passed ? 'true' : 'false'}
                  style={{ width: `${Math.max(combinedPct, passed ? 100 : 8)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Floating Segmented Dual-Tab Switcher (no aria-controls per modern-web-guidance `tabs`) */}
          <div className="lesson-tablist" role="tablist" aria-label="Lesson views">
            <button
              ref={studyTabRef}
              id="tab-study"
              type="button"
              role="tab"
              className="lesson-tab"
              aria-selected={activeTab === 'study'}
              tabIndex={activeTab === 'study' ? 0 : -1}
              onClick={() => onChangeTab('study')}
              onKeyDown={(e) => handleTabKeyDown(e, 'study')}
            >
              <BookOpen size={15} aria-hidden="true" />
              <span>Study Lesson</span>
              <span className="tab-count-pill">{lesson.chapters.length} chapters</span>
            </button>

            <button
              ref={testTabRef}
              id="tab-test"
              type="button"
              role="tab"
              className="lesson-tab"
              aria-selected={activeTab === 'test'}
              tabIndex={activeTab === 'test' ? 0 : -1}
              onClick={() => onChangeTab('test')}
              onKeyDown={(e) => handleTabKeyDown(e, 'test')}
            >
              <Award size={15} aria-hidden="true" />
              <span>Practice Quiz</span>
              <span className="tab-count-pill" data-passed={passed ? 'true' : undefined}>
                {quizProgress && quizProgress.bestScore > 0
                  ? `${bestScore}/${totalQuestions}`
                  : `${totalQuestions} Qs`}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Outer tabpanel elements intentionally carry no padding/border/bg for hidden="until-found" */}
      <div
        ref={studyPanelRef}
        role="tabpanel"
        aria-labelledby="tab-study"
      >
        <StudyTab
          lesson={lesson}
          prerequisites={topic.prerequisites}
          isGuest={isGuest}
          playbookChecks={playbookChecks}
          quickChecks={quickChecks}
          quickCheckSeeds={quickCheckSeeds}
          openedExamples={openedExamples}
          awardedKeys={awardedKeys}
          onInspectPracticalExample={onInspectPracticalExample}
          onTogglePlaybookItem={onTogglePlaybookItem}
          onSelectQuickCheck={onSelectQuickCheck}
          onResetQuickCheck={onResetQuickCheck}
          onSelectTopic={onSelectTopic}
          onStartMasteryTest={() => {
            onChangeTab('test');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </div>

      <div
        ref={testPanelRef}
        role="tabpanel"
        aria-labelledby="tab-test"
      >
        <MasteryTestTab
          lesson={lesson}
          quizProgress={quizProgress}
          isVisible={activeTab === 'test'}
          isGuest={isGuest}
          onSelectTopic={onSelectTopic}
          onSelectOption={onSelectQuizOption}
          onCheckQuestion={onCheckQuizQuestion}
          onSelectAndCheck={onSelectAndCheckQuiz}
          onCheckAll={onCheckAllQuiz}
          onResetQuiz={onResetQuiz}
        />
      </div>
    </article>
  );
}
