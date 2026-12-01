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
    if (count < 5) return 'bg-[#ede9fe] border-[#ddd6fe] dark:bg-[#232046] dark:border-[#352f60]';
    if (count < 15) return 'bg-[#a78bfa] border-[#8b5cf6] dark:bg-[#6d28d9] dark:border-[#7c3aed]';
    return 'bg-[#6d28d9] border-[#5b21b6] dark:bg-[#8b5cf6] dark:border-[#a78bfa]';
  };

  const totalAttempted = data.reduce((sum, d) => sum + d.attempted, 0);

  return (
    <div className={`rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)] ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="font-display text-sm font-bold text-[var(--text)]">Study Activity</h3>
          <p className="text-sm text-[var(--text-3)]">{totalAttempted} questions in the last 12 weeks</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[var(--text-3)]">
          <span>Less</span>
          <span className="size-2.5 rounded-xs bg-[var(--surface-2)] border border-[var(--border)]" />
          <span className="size-2.5 rounded-xs bg-[#ede9fe]" />
          <span className="size-2.5 rounded-xs bg-[#a78bfa]" />
          <span className="size-2.5 rounded-xs bg-[#6d28d9]" />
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
