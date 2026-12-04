import type { ExamConfig } from './types';

export const sscCglConfig: ExamConfig = {
  slug: 'ssc-cgl',
  hierarchyExamId: 'ssc-cgl',
  status: 'live',
  body: {
    slug: 'ssc',
    name: 'Staff Selection Commission (SSC)',
    officialUrl: 'https://ssc.gov.in',
  },
  name: 'SSC CGL',
  fullName: 'SSC Combined Graduate Level Examination',
  level: 'Graduate level',
  cycleYear: 2026,
  summary:
    'The SSC Combined Graduate Level (CGL) examination recruits graduates for Group B and Group C posts across central government ministries and departments. Explore Tier I and Tier II subject practice and timed CBT mock interfaces.',

  pattern: {
    verified: false,
    stages: [
      {
        slug: 'tier-1',
        name: 'Tier I (Objective CBT)',
        papers: [
          {
            slug: 'tier-1',
            name: 'Tier 1 - Objective',
            mode: 'CBT',
            questions: 100,
            marks: 200,
            durationMinutes: 60,
            negativeMarks: 0.5,
            mockBlueprint: 'ssc-tier-1',
            sections: [
              { name: 'General Intelligence & Reasoning', subjectSlug: 'reasoning', questions: 25, marks: 50, minutes: 15 },
              { name: 'General Awareness', subjectSlug: 'general-awareness', questions: 25, marks: 50, minutes: 15 },
              { name: 'Quantitative Aptitude', subjectSlug: 'quantitative-aptitude', questions: 25, marks: 50, minutes: 15 },
              { name: 'English Comprehension', subjectSlug: 'english', questions: 25, marks: 50, minutes: 15 },
            ],
          },
        ],
      },
      {
        slug: 'tier-2',
        name: 'Tier II (Mains CBT)',
        papers: [
          {
            slug: 'tier-2-paper-1',
            name: 'Tier 2 - Paper I (Mains)',
            mode: 'CBT',
          },
        ],
      },
    ],
    selectionProcess: ['Tier I (CBT)', 'Tier II (CBT + DEST)'],
  },

  syllabus: {
    verified: false,
    items: [
      {
        stageSlug: 'tier-1',
        paperSlug: 'tier-1',
        subject: 'Quantitative Aptitude',
        subjectSlug: 'quantitative-aptitude',
        topics: [
          { name: 'Percentage', topicSlug: 'percentage' },
          { name: 'Profit & Loss', topicSlug: 'profit_loss' },
        ],
      },
      {
        stageSlug: 'tier-1',
        paperSlug: 'tier-1',
        subject: 'General Intelligence & Reasoning',
        subjectSlug: 'reasoning',
        topics: [],
      },
      {
        stageSlug: 'tier-1',
        paperSlug: 'tier-1',
        subject: 'English Comprehension',
        subjectSlug: 'english',
        topics: [],
      },
      {
        stageSlug: 'tier-1',
        paperSlug: 'tier-1',
        subject: 'General Awareness',
        subjectSlug: 'general-awareness',
        topics: [],
      },
    ],
  },

  eligibility: { verified: false },
  posts: { verified: false, rows: [] },
  cutoffs: { verified: false, rows: [] },
  cycle: { verified: false, label: 'SSC CGL 2026' },
  howToApply: { verified: false, steps: [] },
  related: ['jpsc'],
  hubMeta: {
    title: 'SSC CGL 2026: Full Form, Mock Tests & Practice Questions',
    h1: 'SSC CGL 2026: Free Mock Tests & Practice Questions',
    description:
      'SSC CGL (Staff Selection Commission – Combined Graduate Level) 2026: what the exam is, plus free mock tests and {total} practice questions. No login.',
  },
  pageDates: {
    hub: '2026-12-04',
    syllabus: '2026-12-01',
    'exam-pattern': '2026-12-01',
    eligibility: '2026-12-01',
    'cut-off': '2026-12-01',
    practice: '2026-12-04',
    'previous-year-papers': '2026-12-01',
    'mock-test': '2026-12-04',
  },
};
