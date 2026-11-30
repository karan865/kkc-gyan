import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export interface TestRowProps {
  id?: string;
  examLogo: string;
  examBgLight?: string;
  title: string;
  meta: string;
  badges?: { text: string; variant?: 'default' | 'brand' | 'success' | 'danger' | 'warning' | 'info' | 'neutral' | 'free' }[];
  note?: string;
  lastScore?: string;
  isYourExam?: boolean;
  startHref?: string;
  onStart?: () => void;
  accentBorderColor?: string;
  className?: string;
}

export function TestRow({
  examLogo,
  examBgLight = '#eff6ff',
  title,
  meta,
  badges = [],
  note,
  lastScore,
  isYourExam = false,
  startHref,
  onStart,
  accentBorderColor = '#2563eb',
  className = '',
}: TestRowProps) {
  const handleStart = () => {
    if (onStart) {
      onStart();
    } else if (startHref) {
      window.location.href = startHref;
    }
  };

  return (
    <div
      style={{ borderLeftColor: accentBorderColor }}
      className={`test-row flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-[16px] border border-l-4 border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--sh-card-hover)] ${className}`}
    >
      <div className="flex items-start gap-4">
        <span
          className="grid size-12 shrink-0 place-items-center rounded-2xl text-2xl shadow-xs"
          style={{ background: examBgLight }}
        >
          {examLogo}
        </span>
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <Badge variant="free">FREE</Badge>
            {isYourExam && <Badge variant="brand">Your Exam</Badge>}
            {badges.map((b, i) => (
              <Badge key={i} variant={b.variant || 'neutral'} className="text-[11px]">
                {b.text}
              </Badge>
            ))}
          </div>

          <h3 className="font-display text-base font-bold text-[var(--text)]">{title}</h3>
          <p className="mt-0.5 text-xs text-[var(--text-3)]">{meta}</p>
          {note && <p className="mt-1 text-xs text-amber-600 dark:text-amber-400 font-medium">{note}</p>}
        </div>
      </div>

      <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 border-t md:border-t-0 border-[var(--border)] pt-3 md:pt-0">
        {lastScore && (
          <div className="text-right">
            <span className="text-[11px] uppercase tracking-wider text-[var(--text-3)] block font-semibold">
              Last Score
            </span>
            <span className="font-display text-sm font-bold text-[var(--text)]">{lastScore}</span>
          </div>
        )}
        {startHref ? (
          <a href={startHref}>
            <Button
              variant={isYourExam ? 'default' : 'outline-brand'}
              size="default"
              className="font-semibold gap-1.5 shadow-xs"
            >
              <span>Start Now</span>
              <ArrowRight className="size-4" />
            </Button>
          </a>
        ) : (
          <Button
            variant={isYourExam ? 'default' : 'outline-brand'}
            size="default"
            onClick={handleStart}
            className="font-semibold gap-1.5 shadow-xs"
          >
            <span>Start Now</span>
            <ArrowRight className="size-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
