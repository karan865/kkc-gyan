import { describe, it, expect } from 'vitest';
import { getDailyQuiz, istDateString, getRecentDates } from '../src/site/lib/dailyQuiz';
import { getPracticeSampleIds } from '../src/site/lib/practiceSamples';

describe('dailyQuiz', () => {
  it('returns the same 10 questions deterministically for a given date', () => {
    const a = getDailyQuiz('ssc-cgl', '2026-12-01');
    const b = getDailyQuiz('ssc-cgl', '2026-12-01');
    expect(a.questions.length).toBe(10);
    expect(a.questions.map((q) => q._id)).toEqual(b.questions.map((q) => q._id));
  });

  it('does not overlap between consecutive days', () => {
    const d1 = getDailyQuiz('ssc-cgl', '2026-12-01');
    const d2 = getDailyQuiz('ssc-cgl', '2026-12-02');
    const ids1 = new Set(d1.questions.map((q) => q._id));
    const overlap = d2.questions.filter((q) => ids1.has(q._id));
    expect(overlap.length).toBe(0);
  });

  it('handles IST date boundary (23:59 IST vs 00:01 IST)', () => {
    // 2026-12-01 18:29 UTC = 23:59 IST on 2026-12-01
    expect(istDateString(new Date('2026-12-01T18:29:00Z'))).toBe('2026-12-01');
    // 2026-12-01 18:31 UTC = 00:01 IST on 2026-12-02
    expect(istDateString(new Date('2026-12-01T18:31:00Z'))).toBe('2026-12-02');
  });

  it('excludes questions already shown as samples on practice subject pages (G6)', () => {
    const sampleIds = getPracticeSampleIds('ssc-cgl');
    expect(sampleIds.size).toBeGreaterThanOrEqual(30);
    const quiz = getDailyQuiz('ssc-cgl', '2026-12-04');
    expect(quiz.questions.length).toBe(10);
    expect(quiz.questions.filter((q) => sampleIds.has(q._id))).toEqual([]);
  });

  it('returns recent archive dates newest first', () => {
    const recent = getRecentDates(3, '2026-12-01');
    expect(recent).toEqual(['2026-11-30', '2026-11-29', '2026-11-28']);
  });
});
