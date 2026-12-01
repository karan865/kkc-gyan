import * as React from 'react';

interface StatCardProps {
  icon?: React.ReactNode;
  label: string;
  value: string | number;
  subValue?: string;
  delta?: string | null;
  deltaType?: 'positive' | 'negative' | 'neutral';
  tone?: 'purple' | 'blue' | 'green' | 'orange' | 'violet';
  className?: string;
}

const TONE_STRIPS = {
  purple: 'before:bg-gradient-to-r before:from-purple-600 before:to-indigo-500 bg-gradient-to-br from-purple-100 via-purple-50 to-white border-purple-200 dark:from-purple-950/50 dark:via-[var(--surface)] dark:to-[var(--surface)] dark:border-[var(--border)]',
  blue: 'before:bg-gradient-to-r before:from-blue-600 before:to-cyan-500 bg-gradient-to-br from-blue-100 via-blue-50 to-white border-blue-200 dark:from-blue-950/50 dark:via-[var(--surface)] dark:to-[var(--surface)] dark:border-[var(--border)]',
  green: 'before:bg-gradient-to-r before:from-emerald-600 before:to-lime-500 bg-gradient-to-br from-emerald-100 via-emerald-50 to-white border-emerald-200 dark:from-emerald-950/50 dark:via-[var(--surface)] dark:to-[var(--surface)] dark:border-[var(--border)]',
  orange: 'before:bg-gradient-to-r before:from-orange-600 before:to-amber-500 bg-gradient-to-br from-orange-100 via-orange-50 to-white border-orange-200 dark:from-orange-950/50 dark:via-[var(--surface)] dark:to-[var(--surface)] dark:border-[var(--border)]',
  violet: 'before:bg-gradient-to-r before:from-purple-600 before:to-pink-500 bg-gradient-to-br from-purple-100 via-purple-50 to-white border-purple-200 dark:from-purple-950/50 dark:via-[var(--surface)] dark:to-[var(--surface)] dark:border-[var(--border)]',
};

export function StatCard({
  icon,
  label,
  value,
  subValue,
  delta,
  deltaType = 'positive',
  tone = 'purple',
  className = '',
}: StatCardProps) {
  const stripClass = TONE_STRIPS[tone];

  return (
    <div
      className={`stat relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-1 before:content-[''] rounded-[18px] border border-[var(--border)] p-5 shadow-[var(--sh-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--sh-card-hover)] ${stripClass} ${className}`}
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
