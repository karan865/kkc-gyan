import {
  getTodayStudyPlan as engineGetTodayStudyPlan,
  generateDailyPlan as engineGenerateStudyPlan,
  startStudyPlan as engineStartStudyPlan,
  completeStudyPlanItem as engineCompleteStudyPlanItem,
  getStudyPlanProgress as engineGetStudyPlanProgress,
  updateDailyGoal as engineUpdateDailyGoal,
} from '../../../engine/studyPlan';
import type {
  DailyStudyPlanSummary,
  StartDailyPlanResponse,
  CompletePlanItemResponse,
} from '../../types/studyPlan';

export const studyPlanApi = {
  getTodayStudyPlan: async (examSlug?: string): Promise<DailyStudyPlanSummary> => {
    return engineGetTodayStudyPlan(examSlug);
  },

  generateStudyPlan: async (
    goalQuestions?: number,
    forceRegenerate: boolean = false,
    examSlug?: string
  ): Promise<DailyStudyPlanSummary> => {
    return engineGenerateStudyPlan(goalQuestions, forceRegenerate, examSlug);
  },

  startStudyPlan: async (examSlug?: string): Promise<StartDailyPlanResponse> => {
    return engineStartStudyPlan(examSlug);
  },

  completeStudyPlanItem: async (
    itemId: string,
    answeredCount: number = 1
  ): Promise<CompletePlanItemResponse> => {
    return engineCompleteStudyPlanItem(itemId, answeredCount);
  },

  getStudyPlanProgress: async (examSlug?: string): Promise<DailyStudyPlanSummary> => {
    return engineGetStudyPlanProgress(examSlug);
  },

  updateDailyGoal: async (
    goalQuestions: number,
    examSlug?: string
  ): Promise<DailyStudyPlanSummary> => {
    return engineUpdateDailyGoal(goalQuestions, examSlug);
  },
};
