import * as React from 'react';
import { RichText } from './RichText';
import { Check, X } from 'lucide-react';

export type OptionState = 'default' | 'selected' | 'correct' | 'wrong' | 'dimmed';

interface OptionRowProps {
  label: 'A' | 'B' | 'C' | 'D';
  textEn: string;
  textHi?: string;
  showEnglish?: boolean;
  showHindi?: boolean;
  state?: OptionState;
  disabled?: boolean;
  onClick?: () => void;
  shortcutHint?: string;
  className?: string;
}

export function OptionRow({
  label,
  textEn,
  textHi,
  showEnglish = true,
  showHindi = false,
  state = 'default',
  disabled = false,
  onClick,
  shortcutHint,
  className = '',
}: OptionRowProps) {
  let borderBg =
    'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--brand)] hover:bg-[var(--brand-50)] hover:shadow-xs hover:translate-x-1';
  let badgeStyle = 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-2)]';
  let indicator = label;

  if (state === 'selected') {
    borderBg = 'border-[var(--brand)] bg-[var(--brand-50)] text-[var(--text)] ring-1 ring-[var(--brand)]';
    badgeStyle = 'bg-[var(--brand)] text-white border-[var(--brand)]';
  } else if (state === 'correct') {
    borderBg = 'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/30 text-emerald-950 dark:text-emerald-100 ring-1 ring-emerald-500';
    badgeStyle = 'bg-emerald-600 text-white border-emerald-600';
  } else if (state === 'wrong') {
    borderBg = 'border-rose-400 bg-rose-50/80 dark:bg-rose-950/30 text-rose-950 dark:text-rose-100 ring-1 ring-rose-400';
    badgeStyle = 'bg-rose-600 text-white border-rose-600';
  } else if (state === 'dimmed') {
    borderBg = 'border-transparent bg-[var(--surface-2)]/60 text-[var(--text-3)] opacity-60';
    badgeStyle = 'bg-[var(--surface-3)] text-[var(--text-3)]';
  }

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      onClick={disabled ? undefined : onClick}
      onKeyDown={(e) => {
        if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick?.();
        }
      }}
      className={`option group flex cursor-pointer items-start gap-3.5 rounded-[16px] border p-4 text-left transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${borderBg} ${
        disabled ? 'cursor-default pointer-events-none' : ''
      } ${className}`}
    >
      <span
        className={`grid size-7 shrink-0 place-items-center rounded-lg border text-xs font-bold transition-transform duration-200 group-hover:scale-105 ${badgeStyle}`}
      >
        {state === 'correct' ? (
          <Check className="size-4" />
        ) : state === 'wrong' ? (
          <X className="size-4" />
        ) : (
          indicator
        )}
      </span>

      <div className="flex-1 min-w-0 space-y-1">
        {showEnglish && textEn && (
          <RichText text={textEn} className="text-[14.5px] font-medium leading-relaxed" />
        )}
        {showHindi && textHi && (
          <RichText
            text={textHi}
            lang="hi"
            className="hi text-[14px] font-normal leading-relaxed text-[var(--text-2)]"
          />
        )}
      </div>

      {shortcutHint && (
        <span className="hidden sm:inline-block rounded bg-[var(--surface-2)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--text-3)] border border-[var(--border)]">
          {shortcutHint}
        </span>
      )}
    </div>
  );
}
