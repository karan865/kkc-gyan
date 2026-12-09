import fs from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'vitest';
import {
  SSC_CGL_SYLLABUS_BUNDLE,
  SSC_CGL_SYLLABUS_PAPERS,
  getSscCglSubjectSyllabus,
  getSscCglTopicSyllabus,
} from '../src/data/sscCglSyllabus';
import {
  getExamSubjectSyllabus,
  getExamSyllabusBundle,
  getExamTopicSyllabus,
} from '../src/data/examSyllabus';
import { sscCglConfig } from '../src/data/exams/ssc-cgl';
import { SyllabusExplorer } from '../src/site/components/SyllabusExplorer';

interface HierarchyJson {
  subjects: Array<{ slug: string; examId: { slug: string } }>;
  topics: Array<{ slug: string; subjectId: string }>;
}

const hierarchyPath = path.resolve(process.cwd(), 'public/data/hierarchy.json');
const hierarchy = JSON.parse(fs.readFileSync(hierarchyPath, 'utf8')) as HierarchyJson;

const stripTags = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

describe('SSC CGL 2026 syllabus dataset & shared explorer integrity', () => {
  it('Tier 1 has 4 locked sections summing to 100 Qs, 200 Marks, and 100% weightage', () => {
    const t1 = SSC_CGL_SYLLABUS_PAPERS.tier1;
    expect(t1.sections).toHaveLength(4);
    expect(t1.totalSections).toBe(4);

    const secQ = t1.sections.reduce((acc, s) => acc + s.questions, 0);
    const secM = t1.sections.reduce((acc, s) => acc + s.marks, 0);
    const pct = t1.sections.reduce((acc, s) => acc + s.percentShare, 0);
    expect(secQ).toBe(100);
    expect(secM).toBe(200);
    expect(pct).toBe(100);

    for (const sec of t1.sections) {
      expect(sec.lockedMinutes).toBe(15);
      expect(sec.marks).toBe(sec.questions * 2);
      const unitQ = sec.units.reduce((acc, u) => acc + u.questions, 0);
      const unitM = sec.units.reduce((acc, u) => acc + u.marks, 0);
      expect(unitQ).toBe(sec.questions);
      expect(unitM).toBe(sec.marks);
    }
  });

  it('Tier 2 Paper I sums to 150 MCQs, 450 Marks (+3/-1) across 5 locked modules', () => {
    const t2 = SSC_CGL_SYLLABUS_PAPERS.tier2p1;
    expect(t2.sections).toHaveLength(5);
    expect(t2.sections.reduce((acc, s) => acc + s.questions, 0)).toBe(150);
    expect(t2.sections.reduce((acc, s) => acc + s.marks, 0)).toBe(450);
    expect(t2.sections.reduce((acc, s) => acc + s.percentShare, 0)).toBe(100);

    for (const sec of t2.sections) {
      expect(sec.marks).toBe(sec.questions * 3);
      const unitQ = sec.units.reduce((acc, u) => acc + u.questions, 0);
      const unitM = sec.units.reduce((acc, u) => acc + u.marks, 0);
      expect(unitQ).toBe(sec.questions);
      expect(unitM).toBe(sec.marks);
    }
  });

  it('Paper II (Statistics) and Paper III (Finance & Economics) sum to 100 Qs / 200 Marks each', () => {
    const opt = SSC_CGL_SYLLABUS_PAPERS.tier2opt;
    expect(opt.sections).toHaveLength(2);
    for (const sec of opt.sections) {
      expect(sec.questions).toBe(100);
      expect(sec.marks).toBe(200);
      expect(sec.units.reduce((acc, u) => acc + u.questions, 0)).toBe(100);
      expect(sec.units.reduce((acc, u) => acc + u.marks, 0)).toBe(200);
    }
  });

  it('resolves unified examSyllabus lookups for SSC CGL subjects and all core bank topics', () => {
    expect(getExamSyllabusBundle('ssc-cgl')?.examSlug).toBe('ssc-cgl');

    const sscSubjects = hierarchy.subjects.filter((s) => s.examId.slug === 'ssc-cgl');
    for (const sub of sscSubjects) {
      const resolved = getExamSubjectSyllabus('ssc-cgl', sub.slug);
      expect(resolved, `Missing SSC CGL subject lookup for ${sub.slug}`).not.toBeNull();
    }

    const coreBankSubjects = new Set([
      'quantitative-aptitude',
      'reasoning',
      'english',
      'general-awareness',
      'ssc-t2-maths',
    ]);
    for (const t of hierarchy.topics) {
      if (!coreBankSubjects.has(t.subjectId)) continue;
      const resolved = getExamTopicSyllabus('ssc-cgl', t.slug);
      expect(resolved, `Missing SSC CGL topic lookup for ${t.slug}`).not.toBeNull();
      expect(resolved?.chapters.length).toBeGreaterThan(0);
    }

    const geom = getSscCglTopicSyllabus('geometry');
    expect(geom?.questionsRange).toEqual([3, 4]);
    expect(geom?.marksRange).toEqual([6, 8]);
    expect(geom?.poolType).toBe('Shared Pool');
    expect(getSscCglSubjectSyllabus('ssc-t2-computer')?.section.questions).toBe(20);
  });

  it('keeps SSC CGL examStagesOverview merit math consistent (390 general / 590 JSO or AAO)', () => {
    const rows = sscCglConfig.examStagesOverview?.rows ?? [];
    expect(rows).toHaveLength(7);
    const tier1Marks = rows
      .filter((r) => r.stage === 'Stage 1: Tier 1')
      .reduce((sum, r) => sum + Number(r.marks), 0);
    const paper1Merit = rows
      .filter((r) => r.stage === 'Stage 2: Tier 2 Paper I' && r.isMerit)
      .reduce((sum, r) => sum + Number(r.marks), 0);
    expect(tier1Marks).toBe(200);
    expect(paper1Merit).toBe(390);
  });

  it('renders shared SyllabusExplorer cleanly for SSC CGL Tier 1 and Tier 2 Paper I', () => {
    const rawHtml = renderToStaticMarkup(
      createElement(SyllabusExplorer, {
        bundle: SSC_CGL_SYLLABUS_BUNDLE,
        initialPaper: 'tier1',
      }),
    );
    expect(rawHtml).not.toMatch(/\bplaceholder\b/i);
    expect(rawHtml).toContain('href="/app/topics/?examSlug=ssc-cgl&amp;subjectId=reasoning');
    expect(rawHtml).toContain('href="/app/topics/?examSlug=ssc-cgl&amp;subjectId=quantitative-aptitude');

    const text = stripTags(rawHtml);
    expect(text).toContain('Tier 1 (Qualifying)');
    expect(text).toContain('Tier 2 Paper I (Mains)');
    expect(text).toContain('Paper II & III (JSO / AAO)');
    expect(text).toContain('General Intelligence & Reasoning');
    expect(text).toContain('Analogy & Classification');
    expect(text).toContain('Shared Pool · 4–6 Qs · 8–12 Marks');
    expect(text).toContain('View Details');
  });
});
