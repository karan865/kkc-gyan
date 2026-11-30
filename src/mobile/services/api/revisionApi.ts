import {
  getRevisionSummary as engineGetRevisionSummary,
  startRevisionSession as engineStartRevisionSession,
  submitRevisionAnswer as engineSubmitRevisionAnswer,
  getRevisionStats as engineGetRevisionStats,
} from '../../../engine/revision';
import { recordPracticeAttempt } from '../../../engine/performance';
import type {
  RevisionSummary,
  RevisionStats,
  RevisionStartResponse,
  RevisionAnswerResponse,
} from '../../types/revision';
import type { OptionChoice } from '../../types/question';

export const revisionApi = {
  getRevisionSummary: async (examSlug?: string): Promise<RevisionSummary> => {
    return engineGetRevisionSummary(examSlug);
  },

  startRevisionSession: async (
    limit: number = 10,
    examSlug?: string
  ): Promise<RevisionStartResponse> => {
    return engineStartRevisionSession(limit, examSlug);
  },

  submitRevisionAnswer: async (
    questionId: string,
    selectedAnswer: OptionChoice
  ): Promise<RevisionAnswerResponse> => {
    return engineSubmitRevisionAnswer(questionId, selectedAnswer, recordPracticeAttempt);
  },

  getRevisionStats: async (examSlug?: string): Promise<RevisionStats> => {
    return engineGetRevisionStats(examSlug);
  },
};
