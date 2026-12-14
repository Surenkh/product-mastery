import type { PillarCapstone } from '../../types/course';

/**
 * Lightweight manifest & async loader for Pillar Milestone Capstones.
 * Keeps the 28 kB full capstone prose/options module out of the initial JS bundle
 * while still allowing synchronous route checks, sidebar badges, and XP hydration.
 *
 * Keep in 1:1 sync with `src/data/capstones/index.ts`.
 */
export const CAPSTONE_CORRECT_MAPS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  'pillar-1': {
    'cap-1-1': 'b',
    'cap-1-2': 'c',
    'cap-1-3': 'a',
    'cap-1-4': 'd',
    'cap-1-5': 'c',
    'cap-1-6': 'b',
  },
  'pillar-2': {
    'cap-2-1': 'a',
    'cap-2-2': 'c',
    'cap-2-3': 'd',
    'cap-2-4': 'b',
    'cap-2-5': 'c',
    'cap-2-6': 'd',
  },
  'pillar-3': {
    'cap-3-1': 'b',
    'cap-3-2': 'd',
    'cap-3-3': 'a',
    'cap-3-4': 'c',
    'cap-3-5': 'd',
    'cap-3-6': 'a',
  },
};

export const CAPSTONE_PILLAR_IDS: readonly string[] = Object.keys(CAPSTONE_CORRECT_MAPS);

const CAPSTONE_CACHE = new Map<string, PillarCapstone>();
let inflightLoad: Promise<Record<string, PillarCapstone>> | null = null;

export function hasPillarCapstone(pillarId: string): boolean {
  return pillarId in CAPSTONE_CORRECT_MAPS;
}

export function getCachedPillarCapstone(pillarId: string): PillarCapstone | undefined {
  return CAPSTONE_CACHE.get(pillarId);
}

export async function loadPillarCapstone(pillarId: string): Promise<PillarCapstone | undefined> {
  if (!hasPillarCapstone(pillarId)) return undefined;

  const cached = CAPSTONE_CACHE.get(pillarId);
  if (cached) return cached;

  if (!inflightLoad) {
    inflightLoad = import('./index')
      .then((m) => {
        for (const [id, cap] of Object.entries(m.PILLAR_CAPSTONES)) {
          CAPSTONE_CACHE.set(id, cap);
        }
        return m.PILLAR_CAPSTONES;
      })
      .finally(() => {
        inflightLoad = null;
      });
  }

  try {
    const all = await inflightLoad;
    return all[pillarId];
  } catch (err) {
    console.error(`Failed to load capstone for ${pillarId}:`, err);
    return undefined;
  }
}
