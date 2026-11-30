import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { Bar } from './Bar';

interface SubjectCardProps {
  slug: string;
  name: string;
  icon: string;
  color: string;
  bgLight?: string;
  badge?: string;
  questionCount: number;
  topicCount?: number;
  accuracy?: number | null;
  href: string;
  isSoon?: boolean;
  className?: string;
}

export function SubjectCard({
  name,
  icon,
  color = '#2563eb',
  bgLight = '#eff6ff',
  badge,
  questionCount,
  topicCount,
  accuracy,
  href,
  isSoon = false,
  className = '',
}: SubjectCardProps) {
  return (
    <a
      href={href}
      style={{ '--c': color } as React.CSSProperties}
      className={`subject-card flex flex-col justify-between rounded-[20px] border border-[var(--border)] p-5 shadow-[var(--sh-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--sh-card-hover)] ${
        isSoon ? 'opacity-65' : ''
      } ${className}`}
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <span
            className="tile grid size-10 place-items-center rounded-xl text-xl shadow-xs transition-transform duration-200"
            style={{ background: bgLight }}
          >
            {icon}
          </span>
          {badge && (
            <Badge variant="neutral" className="text-[11px] font-medium">
              {badge}
            </Badge>
          )}
        </div>

        <h3 className="font-display text-base font-bold text-[var(--text)] leading-snug">
          {name}
        </h3>
      </div>

      <div className="mt-4 pt-3 border-t border-[var(--border)]">
        <div className="flex items-center justify-between text-xs text-[var(--text-3)] mb-1.5">
          <span>
            <b>{questionCount}</b> Questions
          </span>
          {topicCount !== undefined && <span><b>{topicCount}</b> Topics</span>}
        </div>

        {accuracy !== undefined && accuracy !== null && (
          <div className="mt-2">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--text-2)] mb-1">
              <span>Accuracy</span>
              <span>{Math.round(accuracy)}%</span>
            </div>
            <Bar value={accuracy} height={6} targetLine={85} />
          </div>
        )}
      </div>
    </a>
  );
}
