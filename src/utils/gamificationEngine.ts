import { CAPSTONE_CORRECT_MAPS } from '../data/capstones/capstoneManifest';
import { ARENA_CORRECT_MAP } from '../data/arena/arenaManifest';
import {
  ACHIEVEMENT_CATALOG,
  MAX_MONTHLY_SHIELDS,
  PRODUCT_RANKS,
  XP_VALUES,
  type AchievementDefinition,
  type ProductRankTier,
} from '../data/gamification';
import type {
  AchievementBadgeArt,
  CourseProgressState,
  GamificationState,
  StreakState,
  XpHistoryEntry,
} from '../types/course';

export interface XpAwardRequest {
  key: string;
  amount: number;
  label: string;
}

export type GamificationToastItem =
  | {
      id: string;
      kind: 'achievement';
      achievement: AchievementDefinition;
    }
  | {
      id: string;
      kind: 'rank-up';
      rank: ProductRankTier;
    }
  | {
      id: string;
      kind: 'streak-ignited';
      streakDays: number;
      bonusXp: number;
    }
  | {
      id: string;
      kind: 'shield-applied';
      shieldsUsedNow: number;
      remainingShields: number;
      currentStreak: number;
    }
  | {
      id: string;
      kind: 'progress-merged';
      message: string;
    }
  | {
      id: string;
      kind: 'streak-reset';
      previousStreak: number;
    }
  | {
      id: string;
      kind: 'password-updated';
    };

export interface RankProgressInfo {
  current: ProductRankTier;
  next: ProductRankTier | null;
  xpIntoLevel: number;
  xpForNextLevel: number;
  pct: number;
  xpRemaining: number;
}

export interface AchievementProgressView {
  definition: AchievementDefinition;
  unlocked: boolean;
  unlockedAt: string | null;
  current: number;
  target: number;
  pct: number;
}

export interface StreakReconcileResult {
  streak: StreakState;
  shieldsApplied: number;
  protectedDates: string[];
  wasReset: boolean;
  previousStreak: number;
  remainingShields: number;
  changed: boolean;
}

export interface DayActivityNode {
  dateKey: string;
  weekdayShort: string;
  isToday: boolean;
  isFuture: boolean;
  status: 'active' | 'shielded' | 'missed' | 'pending';
}

export interface ApplyXpResult {
  nextProgress: CourseProgressState;
  notifications: GamificationToastItem[];
  totalXpGained: number;
  lastXpLabel: string | null;
}

const MAX_HISTORY_DAYS = 90;
const MAX_XP_HISTORY = 20;

export function slugifyExampleKey(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

export function toLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function toMonthKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

function parseDateKeyUtcMs(dateKey: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) return null;
  return Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

export function diffCalendarDays(fromKey: string, toKey: string): number {
  const fromMs = parseDateKeyUtcMs(fromKey);
  const toMs = parseDateKeyUtcMs(toKey);
  if (fromMs === null || toMs === null) return 0;
  return Math.round((toMs - fromMs) / 86_400_000);
}

export function addDaysToDateKey(dateKey: string, deltaDays: number): string {
  const ms = parseDateKeyUtcMs(dateKey);
  if (ms === null) return dateKey;
  const shifted = new Date(ms + deltaDays * 86_400_000);
  const y = shifted.getUTCFullYear();
  const m = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const d = String(shifted.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function pushUniqueCapped(list: string[], additions: string[]): string[] {
  const set = new Set(list);
  for (const item of additions) {
    if (item) set.add(item);
  }
  const sorted = Array.from(set).sort();
  return sorted.length > MAX_HISTORY_DAYS ? sorted.slice(sorted.length - MAX_HISTORY_DAYS) : sorted;
}

export function createEmptyStreak(now: Date = new Date()): StreakState {
  return {
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: null,
    activeDates: [],
    shieldDates: [],
    shieldMonth: toMonthKey(now),
    shieldsUsedThisMonth: 0,
    totalShieldsUsed: 0,
  };
}

export function createEmptyGamification(now: Date = new Date()): GamificationState {
  return {
    xp: 0,
    awardedKeys: {},
    streak: createEmptyStreak(now),
    achievements: {},
    xpHistory: [],
    hydratedFromLegacy: true,
  };
}

export function normalizeGamificationState(
  raw: Partial<GamificationState> | undefined,
  now: Date = new Date()
): GamificationState {
  if (!raw || typeof raw !== 'object') {
    return {
      ...createEmptyGamification(now),
      hydratedFromLegacy: false,
    };
  }
  const rawStreak = raw.streak && typeof raw.streak === 'object' ? raw.streak : undefined;
  const currentMonth = toMonthKey(now);
  const storedMonth =
    rawStreak && typeof rawStreak.shieldMonth === 'string' && /^\d{4}-\d{2}$/.test(rawStreak.shieldMonth)
      ? rawStreak.shieldMonth
      : currentMonth;
  const isSameMonth = storedMonth === currentMonth;

  const shieldsUsedRaw =
    rawStreak && typeof rawStreak.shieldsUsedThisMonth === 'number'
      ? Math.max(0, Math.min(MAX_MONTHLY_SHIELDS, Math.floor(rawStreak.shieldsUsedThisMonth)))
      : 0;

  return {
    xp: typeof raw.xp === 'number' && Number.isFinite(raw.xp) ? Math.max(0, Math.floor(raw.xp)) : 0,
    awardedKeys: raw.awardedKeys && typeof raw.awardedKeys === 'object' ? { ...raw.awardedKeys } : {},
    streak: {
      currentStreak:
        rawStreak && typeof rawStreak.currentStreak === 'number'
          ? Math.max(0, Math.floor(rawStreak.currentStreak))
          : 0,
      longestStreak:
        rawStreak && typeof rawStreak.longestStreak === 'number'
          ? Math.max(0, Math.floor(rawStreak.longestStreak))
          : 0,
      lastActiveDate:
        rawStreak && typeof rawStreak.lastActiveDate === 'string' ? rawStreak.lastActiveDate : null,
      activeDates:
        rawStreak && Array.isArray(rawStreak.activeDates)
          ? rawStreak.activeDates.filter((d): d is string => typeof d === 'string').slice(-MAX_HISTORY_DAYS)
          : [],
      shieldDates:
        rawStreak && Array.isArray(rawStreak.shieldDates)
          ? rawStreak.shieldDates.filter((d): d is string => typeof d === 'string').slice(-MAX_HISTORY_DAYS)
          : [],
      shieldMonth: currentMonth,
      shieldsUsedThisMonth: isSameMonth ? shieldsUsedRaw : 0,
      totalShieldsUsed:
        rawStreak && typeof rawStreak.totalShieldsUsed === 'number'
          ? Math.max(0, Math.floor(rawStreak.totalShieldsUsed))
          : 0,
    },
    achievements:
      raw.achievements && typeof raw.achievements === 'object' ? { ...raw.achievements } : {},
    xpHistory: Array.isArray(raw.xpHistory) ? raw.xpHistory.slice(0, MAX_XP_HISTORY) : [],
    hydratedFromLegacy: Boolean(raw.hydratedFromLegacy),
  };
}

/**
 * Returns remaining monthly shields (strictly capped at 2 max overall, auto-refreshes each month).
 */
export function getAvailableShields(streak: StreakState, now: Date = new Date()): number {
  const currentMonth = toMonthKey(now);
  if (streak.shieldMonth !== currentMonth) {
    return MAX_MONTHLY_SHIELDS;
  }
  return Math.max(0, MAX_MONTHLY_SHIELDS - Math.min(MAX_MONTHLY_SHIELDS, streak.shieldsUsedThisMonth));
}

export function getRankProgress(totalXp: number): RankProgressInfo {
  const safeXp = Math.max(0, Math.floor(totalXp));
  let idx = 0;
  for (let i = 0; i < PRODUCT_RANKS.length; i++) {
    if (safeXp >= PRODUCT_RANKS[i].minXp) {
      idx = i;
    }
  }
  const current = PRODUCT_RANKS[idx];
  const next = idx < PRODUCT_RANKS.length - 1 ? PRODUCT_RANKS[idx + 1] : null;
  if (!next) {
    return {
      current,
      next: null,
      xpIntoLevel: safeXp - current.minXp,
      xpForNextLevel: 0,
      pct: 100,
      xpRemaining: 0,
    };
  }
  const span = Math.max(1, next.minXp - current.minXp);
  const xpIntoLevel = safeXp - current.minXp;
  const pct = Math.max(0, Math.min(100, Math.round((xpIntoLevel / span) * 100)));
  return {
    current,
    next,
    xpIntoLevel,
    xpForNextLevel: span,
    pct,
    xpRemaining: Math.max(0, next.minXp - safeXp),
  };
}

/**
 * Reconciles missed calendar days strictly using auto-applied monthly shields (max 2 overall).
 * Never manually triggered; never wastes partial shields on a gap exceeding available shields.
 */
export function reconcileStreak(streak: StreakState, now: Date = new Date()): StreakReconcileResult {
  const today = toLocalDateKey(now);
  const currentMonth = toMonthKey(now);
  let changed = false;

  const next: StreakState = {
    ...streak,
    activeDates: [...streak.activeDates],
    shieldDates: [...streak.shieldDates],
  };

  if (next.shieldMonth !== currentMonth) {
    next.shieldMonth = currentMonth;
    next.shieldsUsedThisMonth = 0;
    changed = true;
  }

  if (!next.lastActiveDate || next.currentStreak === 0) {
    return {
      streak: next,
      shieldsApplied: 0,
      protectedDates: [],
      wasReset: false,
      previousStreak: streak.currentStreak,
      remainingShields: MAX_MONTHLY_SHIELDS - next.shieldsUsedThisMonth,
      changed,
    };
  }

  const dayDiff = diffCalendarDays(next.lastActiveDate, today);
  if (dayDiff <= 1) {
    return {
      streak: next,
      shieldsApplied: 0,
      protectedDates: [],
      wasReset: false,
      previousStreak: streak.currentStreak,
      remainingShields: MAX_MONTHLY_SHIELDS - next.shieldsUsedThisMonth,
      changed,
    };
  }

  const missedDays = dayDiff - 1;
  const available = Math.max(0, MAX_MONTHLY_SHIELDS - next.shieldsUsedThisMonth);

  if (missedDays >= 1 && missedDays <= available) {
    const protectedDates: string[] = [];
    for (let offset = 1; offset <= missedDays; offset++) {
      protectedDates.push(addDaysToDateKey(next.lastActiveDate, offset));
    }
    next.shieldsUsedThisMonth += missedDays;
    next.totalShieldsUsed += missedDays;
    next.shieldDates = pushUniqueCapped(next.shieldDates, protectedDates);
    // Bridge lastActiveDate to yesterday so any XP earned today extends currentStreak + 1
    next.lastActiveDate = addDaysToDateKey(today, -1);

    return {
      streak: next,
      shieldsApplied: missedDays,
      protectedDates,
      wasReset: false,
      previousStreak: streak.currentStreak,
      remainingShields: MAX_MONTHLY_SHIELDS - next.shieldsUsedThisMonth,
      changed: true,
    };
  }

  // Gap exceeds remaining monthly shields: reset active streak cleanly without wasting partial shields
  const prevStreak = next.currentStreak;
  next.currentStreak = 0;
  return {
    streak: next,
    shieldsApplied: 0,
    protectedDates: [],
    wasReset: prevStreak > 0,
    previousStreak: prevStreak,
    remainingShields: available,
    changed: prevStreak > 0 || changed,
  };
}

export function getThisWeekActivity(streak: StreakState, now: Date = new Date()): DayActivityNode[] {
  const today = toLocalDateKey(now);
  const activeSet = new Set(streak.activeDates);
  const shieldSet = new Set(streak.shieldDates);
  const days: DayActivityNode[] = [];
  const todayMs = parseDateKeyUtcMs(today);
  const todayDate = todayMs !== null ? new Date(todayMs) : now;
  const sundayOffset = todayDate.getUTCDay();
  const weekStart = addDaysToDateKey(today, -sundayOffset);

  for (let offset = 0; offset < 7; offset++) {
    const dateKey = addDaysToDateKey(weekStart, offset);
    const ms = parseDateKeyUtcMs(dateKey);
    const d = ms !== null ? new Date(ms) : now;
    const weekdayShort = d.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }).slice(0, 2);
    const isToday = dateKey === today;
    const isFuture = dateKey > today;
    let status: DayActivityNode['status'] = 'missed';
    if (activeSet.has(dateKey)) status = 'active';
    else if (shieldSet.has(dateKey)) status = 'shielded';
    else if (isToday || isFuture) status = 'pending';
    days.push({ dateKey, weekdayShort, isToday, isFuture, status });
  }
  return days;
}

function getUniqueKeyCountByPrefix(awardedKeys: Record<string, number>, prefix: string): number {
  let count = 0;
  for (const key of Object.keys(awardedKeys)) {
    if (key.startsWith(prefix)) count += 1;
  }
  return count;
}

function getOpenedExampleCount(progress: CourseProgressState): number {
  let count = 0;
  for (const map of Object.values(progress.openedExamples ?? {})) {
    for (const opened of Object.values(map)) {
      if (opened) count += 1;
    }
  }
  return count;
}

function getCompletedPlaybookLessonsCount(progress: CourseProgressState, awardedKeys: Record<string, number>): number {
  const completedTopics = new Set<string>();
  for (const key of Object.keys(awardedKeys)) {
    if (key.startsWith('playbook-full:')) {
      completedTopics.add(key.slice('playbook-full:'.length));
    }
  }
  for (const [tid, items] of Object.entries(progress.playbookChecks ?? {})) {
    const done = Object.values(items).filter(Boolean).length;
    if (done >= 5) completedTopics.add(tid);
  }
  return completedTopics.size;
}

function getCorrectArenaDrillCount(progress: CourseProgressState, awardedKeys: Record<string, number>): number {
  const solved = new Set<string>();
  for (const key of Object.keys(awardedKeys)) {
    if (key.startsWith('arena-q:')) {
      solved.add(key.slice('arena-q:'.length));
    }
  }
  if (progress.arena) {
    for (const [drillId, correctOpt] of Object.entries(ARENA_CORRECT_MAP)) {
      if (
        progress.arena.checkedQuestions[drillId] &&
        progress.arena.selectedAnswers[drillId] === correctOpt
      ) {
        solved.add(drillId);
      }
    }
  }
  return solved.size;
}

export function evaluateAchievements(
  progress: CourseProgressState,
  now: Date = new Date()
): AchievementProgressView[] {
  const gamification = normalizeGamificationState(progress.gamification, now);
  const awardedKeys = gamification.awardedKeys;
  const streak = gamification.streak;

  const qcCount = Math.max(
    getUniqueKeyCountByPrefix(awardedKeys, 'qc:'),
    Object.keys(awardedKeys).filter((k) => k.startsWith('qc-pass:')).length
  );
  const exampleCount = Math.max(
    getUniqueKeyCountByPrefix(awardedKeys, 'pe:'),
    getOpenedExampleCount(progress)
  );
  const completedPlaybooks = getCompletedPlaybookLessonsCount(progress, awardedKeys);
  const passedQuizzes = Object.values(progress.quizzes).filter((q) => q.passed).length;

  const hasPerfectScore =
    Object.values(progress.quizzes).some(
      (q) => q.passed && q.totalQuestions > 0 && q.bestScore >= q.totalQuestions
    ) ||
    Object.values(progress.capstones).some(
      (c) => c.passed && c.totalQuestions > 0 && c.bestScore >= c.totalQuestions
    ) ||
    getUniqueKeyCountByPrefix(awardedKeys, 'lesson-100:') > 0 ||
    getUniqueKeyCountByPrefix(awardedKeys, 'capstone-100:') > 0;

  const p1Steps =
    ['1.1', '1.2', '1.3'].filter((id) => Boolean(progress.quizzes[id]?.passed)).length +
    (progress.capstones['pillar-1']?.passed ? 1 : 0);

  const p2Steps =
    ['2.1', '2.2', '2.3', '2.4'].filter((id) => Boolean(progress.quizzes[id]?.passed)).length +
    (progress.capstones['pillar-2']?.passed ? 1 : 0);

  const p3Steps =
    ['3.1', '3.2', '3.3'].filter((id) => Boolean(progress.quizzes[id]?.passed)).length +
    (progress.capstones['pillar-3']?.passed ? 1 : 0);

  const arenaSolved = getCorrectArenaDrillCount(progress, awardedKeys);
  const aiPassedCount = Object.values(progress.aiCourses ?? {}).filter((c) => c?.passed).length;
  const maxStreak = Math.max(streak.currentStreak, streak.longestStreak);

  // Shield comeback triggers once a shield was consumed AND the learner completed active study after a shielded day
  const shieldReturned =
    streak.totalShieldsUsed >= 1 &&
    streak.shieldDates.length > 0 &&
    streak.activeDates.some((d) => streak.shieldDates.some((s) => d > s));

  const currentMetricByBadge: Record<AchievementBadgeArt, number> = {
    'first-spark': qcCount,
    'field-analyst': exampleCount,
    'action-scribbler': completedPlaybooks,
    'first-mastery': passedQuizzes,
    'zero-defect': hasPerfectScore ? 1 : 0,
    'pillar-1-champ': p1Steps,
    'pillar-2-champ': p2Steps,
    'pillar-3-champ': p3Steps,
    'arena-sprinter': arenaSolved,
    'arena-tactician': arenaSolved,
    'arena-legend': arenaSolved,
    'ai-pioneer': aiPassedCount,
    'ai-track-master': aiPassedCount,
    'ai-orchestrator': aiPassedCount,
    'ai-systems-master': aiPassedCount,
    'streak-3': maxStreak,
    'streak-7': maxStreak,
    'shield-saved': shieldReturned ? 1 : 0,
    'xp-1000': gamification.xp,
  };

  return ACHIEVEMENT_CATALOG.map((def) => {
    const existingUnlock = gamification.achievements[def.id];
    const rawCurrent = currentMetricByBadge[def.id] ?? 0;
    const clampedCurrent = Math.min(def.targetCount, rawCurrent);
    const unlocked = Boolean(existingUnlock) || rawCurrent >= def.targetCount;
    const pct = Math.min(100, Math.round((clampedCurrent / Math.max(1, def.targetCount)) * 100));
    return {
      definition: def,
      unlocked,
      unlockedAt: existingUnlock?.unlockedAt ?? null,
      current: unlocked ? def.targetCount : clampedCurrent,
      target: def.targetCount,
      pct: unlocked ? 100 : pct,
    };
  });
}

/**
 * Applies deduplicated XP awards, updates streak & auto-shields, evaluates newly unlocked
 * achievements & rank ups, and returns a clean list of UI notifications.
 */
export function applyXpActions(
  progress: CourseProgressState,
  requests: XpAwardRequest[],
  now: Date = new Date()
): ApplyXpResult {
  const prevGamification = normalizeGamificationState(progress.gamification, now);
  const reconciled = reconcileStreak(prevGamification.streak, now);
  const today = toLocalDateKey(now);
  const nowIso = now.toISOString();

  const awardedKeys: Record<string, number> = { ...prevGamification.awardedKeys };
  const xpHistory: XpHistoryEntry[] = [...prevGamification.xpHistory];
  const notifications: GamificationToastItem[] = [];

  if (reconciled.shieldsApplied > 0) {
    notifications.push({
      id: `shield-${today}-${reconciled.shieldsApplied}`,
      kind: 'shield-applied',
      shieldsUsedNow: reconciled.shieldsApplied,
      remainingShields: reconciled.remainingShields,
      currentStreak: reconciled.streak.currentStreak,
    });
  }

  // Deduplicate incoming XP requests against historical ledger
  const freshRequests: XpAwardRequest[] = [];
  for (const req of requests) {
    if (!Number.isFinite(req.amount) || req.amount <= 0) continue;
    if (awardedKeys[req.key] !== undefined) continue;
    awardedKeys[req.key] = req.amount;
    freshRequests.push(req);
  }

  const nextStreak: StreakState = {
    ...reconciled.streak,
    activeDates: [...reconciled.streak.activeDates],
    shieldDates: [...reconciled.streak.shieldDates],
  };

  let xpGained = 0;
  let lastXpLabel: string | null = null;
  const prevRank = getRankProgress(prevGamification.xp).current;

  if (freshRequests.length > 0) {
    // Check if today ignites or extends daily streak
    const alreadyActiveToday = nextStreak.activeDates.includes(today);
    if (!alreadyActiveToday) {
      const yesterday = addDaysToDateKey(today, -1);
      if (nextStreak.lastActiveDate === yesterday && nextStreak.currentStreak > 0) {
        nextStreak.currentStreak += 1;
      } else {
        nextStreak.currentStreak = 1;
      }
      nextStreak.longestStreak = Math.max(nextStreak.longestStreak, nextStreak.currentStreak);
      nextStreak.lastActiveDate = today;
      nextStreak.activeDates = pushUniqueCapped(nextStreak.activeDates, [today]);

      const dailyKey = `daily:${today}`;
      if (awardedKeys[dailyKey] === undefined) {
        awardedKeys[dailyKey] = XP_VALUES.dailyStreakIgnition;
        freshRequests.push({
          key: dailyKey,
          amount: XP_VALUES.dailyStreakIgnition,
          label: `Day ${nextStreak.currentStreak} Streak Bonus`,
        });
      }
      notifications.push({
        id: `streak-${today}-${nextStreak.currentStreak}`,
        kind: 'streak-ignited',
        streakDays: nextStreak.currentStreak,
        bonusXp: XP_VALUES.dailyStreakIgnition,
      });
    }

    for (const req of freshRequests) {
      xpGained += req.amount;
      lastXpLabel = req.label;
      xpHistory.unshift({
        id: `${req.key}:${nowIso}`,
        key: req.key,
        amount: req.amount,
        label: req.label,
        timestamp: nowIso,
      });
    }
  }

  const nextXp = prevGamification.xp + xpGained;
  const trimmedHistory = xpHistory.slice(0, MAX_XP_HISTORY);

  let nextProgress: CourseProgressState = {
    ...progress,
    gamification: {
      ...prevGamification,
      xp: nextXp,
      awardedKeys,
      streak: nextStreak,
      achievements: { ...prevGamification.achievements },
      xpHistory: trimmedHistory,
      hydratedFromLegacy: true,
    },
  };

  if (xpGained > 0) {
    const nextRank = getRankProgress(nextXp).current;
    if (nextRank.level > prevRank.level) {
      notifications.push({
        id: `rank-${nextRank.level}`,
        kind: 'rank-up',
        rank: nextRank,
      });
    }
  }

  // Evaluate achievement unlocks (works on both fresh XP and state transitions)
  const evaluated = evaluateAchievements(nextProgress, now);
  const nextAchievements = { ...nextProgress.gamification!.achievements };
  for (const item of evaluated) {
    if (item.unlocked && !nextAchievements[item.definition.id]) {
      nextAchievements[item.definition.id] = { unlockedAt: nowIso };
      notifications.push({
        id: `ach-${item.definition.id}`,
        kind: 'achievement',
        achievement: item.definition,
      });
    }
  }

  nextProgress = {
    ...nextProgress,
    gamification: {
      ...nextProgress.gamification!,
      achievements: nextAchievements,
    },
  };

  return {
    nextProgress,
    notifications,
    totalXpGained: xpGained,
    lastXpLabel,
  };
}

/**
 * Silent one-time backfill for existing users whose localStorage progress predates gamification.
 * Derives baseline XP and unlocked achievements cleanly without toast spam.
 */
export function hydrateGamificationFromExistingProgress(
  progress: CourseProgressState,
  now: Date = new Date()
): CourseProgressState {
  const existing = normalizeGamificationState(progress.gamification, now);
  if (existing.hydratedFromLegacy) {
    return {
      ...progress,
      gamification: existing,
    };
  }

  const awardedKeys: Record<string, number> = { ...existing.awardedKeys };
  let backfillXp = existing.xp;

  const grant = (key: string, amount: number) => {
    if (awardedKeys[key] === undefined) {
      awardedKeys[key] = amount;
      backfillXp += amount;
    }
  };

  // 1. Opened Practical Examples
  for (const [tid, slugMap] of Object.entries(progress.openedExamples ?? {})) {
    for (const [slug, opened] of Object.entries(slugMap)) {
      if (opened) grant(`pe:${tid}:${slug}`, XP_VALUES.practicalExample);
    }
  }

  // 2. Checked Playbook items
  for (const [tid, itemMap] of Object.entries(progress.playbookChecks ?? {})) {
    let checkedInTopic = 0;
    for (const [itemId, isDone] of Object.entries(itemMap)) {
      if (isDone) {
        checkedInTopic += 1;
        grant(`pb:${tid}:${itemId}`, XP_VALUES.playbookItem);
      }
    }
    if (checkedInTopic >= 5) {
      grant(`playbook-full:${tid}`, 0);
    }
  }

  // 3. Quizzes (lesson mastery + perfect score)
  for (const [tid, quiz] of Object.entries(progress.quizzes ?? {})) {
    if (quiz.passed) {
      grant(`lesson:${tid}`, XP_VALUES.lessonMastered);
      if (quiz.totalQuestions > 0 && quiz.bestScore >= quiz.totalQuestions) {
        grant(`lesson-100:${tid}`, XP_VALUES.lessonPerfect);
      }
    }
  }

  // 4. Capstones (synchronously available via CAPSTONE_CORRECT_MAPS)
  for (const [pid, capProgress] of Object.entries(progress.capstones ?? {})) {
    const correctMap = CAPSTONE_CORRECT_MAPS[pid];
    if (correctMap) {
      for (const [qId, correctOpt] of Object.entries(correctMap)) {
        if (
          capProgress.checkedQuestions?.[qId] &&
          capProgress.selectedAnswers?.[qId] === correctOpt
        ) {
          grant(`cap-q:${pid}:${qId}`, XP_VALUES.capstoneQuestion);
        }
      }
    }
    if (capProgress.passed) {
      grant(`capstone:${pid}`, XP_VALUES.capstonePassed);
      if (capProgress.totalQuestions > 0 && capProgress.bestScore >= capProgress.totalQuestions) {
        grant(`capstone-100:${pid}`, XP_VALUES.capstonePerfect);
      }
    }
  }

  // 5. Quiz Arena drills + 5-drill milestones
  if (progress.arena) {
    let solvedCount = 0;
    for (const [drillId, correctOpt] of Object.entries(ARENA_CORRECT_MAP)) {
      if (
        progress.arena.checkedQuestions?.[drillId] &&
        progress.arena.selectedAnswers?.[drillId] === correctOpt
      ) {
        solvedCount += 1;
        grant(`arena-q:${drillId}`, XP_VALUES.arenaDrill);
      }
    }
    for (let m = 5; m <= solvedCount; m += 5) {
      grant(`arena-5:${m}`, XP_VALUES.arenaPack5);
    }
  }

  // 6. AI Knowledge Hub courses + visuals
  for (const [numStr, studied] of Object.entries(progress.aiVisualsStudied ?? {})) {
    if (studied) grant(`ai-vis:${numStr}`, XP_VALUES.aiVisualStudied);
  }
  for (const [numStr, aiQuiz] of Object.entries(progress.aiCourses ?? {})) {
    if (aiQuiz?.passed) {
      grant(`ai-pass:${numStr}`, XP_VALUES.aiCoursePassed);
      if (aiQuiz.totalQuestions > 0 && aiQuiz.bestScore >= aiQuiz.totalQuestions) {
        grant(`ai-100:${numStr}`, XP_VALUES.aiCoursePerfect);
      }
    }
  }

  const hydratedBase: CourseProgressState = {
    ...progress,
    gamification: {
      ...existing,
      xp: backfillXp,
      awardedKeys,
      hydratedFromLegacy: true,
    },
  };

  const nowIso = now.toISOString();
  const evalList = evaluateAchievements(hydratedBase, now);
  const achievements = { ...hydratedBase.gamification!.achievements };
  for (const item of evalList) {
    if (item.unlocked && !achievements[item.definition.id]) {
      achievements[item.definition.id] = { unlockedAt: nowIso };
    }
  }

  return {
    ...hydratedBase,
    gamification: {
      ...hydratedBase.gamification!,
      achievements,
    },
  };
}
