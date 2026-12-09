type Q = Record<string, string | number | boolean | null | undefined>;

const qs = (q?: Q): string => {
  if (!q) return '';
  const entries = Object.entries(q).filter(
    ([, v]) => v !== undefined && v !== null && v !== '',
  );
  if (entries.length === 0) return '';
  const pairs = entries.map(
    ([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`,
  );
  return `?${pairs.join('&')}`;
};

export const routes = {
  home: () => '/',
  exams: () => '/exams/',
  questions: () => '/questions/',
  questionTopic: (slug: string) => `/questions/${slug}/`,
  questionDetail: (slug: string) => `/q/${slug}/`,
  about: () => '/about/',
  contact: () => '/contact/',
  editorialPolicy: () => '/editorial-policy/',
  privacyPolicy: () => '/privacy-policy/',
  terms: () => '/terms/',
  disclaimer: () => '/disclaimer/',
  examHub: (exam: string) => `/${exam}/`,
  examPage: (exam: string, page: string) => `/${exam}/${page}/`, // used from S06 on
  pyqYear: (exam: string, year: number) => `/${exam}/previous-year-papers/${year}/`,
  pyqYearSubject: (exam: string, year: number, subject: string, page = 1) =>
    `/${exam}/previous-year-papers/${year}/${subject}/${page > 1 ? `${page}/` : ''}`,
  samplePaper: (exam: string, paper?: string) =>
    `/${exam}/mock-test/sample-paper/${paper ? `${paper}/` : ''}`,
  app: {
    dashboard: () => '/app/',
    practice: (q?: {
      examSlug?: string;
      subjectId?: string;
      topicId?: string;
      difficulty?: string;
      count?: number;
      setNum?: number;
      mode?: 'mini-mock';
      chapter?: string;
      studyPlanItemId?: string;
      set?: string;
    }) => `/app/practice/${qs(q)}`,
    topics: (q?: {
      examSlug?: string;
      subjectId?: string;
      subjectName?: string;
      topicId?: string;
      studyPlanItemId?: string;
    }) => `/app/topics/${qs(q)}`,
    difficulty: (q?: Q) => `/app/difficulty/${qs(q)}`,
    result: () => '/app/result/',
    revision: (q?: { initialLimit?: number; studyPlanItemId?: string }) =>
      `/app/revision/${qs(q)}`,
    plan: () => '/app/plan/',
    performance: () => '/app/performance/',
    bookmarks: () => '/app/bookmarks/',
    settings: (hash?: 'data' | 'about') =>
      `/app/settings/${hash ? '#' + hash : ''}`,
    mocks: () => '/app/mocks/',
    mockInstructions: (q: {
      examSlug: string;
      paperSlug: string;
      section?: string;
      demo?: boolean;
      set?: number;
    }) => `/app/mock/instructions/${qs(q)}`,
    mockTest: (q?: { session?: string; set?: number } | Q) => `/app/mock/test/${qs(q)}`,
    mockResult: (session: string) => `/app/mock/result/${qs({ session })}`,
    mockReview: (session: string) => `/app/mock/review/${qs({ session })}`,
  },
} as const;
