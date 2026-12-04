import type { ExamConfig } from './types';

export const jpscConfig: ExamConfig = {
  slug: 'jpsc',
  hierarchyExamId: 'jpsc',
  status: 'live',
  body: {
    slug: 'jpsc',
    name: 'Jharkhand Public Service Commission (JPSC)',
    officialUrl: 'https://jpsc.gov.in',
  },
  name: 'JPSC',
  fullName: 'JPSC Combined Civil Services Examination',
  level: 'Graduate level (State Civil Services)',
  cycleYear: 2026,
  summary:
    'The JPSC Combined Civil Services examination selects officers for state administrative, police, finance, and allied services in Jharkhand. Explore Prelims Paper I (General Studies), Paper II (Jharkhand Special), and timed mock practice.',

  pattern: {
    verified: false,
    stages: [
      {
        slug: 'prelims',
        name: 'Preliminary Examination (Objective)',
        papers: [
          {
            slug: 'paper-1',
            name: 'Paper I - General Studies',
            mode: 'OMR',
            questions: 100,
            marks: 200,
            durationMinutes: 120,
            negativeMarks: 0,
            mockBlueprint: 'jpsc-paper-1',
          },
          {
            slug: 'paper-2',
            name: 'Paper II - Jharkhand Special',
            mode: 'OMR',
            questions: 100,
            marks: 200,
            durationMinutes: 120,
            negativeMarks: 0,
            mockBlueprint: 'jpsc-paper-2',
          },
        ],
      },
      {
        slug: 'mains',
        name: 'Mains Examination (Descriptive)',
        papers: [
          { slug: 'mains-paper-1', name: 'Paper I (General Hindi & General English)', mode: 'Descriptive', qualifyingOnly: true },
          { slug: 'mains-paper-2', name: 'Paper II (Language & Literature)', mode: 'Descriptive' },
          { slug: 'mains-paper-5', name: 'Paper V (Indian Economy, Globalization & Sustainable Dev)', mode: 'Descriptive' },
          { slug: 'mains-paper-6', name: 'Paper VI (General Science, Environment & Technology)', mode: 'Descriptive' },
        ],
      },
    ],
    selectionProcess: ['Preliminary Examination', 'Mains Examination', 'Interview / Personality Test'],
  },

  syllabus: {
    verified: false,
    items: [
      {
        stageSlug: 'prelims',
        paperSlug: 'paper-1',
        subject: 'History of India',
        subjectSlug: 'prelims-gs1-history',
        topics: [],
      },
      {
        stageSlug: 'prelims',
        paperSlug: 'paper-1',
        subject: 'Geography of India',
        subjectSlug: 'prelims-gs1-geography',
        topics: [],
      },
      {
        stageSlug: 'prelims',
        paperSlug: 'paper-1',
        subject: 'Indian Polity & Governance',
        subjectSlug: 'prelims-gs1-polity',
        topics: [],
      },
      {
        stageSlug: 'prelims',
        paperSlug: 'paper-2',
        subject: 'History of Jharkhand',
        subjectSlug: 'prelims-gs2-history',
        topics: [],
      },
    ],
  },

  eligibility: { verified: false },
  posts: { verified: false, rows: [] },
  cutoffs: { verified: false, rows: [] },
  cycle: { verified: false, label: 'JPSC Combined Civil Services' },
  howToApply: { verified: false, steps: [] },
  related: ['ssc-cgl'],
  hubMeta: {
    title: 'JPSC Full Form, Exam & Free Mock Tests (Hindi + English)',
    h1: 'JPSC (Jharkhand Public Service Commission): Free Mock Tests & Practice',
    description:
      'JPSC full form: Jharkhand Public Service Commission. Free JPSC prelims mocks and {total} practice questions ({hindi} in Hindi + English). No login.',
  },
  pageDates: {
    hub: '2026-12-04',
    syllabus: '2026-12-01',
    'exam-pattern': '2026-12-01',
    eligibility: '2026-12-01',
    'cut-off': '2026-12-01',
    practice: '2026-12-04',
    'previous-year-papers': '2026-12-01',
    'mock-test': '2026-12-01',
  },
};
