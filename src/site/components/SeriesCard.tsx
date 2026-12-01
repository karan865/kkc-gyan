import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

interface SeriesCardProps {
  logo: string;
  bgLight?: string;
  title: string;
  meta: string;
  badges?: { text: string; variant?: 'default' | 'brand' | 'success' | 'danger' | 'warning' | 'info' | 'neutral' | 'free' }[];
  bullets: string[];
  href: string;
  buttonLabel?: string;
  accentVariant?: 'purple' | 'blue' | 'green' | 'violet';
  className?: string;
}

export function SeriesCard({
  logo,
  bgLight = '#eff6ff',
  title,
  meta,
  badges = [],
  bullets,
  href,
  buttonLabel = 'View test',
  accentVariant = 'purple',
  className = '',
}: SeriesCardProps) {
  const buttonGradient =
    accentVariant === 'purple'
      ? 'bg-gradient-to-r from-purple-700 to-indigo-600 hover:brightness-105 text-white shadow-[var(--sh-cta)]'
      : accentVariant === 'green'
        ? 'bg-gradient-to-r from-emerald-600 to-green-500 hover:brightness-105 text-white shadow-[var(--sh-green)]'
        : accentVariant === 'violet'
          ? 'bg-gradient-to-r from-purple-600 to-pink-500 hover:brightness-105 text-white'
          : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:brightness-105 text-white';

  return (
    <div
      data-accent={accentVariant}
      className={`series-card relative overflow-hidden flex flex-col justify-between rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--sh-card-hover)] ${className}`}
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <span
            className="grid size-11 place-items-center rounded-2xl text-xl shadow-xs"
            style={{ background: bgLight }}
          >
            {logo}
          </span>
          <Badge variant="free">FREE</Badge>
        </div>

        <h3 className="font-display text-base font-bold text-[var(--text)] leading-snug">
          {title}
        </h3>
        <p className="mt-1 text-sm text-[var(--text-3)]">{meta}</p>

        {badges.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {badges.map((b, i) => (
              <Badge key={i} variant={b.variant || 'neutral'} className="text-xs">
                {b.text}
              </Badge>
            ))}
          </div>
        )}

        <ul className="mt-4 space-y-2 text-xs text-[var(--text-2)] border-t border-[var(--border)] pt-4">
          {bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <Check className="size-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <a href={href} className="block w-full">
          <Button
            className={`w-full font-semibold text-white shadow-sm ${buttonGradient}`}
            size="default"
          >
            {buttonLabel}
          </Button>
        </a>
      </div>
    </div>
  );
}
