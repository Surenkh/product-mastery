export type TopicStatus = 'completed' | 'locked';

export interface BookSource {
  id: string;
  shortTitle: string;
  fullTitle: string;
  author: string;
  filename: string;
  pages: number;
}

export interface TopicSourceRef {
  bookId: string;
  chapters: string;
}

export interface CurriculumTopic {
  id: string; // e.g. "1.1"
  slug: string; // e.g. "topic-1-1"
  pillarId: string; // e.g. "pillar-1"
  title: string;
  status: TopicStatus;
  estimatedMinutes: number;
  skillSummary: string;
  synthesisAngle: string;
  prerequisites: string[]; // topic IDs this builds on
  connections: string[]; // cross-branch topic IDs
  sources: TopicSourceRef[];
}

export interface CurriculumPillar {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  companionNote?: string; // e.g., Pillar 7 horizontal skills usable alongside Pillars 1–6
  topics: CurriculumTopic[];
}

/* ─── Worked Field Artifacts ("See Practical Example" Modal) ─── */

export type PracticalArtifactKind =
  | 'quadrant-board'
  | 'comparison-table'
  | 'checklist-audit'
  | 'decision-memo'
  | 'interview-script'
  | 'matrix-score';

export type ArtifactTone = 'green' | 'yellow' | 'red' | 'neutral';

export interface PracticalExampleRow {
  label: string;
  cells: string[];
  badge?: string;
  tone?: ArtifactTone;
}

export interface PracticalExampleQuadrant {
  title: string;
  badge?: string;
  tone?: 'yellow' | 'sky' | 'lime' | 'gold' | 'blush';
  items: string[];
}

export interface PracticalExampleSection {
  heading: string;
  body: string;
}

export interface PracticalExample {
  artifactKind: PracticalArtifactKind;
  title: string;
  context: string; // Realistic team/company setting (1–2 lines)
  columns?: string[]; // For comparison-table & matrix-score
  rows?: PracticalExampleRow[];
  quadrants?: PracticalExampleQuadrant[]; // For 4-quadrant boards (e.g. Monday Commitments)
  sections?: PracticalExampleSection[]; // For decision-memo, checklist-audit & interview-script
  whatThisPrevents?: string; // Highlighted debrief annotation
  takeaway: string;
  citations: Citation[];
}

/* ─── Narrative Publication Lesson Schema (v2.2 — Interleaved Blocks + Practical Artifacts) ─── */

export interface Citation {
  bookId: string;
  bookShortTitle: string;
  location: string; // e.g. "Ch. 6, pp. 35–41"
}

export interface BookQuoteBlock {
  type: 'quote';
  quote: string;
  attribution: string;
  citation: Citation;
}

export interface ConceptBlock {
  type: 'concept';
  label?: string;
  heading: string;
  body: string;
  bullets?: string[];
  takeaway?: string;
  practicalExample?: PracticalExample;
  citations: Citation[];
}

export interface VisualBlock {
  type: 'visual';
  visualId: string; // Maps to VisualRegistry — placed inline right where it teaches
}

export interface CaseStudy {
  title: string;
  organization: string;
  context: string;
  mechanism: string;
  outcome: string;
  citations: Citation[];
}

export interface StoriesBlock {
  type: 'stories';
  items: CaseStudy[];
}

export interface ChapterMistake {
  name: string;
  symptom: string;
  spotIt: string;
  fixIt: string;
  citations: Citation[];
}

export interface MistakesBlock {
  type: 'mistakes';
  items: ChapterMistake[];
}

export type ChapterBlock =
  | BookQuoteBlock
  | ConceptBlock
  | VisualBlock
  | StoriesBlock
  | MistakesBlock;

export interface QuickCheckOption {
  id: string;
  label: string;
}

export interface QuickCheckQuestion {
  id: string;
  prompt: string;
  options: QuickCheckOption[];
  correctOptionId: string;
  explanation: string;
  citations: Citation[];
}

export interface LessonChapter {
  id: string; // e.g. "ch-1"
  number: string; // e.g. "01"
  shortNavLabel: string; // e.g. "Origins"
  title: string;
  lead: string;
  blocks: ChapterBlock[]; // Ordered exactly for narrative teaching flow
  quickCheck?: QuickCheckQuestion;
}

export interface BookPerspective {
  bookShortTitle: string;
  author: string;
  location: string;
  coreStance: string;
  bestAppliedWhen: string;
  blindSpotOrLimit: string;
}

export interface PlaybookItem {
  id: string;
  phase: string;
  action: string;
  verification: string;
  citation: Citation;
}

export type QuestionCategory = 'conceptual' | 'scenario' | 'anti-pattern';

export interface QuizOption {
  id: string;
  label: string;
  explanation: string; // Explains why correct works OR why this specific distractor fails
}

export interface QuizQuestion {
  id: string;
  category: QuestionCategory;
  prompt: string;
  contextBox?: {
    label: string;
    content: string;
  };
  options: QuizOption[];
  correctOptionId: string;
  citations: Citation[];
}

/* ─── Standalone Uxcel-Style Product Quiz Arena ─── */

export type QuizDifficulty = 'Foundational' | 'Practitioner' | 'Lead';

export type QuizArenaDoodleKind =
  | 'operating-model'
  | 'competencies'
  | 'strategy-okr'
  | 'problem-space'
  | 'value-prop'
  | 'interviews'
  | 'stage-ladder'
  | 'confidence-gate'
  | 'death-spiral-loop'
  | 'maslow-preconditions'
  | 'kano-drift-clock'
  | 'misbehavior-radar'
  | 'waterfall-vs-loop'
  | 'trio-sketch-bridge'
  | 'roadmap-wean-scale'
  | 'six-role-map'
  | 'opportunity-lens'
  | 'benefit-ladder'
  | 'hiring-scorecard'
  | 'gulf-iceberg'
  | 'trunk-error-shield'
  | 'hook-ethics-loop';

export type QuizArenaDoodleId = QuizArenaDoodleKind;

export interface StandaloneQuizDrill extends QuizQuestion {
  pillarId: string;
  topicId: string;
  difficulty: QuizDifficulty;
  skillTag: string;
  doodleKind: QuizArenaDoodleKind;
  estimatedSeconds: number;
}

export interface LessonContent {
  topicId: string;
  tagline: string;
  readingTimeMinutes: number;
  hook: {
    heading: string;
    problem: string;
    outcomes: string[];
    citations: Citation[];
  };
  chapters: LessonChapter[];
  authorComparison: {
    intro: string;
    perspectives: BookPerspective[];
    decisionRule: string;
  };
  actionChecklist: {
    intro: string;
    items: PlaybookItem[];
  };
  nextTopicId?: string;
  masteryCheck: {
    passingPercentage: number;
    questions: QuizQuestion[];
  };
}

/* ─── Pillar Synthesis Capstone (Cross-Topic Milestone Exam) ─── */

export interface PillarCapstone {
  pillarId: string;
  title: string;
  tagline: string;
  passingPercentage: number;
  questions: QuizQuestion[];
}

/* ─── Local Progress State (localStorage, Rust-Sync Ready) ─── */

export interface TopicQuizProgress {
  selectedAnswers: Record<string, string>; // questionId -> optionId
  checkedQuestions: Record<string, boolean>; // questionId -> revealed
  bestScore: number;
  totalQuestions: number;
  passed: boolean;
  attemptSeed?: number; // Increments on Reset attempt to reshuffle options
  lastUpdated: string;
}

export interface CourseProgressState {
  quizzes: Record<string, TopicQuizProgress>; // topicId -> quiz progress
  capstones: Record<string, TopicQuizProgress>; // pillarId -> capstone progress
  arena?: TopicQuizProgress; // Standalone Quiz Arena progress
  aiCourses?: Record<number, TopicQuizProgress>; // AI Knowledge Hub courseNumber (1..30) -> 5-Q mastery gate progress
  aiVisualsStudied?: Record<number, boolean>; // AI Knowledge Hub courseNumber (1..30) -> interactive visual inspected
  playbookChecks: Record<string, Record<string, boolean>>; // topicId -> itemId -> checked
  quickChecks: Record<string, Record<string, string>>; // topicId -> checkId -> selectedOptionId
  quickCheckSeeds?: Record<string, Record<string, number>>; // topicId -> checkId -> retry seed
  visitedTopics: Record<string, boolean>;
  openedExamples?: Record<string, Record<string, boolean>>; // topicId -> exampleSlug -> inspected
  gamification?: GamificationState;
}

/* ─── XP, Streaks, Auto-Shields & Achievements ─── */

export type AchievementCategory = 'course' | 'ai-hub' | 'practice' | 'arena' | 'streaks' | 'milestones';

export type AchievementBadgeArt =
  | 'first-spark'
  | 'field-analyst'
  | 'action-scribbler'
  | 'first-mastery'
  | 'zero-defect'
  | 'pillar-1-champ'
  | 'pillar-2-champ'
  | 'pillar-3-champ'
  | 'arena-sprinter'
  | 'arena-tactician'
  | 'arena-legend'
  | 'ai-pioneer'
  | 'ai-track-master'
  | 'ai-orchestrator'
  | 'ai-systems-master'
  | 'streak-3'
  | 'streak-7'
  | 'shield-saved'
  | 'xp-1000';

export interface StreakState {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null; // YYYY-MM-DD local calendar date
  activeDates: string[]; // rolling unique YYYY-MM-DD activity dates (capped 90)
  shieldDates: string[]; // rolling unique YYYY-MM-DD auto-shielded dates (capped 90)
  shieldMonth: string; // YYYY-MM calendar month for monthly 2-shield cap
  shieldsUsedThisMonth: number; // 0..2
  totalShieldsUsed: number; // lifetime shields auto-applied
}

export interface XpHistoryEntry {
  id: string;
  key: string;
  amount: number;
  label: string;
  timestamp: string;
}

export interface AchievementUnlockRecord {
  unlockedAt: string;
}

export interface GamificationState {
  xp: number;
  awardedKeys: Record<string, number>; // dedup ledger: awardKey -> xp granted
  streak: StreakState;
  achievements: Record<string, AchievementUnlockRecord>;
  xpHistory: XpHistoryEntry[]; // newest first, capped at 20
  hydratedFromLegacy?: boolean;
}
