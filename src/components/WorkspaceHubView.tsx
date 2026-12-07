import { ArrowRight, BookOpen, Cpu, Flame, Sparkles, Trophy, Zap } from 'lucide-react';
import { AI_COURSE_MAP } from '../data/aiHubCatalog';
import { ALL_TOPICS } from '../data/curriculum';
import { STARTER_ARENA_DRILLS } from '../data/arena/starterDrills';
import type { AuthUser } from '../types/auth';
import type { CourseProgressState } from '../types/course';
import {
  AI_TOTAL_COURSES,
  getNextSequentialAiCourseNumber,
  getPassedAiCourseNumbers,
  isProUser,
} from '../utils/accessControl';
import { getUserDisplayName } from '../utils/avatarImage';
import {
  evaluateAchievements,
  getRankProgress,
  normalizeGamificationState,
} from '../utils/gamificationEngine';

interface WorkspaceHubViewProps {
  currentUser: AuthUser | null;
  progress: CourseProgressState;
  onOpenCourse: () => void;
  onOpenAiHub: () => void;
  onOpenAiCourse: (courseNumber: number) => void;
  onOpenArena: () => void;
  onOpenAchievements: () => void;
}

export function WorkspaceHubView({
  currentUser,
  progress,
  onOpenCourse,
  onOpenAiHub,
  onOpenAiCourse,
  onOpenArena,
  onOpenAchievements,
}: WorkspaceHubViewProps) {
  const readyTopics = ALL_TOPICS.filter((t) => t.status === 'completed');
  const courseMastered = readyTopics.filter((t) => progress.quizzes[t.id]?.passed).length;
  const coursePct = Math.round((courseMastered / ALL_TOPICS.length) * 100);

  const aiPassed = getPassedAiCourseNumbers(progress);
  const aiPct = Math.round((aiPassed.length / AI_TOTAL_COURSES) * 100);
  const nextAiNum = getNextSequentialAiCourseNumber(aiPassed);
  const nextAiMeta = AI_COURSE_MAP[nextAiNum] ?? AI_COURSE_MAP[1];
  const userIsPro = isProUser(currentUser);

  const arenaSolved = STARTER_ARENA_DRILLS.filter(
    (d) =>
      progress.arena?.checkedQuestions?.[d.id] &&
      progress.arena?.selectedAnswers?.[d.id] === d.correctOptionId
  ).length;
  const arenaPct = Math.round((arenaSolved / STARTER_ARENA_DRILLS.length) * 100);

  const gamification = normalizeGamificationState(progress.gamification);
  const rank = getRankProgress(gamification.xp);
  const achievements = evaluateAchievements(progress);
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  const greetingName = currentUser ? getUserDisplayName(currentUser) : null;

  return (
    <div className="workspace-hub-page">
      <header className="hub-header-strip">
        <div>
          <span className="hub-kicker">UNIFIED PRODUCT MASTERY DESK</span>
          <h1>{greetingName ? `Welcome back, ${greetingName}` : 'Choose Your Learning Path'}</h1>
          <p>
            Three distinct, equal-weight paths—Product Craft, Applied AI Systems, and 5-Minute Decision Drills—feeding
            one shared XP score, Daily Streak, and Achievements shelf.
          </p>
        </div>

        <div className="hub-rank-summary tabular-nums">
          <div className="hub-rank-row">
            <Sparkles size={15} aria-hidden="true" />
            <strong>
              Lv. {rank.current.level} · {rank.current.title}
            </strong>
            <span className="hub-xp-badge">{gamification.xp} XP</span>
          </div>
          <div className="hub-rank-meta">
            <span>
              <Flame size={14} aria-hidden="true" /> {gamification.streak.currentStreak}d streak
            </span>
            <span>·</span>
            <button type="button" className="hub-ach-link" onClick={onOpenAchievements}>
              <Trophy size={13} aria-hidden="true" /> {unlockedCount}/{achievements.length} badges
            </button>
          </div>
        </div>
      </header>

      <section className="hub-paths-grid" aria-label="Three learning paths">
        {/* Path 1: Product Course */}
        <article className="hub-path-card" data-path="course">
          <div className="hub-path-top-rule" />
          <div className="hub-path-card-head">
            <span className="hub-path-icon-chip" aria-hidden="true">
              <BookOpen size={20} />
            </span>
            <span className="hub-path-tag">PATH 1 · 7 PILLARS</span>
          </div>
          <h2>Product Course</h2>
          <p className="hub-path-desc">
            25 book-cited lessons from Silicon Valley product classics—with interactive notebook visuals, Practical
            Examples, Quick Checks, and Pillar Capstones.
          </p>

          <div className="hub-path-progress tabular-nums">
            <div className="hub-path-progress-row">
              <span>{courseMastered} / {ALL_TOPICS.length} lessons mastered</span>
              <span>{coursePct}%</span>
            </div>
            <div className="hub-path-bar">
              <div className="hub-path-bar-fill" style={{ width: `${Math.max(coursePct, courseMastered > 0 ? 6 : 0)}%` }} />
            </div>
          </div>

          <div className="hub-path-next">
            <strong>Next up:</strong> {readyTopics.find((t) => !progress.quizzes[t.id]?.passed)?.title ?? 'Course Map'}
          </div>

          <button type="button" className="hub-path-cta" onClick={onOpenCourse}>
            <span>{courseMastered > 0 ? 'Continue Product Course' : 'Start Product Course'}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </article>

        {/* Path 2: AI Knowledge Hub */}
        <article className="hub-path-card" data-path="ai">
          <div className="hub-path-top-rule" />
          <div className="hub-path-card-head">
            <span className="hub-path-icon-chip" aria-hidden="true">
              <Cpu size={20} />
            </span>
            <span className="hub-path-tag">
              {userIsPro ? 'PATH 2 · PRO ACTIVE' : 'PATH 2 · COURSE 01 FREE'}
            </span>
          </div>
          <h2>AI Knowledge Hub</h2>
          <p className="hub-path-desc">
            30 sequential visual AI courses covering ML Foundations, RAG, Agent Memory, MCP, Skills, Multi-Agent Teams,
            and Enterprise Infrastructure—each with a 5-question unlock gate.
          </p>

          <div className="hub-path-progress tabular-nums">
            <div className="hub-path-progress-row">
              <span>{aiPassed.length} / {AI_TOTAL_COURSES} courses passed</span>
              <span>{aiPct}%</span>
            </div>
            <div className="hub-path-bar">
              <div className="hub-path-bar-fill" style={{ width: `${Math.max(aiPct, aiPassed.length > 0 ? 6 : 0)}%` }} />
            </div>
          </div>

          <div className="hub-path-next">
            <strong>Next up:</strong> Course {String(nextAiMeta.number).padStart(2, '0')} · {nextAiMeta.shortTitle}
          </div>

          <div className="hub-path-cta-row">
            <button
              type="button"
              className="hub-path-cta"
              onClick={() => (aiPassed.length === 0 ? onOpenAiCourse(1) : onOpenAiHub())}
            >
              <span>{aiPassed.length === 0 ? 'Start Course 01 Free' : 'Open AI Roadmap'}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
            {aiPassed.length === 0 && (
              <button type="button" className="hub-path-secondary" onClick={onOpenAiHub}>
                Browse all 30
              </button>
            )}
          </div>
        </article>

        {/* Path 3: Product Quiz Arena */}
        <article className="hub-path-card" data-path="arena">
          <div className="hub-path-top-rule" />
          <div className="hub-path-card-head">
            <span className="hub-path-icon-chip" aria-hidden="true">
              <Zap size={20} />
            </span>
            <span className="hub-path-tag">
              {currentUser ? 'PATH 3 · 30 LIVE DRILLS' : 'PATH 3 · 5 FREE DRILLS'}
            </span>
          </div>
          <h2>Product Quiz Arena</h2>
          <p className="hub-path-desc">
            Fast 5-minute interactive product scenarios with hand-drawn clues, keyboard shortcuts (1–4), shuffled choices,
            and instant book-cited explanations.
          </p>

          <div className="hub-path-progress tabular-nums">
            <div className="hub-path-progress-row">
              <span>{arenaSolved} / {STARTER_ARENA_DRILLS.length} drills solved</span>
              <span>{arenaPct}%</span>
            </div>
            <div className="hub-path-bar">
              <div className="hub-path-bar-fill" style={{ width: `${Math.max(arenaPct, arenaSolved > 0 ? 6 : 0)}%` }} />
            </div>
          </div>

          <div className="hub-path-next">
            <strong>Mode:</strong> Focused 5-minute reps · +20 XP per solved drill
          </div>

          <button type="button" className="hub-path-cta" onClick={onOpenArena}>
            <span>{currentUser ? 'Start 5-Min Drill' : 'Try 5 Free Drills'}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </article>
      </section>

      <footer className="hub-unified-note">
        <Sparkles size={15} aria-hidden="true" />
        <span>
          Every visual inspected, quiz passed, and drill solved across all 3 paths builds the exact same XP, Product
          Rank, Daily Streak (+2 monthly Auto-Shields), and Achievements shelf.
        </span>
      </footer>
    </div>
  );
}
