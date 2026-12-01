import * as React from 'react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  tone?: 'green' | 'pink' | 'yellow' | 'violet' | 'blue' | 'cyan';
  offset?: boolean;
  className?: string;
}

const TONE_STYLES = {
  green: { bg: 'bg-[#ecfdf3] dark:bg-[#0f1f1a]', tile: 'bg-[#22c55e] text-white', shadow: 'hover:shadow-[var(--sh-green)]' },
  pink: { bg: 'bg-[#fff1f3] dark:bg-[#201017]', tile: 'bg-[#f43f5e] text-white', shadow: 'hover:shadow-[var(--sh-pink)]' },
  yellow: { bg: 'bg-[#fffbeb] dark:bg-[#201b10]', tile: 'bg-[#f59e0b] text-white', shadow: 'hover:shadow-[var(--sh-orange)]' },
  violet: { bg: 'bg-[#f5f3ff] dark:bg-[#1a1228]', tile: 'bg-[#8b5cf6] text-white', shadow: 'hover:shadow-[var(--sh-violet)]' },
  blue: { bg: 'bg-[#eff6ff] dark:bg-[#0e1a33]', tile: 'bg-[#3b82f6] text-white', shadow: 'hover:shadow-[var(--sh-card-hover)]' },
  cyan: { bg: 'bg-[#ecfeff] dark:bg-[#091f26]', tile: 'bg-[#06b6d4] text-white', shadow: 'hover:shadow-[var(--sh-card-hover)]' },
};

export function FeatureCard({
  icon,
  title,
  description,
  tone = 'green',
  offset = false,
  className = '',
}: FeatureCardProps) {
  const currentTone = TONE_STYLES[tone];

  return (
    <div
      className={`feature flex flex-col justify-between rounded-[22px] border border-white/60 p-6 shadow-[var(--sh-card)] transition-all duration-300 hover:-translate-y-1.5 ${
        currentTone.bg
      } ${currentTone.shadow} ${offset ? 'lg:translate-y-6' : ''} ${className}`}
    >
      <div>
        <div
          className={`ic grid size-12 place-items-center rounded-2xl shadow-sm transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105 ${currentTone.tile}`}
        >
          {icon}
        </div>
        <h3 className="mt-4 font-display text-base font-bold text-[var(--text)]">{title}</h3>
        <p className="mt-1.5 text-sm text-[var(--text-2)] leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
