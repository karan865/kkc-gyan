import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildSamplePaper,
  examMockPapers,
  primaryMockPaperSlug,
  samplePaperSetId,
} from '../src/site/lib/samplePaper';
import { isExplained } from '../src/site/lib/bank';
import { sscCglConfig } from '../src/data/exams/ssc-cgl';
import { jpscConfig } from '../src/data/exams/jpsc';
import { startMockTest } from '../src/engine/mock';
import { setTestData } from '../src/engine/data';
import { createInMemoryStorageBackend, initStorage, resetStorageForTests } from '../src/engine/storage';
import type { HierarchyData, WebQuestion } from '../src/engine/types';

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

  it('produces the exact same question ids for PDF practice sets and online mock sets', async () => {
    const hierarchy = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), 'public/data/hierarchy.json'), 'utf8'),
    ) as HierarchyData;
    const subjects = ['reasoning', 'general-awareness', 'quantitative-aptitude', 'english'];
    const questionsBySubject: Record<string, WebQuestion[]> = {};
    for (const s of subjects) {
      questionsBySubject[s] = JSON.parse(
        fs.readFileSync(path.resolve(process.cwd(), `public/data/questions/${s}.json`), 'utf8'),
      ) as WebQuestion[];
    }
    resetStorageForTests(createInMemoryStorageBackend());
    await initStorage();
    setTestData(hierarchy, questionsBySubject);

    // Full 100-question Practice Set 1: PDF == online mock set 1
    const onlineFull = await startMockTest({ examId: 'ssc-cgl', paperId: 'tier-1', set: 1 });
    const pdfFull = buildSamplePaper('ssc-cgl', 'tier-1', 'v1', { set: 1 });
    expect(pdfFull.totalQuestions).toBe(100);
    expect(pdfFull.sections.flatMap((s) => s.questions.map((q) => q._id))).toEqual(
      onlineFull.questions.map((q) => q._id),
    );

    // Maths 25-question Practice Set 1 & 2: PDF n == online sectional n and sets don't overlap
    const onlineMaths1 = await startMockTest({
      examId: 'ssc-cgl',
      paperId: 'tier-1',
      section: 'quantitative-aptitude',
      set: 1,
    });
    const pdfMaths1 = buildSamplePaper('ssc-cgl', 'tier-1', 'v1', {
      set: 1,
      section: 'quantitative-aptitude',
    });
    const pdfMaths2 = buildSamplePaper('ssc-cgl', 'tier-1', 'v1', {
      set: 2,
      section: 'quantitative-aptitude',
    });
    const m1Ids = pdfMaths1.sections.flatMap((s) => s.questions.map((q) => q._id));
    const m2Ids = pdfMaths2.sections.flatMap((s) => s.questions.map((q) => q._id));
    expect(m1Ids).toEqual(onlineMaths1.questions.map((q) => q._id));
    expect(m2Ids.filter((id) => m1Ids.includes(id))).toEqual([]);
  });
});