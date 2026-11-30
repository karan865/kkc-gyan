import {
  listMockSessions as engineListMockSessions,
  discardMockSession as engineDiscardMockSession,
  getActivityCalendar as engineGetActivityCalendar,
  getAccuracyTrend as engineGetAccuracyTrend,
  getWeeklyDelta as engineGetWeeklyDelta,
  getRevisionLevelCounts as engineGetRevisionLevelCounts,
  getSiteStats as engineGetSiteStats,
  resetAllProgress as engineResetAllProgress,
  type MockSessionListItem,
  type ActivityDay,
  type AccuracyTrendDay,
  type WeeklyDelta,
  type RevisionLevelCounts,
  type SiteStats,
} from '../../../engine/insights';

export const insightsApi = {
  listMockSessions: async (examSlug?: string): Promise<MockSessionListItem[]> => {
    return engineListMockSessions(examSlug);
  },

  discardMockSession: async (sessionId: string): Promise<boolean> => {
    return engineDiscardMockSession(sessionId);
  },

  getActivityCalendar: async (days?: number, examSlug?: string): Promise<ActivityDay[]> => {
    return engineGetActivityCalendar(days, examSlug);
  },

  getAccuracyTrend: async (days?: number, examSlug?: string): Promise<AccuracyTrendDay[]> => {
    return engineGetAccuracyTrend(days, examSlug);
  },

  getWeeklyDelta: async (examSlug?: string): Promise<WeeklyDelta> => {
    return engineGetWeeklyDelta(examSlug);
  },

  getRevisionLevelCounts: async (examSlug?: string): Promise<RevisionLevelCounts> => {
    return engineGetRevisionLevelCounts(examSlug);
  },

  getSiteStats: async (): Promise<SiteStats> => {
    return engineGetSiteStats();
  },

  resetAllProgress: async (): Promise<void> => {
    return engineResetAllProgress();
  },
};

export type {
  MockSessionListItem,
  ActivityDay,
  AccuracyTrendDay,
  WeeklyDelta,
  RevisionLevelCounts,
  SiteStats,
};
