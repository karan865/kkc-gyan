import * as React from 'react';
import { getStudyStreak } from '../../engine/streak';
import { getRevisionSummary } from '../../engine/revision';
import { getTodayStudyPlan } from '../../engine/studyPlan';
import { useExam } from '../../mobile/context/ExamContext';

export interface SiteCounts {
  streak: number;
  revisionDue: number;
  planPending: number;
}

export function useSiteCounts(): SiteCounts {
  const { examSlug } = useExam();
  const [counts, setCounts] = React.useState<SiteCounts>({
    streak: 0,
    revisionDue: 0,
    planPending: 0,
  });

  const refresh = React.useCallback(async () => {
    try {
      const [streakRec, revSummary, plan] = await Promise.all([
        getStudyStreak(),
        getRevisionSummary(examSlug),
        getTodayStudyPlan(examSlug),
      ]);

      const pendingItems = plan?.items?.filter((i) => !i.completed).length ?? 0;

      setCounts({
        streak: streakRec.currentStreak || 0,
        revisionDue: revSummary.dueCount || 0,
        planPending: pendingItems,
      });
    } catch {
      // ignore
    }
  }, [examSlug]);

  React.useEffect(() => {
    refresh();

    const onFocus = () => {
      if (document.visibilityState === 'visible') {
        refresh();
      }
    };

    document.addEventListener('visibilitychange', onFocus);
    window.addEventListener('focus', onFocus);
    window.addEventListener('site:data-changed', refresh);

    return () => {
      document.removeEventListener('visibilitychange', onFocus);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('site:data-changed', refresh);
    };
  }, [refresh]);

  return counts;
}
