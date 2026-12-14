import type {
  LessonContent,
  QuizArenaDoodleKind,
  QuizDifficulty,
  QuizQuestion,
  StandaloneQuizDrill,
} from '../../types/course';
import { PILLAR_CAPSTONES } from '../capstones';
import { TOPIC_1_1 } from '../lessons/topic-1-1';
import { TOPIC_1_2 } from '../lessons/topic-1-2';
import { TOPIC_1_3 } from '../lessons/topic-1-3';
import { TOPIC_2_1 } from '../lessons/topic-2-1';
import { TOPIC_2_2 } from '../lessons/topic-2-2';
import { TOPIC_2_3 } from '../lessons/topic-2-3';
import { TOPIC_2_4 } from '../lessons/topic-2-4';
import { TOPIC_3_1 } from '../lessons/topic-3-1';
import { TOPIC_3_2 } from '../lessons/topic-3-2';
import { TOPIC_3_3 } from '../lessons/topic-3-3';
import { STARTER_ARENA_DRILLS } from './starterDrills';

interface CoursePoolSource {
  pillarId: 'pillar-1' | 'pillar-2' | 'pillar-3';
  topicId: string;
  skillTag: string;
  defaultDoodle: QuizArenaDoodleKind;
  scenarioDoodle: QuizArenaDoodleKind;
  antiPatternDoodle: QuizArenaDoodleKind;
  lesson: LessonContent;
}

const COURSE_POOL_SOURCES: CoursePoolSource[] = [
  {
    pillarId: 'pillar-1',
    topicId: '1.1',
    skillTag: 'Operating Models & Dual-Track Discovery',
    defaultDoodle: 'operating-model',
    scenarioDoodle: 'waterfall-vs-loop',
    antiPatternDoodle: 'operating-model',
    lesson: TOPIC_1_1,
  },
  {
    pillarId: 'pillar-1',
    topicId: '1.2',
    skillTag: 'Role Competencies & Career Ladder',
    defaultDoodle: 'competencies',
    scenarioDoodle: 'trio-sketch-bridge',
    antiPatternDoodle: 'stage-ladder',
    lesson: TOPIC_1_2,
  },
  {
    pillarId: 'pillar-1',
    topicId: '1.3',
    skillTag: 'Vision, Strategy & Outcome OKRs',
    defaultDoodle: 'strategy-okr',
    scenarioDoodle: 'confidence-gate',
    antiPatternDoodle: 'roadmap-wean-scale',
    lesson: TOPIC_1_3,
  },
  {
    pillarId: 'pillar-2',
    topicId: '2.1',
    skillTag: 'Problem Space & Customer Development',
    defaultDoodle: 'problem-space',
    scenarioDoodle: 'death-spiral-loop',
    antiPatternDoodle: 'death-spiral-loop',
    lesson: TOPIC_2_1,
  },
  {
    pillarId: 'pillar-2',
    topicId: '2.2',
    skillTag: 'Segmentation, Maslow & Market Types',
    defaultDoodle: 'maslow-preconditions',
    scenarioDoodle: 'six-role-map',
    antiPatternDoodle: 'benefit-ladder',
    lesson: TOPIC_2_2,
  },
  {
    pillarId: 'pillar-2',
    topicId: '2.3',
    skillTag: 'Opportunity Math, Kano & Framing',
    defaultDoodle: 'value-prop',
    scenarioDoodle: 'kano-drift-clock',
    antiPatternDoodle: 'opportunity-lens',
    lesson: TOPIC_2_3,
  },
  {
    pillarId: 'pillar-2',
    topicId: '2.4',
    skillTag: 'Unbiased Interviews & Hard Evidence',
    defaultDoodle: 'interviews',
    scenarioDoodle: 'interviews',
    antiPatternDoodle: 'misbehavior-radar',
    lesson: TOPIC_2_4,
  },
  {
    pillarId: 'pillar-3',
    topicId: '3.1',
    skillTag: 'Mental Models, Gulfs & UX Iceberg',
    defaultDoodle: 'gulf-iceberg',
    scenarioDoodle: 'gulf-iceberg',
    antiPatternDoodle: 'gulf-iceberg',
    lesson: TOPIC_3_1,
  },
  {
    pillarId: 'pillar-3',
    topicId: '3.2',
    skillTag: 'Scannability, Error Design & Usability Testing',
    defaultDoodle: 'trunk-error-shield',
    scenarioDoodle: 'trunk-error-shield',
    antiPatternDoodle: 'trunk-error-shield',
    lesson: TOPIC_3_2,
  },
  {
    pillarId: 'pillar-3',
    topicId: '3.3',
    skillTag: 'Hook Model, Fogg B=MAT & Ethical Habits',
    defaultDoodle: 'hook-ethics-loop',
    scenarioDoodle: 'hook-ethics-loop',
    antiPatternDoodle: 'hook-ethics-loop',
    lesson: TOPIC_3_3,
  },
];

function difficultyForCategory(category: QuizQuestion['category'], isCapstone = false): QuizDifficulty {
  if (isCapstone || category === 'anti-pattern') return 'Lead';
  if (category === 'scenario') return 'Practitioner';
  return 'Foundational';
}

function adaptCourseQuestion(
  q: QuizQuestion,
  meta: {
    pillarId: 'pillar-1' | 'pillar-2' | 'pillar-3';
    topicId: string;
    skillTag: string;
    doodleKind: QuizArenaDoodleKind;
    isCapstone?: boolean;
  }
): StandaloneQuizDrill {
  return {
    ...q,
    id: `course-${q.id}`,
    pillarId: meta.pillarId,
    topicId: meta.topicId,
    difficulty: difficultyForCategory(q.category, meta.isCapstone),
    skillTag: meta.skillTag,
    doodleKind: meta.doodleKind,
    estimatedSeconds: q.contextBox ? 50 : 40,
  };
}

/**
 * Per-question doodle overrides for the 101 imported Main Course & Capstone drills
 * so every drill displays a domain-accurate, non-misleading visual cue.
 */
const COURSE_DOODLE_OVERRIDES: Record<string, QuizArenaDoodleKind> = {
  // Topic 1.2
  'q-1-2-5': 'stage-ladder',
  'q-1-2-7': 'stage-ladder',
  'q-1-2-8': 'competencies',
  'q-1-2-9': 'stage-ladder',
  // Topic 1.3
  'q-1-3-5': 'roadmap-wean-scale',
  'q-1-3-6': 'strategy-okr',
  'q-1-3-7': 'confidence-gate',
  'q-1-3-8': 'roadmap-wean-scale',
  'q-1-3-9': 'strategy-okr',
  // Topic 2.2
  'q-2-2-2': 'problem-space',
  'q-2-2-3': 'stage-ladder',
  'q-2-2-4': 'maslow-preconditions',
  'q-2-2-5': 'six-role-map',
  'q-2-2-6': 'benefit-ladder',
  'q-2-2-7': 'value-prop',
  'q-2-2-8': 'interviews',
  // Topic 2.3
  'q-2-3-2': 'kano-drift-clock',
  'q-2-3-3': 'opportunity-lens',
  'q-2-3-4': 'value-prop',
  'q-2-3-5': 'kano-drift-clock',
  'q-2-3-6': 'opportunity-lens',
  'q-2-3-7': 'value-prop',
  'q-2-3-8': 'opportunity-lens',
  // Topic 2.4
  'q-2-4-6': 'misbehavior-radar',
  'q-2-4-7': 'interviews',
  'q-2-4-8': 'interviews',
  // Pillar 1 Capstone
  'cap-1-1': 'operating-model',
  'cap-1-2': 'trio-sketch-bridge',
  'cap-1-3': 'roadmap-wean-scale',
  'cap-1-4': 'stage-ladder',
  'cap-1-5': 'strategy-okr',
  'cap-1-6': 'confidence-gate',
  // Pillar 2 Capstone
  'cap-2-1': 'death-spiral-loop',
  'cap-2-2': 'six-role-map',
  'cap-2-3': 'misbehavior-radar',
  'cap-2-4': 'kano-drift-clock',
  'cap-2-5': 'interviews',
  'cap-2-6': 'problem-space',
  // Pillar 3 Capstone
  'cap-3-1': 'gulf-iceberg',
  'cap-3-2': 'trunk-error-shield',
  'cap-3-3': 'hook-ethics-loop',
  'cap-3-4': 'trunk-error-shield',
  'cap-3-5': 'hook-ethics-loop',
  'cap-3-6': 'gulf-iceberg',
};

/**
 * All 101 verified 4-option Mastery Check & Capstone questions from Pillars 1–3,
 * adapted into StandaloneQuizDrill format with unique `course-*` IDs.
 */
export const COURSE_QUIZ_ARENA_DRILLS: StandaloneQuizDrill[] = [
  ...COURSE_POOL_SOURCES.flatMap((src) =>
    src.lesson.masteryCheck.questions.map((q) => {
      const doodleKind =
        COURSE_DOODLE_OVERRIDES[q.id] ??
        (q.category === 'anti-pattern'
          ? src.antiPatternDoodle
          : q.category === 'scenario'
            ? src.scenarioDoodle
            : src.defaultDoodle);
      return adaptCourseQuestion(q, {
        pillarId: src.pillarId,
        topicId: src.topicId,
        skillTag: src.skillTag,
        doodleKind,
      });
    })
  ),
  ...(PILLAR_CAPSTONES['pillar-1']?.questions ?? []).map((q) =>
    adaptCourseQuestion(q, {
      pillarId: 'pillar-1',
      topicId: '1.3',
      skillTag: 'Pillar 1 Synthesis Capstone',
      doodleKind:
        COURSE_DOODLE_OVERRIDES[q.id] ??
        (q.category === 'anti-pattern' ? 'roadmap-wean-scale' : 'operating-model'),
      isCapstone: true,
    })
  ),
  ...(PILLAR_CAPSTONES['pillar-2']?.questions ?? []).map((q) =>
    adaptCourseQuestion(q, {
      pillarId: 'pillar-2',
      topicId: '2.4',
      skillTag: 'Pillar 2 Synthesis Capstone',
      doodleKind:
        COURSE_DOODLE_OVERRIDES[q.id] ??
        (q.category === 'anti-pattern' ? 'misbehavior-radar' : 'value-prop'),
      isCapstone: true,
    })
  ),
  ...(PILLAR_CAPSTONES['pillar-3']?.questions ?? []).map((q) =>
    adaptCourseQuestion(q, {
      pillarId: 'pillar-3',
      topicId: '3.3',
      skillTag: 'Pillar 3 Synthesis Capstone',
      doodleKind:
        COURSE_DOODLE_OVERRIDES[q.id] ??
        (q.category === 'anti-pattern' ? 'hook-ethics-loop' : 'gulf-iceberg'),
      isCapstone: true,
    })
  ),
];

/**
 * Full Product Quiz Arena Bank:
 * 30 standalone Arena drills + 101 verified Main Course & Capstone drills = 131 live drills.
 */
export const ALL_ARENA_DRILLS: StandaloneQuizDrill[] = [
  ...STARTER_ARENA_DRILLS,
  ...COURSE_QUIZ_ARENA_DRILLS,
];
