import type { QuizQuestion } from './course';

export type AiTrackId = 'track-1' | 'track-2' | 'track-3' | 'track-4' | 'track-5';

export type AiCourseAccessStatus =
  | 'free-preview'
  | 'unlocked'
  | 'completed'
  | 'sequential-locked'
  | 'pro-locked';

export type AiDiagramKind =
  | 'nested-hierarchy'
  | 'pipeline-flow'
  | 'comparison-matrix'
  | 'hub-spoke'
  | 'layered-stack'
  | 'loop-decision';

export type AiAccentTone = 'violet' | 'emerald' | 'sky' | 'amber' | 'rose' | 'lime';

export interface AiDiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  detail: string;
  tone?: AiAccentTone;
  badge?: string;
}

export interface AiComparisonRow {
  dimension: string;
  left: string;
  right: string;
  tone?: AiAccentTone;
}

export interface AiDiagramSpec {
  kind: AiDiagramKind;
  title: string;
  caption: string;
  formula?: string;
  centerLabel?: string;
  centerDetail?: string;
  leftColumnTitle?: string;
  rightColumnTitle?: string;
  /** Layered-stack only: draw downward arrows between tiers (default true). Set false for static stacks and grids. */
  connectors?: boolean;
  /** Loop-decision only: custom banner text, or false to hide the cycle banner for non-cyclic step grids. */
  loopBanner?: string | false;
  /** Nested-hierarchy only: cap on inward indent per ring in pixels (default 10). Use 0 for flat containment. */
  nestIndent?: number;
  nodes: AiDiagramNode[];
  rows?: AiComparisonRow[];
}

export interface AiCourseSection {
  id: string;
  heading: string;
  badge?: string;
  body: string;
  bullets?: string[];
  callout?: {
    label: string;
    text: string;
    tone: 'lime' | 'sky' | 'gold' | 'violet';
  };
}

export interface AiCourseMeta {
  number: number; // 1..30
  slug: string;
  trackId: AiTrackId;
  title: string;
  shortTitle: string;
  tagline: string;
  estimatedMinutes: number;
  sourcePanel: string;
  diagramKind: AiDiagramKind;
  isFreePreview: boolean;
  keyTopics: string[];
}

export interface AiCourseContent extends AiCourseMeta {
  productBuilderWhy: string;
  diagram: AiDiagramSpec;
  sections: AiCourseSection[];
  productDecisionTakeaway: {
    heading: string;
    rule: string;
    watchOut: string;
  };
  quiz: {
    passingPercentage: number; // 80 (4/5)
    questions: QuizQuestion[]; // Exact 5 questions
  };
}

export interface AiTrackMeta {
  id: AiTrackId;
  number: number; // 1..5
  shortLabel: string;
  title: string;
  subtitle: string;
  courseNumbers: number[]; // 6 sequential courses per track
}
