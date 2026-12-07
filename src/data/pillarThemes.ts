export interface PillarTheme {
  id: string;
  name: string;
  main: string;
  ink: string;
  tint: string;
  border: string;
  darkMain: string;
  darkInk: string;
  darkTint: string;
  darkBorder: string;
}

/**
 * Single source of truth for the 7-Pillar Semantic Color System ("Luminous Field Atlas").
 * Used consistently across sidebar badges, pillar syllabus headers, SVG dependency maps,
 * cross-branch links, and lesson hero themes.
 */
export const PILLAR_THEMES: Record<string, PillarTheme> = {
  'pillar-1': {
    id: 'pillar-1',
    name: 'Cobalt Indigo',
    main: '#4338ca',
    ink: '#312e81',
    tint: '#eef2ff',
    border: '#c7d2fe',
    darkMain: '#818cf8',
    darkInk: '#e0e7ff',
    darkTint: '#1b1f3b',
    darkBorder: '#3730a3',
  },
  'pillar-2': {
    id: 'pillar-2',
    name: 'Emerald',
    main: '#059669',
    ink: '#065f46',
    tint: '#ecfdf5',
    border: '#a7f3d0',
    darkMain: '#34d399',
    darkInk: '#d1fae5',
    darkTint: '#0d2922',
    darkBorder: '#047857',
  },
  'pillar-3': {
    id: 'pillar-3',
    name: 'Coral Rose',
    main: '#e11d48',
    ink: '#9f1239',
    tint: '#fff1f2',
    border: '#fecdd3',
    darkMain: '#fb7185',
    darkInk: '#ffe4e6',
    darkTint: '#31141c',
    darkBorder: '#be123c',
  },
  'pillar-4': {
    id: 'pillar-4',
    name: 'Warm Amber',
    main: '#d97706',
    ink: '#92400e',
    tint: '#fffbeb',
    border: '#fde68a',
    darkMain: '#fbbf24',
    darkInk: '#fef3c7',
    darkTint: '#2c200e',
    darkBorder: '#b45309',
  },
  'pillar-5': {
    id: 'pillar-5',
    name: 'Electric Violet',
    main: '#7c3aed',
    ink: '#5b21b6',
    tint: '#f5f3ff',
    border: '#ddd6fe',
    darkMain: '#a78bfa',
    darkInk: '#ede9fe',
    darkTint: '#22183a',
    darkBorder: '#6d28d9',
  },
  'pillar-6': {
    id: 'pillar-6',
    name: 'Deep Teal',
    main: '#0d9488',
    ink: '#115e59',
    tint: '#f0fdfa',
    border: '#99f6e4',
    darkMain: '#2dd4bf',
    darkInk: '#ccfbf1',
    darkTint: '#0e2829',
    darkBorder: '#0f766e',
  },
  'pillar-7': {
    id: 'pillar-7',
    name: 'Cerulean Sky',
    main: '#0284c7',
    ink: '#075985',
    tint: '#f0f9ff',
    border: '#bae6fd',
    darkMain: '#38bdf8',
    darkInk: '#e0f2fe',
    darkTint: '#0f2336',
    darkBorder: '#0369a1',
  },
};

export function getPillarTheme(pillarId: string): PillarTheme {
  return PILLAR_THEMES[pillarId] ?? PILLAR_THEMES['pillar-1'];
}
