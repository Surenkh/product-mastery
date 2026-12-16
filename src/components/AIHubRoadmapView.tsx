import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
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
  isFoundingBeta?: boolean;
  analyticsReady?: boolean;
  onSelectCourse: (courseNumber: number) => void;
  onRequireSignupPro: (cycle: BillingCycle, targetCourseNumber?: number) => void;
  onSignIn: (targetCourseNumber?: number) => void;
  onUpgradeToPro?: (cycle: BillingCycle) => void;
}

export function AIHubRoadmapView({
  currentUser,
  progress,
  isFoundingBeta = false,
  analyticsReady = true,
  onSelectCourse,
  onRequireSignupPro,
  onSignIn,
  onUpgradeToPro,
}: AIHubRoadmapViewProps) {
  const passedNumbers = getPassedAiCourseNumbers(progress);
  const passedCount = passedNumbers.length;
  const userIsPro = isProUser(currentUser);
  const nextCourseNum = getNextSequentialAiCourseNumber(passedNumbers);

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
  const modalCourseMeta = proModalCourse ? AI_COURSE_MAP[proModalCourse] : null;
  const accessStatusLabel = !currentUser
    ? 'Free preview · Course 01 open'
    : isFoundingBeta
      ? 'Founding Beta · All 30 courses open'
      : userIsPro
        ? 'Pro Active · All 30 Courses Open'
        : 'Free account · Course 01 open';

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
        <div className="ai-hub-mobile-top">
          <span className="ai-hub-mobile-path">
            <Cpu size={13} aria-hidden="true" />
            <span>PATH 2 · {AI_TOTAL_COURSES} COURSES</span>
          </span>
          <span className="ai-hub-mobile-progress tabular-nums">
            {passedCount} / {AI_TOTAL_COURSES} passed
          </span>
        </div>
        <div className="ai-hub-hero-left">
          <div className="ai-hub-kicker">
            <Cpu size={14} aria-hidden="true" />
            <span>PATH 2 · 30 VISUAL AI COURSES</span>
          </div>
          <h1>AI Knowledge Hub</h1>
          <p>
            <span className="ai-hub-copy-desktop">
              Master modern AI systems—from Machine Learning fundamentals and RAG to MCP, Agent Skills,
              Multi-Agent teams, and Enterprise Infrastructure. Every course ends with a 5-question mastery gate.
            </span>
            <span className="ai-hub-copy-mobile">
              30 visual AI courses from ML foundations to enterprise AI. Every course ends with a
              5-question mastery gate.
            </span>
          </p>
        </div>

        <div className="ai-hub-hero-stats tabular-nums">
          <div className="ai-hub-stat-box">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <svg
                width="44"
                height="44"
                viewBox="0 0 44 44"
                role="img"
                aria-label={`AI Knowledge Hub progress ${progressPct}%`}
                style={{ flexShrink: 0 }}
              >
                <circle
                  cx="22"
                  cy="22"
                  r="18"
                  fill="none"
                  stroke="var(--color-border-quiet)"
                  strokeWidth="4"
                />
                <circle
                  className="ai-mastery-ring"
                  cx="22"
                  cy="22"
                  r="18"
                  fill="none"
                  stroke="var(--p5-main)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray="100"
                  strokeDashoffset={100 - Math.min(100, Math.max(0, progressPct))}
                  transform="rotate(-90 22 22)"
                />
                <text
                  x="22"
                  y="25"
                  textAnchor="middle"
                  fill="var(--color-ink)"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="var(--font-mono)"
                >
                  {progressPct}%
                </text>
              </svg>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <span className="ai-hub-stat-label">PROGRESS</span>
                <strong className="ai-hub-stat-value">
                  {passedCount} / {AI_TOTAL_COURSES}
                </strong>
                <span className="ai-hub-stat-sub">{progressPct}% mastered</span>
              </div>
            </div>
          </div>
          <div className="ai-hub-tier-pill" data-pro={userIsPro ? 'true' : 'false'}>
            <Sparkles size={13} aria-hidden="true" />
            <span className="ai-hub-tier-copy-desktop">
              {userIsPro ? 'Pro Active · All 30 Courses Open' : 'Course 01 Free · Courses 02–30 Pro'}
            </span>
            <span className="ai-hub-tier-copy-mobile">{accessStatusLabel}</span>
          </div>
        </div>
      </header>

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
                      <span className="ai-track-title-prefix">
                        Track {String(track.number).padStart(2, '0')}:{' '}
                      </span>
                      {track.title}
                    </h2>
                    <p>{track.subtitle}</p>
                  </div>
                </div>
                <div className="ai-track-header-right tabular-nums">
                  <span className="ai-track-tally">
                    {trackPassed} / {track.courseNumbers.length} passed
                  </span>
                  <ChevronDown
                    size={18}
                    className="ai-track-chevron"
                    data-open={isOpen ? 'true' : undefined}
                    aria-hidden="true"
                  />
                </div>
              </button>

              {isOpen && (
                <div className="ai-track-grid">
                  {track.courseNumbers.map((num, idx) => {
                    const meta = AI_COURSE_MAP[num];
                    const status = getAiCourseAccessStatus(currentUser, num, passedNumbers);
                    const courseProg = progress.aiCourses?.[num];
                    const numStr = String(num).padStart(2, '0');

                    return (
                      <article
                        key={num}
                        className="ai-course-card stagger-item"
                        style={{ '--stagger-i': idx } as CSSProperties}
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
                            <span className="ai-course-mobile-badge" data-state={status}>
                              {status === 'free-preview'
                                ? 'FREE PREVIEW'
                                : status === 'completed'
                                  ? 'PASSED'
                                  : status === 'pro-locked'
                                    ? 'PRO'
                                    : status === 'sequential-locked'
                                      ? 'LOCKED'
                                      : isFoundingBeta
                                        ? 'FOUNDING BETA'
                                        : 'PRO'}
                            </span>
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
                            {meta.keyTopics.slice(0, 2).map((tag) => (
                              <span key={tag} className="ai-course-tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="ai-course-card-footer">
                          <span className="ai-course-card-meta">
                            {meta.estimatedMinutes}m · 5-Q Gate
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
                                <span>View Pro</span>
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

      {/* Contextual Pro Gate Dialog when clicking any Pro-locked Course 02–30 */}
      <dialog
        ref={proDialogRef}
        className="ai-pro-dialog"
        aria-label="Product Mastery Pro details"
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
            paywallSource="ai_hub"
            analyticsReady={analyticsReady}
            onRequireSignupPro={(cycle, num) => {
              setProModalCourse(null);
              onRequireSignupPro(cycle, num);
            }}
            onSignIn={(num) => {
              setProModalCourse(null);
              onSignIn(num);
            }}
            onUpgradeToPro={onUpgradeToPro}
            onClose={() => setProModalCourse(null)}
          />
        </div>
      </dialog>
    </div>
  );
}
