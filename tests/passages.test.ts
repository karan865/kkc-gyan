import { describe, expect, it } from 'vitest';
import { keepPassagesTogether, pickWholePassageSet } from '../src/engine/passages';
import { pickMockSet } from '../src/engine/mockSets';

const single = (n: number) => ({ _id: `s${n}` });
const blank = (p: string, n: number) => ({
  _id: `${p}-${n}`,
  passageId: p,
  questionText: `Select the most appropriate option to fill in blank number (${n}).`,
});

describe('passage questions stay together', () => {
  it('groups one passage and asks its blanks in order', () => {
    const mixed = [blank('p1', 3), single(1), blank('p2', 2), blank('p1', 1), blank('p2', 1), blank('p1', 2)];
    expect(keepPassagesTogether(mixed).map((q) => q._id)).toEqual(['p1-1', 'p1-2', 'p1-3', 's1', 'p2-1', 'p2-2']);
  });

  it('is a plain slice when there are no shared passages', () => {
    const pool = Array.from({ length: 60 }, (_, i) => single(i));
    expect(pickWholePassageSet(pool, 2, 25).picked).toEqual(pool.slice(25, 50));
    expect(pickWholePassageSet(pool, 2, 25).remaining).toEqual([...pool.slice(50), ...pool.slice(0, 25)]);
  });

  it('cuts full, non-overlapping sets with whole passages and at most one passage each', () => {
    const pool = [
      ...['a', 'b', 'c'].flatMap((p) => [1, 2, 3, 4, 5].map((n) => blank(p, n))),
      ...Array.from({ length: 85 }, (_, i) => single(i)),
    ];
    const seen = new Set<string>();
    for (let set = 1; set <= 4; set++) {
      const { picked } = pickWholePassageSet(pool, set, 25);
      expect(picked).toHaveLength(25);
      for (const q of picked) {
        expect(seen.has(q._id)).toBe(false);
        seen.add(q._id);
      }
      const passageQs = picked.filter((q) => 'passageId' in q);
      expect([0, 5]).toContain(passageQs.length);
    }
    expect(seen.size).toBe(100);
  });

  it('still fills a set when only passages are left', () => {
    const pool = ['a', 'b', 'c', 'd'].flatMap((p) => [1, 2, 3, 4].map((n) => blank(p, n)));
    const one = pickWholePassageSet(pool, 1, 10).picked;
    expect(one).toHaveLength(10);
    expect(pickWholePassageSet(pool, 2, 10).picked).toHaveLength(6);
  });
});

describe('mock sets follow the real paper mix', () => {
  const pool = [
    ...Array.from({ length: 300 }, (_, i) => ({ _id: `o${i}`, topicId: 'analogy' })),
    ...Array.from({ length: 50 }, (_, i) => ({ _id: `f${i}`, topicId: 'non_verbal', passageId: `f${i}` })),
    ...Array.from({ length: 50 }, (_, i) => ({ _id: `m${i}`, topicId: 'reasoning_mixed' })),
  ];

  it('puts 5 figure and 5 exam-format questions in each of 10 non-overlapping sets', () => {
    const seen = new Set<string>();
    for (let set = 1; set <= 10; set++) {
      const { picked, remaining } = pickMockSet(pool, set, 25);
      expect(picked).toHaveLength(25);
      expect(picked.length + remaining.length).toBe(pool.length);
      expect(picked.filter((q) => q.topicId === 'non_verbal')).toHaveLength(5);
      expect(picked.filter((q) => q.topicId === 'reasoning_mixed')).toHaveLength(5);
      picked.forEach((q, i) => expect(q.topicId === 'non_verbal' && picked[i + 1]?.topicId === 'non_verbal').toBe(false));
      for (const q of picked) seen.add(q._id);
    }
    expect(seen.size).toBe(250);
  });

  it('still fills non-overlapping sets when the exam-format questions run out', () => {
    const sets = [11, 12].map((n) => pickMockSet(pool, n, 25).picked);
    expect(sets.map((s) => s.length)).toEqual([25, 25]);
    const before = Array.from({ length: 10 }, (_, i) => pickMockSet(pool, i + 1, 25).picked).flat();
    expect(new Set([...before, ...sets.flat()].map((q) => q._id)).size).toBe(300);
  });

  it('puts one whole chart in every maths set', () => {
    const maths = [
      ...Array.from({ length: 300 }, (_, i) => ({ _id: `o${i}`, topicId: 'algebra' })),
      ...Array.from({ length: 50 }, (_, i) => ({ _id: `d${i}`, topicId: 'data_interpretation', passageId: `c${i % 10}` })),
      ...Array.from({ length: 100 }, (_, i) => ({ _id: `w${i}`, topicId: 'quant_mixed' })),
    ];
    for (let set = 1; set <= 10; set++) {
      const { picked } = pickMockSet(maths, set, 25);
      const at = picked.flatMap((q, i) => (q.topicId === 'data_interpretation' ? [i] : []));
      expect(picked).toHaveLength(25);
      expect(at).toHaveLength(5);
      expect(at[4]! - at[0]!).toBe(4);
      expect(new Set(at.map((i) => (picked[i] as { passageId?: string }).passageId)).size).toBe(1);
      expect(picked.filter((q) => q.topicId === 'quant_mixed')).toHaveLength(10);
    }
  });

  it('leaves other pools as they were', () => {
    const plain = Array.from({ length: 60 }, (_, i) => ({ _id: `s${i}`, topicId: 'polity' }));
    expect(pickMockSet(plain, 2, 25)).toEqual(pickWholePassageSet(plain, 2, 25));
  });
});
