import * as React from 'react';

interface StatCardProps {
  icon?: React.ReactNode;
  label: string;
  value: string | number;
  subValue?: string;
  delta?: string | null;
  deltaType?: 'positive' | 'negative' | 'neutral';
  tone?: 'blue' | 'green' | 'orange' | 'violet';
  className?: string;
}

const TONE_STRIPS = {
  blue: 'before:bg-[linear-gradient(90deg,#2563eb,#06b6d4)] bg-[linear-gradient(160deg,#eff6ff,#fff_65%)] dark:bg-[var(--surface)]',
  green: 'before:bg-[linear-gradient(90deg,#16a34a,#84cc16)] bg-[linear-gradient(160deg,#ecfdf5,#fff_65%)] dark:bg-[var(--surface)]',
  orange: 'before:bg-[linear-gradient(90deg,#ea580c,#f59e0b)] bg-[linear-gradient(160deg,#fff7ed,#fff_65%)] dark:bg-[var(--surface)]',
  violet: 'before:bg-[linear-gradient(90deg,#7c3aed,#ec4899)] bg-[linear-gradient(160deg,#f5f3ff,#fff_65%)] dark:bg-[var(--surface)]',
};

export function StatCard({
  icon,
  label,
  value,
  subValue,
  delta,
  deltaType = 'positive',
  tone = 'blue',
  className = '',
}: StatCardProps) {
  const stripClass = TONE_STRIPS[tone];

  return (
    <div
      className={`stat relative overflow-hidden rounded-[18px] border border-[var(--border)] p-5 shadow-[var(--sh-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--sh-card-hover)] ${stripClass} ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-[var(--text-2)]">{label}</span>
        {icon && <span className="text-[var(--brand)]">{icon}</span>}
      </div>

      <div className="mt-2 flex items-baseline gap-2">
        <span className="font-display text-2xl font-extrabold text-[var(--text)] tracking-tight">
          {value}
        </span>
        {subValue && <span className="text-xs text-[var(--text-3)]">{subValue}</span>}
      </div>

      {delta && (
        <div className="mt-2 text-xs font-medium">
          <span
            className={
              deltaType === 'positive'
                ? 'text-emerald-600 dark:text-emerald-400'
                : deltaType === 'negative'
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-500'
            }
          >
            {delta}
          </span>
        </div>
      )}
    </div>
  );
}
