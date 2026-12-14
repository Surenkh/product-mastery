import type {
  CourseProgressState,
  GamificationState,
  StreakState,
  TopicQuizProgress,
  XpHistoryEntry,
} from '../types/course';
import { normalizeGamificationState } from '../utils/gamificationEngine';
import { normalizeProgressState } from './progressStore';

type BooleanMap = Record<string, boolean>;
type NestedBooleanMap = Record<string, BooleanMap>;
type StringMap = Record<string, string>;
type NestedStringMap = Record<string, StringMap>;
type NumberMap = Record<string, number>;
type NestedNumberMap = Record<string, NumberMap>;

function mergeBooleanMaps(a: BooleanMap | undefined, b: BooleanMap | undefined): BooleanMap {
  const result: BooleanMap = { ...(a ?? {}) };
  for (const [key, value] of Object.entries(b ?? {})) {
    if (value) result[key] = true;
  }
  return result;
}

function mergeNestedBooleanMaps(
  a: NestedBooleanMap | undefined,
  b: NestedBooleanMap | undefined
): NestedBooleanMap {
  const result: NestedBooleanMap = {};
  for (const [outer, inner] of Object.entries(a ?? {})) {
    result[outer] = mergeBooleanMaps(inner, undefined);
  }
  for (const [outer, inner] of Object.entries(b ?? {})) {
    result[outer] = mergeBooleanMaps(result[outer], inner);
  }
  return result;
}

function mergeStringMaps(a: StringMap | undefined, b: StringMap | undefined): StringMap {
  // The first argument wins conflicts; unique entries from the second are kept.
  return { ...(b ?? {}), ...(a ?? {}) };
}

function mergeNestedStringMaps(
  a: NestedStringMap | undefined,
  b: NestedStringMap | undefined
): NestedStringMap {
  const result: NestedStringMap = {};
  for (const [outer, inner] of Object.entries(a ?? {})) {
    result[outer] = mergeStringMaps(inner, undefined);
  }
  for (const [outer, inner] of Object.entries(b ?? {})) {
    result[outer] = mergeStringMaps(result[outer], inner);
  }
  return result;
}

function mergeNumberMaps(a: NumberMap | undefined, b: NumberMap | undefined): NumberMap {
  const result: NumberMap = { ...(a ?? {}) };
  for (const [key, value] of Object.entries(b ?? {})) {
    if (!(key in result) || value > result[key]) result[key] = value;
  }
  return result;
}

function mergeNestedNumberMaps(
  a: NestedNumberMap | undefined,
  b: NestedNumberMap | undefined
): NestedNumberMap {
  const result: NestedNumberMap = {};
  for (const [outer, inner] of Object.entries(a ?? {})) {
    result[outer] = mergeNumberMaps(inner, undefined);
  }
  for (const [outer, inner] of Object.entries(b ?? {})) {
    result[outer] = mergeNumberMaps(result[outer], inner);
  }
  return result;
}

function laterIso(a: string | undefined, b: string | undefined): string {
  const left = a ?? '';
  const right = b ?? '';
  return left >= right ? left : right;
}

/**
 * Merge two attempts at the same quiz monotonically:
 * best score, passed flag and checked answers can never go backwards.
 */
function mergeQuizProgress(
  a: TopicQuizProgress | undefined,
  b: TopicQuizProgress | undefined
): TopicQuizProgress | undefined {
  if (!a) return b ? structuredClone(b) : undefined;
  if (!b) return structuredClone(a);

  const primary = (a.bestScore ?? 0) >= (b.bestScore ?? 0) ? a : b;
  const secondary = primary === a ? b : a;
  return {
    selectedAnswers: { ...secondary.selectedAnswers, ...primary.selectedAnswers },
    checkedQuestions: mergeBooleanMaps(secondary.checkedQuestions, primary.checkedQuestions),
    bestScore: Math.max(a.bestScore ?? 0, b.bestScore ?? 0),
    totalQuestions: Math.max(a.totalQuestions ?? 0, b.totalQuestions ?? 0),
    passed: Boolean(a.passed || b.passed),
    attemptSeed: Math.max(a.attemptSeed ?? 0, b.attemptSeed ?? 0),
    lastUpdated: laterIso(a.lastUpdated, b.lastUpdated),
  };
}

function mergeQuizMaps(
  a: Record<string, TopicQuizProgress> | undefined,
  b: Record<string, TopicQuizProgress> | undefined
): Record<string, TopicQuizProgress> {
  const result: Record<string, TopicQuizProgress> = {};
  const keys = new Set([...Object.keys(a ?? {}), ...Object.keys(b ?? {})]);
  for (const key of keys) {
    const merged = mergeQuizProgress(a?.[key], b?.[key]);
    if (merged) result[key] = merged;
  }
  return result;
}

function mergeAiCourseMaps(
  a: Record<number, TopicQuizProgress> | undefined,
  b: Record<number, TopicQuizProgress> | undefined
): Record<number, TopicQuizProgress> {
  const result: Record<number, TopicQuizProgress> = {};
  const keys = new Set([
    ...Object.keys(a ?? {}).map(Number),
    ...Object.keys(b ?? {}).map(Number),
  ]);
  for (const key of keys) {
    if (!Number.isFinite(key)) continue;
    const merged = mergeQuizProgress(a?.[key], b?.[key]);
    if (merged) result[key] = merged;
  }
  return result;
}

function mergeStreak(a: StreakState, b: StreakState): StreakState {
  const activeDates = Array.from(new Set([...a.activeDates, ...b.activeDates])).sort();
  const shieldDates = Array.from(new Set([...a.shieldDates, ...b.shieldDates])).sort();
  const latestMonth = a.shieldMonth >= b.shieldMonth ? a.shieldMonth : b.shieldMonth;
  const sameMonth = a.shieldMonth === b.shieldMonth;
  const usedThisMonth = sameMonth
    ? Math.max(a.shieldsUsedThisMonth, b.shieldsUsedThisMonth)
    : (a.shieldMonth > b.shieldMonth ? a.shieldsUsedThisMonth : b.shieldsUsedThisMonth);

  return {
    currentStreak: Math.max(a.currentStreak, b.currentStreak),
    longestStreak: Math.max(a.longestStreak, b.longestStreak),
    lastActiveDate: laterIso(a.lastActiveDate ?? undefined, b.lastActiveDate ?? undefined) || null,
    activeDates: activeDates.slice(-90),
    shieldDates: shieldDates.slice(-90),
    shieldMonth: latestMonth,
    shieldsUsedThisMonth: Math.min(2, Math.max(0, usedThisMonth)),
    totalShieldsUsed: Math.max(a.totalShieldsUsed, b.totalShieldsUsed),
  };
}

function mergeAchievements(
  a: GamificationState['achievements'],
  b: GamificationState['achievements']
): GamificationState['achievements'] {
  const result: GamificationState['achievements'] = { ...a };
  for (const [id, record] of Object.entries(b)) {
    if (!result[id] || record.unlockedAt < result[id].unlockedAt) {
      result[id] = record;
    }
  }
  return result;
}

function mergeXpHistory(a: XpHistoryEntry[], b: XpHistoryEntry[]): XpHistoryEntry[] {
  const byId = new Map<string, XpHistoryEntry>();
  for (const entry of [...a, ...b]) {
    if (!byId.has(entry.id)) byId.set(entry.id, entry);
  }
  return Array.from(byId.values())
    .sort((left, right) => right.timestamp.localeCompare(left.timestamp))
    .slice(0, 20);
}

function mergeGamification(a: GamificationState, b: GamificationState): GamificationState {
  const awardedKeys = mergeNumberMaps(a.awardedKeys, b.awardedKeys);
  const ledgerXp = Object.values(awardedKeys).reduce((sum, amount) => sum + amount, 0);
  const merged: GamificationState = {
    xp: Math.max(a.xp, b.xp, ledgerXp),
    awardedKeys,
    streak: mergeStreak(a.streak, b.streak),
    achievements: mergeAchievements(a.achievements, b.achievements),
    xpHistory: mergeXpHistory(a.xpHistory, b.xpHistory),
    hydratedFromLegacy: Boolean(a.hydratedFromLegacy || b.hydratedFromLegacy),
  };
  return normalizeGamificationState(merged);
}

/**
 * Monotonic progress merge for cross-device sync and guest carry-over.
 *
 * - Best scores, passed flags, completed visuals/playbook items and XP are
 *   preserved from both sides; XP is deduplicated through awardedKeys.
 * - Conflicting "current" answers (selected options, quick-check picks) prefer
 *   the first argument, while unique entries from both sides are kept.
 */
export function mergeProgressStates(
  a: Partial<CourseProgressState>,
  b: Partial<CourseProgressState>
): CourseProgressState {
  const left = normalizeProgressState(a);
  const right = normalizeProgressState(b);

  return {
    quizzes: mergeQuizMaps(left.quizzes, right.quizzes),
    capstones: mergeQuizMaps(left.capstones, right.capstones),
    arena: mergeQuizProgress(left.arena, right.arena),
    aiCourses: mergeAiCourseMaps(left.aiCourses, right.aiCourses),
    aiVisualsStudied: mergeBooleanMaps(left.aiVisualsStudied, right.aiVisualsStudied),
    playbookChecks: mergeNestedBooleanMaps(left.playbookChecks, right.playbookChecks),
    quickChecks: mergeNestedStringMaps(left.quickChecks, right.quickChecks),
    quickCheckSeeds: mergeNestedNumberMaps(left.quickCheckSeeds, right.quickCheckSeeds),
    visitedTopics: mergeBooleanMaps(left.visitedTopics, right.visitedTopics),
    openedExamples: mergeNestedBooleanMaps(left.openedExamples, right.openedExamples),
    gamification: mergeGamification(
      left.gamification!,
      right.gamification!
    ),
  };
}
