import { keepPassagesTogether, pickWholePassageSet, spreadBetween, toUnits, type PassageItem } from './passages';
import { seededShuffle } from './random';

export const DEFAULT_MAX_FIXED_SETS = 10;

/**
 * Topics written in the formats of the real SSC CGL shifts. Every mock takes this many questions per 25 from each
 * (10 mocks use all of them), so each one has figure questions and full-length questions as the real paper does.
 */
export const EXAM_FORMAT_SHARE: Readonly<Record<string, number>> = {
  non_verbal: 5,
  reasoning_mixed: 5,
  quant_mixed: 10,
  data_interpretation: 5,
};

type MockItem = PassageItem & { topicId?: string };

/** Set `setNumber` of an ordered pool: a fixed share from each exam-format topic, the rest from all other topics. */
export function pickMockSet<T extends MockItem>(
  ordered: readonly T[],
  setNumber: number,
  quota: number,
): { picked: T[]; remaining: T[] } {
  const formats = Object.entries(EXAM_FORMAT_SHARE)
    .map(([topic, per25]) => ({
      pool: keepPassagesTogether(ordered.filter((q) => q.topicId === topic)),
      share: Math.round((per25 * quota) / 25),
    }))
    .filter((f) => f.pool.length > 0 && f.share > 0);
  if (formats.length === 0) return pickWholePassageSet(ordered, setNumber, quota);

  const taken = (set: number) => formats.map((f) => f.pool.slice((set - 1) * f.share, set * f.share));
  const own = taken(setNumber).map(toUnits);
  // Alternate the formats, so that two figure questions do not follow each other.
  const extra = Array.from({ length: Math.max(...own.map((o) => o.length)) }, (_, i) =>
    own.flatMap((o) => (o[i] ? [o[i]!] : [])),
  ).flat();
  const others = ordered.filter((q) => !q.topicId || !(q.topicId in EXAM_FORMAT_SHARE));
  const rest = pickWholePassageSet(others, setNumber, quota, (set) => quota - taken(set).flat().length);
  const used = new Set(extra.flat().map((q) => q._id));
  return {
    picked: spreadBetween(rest.picked, extra),
    remaining: [...rest.remaining, ...formats.flatMap((f) => f.pool).filter((q) => !used.has(q._id))],
  };
}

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
 * the non-overlapping set `setNumber` of `quota` questions, with passages kept whole.
 */
export function sliceFixedSetQuestions<T extends MockItem>(
  questions: readonly T[],
  examSlug: string,
  paperSlug: string,
  subjectSlug: string,
  setNumber: number,
  quota: number,
): { picked: T[]; remaining: T[]; totalAvailable: number } {
  const sorted = [...questions].sort((a, b) => a._id.localeCompare(b._id));
  const ordered = seededShuffle(sorted, mockSetSeed(examSlug, paperSlug, subjectSlug));
  const { picked, remaining } = pickMockSet(ordered, setNumber, quota);
  return { picked, remaining, totalAvailable: ordered.length };
}
