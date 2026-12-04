import {
  startMockTest as engineStartMockTest,
  saveAnswer as engineSaveAnswer,
  advanceSection as engineAdvanceSection,
  submitMockTest as engineSubmitMockTest,
  getMockReview as engineGetMockReview,
  getMarkedQuestions as engineGetMarkedQuestions,
} from '../../../engine/mock';
import type {
  MockStartResponse,
  MockSaveAnswerParams,
  MockSaveAnswerResponse,
  MockAdvanceSectionResponse,
  MockScoreSummary,
  MockReviewResponse,
  MockMarkedQuestionsResponse,
} from '../../types/mockTest';

export const mockTestApi = {
  startMockTest: async (
    params?:
      | {
          testType?: string;
          examId?: string;
          stageId?: string;
          paperId?: string;
          /** Sectional test: hierarchy subject slug of the one section to run. */
          section?: string;
          /** Short CBT interface demo. */
          demo?: boolean;
          /** Optional 1-based fixed, non-overlapping mock set number. */
          set?: number;
        }
      | string
  ): Promise<MockStartResponse> => {
    return engineStartMockTest(params);
  },

  saveAnswer: async (params: MockSaveAnswerParams): Promise<MockSaveAnswerResponse> => {
    return engineSaveAnswer(params);
  },

  advanceSection: async (
    sessionId: string,
    currentSectionIndex: number
  ): Promise<MockAdvanceSectionResponse> => {
    return engineAdvanceSection(sessionId, currentSectionIndex);
  },

  submitMockTest: async (sessionId: string): Promise<MockScoreSummary> => {
    return engineSubmitMockTest(sessionId);
  },

  getMockReview: async (sessionId: string): Promise<MockReviewResponse> => {
    return engineGetMockReview(sessionId);
  },

  getMarkedQuestions: async (
    sessionId?: string,
    examSlug?: string
  ): Promise<MockMarkedQuestionsResponse> => {
    return engineGetMarkedQuestions(sessionId, examSlug);
  },
};
