import { AI_COURSE_MAP } from '../data/aiHubCatalog';
import { ALL_TOPICS } from '../data/curriculum';

/**
 * If the SPA is ever booted on a public static SEO page path, route it into
 * the matching interactive app view before App parses the hash route. Normally
 * Cloudflare Workers serves the generated static HTML for these paths directly.
 */
export function normalizeStaticSeoPathToAppHash(): void {
  if (typeof window === 'undefined' || window.location.hash) return;

  const pathname = window.location.pathname.replace(/\/+$/, '');
  const search = window.location.search || '';

  const lessonMatch = pathname.match(/^\/lessons\/([^/]+)$/);
  if (lessonMatch) {
    const topic = ALL_TOPICS.find(
      (candidate) => candidate.slug === lessonMatch[1] && candidate.status === 'completed'
    );
    if (topic) {
      window.history.replaceState(null, '', `/${search}#topic/${topic.id}/study`);
      return;
    }
  }

  const aiCourseMatch = pathname.match(/^\/ai-courses\/(\d{2})-([^/]+)$/);
  if (aiCourseMatch) {
    const courseNumber = Number(aiCourseMatch[1]);
    const course = AI_COURSE_MAP[courseNumber];
    if (course && course.slug === aiCourseMatch[2]) {
      window.history.replaceState(null, '', `/${search}#ai/course/${courseNumber}`);
    }
  }
}
