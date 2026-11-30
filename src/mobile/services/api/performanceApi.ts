import {
  getUserPerformance,
  getRecommendedPractice,
  getTopicPerformance as engineGetTopicPerformance,
} from '../../../engine/performance';
import type {
  UserPerformanceSummary,
  PracticeRecommendation,
  TopicPerformanceMetric,
} from '../../types/performance';

export const performanceApi = {
  getPerformanceSummary: async (examSlug?: string): Promise<UserPerformanceSummary> => {
    return getUserPerformance(examSlug);
  },

  getRecommendations: async (examSlug?: string): Promise<PracticeRecommendation> => {
    return getRecommendedPractice(examSlug);
  },

  getTopicPerformance: async (topicId: string): Promise<TopicPerformanceMetric | null> => {
    return engineGetTopicPerformance(topicId);
  },
};
