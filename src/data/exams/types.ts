export interface SourceRef {
  label: string;
  url?: string;
  checkedOn: string; // ISO date
}

export interface FactGroup {
  verified: boolean;
  source?: SourceRef;
}

export type ExamPageKey =
  | 'hub'
  | 'syllabus'
  | 'exam-pattern'
  | 'eligibility'
  | 'cut-off'
  | 'salary'
  | 'how-to-apply'
  | 'preparation'
  | 'books'
  | 'mock-test'
  | 'previous-year-papers'
  | 'practice'
  | 'daily-quiz'
  | 'notification'
  | 'admit-card'
  | 'answer-key'
  | 'result';

export interface PaperSection {
  name: string;
  nameHi?: string;
  subjectSlug?: string;
  questions: number;
  marks: number;
  minutes?: number;
}

export interface ExamPaper {
  slug: string;
  name: string;
  nameHi?: string;
  mode: 'CBT' | 'OMR' | 'Descriptive' | 'Skill test';
  questions?: number;
  marks?: number;
  durationMinutes?: number;
  negativeMarks?: number;
  qualifyingOnly?: boolean;
  sections?: PaperSection[];
  mockBlueprint?: 'ssc-tier-1' | 'jpsc-paper-1' | 'jpsc-paper-2';
}

export interface ExamStage {
  slug: string;
  name: string;
  nameHi?: string;
  papers: ExamPaper[];
}

export interface SyllabusTopicItem {
  name: string;
  nameHi?: string;
  topicSlug?: string;
  officialQuestions?: number;
  officialMarks?: number;
  isSharedPool?: boolean;
  chapters?: string[];
}

export interface SyllabusSubjectGroup {
  stageSlug: string;
  paperSlug: string;
  sectionCode?: string;
  subject: string;
  subjectHi?: string;
  subjectSlug?: string;
  officialQuestions?: number;
  officialMarks?: number;
  isSharedPool?: boolean;
  highPriority?: boolean;
  note?: string;
  noteHi?: string;
  topics: SyllabusTopicItem[];
}

export interface ExamStageOverviewRow {
  stage: string;
  paper: string;
  subjects: string;
  mode: string;
  questions?: number;
  marks: number;
  duration: string;
  role: string;
  isMerit?: boolean;
}

export interface ExamConfig {
  slug: string;
  hierarchyExamId: string;
  status: 'live' | 'coming-soon';
  body: {
    slug: string;
    name: string;
    nameHi?: string;
    officialUrl: string;
  };
  name: string;
  fullName: string;
  nameHi?: string;
  fullNameHi?: string;
  level: string;
  cycleYear: number;
  summary: string;
  summaryHi?: string;

  pattern: FactGroup & {
    stages: ExamStage[];
    selectionProcess: string[];
    notes?: string[];
  };
  syllabus: FactGroup & {
    items: SyllabusSubjectGroup[];
  };
  examStagesOverview?: {
    rows: ExamStageOverviewRow[];
    prelimsSummary: string;
    meritSummary: string;
    highPriorityNotes?: string[];
  };
  eligibility?: FactGroup & {
    ageCutoffDate?: string;
    ageGroups?: { label: string; minAge: number; maxAge: number; posts?: string[] }[];
    relaxations?: { category: string; years: number; note?: string }[];
    qualification?: { posts: string; text: string }[];
    attempts?: string;
    nationality?: string;
    physical?: {
      title: string;
      rows: { label: string; male?: string; female?: string; note?: string }[];
    }[];
    medical?: string[];
  };
  posts?: FactGroup & {
    rows: {
      post: string;
      department: string;
      group?: string;
      payLevel?: number;
      uniform?: boolean;
      ageGroupLabel?: string;
    }[];
  };
  salary?: FactGroup & {
    daPercent: number;
    daAsOf: string;
    hra: { city: 'X' | 'Y' | 'Z'; percent: number }[];
    payLevels: { level: number; basic: number }[];
  };
  cutoffs?: FactGroup & {
    rows: {
      year: number;
      stage: string;
      category: string;
      marks: number;
      outOf: number;
    }[];
  };
  cycle?: FactGroup & {
    label: string;
    notificationDate?: string;
    applyStart?: string;
    applyEnd?: string;
    examWindows?: { stage: string; from?: string; to?: string; tentative?: boolean }[];
    vacancies?: number;
    updates?: {
      type?: 'notification' | 'apply' | 'admit-card' | 'city-slip' | 'answer-key' | 'result' | 'calendar' | 'other';
      date: string;
      title: string;
      url?: string;
      stage?: string;
      region?: string;
    }[];
  };
  howToApply?: FactGroup & {
    steps: string[];
    fees?: { category: string; amount: number }[];
    documents?: string[];
  };
  faqs?: { q: string; a: string; qHi?: string; aHi?: string }[];
  hubMeta?: {
    title?: string;
    h1?: string;
    description?: string;
  };
  toolPresets?: { photo?: string; typing?: string[] };
  related?: string[];
  pageDates?: Partial<Record<ExamPageKey, string>>;
}
