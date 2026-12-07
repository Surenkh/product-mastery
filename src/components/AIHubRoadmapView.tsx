import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Cpu,
  Lock,
  Sparkles,
} from 'lucide-react';
import { AI_COURSE_MAP, AI_TRACKS } from '../data/aiHubCatalog';
import { prefetchAiCourse } from '../data/aiTracks';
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
import { AIProGateCard } from './AIProGateCard';
import { AiCourseCardThumbSvg } from './graphics/AiCourseCardThumbSvg';

const AI_OPEN_TRACKS_STORAGE_KEY = 'pm_mastery_ai_open_tracks_v1';

function loadInitialOpenTracks(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(AI_OPEN_TRACKS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, boolean>;
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
    }
  } catch {
    // Ignore storage errors
  }
  return { 'track-1': true };
}

interface AIHubRoadmapViewProps {
  currentUser: AuthUser | null;
  progress: CourseProgressState;
  onSelectCourse: (courseNumber: number) => void;
  onRequireSignupPro: (cycle: BillingCycle, targetCourseNumber?: number) => void;
  onSignIn: (targetCourseNumber?: number) => void;
  onUpgradeToPro: (cycle: BillingCycle) => void;
}

export function AIHubRoadmapView({
  currentUser,
  progress,
  onSelectCourse,
  onRequireSignupPro,
  onSignIn,
  onUpgradeToPro,
}: AIHubRoadmapViewProps) {
  const passedNumbers = getPassedAiCourseNumbers(progress);
  const passedCount = passedNumbers.length;
  const userIsPro = isProUser(currentUser);
  const nextCourseNum = getNextSequentialAiCourseNumber(passedNumbers);
  const nextCourseMeta = AI_COURSE_MAP[nextCourseNum] ?? AI_COURSE_MAP[1];

  const [openTracks, setOpenTracks] = useState<Record<string, boolean>>(() =>
    loadInitialOpenTracks()
  );
  const [proModalCourse, setProModalCourse] = useState<number | null>(null);
  const [seqNotice, setSeqNotice] = useState<string | null>(null);
  const proDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = proDialogRef.current;
    if (!dialog) return;
    if (proModalCourse !== null && !dialog.open) {
      dialog.showModal();
    } else if (proModalCourse === null && dialog.open) {
      dialog.close();
    }
  }, [proModalCourse]);

  const progressPct = Math.round((passedCount / AI_TOTAL_COURSES) * 100);
  const freeUserFinishedCourse1 = !userIsPro && passedNumbers.includes(1);
  const modalCourseMeta = proModalCourse ? AI_COURSE_MAP[proModalCourse] : null;

  function toggleTrack(trackId: string) {
    playPageFlip();
    setOpenTracks((prev) => {
      const next = { ...prev, [trackId]: !prev[trackId] };
      try {
        window.localStorage.setItem(AI_OPEN_TRACKS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }

  function handleCourseClick(courseNumber: number) {
    const status = getAiCourseAccessStatus(currentUser, courseNumber, passedNumbers);
    if (status === 'pro-locked') {
      playPageFlip();
      setSeqNotice(null);
      setProModalCourse(courseNumber);
      return;
    }
    if (status === 'sequential-locked') {
      playPageFlip();
      const prevNum = String(courseNumber - 1).padStart(2, '0');
      const curNum = String(nextCourseNum).padStart(2, '0');
      setSeqNotice(
        `Courses unlock step-by-step: pass Course ${prevNum} first. Your next active course is Course ${curNum}.`
      );
      return;
    }
    setSeqNotice(null);
    onSelectCourse(courseNumber);
  }

  return (
    <div className="ai-roadmap-page" data-path="ai">
      {/* Compact Violet-Accented Roadmap Hero */}
      <header className="ai-hub-hero">
        <div className="ai-hub-hero-left">
          <div className="ai-hub-kicker">
            <Cpu size={14} aria-hidden="true" />
            <span>PATH 2 · 30 SEQUENTIAL VISUAL COURSES</span>
          </div>
          <h1>AI Knowledge Hub</h1>
          <p>
            Master modern AI systems step-by-step—from Machine Learning fundamentals and RAG to MCP, Agent Skills,
            Multi-Agent teams, and Enterprise Infrastructure. Pass each 5-question gate (4/5) to unlock the next course.
          </p>
        </div>

        <div className="ai-hub-hero-stats tabular-nums">
          <div className="ai-hub-stat-box">
            <span className="ai-hub-stat-label">PROGRESS</span>
            <strong className="ai-hub-stat-value">
              {passedCount} / {AI_TOTAL_COURSES}
            </strong>
            <span className="ai-hub-stat-sub">{progressPct}% mastered</span>
          </div>
          <div className="ai-hub-tier-pill" data-pro={userIsPro ? 'true' : 'false'}>
            <Sparkles size={13} aria-hidden="true" />
            <span>{userIsPro ? 'Pro Active · All 30 Unlocked Sequentially' : 'Course 01 Free · Courses 02–30 Pro'}</span>
          </div>
        </div>
      </header>

      {/* Spotlight Next Up / Upgrade Banner */}
      {freeUserFinishedCourse1 ? (
        <div className="ai-spotlight-upgrade-wrap">
          <AIProGateCard
            currentUser={currentUser}
            targetCourseNumber={2}
            targetCourseTitle={AI_COURSE_MAP[2]?.title}
            headline="You mastered Course 01! Ready for Courses 02–30?"
            subtitle="Keep your momentum going—upgrade to Product Mastery Pro to unlock all 29 remaining visual AI courses, plus the full Product Course and Quiz Arena."
            onRequireSignupPro={onRequireSignupPro}
            onSignIn={onSignIn}
            onUpgradeToPro={onUpgradeToPro}
          />
        </div>
      ) : (
        <section className="ai-spotlight-card" aria-label="Next recommended AI course">
          <div className="ai-spotlight-content">
            <div className="ai-spotlight-badges">
              <span className="ai-course-num-chip">
                COURSE {String(nextCourseMeta.number).padStart(2, '0')} OF 30
              </span>
              {nextCourseMeta.isFreePreview ? (
                <span className="ai-badge-free">FREE PREVIEW</span>
              ) : passedCount === AI_TOTAL_COURSES ? (
                <span className="ai-badge-passed">ALL 30 MASTERED</span>
              ) : (
                <span className="ai-badge-next">NEXT UNLOCKED</span>
              )}
            </div>
            <h2>{nextCourseMeta.title}</h2>
            <p>{nextCourseMeta.tagline}</p>
            <div className="ai-spotlight-meta">
              <span>
                <Clock size={14} aria-hidden="true" />
                {nextCourseMeta.estimatedMinutes} min
              </span>
              <span>· Interactive Visual Notebook + 5-Question Mastery Gate</span>
            </div>
          </div>
          <div className="ai-spotlight-action">
            <button
              type="button"
              className="ai-btn-primary"
              onMouseEnter={() => prefetchAiCourse(nextCourseMeta.number)}
              onClick={() => onSelectCourse(nextCourseMeta.number)}
            >
              <span>
                {passedCount === 0
                  ? 'Start Course 01 Free'
                  : passedCount === AI_TOTAL_COURSES
                  ? 'Revisit Course 30'
                  : `Continue Course ${String(nextCourseMeta.number).padStart(2, '0')}`}
              </span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {seqNotice && (
        <div className="ai-seq-notice" role="status">
          <Lock size={15} aria-hidden="true" />
          <span>{seqNotice}</span>
          <button
            type="button"
            className="ai-seq-notice-btn"
            onClick={() => onSelectCourse(nextCourseNum)}
          >
            Go to Course {String(nextCourseNum).padStart(2, '0')}
          </button>
        </div>
      )}

      {/* 5 Progressive Notebook Tracks */}
      <div className="ai-tracks-list">
        {AI_TRACKS.map((track) => {
          const isOpen = Boolean(openTracks[track.id]);
          const trackPassed = track.courseNumbers.filter((n) => passedNumbers.includes(n)).length;

          return (
            <section key={track.id} className="ai-track-section">
              <button
                type="button"
                className="ai-track-header"
                aria-expanded={isOpen}
                onClick={() => toggleTrack(track.id)}
              >
                <div className="ai-track-header-left">
                  <span className="ai-track-pip">{track.shortLabel}</span>
                  <div>
                    <h2>
                      Track {String(track.number).padStart(2, '0')}: {track.title}
                    </h2>
                    <p>{track.subtitle}</p>
                  </div>
                </div>
                <div className="ai-track-header-right tabular-nums">
                  <span className="ai-track-tally">
                    {trackPassed} / {track.courseNumbers.length} passed
                  </span>
                  {isOpen ? (
                    <ChevronUp size={18} aria-hidden="true" />
                  ) : (
                    <ChevronDown size={18} aria-hidden="true" />
                  )}
                </div>
              </button>

              {isOpen && (
                <div className="ai-track-grid">
                  {track.courseNumbers.map((num) => {
                    const meta = AI_COURSE_MAP[num];
                    const status = getAiCourseAccessStatus(currentUser, num, passedNumbers);
                    const courseProg = progress.aiCourses?.[num];
                    const numStr = String(num).padStart(2, '0');

                    return (
                      <article
                        key={num}
                        className="ai-course-card"
                        data-state={status}
                      >
                        <div className="ai-course-card-visual">
                          <div className="ai-course-card-top">
                            <span className="ai-course-card-num tabular-nums">{numStr}</span>
                            {status === 'free-preview' && (
                              <span className="ai-badge-free">FREE PREVIEW</span>
                            )}
                            {status === 'unlocked' && (
                              <span className="ai-badge-next">
                                <span className="ai-live-dot" aria-hidden="true" />
                                <span>NEXT UP</span>
                              </span>
                            )}
                            {status === 'completed' && (
                              <span className="ai-badge-passed">
                                <CheckCircle2 size={12} aria-hidden="true" />
                                <span>
                                  PASSED {courseProg?.bestScore ?? 5}/{courseProg?.totalQuestions ?? 5}
                                </span>
                              </span>
                            )}
                            {status === 'pro-locked' && (
                              <span className="ai-badge-pro">
                                <Lock size={11} aria-hidden="true" />
                                <span>PRO</span>
                              </span>
                            )}
                            {status === 'sequential-locked' && (
                              <span className="ai-badge-locked">
                                <Lock size={11} aria-hidden="true" />
                                <span>LOCKED</span>
                              </span>
                            )}
                          </div>
                          <AiCourseCardThumbSvg
                            kind={meta.diagramKind}
                            courseNumber={num}
                            state={status}
                          />
                        </div>

                        <div className="ai-course-card-body">
                          <h3 className="ai-course-card-title">{meta.title}</h3>
                          <p className="ai-course-card-tagline">{meta.tagline}</p>

                          <div className="ai-course-card-tags">
                            {meta.keyTopics.slice(0, 3).map((tag) => (
                              <span key={tag} className="ai-course-tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="ai-course-card-footer">
                          <span className="ai-course-card-meta">
                            {meta.estimatedMinutes} min · 5-Q Gate
                          </span>
                          <button
                            type="button"
                            className={
                              status === 'free-preview' || status === 'unlocked'
                                ? 'ai-card-cta is-primary'
                                : 'ai-card-cta'
                            }
                            onMouseEnter={() => {
                              if (status === 'free-preview' || status === 'unlocked' || status === 'completed') {
                                prefetchAiCourse(num);
                              }
                            }}
                            onClick={() => handleCourseClick(num)}
                          >
                            {status === 'free-preview' && (
                              <>
                                <span>Start Free</span>
                                <ArrowRight size={14} aria-hidden="true" />
                              </>
                            )}
                            {status === 'unlocked' && (
                              <>
                                <span>Start Course</span>
                                <ArrowRight size={14} aria-hidden="true" />
                              </>
                            )}
                            {status === 'completed' && (
                              <>
                                <span>Revisit</span>
                                <ArrowRight size={14} aria-hidden="true" />
                              </>
                            )}
                            {status === 'pro-locked' && (
                              <>
                                <Lock size={13} aria-hidden="true" />
                                <span>Unlock Pro</span>
                              </>
                            )}
                            {status === 'sequential-locked' && (
                              <span>Pass Course {String(num - 1).padStart(2, '0')} first</span>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Bottom Pro Banner for Non-Pro Users */}
      {!userIsPro && !freeUserFinishedCourse1 && (
        <div className="ai-roadmap-bottom-gate">
          <AIProGateCard
            currentUser={currentUser}
            onRequireSignupPro={onRequireSignupPro}
            onSignIn={onSignIn}
            onUpgradeToPro={onUpgradeToPro}
          />
        </div>
      )}

      {/* Contextual Pro Gate Dialog when clicking any Pro-locked Course 02–30 */}
      <dialog
        ref={proDialogRef}
        className="ai-pro-dialog"
        aria-label="Upgrade to Product Mastery Pro"
        onCancel={(e) => {
          e.preventDefault();
          setProModalCourse(null);
        }}
        onClick={(e) => {
          if (e.target === proDialogRef.current) {
            setProModalCourse(null);
          }
        }}
      >
        <div className="ai-pro-dialog-sheet">
          <AIProGateCard
            currentUser={currentUser}
            targetCourseNumber={proModalCourse ?? undefined}
            targetCourseTitle={modalCourseMeta?.title}
            onRequireSignupPro={(cycle, num) => {
              setProModalCourse(null);
              onRequireSignupPro(cycle, num);
            }}
            onSignIn={(num) => {
              setProModalCourse(null);
              onSignIn(num);
            }}
            onUpgradeToPro={(cycle) => {
              setProModalCourse(null);
              onUpgradeToPro(cycle);
            }}
            onClose={() => setProModalCourse(null)}
          />
        </div>
      </dialog>
    </div>
  );
}
