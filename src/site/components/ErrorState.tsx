import * as React from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle, RotateCcw } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = 'Could not load data',
  message = 'Could not load the question bank. Check your internet connection and retry.',
  onRetry,
  className = '',
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={`flex flex-col items-center justify-center rounded-[20px] border border-rose-200 bg-rose-50/50 p-8 text-center dark:border-rose-950/60 dark:bg-rose-950/20 ${className}`}
    >
      <div className="mb-3 grid size-12 place-items-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-400">
        <AlertCircle className="size-6" />
      </div>
      <h3 className="font-display text-base font-bold text-[var(--text)]">{title}</h3>
      <p className="mt-1 max-w-md text-xs text-[var(--text-2)] leading-relaxed">{message}</p>
      {onRetry && (
        <Button size="sm" variant="outline" onClick={onRetry} className="mt-4 gap-2">
          <RotateCcw className="size-3.5" />
          <span>Retry</span>
        </Button>
      )}
    </div>
  );
}
