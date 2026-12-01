import { describe, it, expect } from 'vitest';
import { getPaperConfig } from '../src/site/lib/paperConfig';
import { sscCglConfig } from '../src/data/exams/ssc-cgl';
import { jpscConfig } from '../src/data/exams/jpsc';

describe('getPaperConfig matches ExamConfig', () => {
  it('SSC CGL Tier-I matches sscCglConfig.pattern', () => {
    const pc = getPaperConfig('ssc-cgl', 'tier-1');
    const tier1 = sscCglConfig.pattern.stages[0].papers[0];
    expect(pc.totalQuestions).toBe(tier1.questions);
    expect(pc.wrongMarks).toBe(tier1.negativeMarks ?? 0);
    expect(pc.hasNegative).toBe((tier1.negativeMarks ?? 0) > 0);
    expect(pc.sections.length).toBe(tier1.sections?.length ?? 0);
  });

  it('JPSC Prelims Paper 1 & 2 match jpscConfig.pattern', () => {
    const p1 = getPaperConfig('jpsc', 'paper-1');
    const p2 = getPaperConfig('jpsc', 'paper-2');
    const j1 = jpscConfig.pattern.stages[0].papers[0];
    const j2 = jpscConfig.pattern.stages[0].papers[1];

    expect(p1.totalQuestions).toBe(j1.questions);
    expect(p1.wrongMarks).toBe(j1.negativeMarks ?? 0);
    expect(p1.hasNegative).toBe((j1.negativeMarks ?? 0) > 0);

    expect(p2.totalQuestions).toBe(j2.questions);
    expect(p2.wrongMarks).toBe(j2.negativeMarks ?? 0);
    expect(p2.hasNegative).toBe((j2.negativeMarks ?? 0) > 0);
  });
});
