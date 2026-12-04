import { seededShuffle } from './random';

export const DEFAULT_MAX_FIXED_SETS = 10;

/**
 * Returns how many fixed, non-overlapping question sets fit across the
 * section bank sizes for a given per-section quota, capped at maxSets.
 */
export function computeMockSetCount(
  sectionBankSizes: readonly number[],
  quota = 25,
  maxSets = DEFAULT_MAX_FIXED_SETS,
): number {
  if (sectionBankSizes.length === 0 || quota <= 0) return 0;
  const minSize = Math.min(...sectionBankSizes);
  return Math.max(0, Math.min(maxSets, Math.floor(minSize / quota)));
}

/** Canonical seed used for deterministic non-overlapping mock sets. */
export function mockSetSeed(examSlug: string, paperSlug: string, subjectSlug: string): string {
  return `${examSlug}:${paperSlug}:${subjectSlug}`;
}

/**
 * Deterministically shuffles a question pool by canonical seed and returns
 * the non-overlapping slice `(setNumber - 1) * quota .. setNumber * quota`.
 */
export function sliceFixedSetQuestions<T extends { _id: string }>(
  questions: readonly T[],
  examSlug: string,
  paperSlug: string,
  subjectSlug: string,
  setNumber: number,
  quota: number,
): { picked: T[]; remaining: T[]; totalAvailable: number } {
  const sorted = [...questions].sort((a, b) => a._id.localeCompare(b._id));
  const ordered = seededShuffle(sorted, mockSetSeed(examSlug, paperSlug, subjectSlug));
  const start = (setNumber - 1) * quota;
  const end = start + quota;
  const picked = ordered.slice(start, end);
  const remaining = [...ordered.slice(end), ...ordered.slice(0, Math.min(start, ordered.length))];
  return { picked, remaining, totalAvailable: ordered.length };
}
