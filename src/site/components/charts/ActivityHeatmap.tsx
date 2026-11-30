import * as React from 'react';
import type { ActivityDay } from '../../../engine/insights';

interface ActivityHeatmapProps {
  data: ActivityDay[];
  className?: string;
}

export function ActivityHeatmap({ data, className = '' }: ActivityHeatmapProps) {
  // 84 days = 12 weeks of 7 days
  const weeks: ActivityDay[][] = [];
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7));
  }

  const getCellColor = (count: number) => {
    if (count === 0) return 'bg-[var(--surface-2)] border-[var(--border)]';
    if (count < 5) return 'bg-emerald-200 border-emerald-300 dark:bg-emerald-950 dark:border-emerald-800';
    if (count < 15) return 'bg-emerald-400 border-emerald-500 dark:bg-emerald-800 dark:border-emerald-700';
    return 'bg-emerald-600 border-emerald-700 dark:bg-emerald-600 dark:border-emerald-500';
  };

  const totalAttempted = data.reduce((sum, d) => sum + d.attempted, 0);

  return (
    <div className={`rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)] ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display text-sm font-bold text-[var(--text)]">Study Activity</h3>
          <p className="text-xs text-[var(--text-3)]">{totalAttempted} questions in the last 12 weeks</p>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-[var(--text-3)]">
          <span>Less</span>
          <span className="size-2.5 rounded-xs bg-[var(--surface-2)] border border-[var(--border)]" />
          <span className="size-2.5 rounded-xs bg-emerald-200" />
          <span className="size-2.5 rounded-xs bg-emerald-400" />
          <span className="size-2.5 rounded-xs bg-emerald-600" />
          <span>More</span>
        </div>
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {weeks.map((week, wIdx) => (
          <div key={wIdx} className="flex flex-col gap-1.5">
            {week.map((day) => (
              <div
                key={day.dateKey}
                title={`${day.dateKey}: ${day.attempted} questions (${day.correct} correct)`}
                className={`size-3 rounded-xs border transition-transform hover:scale-125 ${getCellColor(
                  day.attempted
                )}`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
