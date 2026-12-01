import * as React from 'react';
import { routes } from '../lib/routes';
import { SiteProviders } from '../providers/SiteProviders';
import { studyPlanApi } from '../../mobile/services/api/studyPlanApi';
import { performanceApi } from '../../mobile/services/api/performanceApi';
import { revisionApi } from '../../mobile/services/api/revisionApi';
import { Button } from '@/components/ui/button';
import { CalendarCheck2, RotateCcw } from 'lucide-react';

interface ExamRightRailProps {
  examSlug: string;
}

interface WeakTopicItem {
  topicId: string;
  topicName: string;
  accuracy: number;
}

function RightRailInner({ examSlug }: ExamRightRailProps) {
  const [planDone, setPlanDone] = React.useState(0);
  const [planTarget, setPlanTarget] = React.useState(35);
  const [nextTopic, setNextTopic] = React.useState<string>('Topic practice');
  const [weakTopics, setWeakTopics] = React.useState<WeakTopicItem[]>([]);
  const [revisionDue, setRevisionDue] = React.useState(0);

  React.useEffect(() => {
    Promise.all([
      studyPlanApi.getTodayStudyPlan(examSlug).catch(() => null),
      performanceApi.getPerformanceSummary(examSlug).catch(() => null),
      revisionApi.getRevisionSummary(examSlug).catch(() => null),
    ]).then(([plan, perf, rev]) => {
      if (plan) {
        setPlanDone(plan.completedQuestions || 0);
        setPlanTarget(plan.goalQuestions || 35);
        const nextItem = plan.items?.find((i) => !i.completed);
        if (nextItem) {
          setNextTopic(nextItem.title || 'Next daily task');
        }
      }
      if (perf && Array.isArray(perf.weakTopics)) {
        setWeakTopics(
          perf.weakTopics.slice(0, 3).map((w) => ({
            topicId: w.topicId,
            topicName: w.topicName,
            accuracy: Math.round(w.accuracy || 0),
          }))
        );
      }
      if (rev) {
        setRevisionDue(rev.dueCount || 0);
      }
    });
  }, [examSlug]);

  const planProgressPct = Math.min(100, Math.round((planDone / (planTarget || 1)) * 100));

  return (
    <aside className="space-y-4 sticky top-[132px]">
      {/* 1. Today's Plan Card */}
      <div className="rounded-[22px] border border-[var(--border)] bg-gradient-to-br from-[var(--brand-50)]/70 via-[var(--surface)] to-[var(--surface)] p-5 shadow-[var(--sh-card)]">
        <div className="text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
          Today's study plan
        </div>
        <h3 className="mt-2 font-display text-lg font-bold text-[var(--text)]">
          {planDone} of {planTarget} questions done
        </h3>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-3)]">
          <div
            className="h-full rounded-full bg-[var(--cta)] transition-all duration-500"
            style={{ width: `${planProgressPct}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-[var(--text-3)] truncate">
          Next: {nextTopic}
        </p>
        <a href="/plan" className="block mt-4">
          <Button size="sm" className="w-full gap-2 shadow-[var(--sh-cta)]">
            <CalendarCheck2 className="size-3.5" />
            Continue plan
          </Button>
        </a>
      </div>

      {/* 2. Weak Topics Card */}
      <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)]">
        <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)]">
          Weak topics
        </div>
        {weakTopics.length > 0 ? (
          <div className="mt-3 space-y-2.5">
            {weakTopics.map((t) => (
              <a
                key={t.topicId}
                href={routes.app.practice({ topicId: t.topicId })}
                className="flex items-center justify-between gap-2 text-xs font-medium text-[var(--text)] hover:text-[var(--brand)] transition-colors"
              >
                <span className="truncate">{t.topicName}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-xs font-bold ${
                    t.accuracy < 50
                      ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                      : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                  }`}
                >
                  {t.accuracy}%
                </span>
              </a>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-sm text-[var(--text-3)]">
            No weak topics identified yet. Keep practising!
          </p>
        )}
      </div>

      {/* 3. Revision Due Card */}
      <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)]">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)]">
              Revision due
            </div>
            <div className="mt-1 font-display text-2xl font-extrabold text-[var(--text)]">
              {revisionDue}
            </div>
          </div>
          <a href="/revision">
            <Button
              size="sm"
              variant={revisionDue > 0 ? 'default' : 'secondary'}
              className="gap-1.5 shadow-xs"
            >
              <RotateCcw className="size-3.5" />
              Revise
            </Button>
          </a>
        </div>
      </div>
    </aside>
  );
}

export function ExamRightRail(props: ExamRightRailProps) {
  return (
    <SiteProviders>
      <RightRailInner {...props} />
    </SiteProviders>
  );
}
