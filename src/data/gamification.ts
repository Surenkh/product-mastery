import type { AchievementBadgeArt, AchievementCategory } from '../types/course';

/**
 * Maximum auto-applied streak shields allowed per calendar month (never rolls over past 2).
 */
export const MAX_MONTHLY_SHIELDS = 2;

export const XP_VALUES = {
  practicalExample: 15,
  quickCheck: 40,
  playbookItem: 15,
  lessonStudyComplete: 75,
  masteryQuestion: 15,
  lessonMastered: 150,
  lessonPerfect: 50,
  arenaDrill: 20,
  arenaPack5: 60,
  capstoneQuestion: 25,
  capstonePassed: 350,
  capstonePerfect: 100,
  aiVisualStudied: 15,
  aiCoursePassed: 75,
  aiCoursePerfect: 25,
  aiTrackComplete: 150,
  aiHubComplete: 400,
  dailyStreakIgnition: 25,
} as const;

export interface ProductRankTier {
  level: number;
  title: string;
  minXp: number;
  accentVar: string;
  tintVar: string;
}

export const PRODUCT_RANKS: ProductRankTier[] = [
  { level: 1, title: 'Notebook Explorer', minXp: 0, accentVar: 'var(--p2-main)', tintVar: 'var(--p2-tint)' },
  { level: 2, title: 'Discovery Apprentice', minXp: 250, accentVar: 'var(--p6-main)', tintVar: 'var(--p6-tint)' },
  { level: 3, title: 'Problem Framer', minXp: 750, accentVar: 'var(--p1-main)', tintVar: 'var(--p1-tint)' },
  { level: 4, title: 'Outcome Practitioner', minXp: 1600, accentVar: 'var(--p4-main)', tintVar: 'var(--p4-tint)' },
  { level: 5, title: 'Empowered Strategist', minXp: 3000, accentVar: 'var(--p5-main)', tintVar: 'var(--p5-tint)' },
  { level: 6, title: 'Principal Builder', minXp: 5200, accentVar: 'var(--p3-main)', tintVar: 'var(--p3-tint)' },
  { level: 7, title: 'Product Master', minXp: 8500, accentVar: 'var(--slab-gold-bar)', tintVar: 'var(--note-gold)' },
];

export interface AchievementDefinition {
  id: AchievementBadgeArt;
  title: string;
  description: string;
  category: AchievementCategory;
  categoryLabel: string;
  targetCount: number;
  accentVar: string;
  tintVar: string;
}

export const ACHIEVEMENT_CATALOG: AchievementDefinition[] = [
  {
    id: 'first-spark',
    title: 'First Spark',
    description: 'Pass your first chapter Quick Check in any lesson.',
    category: 'course',
    categoryLabel: 'Course',
    targetCount: 1,
    accentVar: 'var(--p4-main)',
    tintVar: 'var(--note-yellow)',
  },
  {
    id: 'field-analyst',
    title: 'Field Analyst',
    description: 'Inspect 5 unique worked Practical Examples inside lessons.',
    category: 'practice',
    categoryLabel: 'Practice',
    targetCount: 5,
    accentVar: 'var(--p2-main)',
    tintVar: 'var(--p2-tint)',
  },
  {
    id: 'action-scribbler',
    title: 'Action Scribbler',
    description: 'Scratch off every Apply This at Work step in any full lesson.',
    category: 'practice',
    categoryLabel: 'Practice',
    targetCount: 1,
    accentVar: 'var(--p1-main)',
    tintVar: 'var(--note-lime)',
  },
  {
    id: 'first-mastery',
    title: 'First Mastery',
    description: 'Pass your first full Lesson Practice Quiz (80%+ score).',
    category: 'course',
    categoryLabel: 'Course',
    targetCount: 1,
    accentVar: 'var(--p1-main)',
    tintVar: 'var(--p1-tint)',
  },
  {
    id: 'zero-defect',
    title: 'Zero-Defect Ace',
    description: 'Earn a spotless 100% score on any Lesson Quiz or Capstone.',
    category: 'course',
    categoryLabel: 'Course',
    targetCount: 1,
    accentVar: 'var(--p5-main)',
    tintVar: 'var(--p5-tint)',
  },
  {
    id: 'pillar-1-champ',
    title: 'Operating Model Architect',
    description: 'Master Lessons 1.1–1.3 and pass the Pillar 1 Capstone.',
    category: 'course',
    categoryLabel: 'Course',
    targetCount: 4,
    accentVar: 'var(--p1-main)',
    tintVar: 'var(--p1-tint)',
  },
  {
    id: 'pillar-2-champ',
    title: 'Discovery Detective',
    description: 'Master Lessons 2.1–2.4 and pass the Pillar 2 Capstone.',
    category: 'course',
    categoryLabel: 'Course',
    targetCount: 5,
    accentVar: 'var(--p2-main)',
    tintVar: 'var(--p2-tint)',
  },
  {
    id: 'pillar-3-champ',
    title: 'UX & Habit Architect',
    description: 'Master Lessons 3.1–3.3 and pass the Pillar 3 Capstone.',
    category: 'course',
    categoryLabel: 'Course',
    targetCount: 4,
    accentVar: 'var(--p3-main)',
    tintVar: 'var(--p3-tint)',
  },
  {
    id: 'arena-sprinter',
    title: '5-Minute Sprinter',
    description: 'Solve 5 unique interactive drills in the Product Quiz Arena.',
    category: 'arena',
    categoryLabel: 'Quiz Arena',
    targetCount: 5,
    accentVar: 'var(--p4-main)',
    tintVar: 'var(--note-yellow)',
  },
  {
    id: 'arena-tactician',
    title: 'Arena Tactician',
    description: 'Solve 15 unique interactive drills in the Product Quiz Arena.',
    category: 'arena',
    categoryLabel: 'Quiz Arena',
    targetCount: 15,
    accentVar: 'var(--p3-main)',
    tintVar: 'var(--p3-tint)',
  },
  {
    id: 'arena-legend',
    title: 'Grand Drill Master',
    description: 'Solve 30 unique live drills across Pillars 1, 2, and 3.',
    category: 'arena',
    categoryLabel: 'Quiz Arena',
    targetCount: 30,
    accentVar: 'var(--p6-main)',
    tintVar: 'var(--note-gold)',
  },
  {
    id: 'ai-pioneer',
    title: 'AI Pioneer',
    description: 'Pass AI Knowledge Hub Course 01 (Free Preview) with 4/5 or higher.',
    category: 'ai-hub',
    categoryLabel: 'AI Hub',
    targetCount: 1,
    accentVar: 'var(--p5-main)',
    tintVar: 'var(--p5-tint)',
  },
  {
    id: 'ai-track-master',
    title: 'Context Architect',
    description: 'Pass 6 sequential visual AI courses (one complete AI Track).',
    category: 'ai-hub',
    categoryLabel: 'AI Hub',
    targetCount: 6,
    accentVar: 'var(--p5-main)',
    tintVar: 'var(--p5-tint)',
  },
  {
    id: 'ai-orchestrator',
    title: 'Agent Orchestrator',
    description: 'Pass 15 visual AI courses across the AI Knowledge Hub roadmap.',
    category: 'ai-hub',
    categoryLabel: 'AI Hub',
    targetCount: 15,
    accentVar: 'var(--p2-main)',
    tintVar: 'var(--p5-tint)',
  },
  {
    id: 'ai-systems-master',
    title: 'AI Systems Master',
    description: 'Master all 30 sequential visual courses in the AI Knowledge Hub.',
    category: 'ai-hub',
    categoryLabel: 'AI Hub',
    targetCount: 30,
    accentVar: 'var(--slab-gold-bar)',
    tintVar: 'var(--note-gold)',
  },
  {
    id: 'streak-3',
    title: 'Habit Ignited',
    description: 'Maintain an active learning streak for 3 consecutive days.',
    category: 'streaks',
    categoryLabel: 'Streaks',
    targetCount: 3,
    accentVar: 'var(--p4-main)',
    tintVar: 'var(--p4-tint)',
  },
  {
    id: 'streak-7',
    title: 'Weekly Rhythm',
    description: 'Keep your learning streak alive for 7 straight days.',
    category: 'streaks',
    categoryLabel: 'Streaks',
    targetCount: 7,
    accentVar: 'var(--p3-main)',
    tintVar: 'var(--p3-tint)',
  },
  {
    id: 'shield-saved',
    title: 'Shielded Comeback',
    description: 'Have a monthly auto-shield save your streak and return to learn.',
    category: 'streaks',
    categoryLabel: 'Streaks',
    targetCount: 1,
    accentVar: 'var(--p2-main)',
    tintVar: 'var(--note-sky)',
  },
  {
    id: 'xp-1000',
    title: 'Millennium Scholar',
    description: 'Earn 1,000 total XP across lessons, capstones, and drills.',
    category: 'milestones',
    categoryLabel: 'Milestones',
    targetCount: 1000,
    accentVar: 'var(--slab-gold-bar)',
    tintVar: 'var(--note-gold)',
  },
];
