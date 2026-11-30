import * as React from 'react';

interface BarProps {
  value: number; // 0 to 100
  max?: number;
  color?: string;
  height?: number;
  targetLine?: number; // e.g. 85 for target accuracy line
  className?: string;
}

export function Bar({
  value,
  max = 100,
  color,
  height = 8,
  targetLine,
  className = '',
}: BarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div
      className={`relative w-full overflow-hidden rounded-full bg-[var(--surface-3)] ${className}`}
      style={{ height }}
    >
      <div
        className="h-full rounded-full transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
        style={{
          width: `${pct}%`,
          background: color || 'var(--grad-brand)',
        }}
      />
      {targetLine !== undefined && (
        <div
          title={`Target ${targetLine}%`}
          className="absolute top-0 bottom-0 w-0.5 bg-rose-500 z-10"
          style={{ left: `${targetLine}%` }}
        />
      )}
    </div>
  );
}
