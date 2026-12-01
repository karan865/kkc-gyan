import type { ExamConfig, ExamPageKey, FactGroup } from '../../data/exams/types';

export const THRESHOLDS = {
  subjectMinQuestions: 30,
  topicMinQuestions: 30,
  topicMinExplained: 10,
  explanationMinChars: 60,
  pyqYearSubjectMin: 20,
  hindiMinQuestions: 20,
  minMainWords: 250,
} as const;

export interface IndexDecision {
  index: boolean;
  reasons: string[];
}

export const decide = (checks: [boolean, string][]): IndexDecision => {
  const reasons = checks.filter(([ok]) => !ok).map(([, label]) => label);
  return {
    index: reasons.length === 0,
    reasons,
  };
};

const REQUIRED: Partial<Record<ExamPageKey, (e: ExamConfig) => FactGroup | undefined>> = {
  syllabus: (e) => e.syllabus,
  'exam-pattern': (e) => e.pattern,
  eligibility: (e) => e.eligibility,
  'cut-off': (e) => e.cutoffs,
  salary: (e) => (e.posts?.verified && e.salary?.verified ? e.posts : e.posts?.verified ? e.salary : e.posts),
  'how-to-apply': (e) => e.howToApply,
  notification: (e) => e.cycle,
  'admit-card': (e) => e.cycle,
  'answer-key': (e) => e.cycle,
  result: (e) => e.cycle,
};

export function examPageDecision(
  exam: ExamConfig,
  page: ExamPageKey,
  extra: [boolean, string][] = [],
): IndexDecision {
  const checks: [boolean, string][] = [
    [exam.status === 'live', 'exam status is not live'],
  ];

  const req = REQUIRED[page];
  if (req) {
    const fg = req(exam);
    checks.push([Boolean(fg && fg.verified), `facts not verified: ${page}`]);
  }

  checks.push(...extra);
  return decide(checks);
}
