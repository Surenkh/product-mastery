import type { AuthUser } from '../types/auth';
import type { AiCourseAccessStatus } from '../types/aiHub';
import type { CourseProgressState, StandaloneQuizDrill } from '../types/course';

/** Unregistered guests may study and complete Lesson 1.1 freely before registration is required. */
export const FREE_GUEST_TOPIC_IDS = new Set<string>(['1.1']);

/**
 * Deterministic 5-drill preview shown to unregistered visitors in Quiz Arena.
 * Always shows the same 5 curated questions across both live pillars so the full
 * 101-drill bank stays protected behind free sign-up.
 */
export const GUEST_FIXED_ARENA_DRILL_IDS = [
  'arena-01',
  'arena-03',
  'arena-07',
  'arena-09',
  'arena-10',
] as const;

const GUEST_FIXED_ID_SET = new Set<string>(GUEST_FIXED_ARENA_DRILL_IDS);

export function isTopicFreeForGuest(topicId: string): boolean {
  return FREE_GUEST_TOPIC_IDS.has(topicId);
}

export function canAccessTopic(user: AuthUser | null, topicId: string): boolean {
  return Boolean(user) || isTopicFreeForGuest(topicId);
}

export function canAccessCapstone(user: AuthUser | null): boolean {
  return Boolean(user);
}

export function getVisibleArenaDrills(
  user: AuthUser | null,
  allDrills: StandaloneQuizDrill[]
): StandaloneQuizDrill[] {
  if (user) {
    return allDrills;
  }
  const byId = new Map<string, StandaloneQuizDrill>();
  for (const drill of allDrills) {
    if (GUEST_FIXED_ID_SET.has(drill.id)) {
      byId.set(drill.id, drill);
    }
  }
  return GUEST_FIXED_ARENA_DRILL_IDS.map((id) => byId.get(id)).filter(
    (drill): drill is StandaloneQuizDrill => Boolean(drill)
  );
}

/* ─── AI Knowledge Hub Access & Strict Sequential Unlock Rules ─── */

export const AI_FREE_PREVIEW_COURSE_NUMBER = 1;
export const AI_TOTAL_COURSES = 30;

/** Returns true when the learner holds the Pro ('bundle') tier required for AI Courses 02–30. */
export function isProUser(user: AuthUser | null): boolean {
  return user?.plan === 'bundle';
}

/** Collects sorted list of passed AI course numbers (1..30) from progress state. */
export function getPassedAiCourseNumbers(progress: CourseProgressState): number[] {
  const aiMap = progress.aiCourses ?? {};
  const passed: number[] = [];
  for (const [key, entry] of Object.entries(aiMap)) {
    const num = Number(key);
    if (Number.isInteger(num) && num >= 1 && num <= AI_TOTAL_COURSES && entry?.passed) {
      passed.push(num);
    }
  }
  return passed.sort((a, b) => a - b);
}

/**
 * Computes the next sequential AI course unlocked for a learner.
 * Progression is strictly contiguous starting from Course 1: passing N unlocks N+1.
 */
export function getNextSequentialAiCourseNumber(passedNumbers: number[]): number {
  const passedSet = new Set(passedNumbers);
  for (let n = 1; n <= AI_TOTAL_COURSES; n++) {
    if (!passedSet.has(n)) {
      return n;
    }
  }
  return AI_TOTAL_COURSES;
}

/**
 * Evaluates access status for a given AI Knowledge Hub course (1..30):
 * - Course 1: Always free for everyone (guests, Free, Course, Pro) — 'completed' once passed, else 'free-preview'.
 * - Courses 2..30 for non-Pro users: 'pro-locked' (unless already passed from a prior Pro session).
 * - Courses 2..30 for Pro users: 'completed' if passed, 'unlocked' if Course N-1 is passed, else 'sequential-locked'.
 */
export function getAiCourseAccessStatus(
  user: AuthUser | null,
  courseNumber: number,
  passedNumbers: number[]
): AiCourseAccessStatus {
  const passedSet = new Set(passedNumbers);
  if (passedSet.has(courseNumber)) {
    return 'completed';
  }
  if (courseNumber === AI_FREE_PREVIEW_COURSE_NUMBER) {
    return 'free-preview';
  }
  if (!isProUser(user)) {
    return 'pro-locked';
  }
  if (passedSet.has(courseNumber - 1)) {
    return 'unlocked';
  }
  return 'sequential-locked';
}

export function canEnterAiCourse(
  user: AuthUser | null,
  courseNumber: number,
  passedNumbers: number[]
): boolean {
  const status = getAiCourseAccessStatus(user, courseNumber, passedNumbers);
  return status === 'free-preview' || status === 'unlocked' || status === 'completed';
}
