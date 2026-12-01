import * as React from 'react';
import { getMockSessions } from '../../../engine/storage';
import { isFullMockSession } from '../../../engine/blueprintVariants';

export interface CutoffRowProp {
  year: number;
  stage: string;
  category: string;
  marks: number;
  outOf: number;
}

interface Props {
  examSlug: string;
  examName: string;
  mockHref: string;
  rows: CutoffRowProp[];
}

export const MockVsCutoff: React.FC<Props> = ({
  examSlug,
  examName,
  mockHref,
  rows,
}) => {
  const [loading, setLoading] = React.useState(true);
  const [bestScore, setBestScore] = React.useState<number | null>(null);
  const [latestScore, setLatestScore] = React.useState<number | null>(null);
  const [mockCount, setMockCount] = React.useState(0);

  const categories = React.useMemo(
    () => Array.from(new Set(rows.map((r) => r.category))),
    [rows],
  );
  const [category, setCategory] = React.useState(categories[0] ?? 'UR');

  React.useEffect(() => {
    let active = true;
    (async () => {
      try {
        const sessions = await getMockSessions();
        // Only full mocks of this exam count (sectional tests and the CBT demo have different max marks)
        const completed = Object.values(sessions).filter(
          (s) => s.status === 'COMPLETED' && s.examSlug === examSlug && isFullMockSession(s) && !!s.scoreSummary,
        );
        if (!active) return;
        setMockCount(completed.length);
        if (completed.length > 0) {
          const getScore = (s: typeof completed[number]) => s.scoreSummary?.totalScore ?? 0;
          const scores = completed.map(getScore);
          setBestScore(Math.max(...scores));
          const sorted = [...completed].sort(
            (a, b) => new Date(b.startedAt || 0).getTime() - new Date(a.startedAt || 0).getTime(),
          );
          setLatestScore(getScore(sorted[0]));
        }
      } catch {
        // ignore storage errors
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [examSlug]);

  const recentCutoffs = React.useMemo(() => {
    return rows
      .filter((r) => r.category === category)
      .sort((a, b) => b.year - a.year)
      .slice(0, 3);
  }, [rows, category]);

  return (
    <div className="p-5 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-[var(--text)]">Your Mock Score vs Past Cut-offs</h3>
          <p className="text-xs text-[var(--text-3)]">
            Compares your completed {examName} mock tests stored on this device.
          </p>
        </div>
        {categories.length > 0 && (
          <select
            aria-label="Select category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-2.5 py-1.5 rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface-2)] text-xs text-[var(--text)]"
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        )}
      </div>

      {loading ? (
        <p className="text-xs text-[var(--text-3)]">Checking your mock history...</p>
      ) : mockCount === 0 ? (
        <div className="p-3 rounded-[var(--r-md)] bg-[var(--surface-2)] flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-[var(--text-2)]">
            No completed {examName} mocks yet. Take a free mock to compare your score against past cut-offs.
          </p>
          <a
            href={mockHref}
            className="px-3 py-1.5 rounded-[var(--r-sm)] text-xs font-semibold bg-[var(--brand)] text-white hover:opacity-90"
          >
            Take a Free Mock →
          </a>
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-xs text-[var(--text-2)]">
            Completed mocks: <strong>{mockCount}</strong> · Best score: <strong>{bestScore}</strong> · Latest score: <strong>{latestScore}</strong>
          </p>
          {recentCutoffs.length > 0 ? (
            <div className="space-y-1.5">
              {recentCutoffs.map((c) => {
                const diff = (bestScore ?? 0) - c.marks;
                const above = diff >= 0;
                return (
                  <div key={`${c.year}-${c.stage}`} className="px-3 py-2 rounded-[var(--r-md)] bg-[var(--surface-2)] text-xs flex items-center justify-between">
                    <span className="text-[var(--text)]">
                      {c.year} {c.stage} ({c.category}): <strong>{c.marks}/{c.outOf}</strong>
                    </span>
                    <span className={`font-semibold ${above ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                      {above ? `${diff.toFixed(1)} marks above` : `${Math.abs(diff).toFixed(1)} marks below`}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-[var(--text-3)]">
              Verified cut-off rows for {examName} will appear here once added.
            </p>
          )}
        </div>
      )}

      <p className="text-[11px] text-[var(--text-3)]">
        Note: Mock scores are raw scores and not normalised; official cut-offs are post-normalisation.
      </p>
    </div>
  );
};
