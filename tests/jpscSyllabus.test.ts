import fs from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'vitest';
import {
  JPSC_JHARKHAND_WEIGHTAGE_SUMMARY,
  JPSC_SYLLABUS_PAPERS,
  getJpscSubjectSyllabus,
  getJpscTopicSyllabus,
  getPaperTotals,
} from '../src/data/jpscSyllabus';
import { JpscSyllabusExplorer } from '../src/site/components/JpscSyllabusExplorer';

interface HierarchyJson {
  subjects: Array<{ slug: string; examId: { slug: string } }>;
  topics: Array<{ slug: string; subjectId: string }>;
}

const hierarchyPath = path.resolve(process.cwd(), 'public/data/hierarchy.json');
const hierarchy = JSON.parse(fs.readFileSync(hierarchyPath, 'utf8')) as HierarchyJson;

describe('JPSC syllabus dataset integrity', () => {
  it('GS Paper I has 8 sections summing to 100 Qs, 200 Marks, and 100% weightage', () => {
    const gs1 = JPSC_SYLLABUS_PAPERS.gs1;
    expect(gs1.sections).toHaveLength(8);
    expect(gs1.totalSections).toBe(8);

    const totals = getPaperTotals(gs1);
    expect(totals.sectionQuestions).toBe(100);
    expect(totals.sectionMarks).toBe(200);
    expect(totals.unitQuestions).toBe(100);
    expect(totals.unitMarks).toBe(200);

    const percentSum = gs1.sections.reduce((acc, s) => acc + s.percentShare, 0);
    expect(percentSum).toBe(100);
  });

  it('GS Paper II has 16 sections summing to 100 Qs, 200 Marks, and 100% weightage', () => {
    const gs2 = JPSC_SYLLABUS_PAPERS.gs2;
    expect(gs2.sections).toHaveLength(16);
    expect(gs2.totalSections).toBe(16);

    const totals = getPaperTotals(gs2);
    expect(totals.sectionQuestions).toBe(100);
    expect(totals.sectionMarks).toBe(200);
    expect(totals.unitQuestions).toBe(100);
    expect(totals.unitMarks).toBe(200);

    const percentSum = gs2.sections.reduce((acc, s) => acc + s.percentShare, 0);
    expect(percentSum).toBe(100);
  });

  it('maintains internal section-to-unit parity, +2 marks scale, and Jharkhand weightage math', () => {
    for (const paper of [JPSC_SYLLABUS_PAPERS.gs1, JPSC_SYLLABUS_PAPERS.gs2]) {
      const seenCodes = new Set<string>();
      for (const section of paper.sections) {
        expect(seenCodes.has(section.sectionCode)).toBe(false);
        seenCodes.add(section.sectionCode);

        expect(section.marks).toBe(section.questions * 2);
        expect(section.units.length).toBeGreaterThan(0);

        const unitQ = section.units.reduce((sum, u) => sum + u.questions, 0);
        const unitM = section.units.reduce((sum, u) => sum + u.marks, 0);
        expect(unitQ).toBe(section.questions);
        expect(unitM).toBe(section.marks);

        for (const unit of section.units) {
          expect(unit.marks).toBe(unit.questions * 2);
          expect(unit.chapters.length).toBeGreaterThan(0);
        }
      }
    }

    const gs1Jharkhand = JPSC_SYLLABUS_PAPERS.gs1.sections.find(
      (s) => s.subjectSlug === 'prelims-gs1-jharkhand',
    );
    expect(gs1Jharkhand?.questions).toBe(JPSC_JHARKHAND_WEIGHTAGE_SUMMARY.gs1JharkhandQuestions);
    expect(JPSC_JHARKHAND_WEIGHTAGE_SUMMARY.combinedQuestions).toBe(110);
    expect(JPSC_JHARKHAND_WEIGHTAGE_SUMMARY.combinedMarks).toBe(220);
    expect(JPSC_JHARKHAND_WEIGHTAGE_SUMMARY.combinedPercent).toBe(55);
  });

  it('maps every section subjectSlug and unit topicSlug to existing hierarchy.json entries', () => {
    const jpscSubjectSlugs = new Set(
      hierarchy.subjects.filter((s) => s.examId.slug === 'jpsc').map((s) => s.slug),
    );
    const topicBySlug = new Map(hierarchy.topics.map((t) => [t.slug, t]));

    for (const paper of [JPSC_SYLLABUS_PAPERS.gs1, JPSC_SYLLABUS_PAPERS.gs2]) {
      for (const section of paper.sections) {
        expect(jpscSubjectSlugs.has(section.subjectSlug)).toBe(true);
        for (const unit of section.units) {
          const topic = topicBySlug.get(unit.topicSlug);
          expect(topic, `Missing topicSlug ${unit.topicSlug}`).toBeDefined();
          expect(topic?.subjectId).toBe(section.subjectSlug);
        }
      }
    }
  });
});

import { jpscConfig } from '../src/data/exams/jpsc';
import { sscCglConfig } from '../src/data/exams/ssc-cgl';
import { examPagesFor } from '../src/site/lib/examPages';

const stripTags = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

describe('JpscSyllabusExplorer SSR rendering', () => {
  it('renders GS Paper I explorer structure, KPI cards, and default Section A inspector', () => {
    const rawHtml = renderToStaticMarkup(
      createElement(JpscSyllabusExplorer, {
        initialPaper: 'gs1',
        subjectQuestionCounts: { 'prelims-gs1-history': 500 },
      }),
    );
    expect(rawHtml).not.toMatch(/\bplaceholder\b/i);
    const text = stripTags(rawHtml);
    expect(text).toContain('Interactive Weightage & Syllabus Explorer');
    expect(text).toContain('+2 Marks / Q • No Negative Marking • 2 Hrs / Paper');
    expect(text).toContain('GS Paper I (General)');
    expect(text).toContain('GS Paper II (Jharkhand)');
    expect(text).toContain('History of India');
    expect(text).toContain('Ancient India');
    expect(text).toContain('110 Qs · 220 Marks — 55%');
    expect(text).toContain('Subject Practice · Section A');
    expect(text).toContain('Full Subject (All 3 Topics)');
    expect(text).toContain('Practice Setup');
    expect(text).toContain('Set 1');
    expect(text).toContain('Start Set 1');
    expect(text).toContain('All Sets & Scores');
    expect(text).toContain('View Details');
    expect(rawHtml).toContain('href="/app/topics/?examSlug=jpsc&amp;subjectId=prelims-gs1-history');
    expect(rawHtml).toContain('href="/app/topics/?examSlug=jpsc&amp;subjectId=prelims-gs1-polity');
  });

  it('renders GS Paper II explorer with all 16 sections and default Bhumi Sambandhi Kanoon (CNT/SPT) inspector', () => {
    const rawHtml = renderToStaticMarkup(createElement(JpscSyllabusExplorer, { initialPaper: 'gs2' }));
    expect(rawHtml).toContain('href="/app/topics/?examSlug=jpsc&amp;subjectId=prelims-gs2-land-laws');
    const text = stripTags(rawHtml);
    expect(text).toContain('Jharkhand ka Itihas');
    expect(text).toContain('Bhumi Sambandhi Kanoon');
    expect(text).toContain('Bhumi Kanoon — 24 M (12%)');
    expect(text).toContain('Vividh Tathya & Current Affairs');
    expect(text).toContain('CNT Act, 1908');
    expect(text).toContain('SPT Act, 1949');
    expect(text).toContain('Subject Practice · Section H');
  });

  it('keeps JPSC examStagesOverview merit math consistent with Prelims (400), Mains (950), and Interview (100)', () => {
    const rows = jpscConfig.examStagesOverview?.rows ?? [];
    expect(rows).toHaveLength(9);
    const prelimsMarks = rows
      .filter((r) => r.stage === 'Stage 1: Prelims')
      .reduce((sum, r) => sum + Number(r.marks), 0);
    const meritMainsMarks = rows
      .filter((r) => r.stage === 'Stage 2: Mains' && r.isMerit)
      .reduce((sum, r) => sum + Number(r.marks), 0);
    const interviewMarks = rows
      .filter((r) => r.stage === 'Stage 3: Interview' && r.isMerit)
      .reduce((sum, r) => sum + Number(r.marks), 0);

    expect(prelimsMarks).toBe(400);
    expect(meritMainsMarks).toBe(950);
    expect(interviewMarks).toBe(100);
    expect(meritMainsMarks + interviewMarks).toBe(1050);
  });

  it('orders Practice before Overview (hub) in subnav for both JPSC and SSC CGL', () => {
    const jpscItems = examPagesFor(jpscConfig);
    expect(jpscItems.map((i) => i.key)).toEqual(['practice', 'hub', 'mock-test', 'daily-quiz']);
    expect(jpscItems[0].href).toBe('/jpsc/practice/');
    expect(jpscItems[1].href).toBe('/jpsc/');

    const sscItems = examPagesFor(sscCglConfig);
    expect(sscItems.map((i) => i.key)).toEqual(['practice', 'hub', 'mock-test', 'daily-quiz']);
    expect(sscItems[0].href).toBe('/ssc-cgl/practice/');
    expect(sscItems[1].href).toBe('/ssc-cgl/');
  });

  it('resolves unified JPSC subject & topic syllabus lookups including Jharkhand GS-I and all 8 Misc topics', () => {
    const jhkSub = getJpscSubjectSyllabus('prelims-gs1-jharkhand');
    expect(jhkSub?.paper.shortName).toBe('GS Paper I');
    expect(jhkSub?.section.sectionCode).toBe('F');
    expect(jhkSub?.section.questions).toBe(10);
    expect(jhkSub?.section.marks).toBe(20);

    const jhkTopic = getJpscTopicSyllabus('prelims-gs1-jh-gk');
    expect(jhkTopic?.title).toBe('General Awareness: History, Society, Culture & Heritage');
    expect(jhkTopic?.questions).toBe(10);
    expect(jhkTopic?.marks).toBe(20);
    expect(jhkTopic?.poolType).toBe('Shared Pool');
    expect(jhkTopic?.chapters.length).toBeGreaterThanOrEqual(8);

    const miscSlugs = [
      'prelims-gs1-misc-hr',
      'prelims-gs1-misc-env',
      'prelims-gs1-misc-urban',
      'prelims-gs1-misc-sports',
      'prelims-gs1-misc-disaster',
      'prelims-gs1-misc-pov',
      'prelims-gs1-misc-awards',
      'prelims-gs1-misc-un',
    ];
    for (const slug of miscSlugs) {
      const misc = getJpscTopicSyllabus(slug);
      expect(misc, `Missing misc lookup for ${slug}`).not.toBeNull();
      expect(misc?.questions).toBe(15);
      expect(misc?.marks).toBe(30);
      expect(misc?.poolType).toBe('Shared Pool');
      expect(misc?.chapters.length).toBeGreaterThan(0);
    }
  });
});
