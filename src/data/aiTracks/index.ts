import { AI_COURSE_MAP } from '../aiHubCatalog';
import type { AiCourseContent, AiTrackId } from '../../types/aiHub';

const courseCache = new Map<number, AiCourseContent>();
const trackLoaders: Record<AiTrackId, () => Promise<AiCourseContent[]>> = {
  'track-1': () => import('./track1').then((m) => m.TRACK_1_COURSES),
  'track-2': () => import('./track2').then((m) => m.TRACK_2_COURSES),
  'track-3': () => import('./track3').then((m) => m.TRACK_3_COURSES),
  'track-4': () => import('./track4').then((m) => m.TRACK_4_COURSES),
  'track-5': () => import('./track5').then((m) => m.TRACK_5_COURSES),
};
const inflightTracks = new Map<AiTrackId, Promise<AiCourseContent[]>>();

export function getCachedAiCourseContent(courseNumber: number): AiCourseContent | undefined {
  return courseCache.get(courseNumber);
}

export async function loadAiTrackCourses(trackId: AiTrackId): Promise<AiCourseContent[]> {
  const existing = inflightTracks.get(trackId);
  if (existing) return existing;

  const promise = trackLoaders[trackId]()
    .then((courses) => {
      for (const course of courses) {
        courseCache.set(course.number, course);
      }
      return courses;
    })
    .finally(() => {
      inflightTracks.delete(trackId);
    });

  inflightTracks.set(trackId, promise);
  return promise;
}

export async function loadAiCourseContent(courseNumber: number): Promise<AiCourseContent | null> {
  const cached = courseCache.get(courseNumber);
  if (cached) return cached;

  const meta = AI_COURSE_MAP[courseNumber];
  if (!meta) return null;

  await loadAiTrackCourses(meta.trackId);
  return courseCache.get(courseNumber) ?? null;
}

export function prefetchAiCourse(courseNumber: number): void {
  if (courseCache.has(courseNumber)) return;
  const meta = AI_COURSE_MAP[courseNumber];
  if (!meta) return;
  void loadAiTrackCourses(meta.trackId);
}
