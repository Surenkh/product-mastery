import type { CourseProgressState, TopicQuizProgress } from '../types/course';
import {
  createEmptyGamification,
  hydrateGamificationFromExistingProgress,
} from '../utils/gamificationEngine';

export const GUEST_OWNER_KEY = 'guest';
const LEGACY_STORAGE_KEY = 'pm_mastery_course_progress_v1';
const STORAGE_PREFIX = 'pm_mastery_course_progress_v2:';

export function createEmptyProgress(): CourseProgressState {
  return {
    quizzes: {},
    capstones: {},
    aiCourses: {},
    aiVisualsStudied: {},
    playbookChecks: {},
    quickChecks: {},
    quickCheckSeeds: {},
    visitedTopics: {},
    openedExamples: {},
    gamification: createEmptyGamification(),
  };
}

export function getProgressStorageKey(ownerKey: string = GUEST_OWNER_KEY): string {
  const clean = (ownerKey || GUEST_OWNER_KEY).trim() || GUEST_OWNER_KEY;
  return `${STORAGE_PREFIX}${clean}`;
}

export function normalizeProgressState(
  raw: Partial<CourseProgressState> | null | undefined
): CourseProgressState {
  if (!raw || typeof raw !== 'object') {
    return createEmptyProgress();
  }
  const normalized: CourseProgressState = {
    quizzes: raw.quizzes && typeof raw.quizzes === 'object' ? raw.quizzes : {},
    capstones: raw.capstones && typeof raw.capstones === 'object' ? raw.capstones : {},
    arena: raw.arena,
    aiCourses: raw.aiCourses && typeof raw.aiCourses === 'object' ? raw.aiCourses : {},
    aiVisualsStudied:
      raw.aiVisualsStudied && typeof raw.aiVisualsStudied === 'object' ? raw.aiVisualsStudied : {},
    playbookChecks:
      raw.playbookChecks && typeof raw.playbookChecks === 'object' ? raw.playbookChecks : {},
    quickChecks: raw.quickChecks && typeof raw.quickChecks === 'object' ? raw.quickChecks : {},
    quickCheckSeeds:
      raw.quickCheckSeeds && typeof raw.quickCheckSeeds === 'object' ? raw.quickCheckSeeds : {},
    visitedTopics:
      raw.visitedTopics && typeof raw.visitedTopics === 'object' ? raw.visitedTopics : {},
    openedExamples:
      raw.openedExamples && typeof raw.openedExamples === 'object' ? raw.openedExamples : {},
    gamification: raw.gamification,
  };
  return hydrateGamificationFromExistingProgress(normalized);
}

export function hasStoredProgress(ownerKey: string): boolean {
  try {
    return Boolean(window.localStorage.getItem(getProgressStorageKey(ownerKey)));
  } catch {
    return false;
  }
}

export function hasMeaningfulProgress(state: CourseProgressState): boolean {
  return (
    Object.keys(state.quizzes).length > 0 ||
    Object.keys(state.capstones).length > 0 ||
    Object.keys(state.aiCourses ?? {}).length > 0 ||
    Object.values(state.aiVisualsStudied ?? {}).some(Boolean) ||
    Boolean(state.arena && Object.keys(state.arena.checkedQuestions).length > 0) ||
    Object.values(state.playbookChecks).some((map) => Object.values(map).some(Boolean)) ||
    Object.values(state.quickChecks).some((map) => Object.keys(map).length > 0) ||
    Object.values(state.openedExamples ?? {}).some((map) => Object.values(map).some(Boolean)) ||
    (state.gamification?.xp ?? 0) > 0 ||
    Object.keys(state.visitedTopics).length > 0
  );
}

export function loadProgress(ownerKey: string = GUEST_OWNER_KEY): CourseProgressState {
  try {
    const key = getProgressStorageKey(ownerKey);
    const raw = window.localStorage.getItem(key);
    if (raw) {
      return normalizeProgressState(JSON.parse(raw) as Partial<CourseProgressState>);
    }

    // One-time seamless migration of legacy v1 progress into the isolated guest slot
    if (ownerKey === GUEST_OWNER_KEY) {
      const legacyRaw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        const migrated = normalizeProgressState(
          JSON.parse(legacyRaw) as Partial<CourseProgressState>
        );
        window.localStorage.setItem(key, JSON.stringify(migrated));
        return migrated;
      }
    }

    return createEmptyProgress();
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(
  state: CourseProgressState,
  ownerKey: string = GUEST_OWNER_KEY
): void {
  try {
    window.localStorage.setItem(getProgressStorageKey(ownerKey), JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function clearProgress(ownerKey: string = GUEST_OWNER_KEY): void {
  try {
    window.localStorage.removeItem(getProgressStorageKey(ownerKey));
  } catch {
    // Ignore storage errors gracefully
  }
}

export function computeQuizStats(
  selectedAnswers: Record<string, string>,
  checkedQuestions: Record<string, boolean>,
  correctMap: Record<string, string>,
  passingPercentage: number
): Omit<TopicQuizProgress, 'lastUpdated'> {
  const totalQuestions = Object.keys(correctMap).length;
  let score = 0;
  for (const [qId, correctOpt] of Object.entries(correctMap)) {
    if (checkedQuestions[qId] && selectedAnswers[qId] === correctOpt) {
      score += 1;
    }
  }
  const pct = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
  const checkedInSet = Object.keys(correctMap).filter((id) => Boolean(checkedQuestions[id])).length;
  return {
    selectedAnswers,
    checkedQuestions,
    bestScore: score,
    totalQuestions,
    passed: totalQuestions > 0 && pct >= passingPercentage && checkedInSet === totalQuestions,
  };
}
