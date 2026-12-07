import { useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Compass,
  Cpu,
  LayoutGrid,
  Lock,
  Map,
  PanelLeftClose,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { AI_COURSE_MAP, AI_TRACKS, getTrackForCourse } from '../data/aiHubCatalog';
import { prefetchAiCourse } from '../data/aiTracks';
import { STARTER_ARENA_DRILLS } from '../data/arena/starterDrills';
import { ALL_TOPICS, CURRICULUM_PILLARS, TOPIC_MAP } from '../data/curriculum';
import { getPillarCapstone } from '../data/capstones';
import { prefetchLesson } from '../data/lessons';
import type { AuthUser } from '../types/auth';
import type { CourseProgressState } from '../types/course';
import {
  AI_TOTAL_COURSES,
  canAccessCapstone,
  canAccessTopic,
  getAiCourseAccessStatus,
  getNextSequentialAiCourseNumber,
  getPassedAiCourseNumbers,
} from '../utils/accessControl';
import { playPageFlip } from '../utils/soundEngine';

export type WorkspaceView =
  | 'home'
  | 'hub'
  | 'account'
  | 'overview'
  | 'lesson'
  | 'capstone'
  | 'arena'
  | 'ai-hub'
  | 'ai-course';

interface SidebarTreeProps {
  activeView: WorkspaceView;
  activeTopicId: string | null;
  activeCapstonePillarId: string | null;
  activeAiCourseNumber: number | null;
  progress: CourseProgressState;
  currentUser: AuthUser | null;
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onSelectHome: () => void;
  onSelectHub: () => void;
  onSelectOverview: () => void;
  onSelectAiHub: () => void;
  onSelectAiCourse: (courseNumber: number) => void;
  onSelectArena: () => void;
  onSelectTopic: (topicId: string) => void;
  onSelectCapstone: (pillarId: string) => void;
}

type SidebarPathKey = 'hub' | 'course' | 'ai' | 'arena';

function deriveSidebarPath(view: WorkspaceView): SidebarPathKey {
  if (view === 'ai-hub' || view === 'ai-course') return 'ai';
  if (view === 'arena') return 'arena';
  if (view === 'overview' || view === 'lesson' || view === 'capstone') return 'course';
  return 'hub';
}

export function SidebarTree({
  activeView,
  activeTopicId,
  activeCapstonePillarId,
  activeAiCourseNumber,
  progress,
  currentUser,
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
  onSelectHome,
  onSelectHub,
  onSelectOverview,
  onSelectAiHub,
  onSelectAiCourse,
  onSelectArena,
  onSelectTopic,
  onSelectCapstone,
}: SidebarTreeProps) {
  const activePath = deriveSidebarPath(activeView);

  const [openPillars, setOpenPillars] = useState<Record<string, boolean>>(() => {
    const activePillarId = activeTopicId ? TOPIC_MAP[activeTopicId]?.pillarId : 'pillar-1';
    return { [activePillarId ?? 'pillar-1']: true };
  });

  const [openAiTracks, setOpenAiTracks] = useState<Record<string, boolean>>(() => {
    const t = activeAiCourseNumber ? getTrackForCourse(activeAiCourseNumber)?.id : 'track-1';
    return { [t ?? 'track-1']: true };
  });

  useEffect(() => {
    if (!activeTopicId) return;
    const pid = TOPIC_MAP[activeTopicId]?.pillarId;
    if (pid) {
      setOpenPillars((prev) => (prev[pid] ? prev : { ...prev, [pid]: true }));
    }
  }, [activeTopicId]);

  useEffect(() => {
    if (!activeAiCourseNumber) return;
    const tid = getTrackForCourse(activeAiCourseNumber)?.id;
    if (tid) {
      setOpenAiTracks((prev) => (prev[tid] ? prev : { ...prev, [tid]: true }));
    }
  }, [activeAiCourseNumber]);

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (mobileOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileOpen]);

  // Product Course metrics
  const completedLessons = ALL_TOPICS.filter((t) => t.status === 'completed');
  const masteredCount = completedLessons.filter((t) => progress.quizzes[t.id]?.passed).length;
  const builtNotMastered = Math.max(0, completedLessons.length - masteredCount);
  const readyPct = Math.round((completedLessons.length / ALL_TOPICS.length) * 100);
  const masteredPct = (masteredCount / ALL_TOPICS.length) * 100;
  const builtOnlyPct = (builtNotMastered / ALL_TOPICS.length) * 100;

  // AI Hub metrics
  const aiPassedNumbers = getPassedAiCourseNumbers(progress);
  const aiPassedCount = aiPassedNumbers.length;
  const aiPct = Math.round((aiPassedCount / AI_TOTAL_COURSES) * 100);
  const nextAiCourseNum = getNextSequentialAiCourseNumber(aiPassedNumbers);

  // Arena metrics
  const arenaSolved = STARTER_ARENA_DRILLS.filter(
    (d) =>
      progress.arena?.checkedQuestions?.[d.id] &&
      progress.arena?.selectedAnswers?.[d.id] === d.correctOptionId
  ).length;
  const arenaAttempted = STARTER_ARENA_DRILLS.filter((d) =>
    Boolean(progress.arena?.checkedQuestions?.[d.id])
  ).length;
  const arenaPct = Math.round((arenaSolved / STARTER_ARENA_DRILLS.length) * 100);
  const arenaAccuracy = arenaAttempted > 0 ? Math.round((arenaSolved / arenaAttempted) * 100) : 0;

  function togglePillar(pillarId: string) {
    playPageFlip();
    setOpenPillars((prev) => ({ ...prev, [pillarId]: !prev[pillarId] }));
  }

  function toggleAiTrack(trackId: string) {
    playPageFlip();
    setOpenAiTracks((prev) => ({ ...prev, [trackId]: !prev[trackId] }));
  }

  function handleTopicClick(topicId: string, isLocked: boolean) {
    if (isLocked) return;
    onSelectTopic(topicId);
    onCloseMobile();
  }

  const treeBody = (isMobile: boolean) => (
    <>
      <div className="sidebar-header">
        <button
          type="button"
          className="brand-mark"
          onClick={() => {
            onSelectHome();
            onCloseMobile();
          }}
          title="Return to Product Mastery Home"
        >
          <span className="brand-emblem" aria-hidden="true">
            <Compass size={17} />
          </span>
          <span className="brand-text-stack">
            <span className="brand-title">Product Mastery</span>
            <span className="brand-sub">BIG FAT PRODUCT NOTES</span>
          </span>
        </button>

        {isMobile ? (
          <button
            type="button"
            className="icon-action-btn"
            aria-label="Close workspace menu"
            onClick={onCloseMobile}
            autoFocus
          >
            <X size={16} aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            className="icon-action-btn"
            aria-label="Collapse sidebar"
            onClick={onToggleCollapse}
          >
            <PanelLeftClose size={16} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Neutral Unified Learning Hub Link */}
      <div className="sidebar-hub-wrap">
        <button
          type="button"
          className="sidebar-hub-btn"
          aria-current={activeView === 'hub' ? 'page' : undefined}
          onClick={() => {
            onSelectHub();
            onCloseMobile();
          }}
        >
          <LayoutGrid size={15} aria-hidden="true" />
          <span>Learning Hub</span>
          <span className="sidebar-hub-dots" aria-hidden="true">
            <span className="sidebar-hub-dot is-course" />
            <span className="sidebar-hub-dot is-ai" />
            <span className="sidebar-hub-dot is-arena" />
          </span>
        </button>
      </div>

      {/* Equal-Weight 3-Path Subject Binder Tabs */}
      <div className="path-switcher-tabs" role="navigation" aria-label="Learning paths">
        <button
          type="button"
          className="path-binder-tab"
          data-path="course"
          data-active={activePath === 'course' ? 'true' : undefined}
          aria-current={activePath === 'course' ? 'page' : undefined}
          onClick={() => {
            onSelectOverview();
            onCloseMobile();
          }}
        >
          <BookOpen size={15} aria-hidden="true" />
          <span>Course</span>
        </button>

        <button
          type="button"
          className="path-binder-tab"
          data-path="ai"
          data-active={activePath === 'ai' ? 'true' : undefined}
          aria-current={activePath === 'ai' ? 'page' : undefined}
          onClick={() => {
            onSelectAiHub();
            onCloseMobile();
          }}
        >
          <Cpu size={15} aria-hidden="true" />
          <span>AI Hub</span>
        </button>

        <button
          type="button"
          className="path-binder-tab"
          data-path="arena"
          data-active={activePath === 'arena' ? 'true' : undefined}
          aria-current={activePath === 'arena' ? 'page' : undefined}
          onClick={() => {
            onSelectArena();
            onCloseMobile();
          }}
        >
          <Zap size={15} aria-hidden="true" />
          <span>Arena</span>
        </button>
      </div>

      {/* ─── CONTEXTUAL BODY: PATH 2 (AI KNOWLEDGE HUB) ─── */}
      {activePath === 'ai' && (
        <>
          <div className="sidebar-progress-wrap tabular-nums" data-path="ai">
            <div className="sidebar-progress-card sidebar-progress-ai">
              <div className="sidebar-progress-top">
                <span className="sidebar-progress-title">AI Hub Progress</span>
                <span className="sidebar-progress-pct">{aiPct}%</span>
              </div>
              <div
                className="progress-track"
                role="progressbar"
                aria-label="AI Knowledge Hub progress"
                aria-valuenow={aiPassedCount}
                aria-valuemin={0}
                aria-valuemax={AI_TOTAL_COURSES}
              >
                {aiPassedCount > 0 && (
                  <div
                    className="progress-fill-ai"
                    style={{ width: `${Math.max(aiPct, 6)}%` }}
                  />
                )}
              </div>
              <div className="sidebar-progress-sub">
                {aiPassedCount}/{AI_TOTAL_COURSES} passed · Next: Course {String(nextAiCourseNum).padStart(2, '0')}
              </div>
            </div>
          </div>

          <div className="sidebar-map-header">
            <span className="sidebar-map-label">AI Tracks (30)</span>
          </div>

          <nav className="sidebar-nav" aria-label={isMobile ? 'Mobile AI tracks' : 'AI Knowledge Hub tracks'}>
            {AI_TRACKS.map((track) => {
              const isOpen = Boolean(openAiTracks[track.id]);
              return (
                <div key={track.id} className="pillar-group" data-pillar="pillar-5">
                  <button
                    type="button"
                    className="pillar-toggle"
                    aria-expanded={isOpen}
                    title={`Track ${track.number}: ${track.title}`}
                    onClick={() => toggleAiTrack(track.id)}
                  >
                    <span className="pillar-num-pip">{track.shortLabel}</span>
                    <span className="pillar-title-text">{track.title}</span>
                    <span className="pillar-right-meta">
                      {isOpen ? <ChevronUp size={15} aria-hidden="true" /> : <ChevronDown size={15} aria-hidden="true" />}
                    </span>
                  </button>

                  {isOpen && (
                    <ul className="topic-branch-list">
                      {track.courseNumbers.map((num) => {
                        const meta = AI_COURSE_MAP[num];
                        const status = getAiCourseAccessStatus(currentUser, num, aiPassedNumbers);
                        const isActive = activeView === 'ai-course' && activeAiCourseNumber === num;
                        const numStr = String(num).padStart(2, '0');

                        return (
                          <li key={num}>
                            <button
                              type="button"
                              className="topic-node-btn"
                              aria-current={isActive ? 'page' : undefined}
                              data-gated={status === 'pro-locked' || status === 'sequential-locked' ? 'true' : undefined}
                              title={`${numStr} ${meta.title}`}
                              onMouseEnter={() => {
                                if (status === 'free-preview' || status === 'unlocked' || status === 'completed') {
                                  prefetchAiCourse(num);
                                }
                              }}
                              onClick={() => {
                                onSelectAiCourse(num);
                                onCloseMobile();
                              }}
                            >
                              <span className="topic-node-id">{numStr}</span>
                              <span className="topic-node-title">{meta.shortTitle}</span>
                              <span className="topic-status-icon">
                                {status === 'completed' ? (
                                  <CheckCircle2 size={15} className="topic-status-mastered" aria-label="Passed" />
                                ) : status === 'free-preview' ? (
                                  <span className="sidebar-mini-free" aria-label="Free preview">
                                    FREE
                                  </span>
                                ) : status === 'unlocked' ? (
                                  <span className="topic-status-ready sidebar-ai-dot" aria-label="Next unlocked" />
                                ) : status === 'pro-locked' ? (
                                  <span className="sidebar-mini-pro" aria-label="Pro required">
                                    PRO
                                  </span>
                                ) : (
                                  <Lock size={13} className="topic-status-gate" aria-label="Complete previous course first" />
                                )}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>
        </>
      )}

      {/* ─── CONTEXTUAL BODY: PATH 3 (PRODUCT QUIZ ARENA) ─── */}
      {activePath === 'arena' && (
        <>
          <div className="sidebar-progress-wrap tabular-nums" data-path="arena">
            <div className="sidebar-progress-card sidebar-progress-arena">
              <div className="sidebar-progress-top">
                <span className="sidebar-progress-title">Arena Mastery</span>
                <span className="sidebar-progress-pct">{arenaPct}%</span>
              </div>
              <div
                className="progress-track"
                role="progressbar"
                aria-label="Quiz Arena progress"
                aria-valuenow={arenaSolved}
                aria-valuemin={0}
                aria-valuemax={STARTER_ARENA_DRILLS.length}
              >
                {arenaSolved > 0 && (
                  <div
                    className="progress-fill-mastered"
                    style={{ width: `${Math.max(arenaPct, 6)}%` }}
                  />
                )}
              </div>
              <div className="sidebar-progress-sub">
                {arenaSolved}/{STARTER_ARENA_DRILLS.length} solved
                {arenaAttempted > 0 ? ` · ${arenaAccuracy}% accuracy` : ' · +20 XP / drill'}
              </div>
            </div>
          </div>

          <div className="sidebar-arena-context">
            <div className="sidebar-context-block">
              <span className="sidebar-map-label">Active Arena Mode</span>
              <p className="sidebar-context-copy">
                {currentUser
                  ? 'All 30 live book-cited drills unlocked across Pillar 1 & Pillar 2. Use keys 1–4 and Enter for rapid 5-minute reps.'
                  : 'Guest preview: 5 curated starter drills free. Create a free account anytime to unlock all 30 live drills.'}
              </p>
            </div>
          </div>
        </>
      )}

      {/* ─── CONTEXTUAL BODY: UNIFIED HUB / ACCOUNT ─── */}
      {activePath === 'hub' && (
        <div className="sidebar-hub-summary">
          <div className="sidebar-hub-card tabular-nums">
            <div className="sidebar-hub-card-head">
              <Sparkles size={14} aria-hidden="true" />
              <span>3-Path Progress</span>
            </div>
            <div className="sidebar-hub-meter">
              <div className="sidebar-hub-meter-top">
                <span>Product Course</span>
                <span>
                  {masteredCount}/{ALL_TOPICS.length}
                </span>
              </div>
              <div className="progress-track">
                {masteredCount > 0 && (
                  <div className="progress-fill-mastered" style={{ width: `${Math.max(masteredPct, 6)}%` }} />
                )}
              </div>
            </div>
            <div className="sidebar-hub-meter">
              <div className="sidebar-hub-meter-top">
                <span>AI Knowledge Hub</span>
                <span>
                  {aiPassedCount}/{AI_TOTAL_COURSES}
                </span>
              </div>
              <div className="progress-track">
                {aiPassedCount > 0 && (
                  <div className="progress-fill-ai" style={{ width: `${Math.max(aiPct, 6)}%` }} />
                )}
              </div>
            </div>
            <div className="sidebar-hub-meter">
              <div className="sidebar-hub-meter-top">
                <span>Quiz Arena</span>
                <span>
                  {arenaSolved}/{STARTER_ARENA_DRILLS.length}
                </span>
              </div>
              <div className="progress-track">
                {arenaSolved > 0 && (
                  <div className="progress-fill-built" style={{ width: `${Math.max(arenaPct, 6)}%` }} />
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── CONTEXTUAL BODY: PATH 1 (PRODUCT COURSE) ─── */}
      {activePath === 'course' && (
        <>
          <div className="sidebar-progress-wrap tabular-nums" data-path="course">
            <div className="sidebar-progress-card">
              <div className="sidebar-progress-top">
                <span className="sidebar-progress-title">Course Progress</span>
                <span className="sidebar-progress-pct">{readyPct}%</span>
              </div>
              <div
                className="progress-track"
                role="progressbar"
                aria-label="Course progress"
                aria-valuenow={completedLessons.length}
                aria-valuemin={0}
                aria-valuemax={ALL_TOPICS.length}
              >
                {masteredPct > 0 && (
                  <div className="progress-fill-mastered" style={{ width: `${Math.max(masteredPct, 6)}%` }} />
                )}
                {builtOnlyPct > 0 && (
                  <div className="progress-fill-built" style={{ width: `${Math.max(builtOnlyPct, 6)}%` }} />
                )}
              </div>
              <div className="sidebar-progress-sub">
                {completedLessons.length}/{ALL_TOPICS.length} ready · {masteredCount} mastered
              </div>
            </div>
          </div>

          <div className="sidebar-map-header">
            <span className="sidebar-map-label">Course Map</span>
            <button
              type="button"
              className="overview-nav-pill"
              aria-current={activeView === 'overview' ? 'page' : undefined}
              onClick={() => {
                onSelectOverview();
                onCloseMobile();
              }}
            >
              <Map size={12} aria-hidden="true" />
              <span>Overview</span>
            </button>
          </div>

          <nav className="sidebar-nav" aria-label={isMobile ? 'Mobile course navigation' : 'Course navigation'}>
            {CURRICULUM_PILLARS.map((pillar) => {
              const isOpen = !!openPillars[pillar.id];
              return (
                <div key={pillar.id} className="pillar-group" data-pillar={pillar.id}>
                  <button
                    type="button"
                    className="pillar-toggle"
                    aria-expanded={isOpen}
                    title={`${String(pillar.number).padStart(2, '0')} ${pillar.title}`}
                    onClick={() => togglePillar(pillar.id)}
                  >
                    <span className="pillar-num-pip">{String(pillar.number).padStart(2, '0')}</span>
                    <span className="pillar-title-text">{pillar.title}</span>
                    <span className="pillar-right-meta">
                      {isOpen ? (
                        <ChevronUp size={15} aria-hidden="true" />
                      ) : (
                        <ChevronDown size={15} aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <ul className="topic-branch-list">
                      {pillar.companionNote && (
                        <li
                          style={{
                            fontSize: '0.72rem',
                            color: 'var(--pillar-ink)',
                            padding: '2px 10px 6px',
                            fontWeight: 600,
                          }}
                        >
                          {pillar.companionNote}
                        </li>
                      )}
                      {pillar.topics.map((topic) => {
                        const isLocked = topic.status === 'locked';
                        const requiresSignup = !isLocked && !canAccessTopic(currentUser, topic.id);
                        const isActive = activeView === 'lesson' && activeTopicId === topic.id;
                        const isMastered = Boolean(progress.quizzes[topic.id]?.passed);

                        return (
                          <li key={topic.id}>
                            <button
                              type="button"
                              className="topic-node-btn"
                              aria-current={isActive ? 'page' : undefined}
                              aria-disabled={isLocked ? 'true' : undefined}
                              data-gated={requiresSignup ? 'true' : undefined}
                              title={
                                requiresSignup
                                  ? `${topic.id} ${topic.title} — Create free account to unlock`
                                  : `${topic.id} ${topic.title}`
                              }
                              onMouseEnter={() => {
                                if (!isLocked) prefetchLesson(topic.id);
                              }}
                              onFocus={() => {
                                if (!isLocked) prefetchLesson(topic.id);
                              }}
                              onClick={() => handleTopicClick(topic.id, isLocked)}
                            >
                              <span className="topic-node-id">{topic.id}</span>
                              <span className="topic-node-title">{topic.title}</span>
                              <span className="topic-status-icon">
                                {isMastered ? (
                                  <CheckCircle2
                                    size={15}
                                    className="topic-status-mastered"
                                    aria-label="Mastered"
                                  />
                                ) : requiresSignup ? (
                                  <Lock
                                    size={13}
                                    className="topic-status-gate"
                                    aria-label="Sign up to unlock"
                                  />
                                ) : !isLocked ? (
                                  <span className="topic-status-ready" aria-label="Available" />
                                ) : (
                                  <Circle
                                    size={14}
                                    className="topic-status-locked"
                                    aria-label="Upcoming"
                                  />
                                )}
                              </span>
                            </button>
                          </li>
                        );
                      })}

                      {getPillarCapstone(pillar.id) && (
                        <li>
                          <button
                            type="button"
                            className="topic-node-btn"
                            aria-current={
                              activeView === 'capstone' && activeCapstonePillarId === pillar.id
                                ? 'page'
                                : undefined
                            }
                            data-gated={!canAccessCapstone(currentUser) ? 'true' : undefined}
                            title={
                              !canAccessCapstone(currentUser)
                                ? `Pillar ${pillar.number} Capstone — Create free account to unlock`
                                : `Pillar ${pillar.number} Capstone`
                            }
                            onClick={() => {
                              onSelectCapstone(pillar.id);
                              onCloseMobile();
                            }}
                          >
                            <span className="topic-node-id">
                              <Award size={14} aria-hidden="true" />
                            </span>
                            <span className="topic-node-title">Pillar {pillar.number} Capstone</span>
                            <span className="topic-status-icon">
                              {progress.capstones[pillar.id]?.passed ? (
                                <CheckCircle2
                                  size={15}
                                  className="topic-status-mastered"
                                  aria-label="Capstone passed"
                                />
                              ) : !canAccessCapstone(currentUser) ? (
                                <Lock
                                  size={13}
                                  className="topic-status-gate"
                                  aria-label="Sign up to unlock"
                                />
                              ) : null}
                            </span>
                          </button>
                        </li>
                      )}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>
        </>
      )}
    </>
  );

  return (
    <>
      <aside className="sidebar-rail" inert={collapsed || undefined}>
        {treeBody(false)}
      </aside>

      <dialog
        ref={dialogRef}
        className="mobile-drawer"
        aria-label="Workspace menu"
        onCancel={(e) => {
          e.preventDefault();
          onCloseMobile();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            onCloseMobile();
          }
        }}
      >
        <div className="mobile-drawer-sheet">{treeBody(true)}</div>
      </dialog>
    </>
  );
}
