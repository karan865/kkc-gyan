import { describe, expect, it } from 'vitest';
import { examPageDecision } from '../src/site/seo/indexing';
import { sscCglConfig } from '../src/data/exams/ssc-cgl';

describe('examPageDecision', () => {
  it('returns noindex when required fact group is unverified', () => {
    const d = examPageDecision(sscCglConfig, 'syllabus');
    expect(d.index).toBe(false);
    expect(d.reasons.some((r) => r.includes('facts not verified'))).toBe(true);
  });

  it('returns noindex when exam status is coming-soon', () => {
    const comingSoon = { ...sscCglConfig, status: 'coming-soon' as const };
    const d = examPageDecision(comingSoon, 'hub');
    expect(d.index).toBe(false);
    expect(d.reasons).toContain('exam status is not live');
  });

  it('returns index true when live and no unverified required group', () => {
    const d = examPageDecision(sscCglConfig, 'hub', [[true, 'word count ok']]);
    expect(d.index).toBe(true);
    expect(d.reasons).toEqual([]);
  });
});
