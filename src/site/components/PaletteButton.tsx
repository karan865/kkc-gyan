import * as React from 'react';
import type { QuestionStatus } from './examStatus';

interface PaletteButtonProps {
  number: number;
  status: QuestionStatus;
  isCurrent?: boolean;
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md';
}

export function PaletteButton({
  number,
  status,
  isCurrent = false,
  onClick,
  className = '',
  size = 'md',
}: PaletteButtonProps) {
  const isSm = size === 'sm';
  const sizeClasses = isSm ? 'size-6 text-xs' : 'size-10 text-xs sm:text-sm';

  let statusClasses = '';
  switch (status) {
    case 'notVisited':
      statusClasses =
        'bg-[var(--cbt-not-visited)] text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 rounded-md';
      break;
    case 'notAnswered':
      statusClasses =
        'bg-[var(--cbt-not-answered)] text-white rounded-t-md rounded-b-[16px] shadow-xs';
      break;
    case 'answered':
      statusClasses =
        'bg-[var(--cbt-answered)] text-white rounded-t-[16px] rounded-b-md shadow-xs';
      break;
    case 'marked':
      statusClasses =
        'bg-[var(--cbt-marked)] text-white rounded-full shadow-xs';
      break;
    case 'answeredMarked':
      statusClasses =
        'bg-[var(--cbt-marked)] text-white rounded-full shadow-xs relative after:content-[""] after:absolute after:-right-0.5 after:-bottom-0.5 after:size-3 after:rounded-full after:bg-[var(--cbt-answered)] after:border-2 after:border-white dark:after:border-slate-900';
      break;
  }

  const currentRing = isCurrent
    ? 'ring-2 ring-amber-500 ring-offset-2 ring-offset-[var(--surface)] font-extrabold z-10 scale-105'
    : 'hover:opacity-90';

  // Without onClick it is a legend/summary chip, not a control
  if (!onClick) {
    return (
      <span
        aria-hidden="true"
        className={`grid shrink-0 place-items-center font-bold tabular-nums select-none ${sizeClasses} ${statusClasses} ${className}`}
      >
        {number}
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      data-current={isCurrent ? 'true' : undefined}
      aria-current={isCurrent ? 'true' : undefined}
      aria-label={`Question ${number}, ${formatStatus(status)}`}
      className={`grid place-items-center font-bold tabular-nums transition-transform cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)] ${sizeClasses} ${statusClasses} ${currentRing} ${className}`}
      title={`Q${number} · ${formatStatus(status)}`}
    >
      {number}
    </button>
  );
}

function formatStatus(status: QuestionStatus): string {
  switch (status) {
    case 'notVisited':
      return 'Not Visited';
    case 'notAnswered':
      return 'Not Answered';
    case 'answered':
      return 'Answered';
    case 'marked':
      return 'Marked for Review';
    case 'answeredMarked':
      return 'Answered & Marked for Review (evaluated)';
  }
}
