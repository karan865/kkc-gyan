import * as React from 'react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  icon?: string | React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  href?: string;
  className?: string;
}

export function EmptyState({
  icon = '📭',
  title,
  description,
  actionLabel,
  onAction,
  href,
  className = '',
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-[20px] border border-dashed border-[var(--border)] p-10 text-center ${className}`}
    >
      <div className="mb-4 text-4xl">
        {typeof icon === 'string' ? (
          <span className="grid size-16 place-items-center rounded-2xl bg-[var(--surface-2)]">
            {icon}
          </span>
        ) : (
          icon
        )}
      </div>
      <h3 className="font-display text-base font-bold text-[var(--text)]">{title}</h3>
      <p className="mt-1 text-xs text-[var(--text-3)] max-w-sm">{description}</p>
      {(actionLabel && (onAction || href)) && (
        <div className="mt-5">
          {href ? (
            <a href={href}>
              <Button size="sm" variant="default">{actionLabel}</Button>
            </a>
          ) : (
            <Button size="sm" variant="default" onClick={onAction}>{actionLabel}</Button>
          )}
        </div>
      )}
    </div>
  );
}
