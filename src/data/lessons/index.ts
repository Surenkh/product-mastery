import type { LessonContent } from '../../types/course';

type LessonLoader = () => Promise<LessonContent>;

/**
 * Modular Async Lesson Registry (Code-Split Per Topic).
 * Vite automatically emits a separate lazy chunk per lesson so the landing page
 * and active lesson stay blazing fast as all 25 topics grow.
 */
const LESSON_LOADERS: Record<string, LessonLoader> = {
  '1.1': () => import('./topic-1-1').then((m) => m.TOPIC_1_1),
  '1.2': () => import('./topic-1-2').then((m) => m.TOPIC_1_2),
  '1.3': () => import('./topic-1-3').then((m) => m.TOPIC_1_3),
  '2.1': () => import('./topic-2-1').then((m) => m.TOPIC_2_1),
  '2.2': () => import('./topic-2-2').then((m) => m.TOPIC_2_2),
  '2.3': () => import('./topic-2-3').then((m) => m.TOPIC_2_3),
  '2.4': () => import('./topic-2-4').then((m) => m.TOPIC_2_4),
  '3.1': () => import('./topic-3-1').then((m) => m.TOPIC_3_1),
  '3.2': () => import('./topic-3-2').then((m) => m.TOPIC_3_2),
  '3.3': () => import('./topic-3-3').then((m) => m.TOPIC_3_3),
};

const LESSON_CACHE = new Map<string, LessonContent>();
const INFLIGHT_CACHE = new Map<string, Promise<LessonContent | undefined>>();

export function hasLessonContent(topicId: string): boolean {
  return topicId in LESSON_LOADERS;
}

export function getCachedLessonContent(topicId: string): LessonContent | undefined {
  return LESSON_CACHE.get(topicId);
}

export function loadLessonContent(topicId: string): Promise<LessonContent | undefined> {
  const cached = LESSON_CACHE.get(topicId);
  if (cached) return Promise.resolve(cached);

  const loader = LESSON_LOADERS[topicId];
  if (!loader) return Promise.resolve(undefined);

  const inflight = INFLIGHT_CACHE.get(topicId);
  if (inflight) return inflight;

  const promise = loader()
    .then((lesson) => {
      LESSON_CACHE.set(topicId, lesson);
      INFLIGHT_CACHE.delete(topicId);
      return lesson;
    })
    .catch((err) => {
      INFLIGHT_CACHE.delete(topicId);
      console.error(`Failed to load lesson ${topicId}:`, err);
      return undefined;
    });

  INFLIGHT_CACHE.set(topicId, promise);
  return promise;
}

export function prefetchLesson(topicId: string): void {
  if (!hasLessonContent(topicId) || LESSON_CACHE.has(topicId)) return;
  void loadLessonContent(topicId);
}
