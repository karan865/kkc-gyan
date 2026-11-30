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
  blue: 'before:bg-gradient-to-r before:from-blue-600 before:to-cyan-500 bg-gradient-to-br from-blue-50/80 via-white to-white dark:bg-[var(--surface)]',
  green: 'before:bg-gradient-to-r before:from-emerald-600 before:to-lime-500 bg-gradient-to-br from-emerald-50/80 via-white to-white dark:bg-[var(--surface)]',
  orange: 'before:bg-gradient-to-r before:from-orange-600 before:to-amber-500 bg-gradient-to-br from-orange-50/80 via-white to-white dark:bg-[var(--surface)]',
  violet: 'before:bg-gradient-to-r before:from-purple-600 before:to-pink-500 bg-gradient-to-br from-purple-50/80 via-white to-white dark:bg-[var(--surface)]',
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
