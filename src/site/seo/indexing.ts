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
