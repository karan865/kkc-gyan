import * as React from 'react';

interface SectionHeadProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  centered?: boolean;
  className?: string;
}

export function SectionHead({ title, subtitle, action, centered = false, className = '' }: SectionHeadProps) {
  return (
    <div
      className={`section-head mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 ${
        centered ? 'text-center md:items-center' : ''
      } ${className}`}
    >
      <div>
        <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[var(--text)]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm text-[var(--text-2)] max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
