import * as React from 'react';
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

/**
 * Subject card (W1 §11): tinted with the subject colour, 4 px colour strip on top,
 * coloured hover shadow. "Coming soon" subjects (0 questions) are not links.
 */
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
  const style = {
    '--c': color,
    background: isSoon
      ? 'var(--surface)'
      : `linear-gradient(180deg, color-mix(in srgb, ${color} 16%, var(--surface)) 0%, color-mix(in srgb, ${color} 5%, var(--surface)) 100%)`,
  } as React.CSSProperties;

  const body = (
    <>
      {!isSoon && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1"
          style={{ background: `linear-gradient(90deg, ${color}, color-mix(in srgb, ${color} 55%, #06b6d4))` }}
        />
      )}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span
            className="tile grid size-10 place-items-center rounded-xl text-xl shadow-xs transition-transform duration-300"
            style={{ background: bgLight }}
          >
            {icon}
          </span>
          {isSoon ? (
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 text-xs font-semibold text-[var(--text-3)]">
              Coming soon
            </span>
          ) : (
            badge && (
              <span
                className="rounded-full border px-2 py-0.5 text-xs font-semibold"
                style={{
                  color,
                  borderColor: `color-mix(in srgb, ${color} 30%, transparent)`,
                  background: `color-mix(in srgb, ${color} 8%, var(--surface))`,
                }}
              >
                {badge}
              </span>
            )
          )}
        </div>

        <h3 className="font-display text-base font-bold text-[var(--text)] leading-snug">{name}</h3>
      </div>

      <div className="mt-4 pt-3 border-t border-[var(--border)]">
        {isSoon ? (
          <p className="text-sm text-[var(--text-3)]">Questions coming soon</p>
        ) : (
          <div className="flex items-center justify-between text-xs text-[var(--text-3)] mb-1.5">
            <span>
              <b className="text-[var(--text-2)]">{questionCount}</b> Questions
            </span>
            {topicCount !== undefined && (
              <span>
                <b className="text-[var(--text-2)]">{topicCount}</b> Topics
              </span>
            )}
          </div>
        )}

        {!isSoon && accuracy !== undefined && accuracy !== null && (
          <div className="mt-2">
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-2)] mb-1">
              <span>Accuracy</span>
              <span>{Math.round(accuracy)}%</span>
            </div>
            <Bar value={accuracy} height={6} targetLine={85} />
          </div>
        )}
      </div>
    </>
  );

  const base = `subject-card relative overflow-hidden flex flex-col justify-between rounded-[20px] border border-[var(--border)] p-5 ${className}`;

  if (isSoon) {
    return (
      <div className={`${base} opacity-65 cursor-default`} style={style} aria-disabled="true">
        {body}
      </div>
    );
  }

  return (
    <a
      href={href}
      style={style}
      className={`${base} shadow-[var(--sh-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--c)_35%,transparent)] hover:shadow-[0_18px_38px_-12px_color-mix(in_srgb,var(--c)_40%,transparent)]`}
    >
      {body}
    </a>
  );
}
