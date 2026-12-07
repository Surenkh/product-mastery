/**
 * Deterministic seeded Fisher-Yates shuffle for quiz, Quick Check, and Capstone options.
 * Preserves stable option IDs for localStorage grading while randomizing display positions
 * (and reshuffling on retry when `attemptSeed` increments).
 */

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

export function shuffleOptions<T extends { id: string }>(
  questionId: string,
  options: T[],
  attemptSeed = 0
): Array<{ option: T; displayLetter: string }> {
  const copy = [...options];
  const rand = mulberry32(hashString(`${questionId}::seed-${attemptSeed}`));
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.map((option, idx) => ({
    option,
    displayLetter: OPTION_LETTERS[idx] ?? String(idx + 1),
  }));
}
