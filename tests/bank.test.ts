import { describe, expect, it } from 'vitest';
import { getPyqWeightage, getSample, isPyq, type BankQuestion } from '../src/site/lib/bank';

describe('bank helpers', () => {
  it('counts only PYQ and not PYQ_INSPIRED as PYQ', () => {
    const pyq = { questionType: 'PYQ' } as BankQuestion;
    const inspired = { questionType: 'PYQ_INSPIRED' } as BankQuestion;
    expect(isPyq(pyq)).toBe(true);
    expect(isPyq(inspired)).toBe(false);
  });

  it('getSample is deterministic and returns no duplicates', () => {
    const a = getSample({ exam: 'ssc-cgl', subject: 'reasoning' }, 10, 'test-seed');
    const b = getSample({ exam: 'ssc-cgl', subject: 'reasoning' }, 10, 'test-seed');
    expect(a.map((q) => q._id)).toEqual(b.map((q) => q._id));
    expect(new Set(a.map((q) => q._id)).size).toBe(a.length);
  });

  it('getPyqWeightage percentages per subject sum to ~100', () => {
    const rows = getPyqWeightage('ssc-cgl');
    const bySub = new Map<string, number>();
    for (const r of rows) {
      bySub.set(r.subject, (bySub.get(r.subject) || 0) + r.percentOfSubject);
    }
    for (const [, sum] of bySub) {
      expect(sum).toBeGreaterThan(98);
      expect(sum).toBeLessThan(102);
    }
  });
});
