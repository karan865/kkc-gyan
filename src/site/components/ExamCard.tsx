import * as React from 'react';
import { ChevronRight } from 'lucide-react';

interface ExamCardProps {
  slug?: string;
  name: string;
  icon: string;
  subtitle: string;
  bgLight?: string;
  isSoon?: boolean;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export function ExamCard({
  name,
  icon,
  subtitle,
  bgLight = '#eff6ff',
  isSoon = false,
  href,
  onClick,
  className = '',
}: ExamCardProps) {
  const content = (
    <>
      <span
        className="exam-logo grid size-11 shrink-0 place-items-center rounded-2xl text-xl shadow-xs transition-transform duration-200"
        style={{ background: bgLight }}
      >
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <h3 className="font-display text-sm font-bold text-[var(--text)] truncate">{name}</h3>
        <p className="text-sm text-[var(--text-3)] truncate mt-0.5">{subtitle}</p>
      </div>
      {!isSoon && <ChevronRight className="chev size-4 text-[var(--text-3)] shrink-0 transition-transform duration-200" />}
    </>
  );

  const baseClass = `exam-card flex items-center gap-3.5 rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--sh-card)] transition-all duration-200 ${
    isSoon
      ? 'opacity-60 cursor-default'
      : 'cursor-pointer hover:-translate-y-1 hover:border-[var(--brand-200)] hover:shadow-[var(--sh-card-hover)]'
  } ${className}`;

  if (href && !isSoon) {
    return (
      <a href={href} className={baseClass}>
        {content}
      </a>
    );
  }

  return (
    <div onClick={isSoon ? undefined : onClick} className={baseClass}>
      {content}
    </div>
  );
}
