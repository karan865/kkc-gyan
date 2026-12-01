import * as React from 'react';
import { SiteProviders } from '../providers/SiteProviders';
import { performanceApi } from '../../mobile/services/api/performanceApi';
import { streakApi } from '../../mobile/services/api/streakApi';
import { insightsApi } from '../../mobile/services/api/insightsApi';
import { StatCard } from './StatCard';
import { ArrowRight } from 'lucide-react';

interface ExamProgressIslandProps {
  examSlug: string;
}

function ProgressIslandInner({ examSlug }: ExamProgressIslandProps) {
  const [loading, setLoading] = React.useState(true);
  const [attempted, setAttempted] = React.useState(0);
  const [accuracy, setAccuracy] = React.useState(0);
  const [mocksCount, setMocksCount] = React.useState(0);
  const [streakDays, setStreakDays] = React.useState(0);

  React.useEffect(() => {
    Promise.all([
      performanceApi.getPerformanceSummary(examSlug).catch(() => null),
      streakApi.getStudyStreak().catch(() => null),
      insightsApi.listMockSessions(examSlug).catch(() => []),
    ]).then(([perf, streak, mocks]) => {
      if (perf) {
        setAttempted(perf.totalAttempted || 0);
        setAccuracy(perf.overallAccuracy || 0);
      }
      if (streak) {
        setStreakDays(streak.currentStreak || 0);
      }
      if (Array.isArray(mocks)) {
        const completed = mocks.filter((m) => m.status === 'COMPLETED');
        setMocksCount(completed.length);
      }
      setLoading(false);
    });
  }, [examSlug]);

  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-pulse">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-20 rounded-2xl bg-[var(--surface-2)]" />
        ))}
      </div>
    );
  }

  if (attempted === 0) {
    return (
      <div className="rounded-[20px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center">
        <p className="text-sm font-semibold text-[var(--text)]">
          Start practising to see your progress here!
        </p>
        <p className="mt-1 text-sm text-[var(--text-3)]">
          Solve a few questions topic-wise or take a full mock test to generate your performance metrics.
        </p>
        <div className="mt-4 flex justify-center gap-3">
          <a href="#syllabus" className="text-xs font-semibold text-[var(--brand)] hover:underline">
            Browse syllabus &amp; practice ↓
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          label="Attempted"
          value={attempted.toLocaleString('en-IN')}
          subValue="Questions"
        />
        <StatCard
          label="Accuracy"
          value={`${Math.round(accuracy)}%`}
          subValue="Overall"
          tone="green"
        />
        <StatCard
          label="Mocks taken"
          value={mocksCount}
          subValue="Full tests"
          tone="blue"
        />
        <StatCard
          label="Study streak"
          value={`🔥 ${streakDays}`}
          subValue="Days"
          tone="orange"
        />
      </div>

      <a
        href="/performance"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand)] hover:underline pt-2"
      >
        Open full analytics &amp; topic mastery
        <ArrowRight className="size-3.5" />
      </a>
    </div>
  );
}

export function ExamProgressIsland(props: ExamProgressIslandProps) {
  return (
    <SiteProviders>
      <ProgressIslandInner {...props} />
    </SiteProviders>
  );
}
