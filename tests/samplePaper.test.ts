import { describe, expect, it } from 'vitest';
import {
  buildSamplePaper,
  examMockPapers,
  primaryMockPaperSlug,
  samplePaperSetId,
} from '../src/site/lib/samplePaper';
import { isExplained } from '../src/site/lib/bank';
import { sscCglConfig } from '../src/data/exams/ssc-cgl';
import { jpscConfig } from '../src/data/exams/jpsc';

describe('sample paper generator', () => {
  it('builds SSC CGL Tier 1 from the blueprint quotas with explained questions only', () => {
    const paper = buildSamplePaper('ssc-cgl', 'tier-1');
    expect(paper.sections.length).toBe(4);
    expect(paper.totalQuestions).toBeGreaterThan(0);
    expect(paper.totalQuestions).toBeLessThanOrEqual(100);
    // Every section respects (at most) the 25-question quota.
    for (const section of paper.sections) {
      expect(section.questions.length).toBeLessThanOrEqual(25);
      for (const q of section.questions) {
        expect(isExplained(q)).toBe(true);
      }
    }
    const ids = paper.sections.flatMap((s) => s.questions.map((q) => q._id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('is deterministic for a given seed version', () => {
    const a = buildSamplePaper('ssc-cgl', 'tier-1');
    const b = buildSamplePaper('ssc-cgl', 'tier-1');
    const idsA = a.sections.flatMap((s) => s.questions.map((q) => q._id));
    const idsB = b.sections.flatMap((s) => s.questions.map((q) => q._id));
    expect(idsA).toEqual(idsB);
  });

  it('refreshes content when the seed version changes', () => {
    const v1 = buildSamplePaper('ssc-cgl', 'tier-1', 'v1');
    const v2 = buildSamplePaper('ssc-cgl', 'tier-1', 'v2');
    expect(v1.seed).not.toBe(v2.seed);
    const ids1 = v1.sections.flatMap((s) => s.questions.map((q) => q._id));
    const ids2 = v2.sections.flatMap((s) => s.questions.map((q) => q._id));
    expect(ids1).not.toEqual(ids2);
  });

  it('builds JPSC Paper 1 and Paper 2 (Paper 2 may have empty sections)', () => {
    const p1 = buildSamplePaper('jpsc', 'paper-1');
    const p2 = buildSamplePaper('jpsc', 'paper-2');
    expect(p1.totalQuestions).toBeGreaterThan(0);
    expect(p1.sections.length).toBeGreaterThan(0);
    expect(p2.sections.length).toBeGreaterThan(0);
    expect(p2.totalQuestions).toBeGreaterThanOrEqual(0);
  });

  it('exposes mock papers and a stable set id', () => {
    expect(examMockPapers(sscCglConfig).map((p) => p.slug)).toEqual(['tier-1']);
    expect(primaryMockPaperSlug(sscCglConfig)).toBe('tier-1');
    expect(examMockPapers(jpscConfig).map((p) => p.slug)).toEqual(['paper-1', 'paper-2']);
    expect(primaryMockPaperSlug(jpscConfig)).toBe('paper-1');
    expect(samplePaperSetId('ssc-cgl', 'tier-1')).toBe('paper-ssc-cgl-tier-1-sample');
  });
});