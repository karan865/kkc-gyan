export interface PassageItem {
  _id: string;
  passageId?: string;
  questionText?: string;
}

/** Blank number of a cloze question ("... blank number (3)."), used to ask the blanks in reading order. */
function blankNumber(q: PassageItem): number {
  const m = /blank (?:number|no\.?)\s*\(?(\d+)\)?/i.exec(q.questionText ?? '');
  return m ? Number(m[1]) : 0;
}

/** Groups questions into units: every passage (cloze, comprehension, data table) is one unit, placed where it first appears. */
export function toUnits<T extends PassageItem>(questions: readonly T[]): T[][] {
  const units: T[][] = [];
  const byPassage = new Map<string, T[]>();
  for (const q of questions) {
    const existing = q.passageId ? byPassage.get(q.passageId) : undefined;
    if (existing) {
      existing.push(q);
      continue;
    }
    const unit = [q];
    units.push(unit);
    if (q.passageId) byPassage.set(q.passageId, unit);
  }
  for (const unit of units) {
    if (unit.length > 1) unit.sort((a, b) => blankNumber(a) - blankNumber(b));
  }
  return units;
}

/** Places the `extra` units at even distances between the units of `questions`, without splitting a passage. */
export function spreadBetween<T extends PassageItem>(questions: readonly T[], extra: readonly T[][]): T[] {
  const units = toUnits(questions);
  const out: T[] = [];
  let used = 0;
  units.forEach((unit, i) => {
    out.push(...unit);
    while (used < extra.length && used < Math.round(((i + 1) * extra.length) / units.length)) out.push(...extra[used++]!);
  });
  return [...out, ...extra.slice(used).flat()];
}

/** Same questions in the same order, except that questions on one passage follow each other. */
export function keepPassagesTogether<T extends PassageItem>(questions: readonly T[]): T[] {
  return toUnits(questions).flat();
}

/**
 * Cuts an ordered pool into sets of `quota` questions and returns set `setNumber` (1-based).
 * Sets never overlap. A passage is not split across sets, and a set takes at most one passage per 25 questions,
 * as in the real papers; both rules give way only when a set could not be filled otherwise.
 * Without shared passages this is a plain slice of the pool.
 * `sizeOf` gives the size of each set when sets differ in size.
 */
export function pickWholePassageSet<T extends PassageItem>(
  ordered: readonly T[],
  setNumber: number,
  quota: number,
  sizeOf: (set: number) => number = () => quota,
): { picked: T[]; remaining: T[] } {
  const maxPassages = Math.max(1, Math.round(quota / 25));
  let units = toUnits(ordered);
  const earlier: T[] = [];
  let picked: T[] = [];

  for (let n = 1; n <= setNumber; n++) {
    const size = sizeOf(n);
    earlier.push(...picked);
    picked = [];
    let passages = 0;
    const left: T[][] = [];
    for (const unit of units) {
      const isPassage = unit.length > 1;
      if (picked.length + unit.length > size || (isPassage && passages >= maxPassages)) {
        left.push(unit);
        continue;
      }
      picked.push(...unit);
      if (isPassage) passages++;
    }
    while (picked.length < size && left.length > 0) {
      const unit = left[0]!;
      picked.push(...unit.splice(0, size - picked.length));
      if (unit.length === 0) left.shift();
    }
    units = left;
  }

  return { picked, remaining: [...units.flat(), ...earlier] };
}
