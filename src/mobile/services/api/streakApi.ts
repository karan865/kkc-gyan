import {
  getStudyStreak as engineGetStudyStreak,
  completeDailyGoal as engineCompleteDailyGoal,
} from '../../../engine/streak';
import type { StudyStreakSummary } from '../../types/streak';

export const streakApi = {
  getStudyStreak: async (): Promise<StudyStreakSummary> => {
    return engineGetStudyStreak();
  },

  completeDailyGoal: async (): Promise<StudyStreakSummary> => {
    return engineCompleteDailyGoal();
  },
};
