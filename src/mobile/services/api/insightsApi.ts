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
import { getMockSessions } from '../../../engine/storage';
import { isFullMockSession } from '../../../engine/blueprintVariants';

export const insightsApi = {
  /** Full mocks only: sectional tests and the CBT demo are excluded from dashboard/progress stats. */
  listMockSessions: async (examSlug?: string): Promise<MockSessionListItem[]> => {
    const [list, sessions] = await Promise.all([engineListMockSessions(examSlug), getMockSessions()]);
    return list.filter((m) => {
      const s = sessions[m.sessionId];
      return !s || isFullMockSession(s);
    });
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
