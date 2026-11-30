import * as React from 'react';
import { Badge } from '@/components/ui/badge';

export interface PillTabItem {
  id: string;
  label: string;
  count?: number;
  badge?: string;
  disabled?: boolean;
}

interface PillTabsProps {
  items: PillTabItem[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
}

export function PillTabs({ items, value, onChange, className = '' }: PillTabsProps) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            disabled={item.disabled}
            onClick={() => !item.disabled && onChange(item.id)}
            className={`group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
              active
                ? 'bg-gradient-to-r from-[#2563eb] to-[#06b6d4] text-white shadow-[0_8px_18px_-8px_rgba(37,99,235,0.6)]'
                : item.disabled
                  ? 'cursor-not-allowed opacity-50 bg-[var(--surface-2)] text-[var(--text-3)]'
                  : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--text-2)] hover:border-[var(--brand)] hover:text-[var(--brand)] hover:bg-[var(--brand-50)] shadow-xs'
            }`}
          >
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10.5px] ${
                  active ? 'bg-white/20 text-white' : 'bg-[var(--surface-2)] text-[var(--text-3)]'
                }`}
              >
                {item.count}
              </span>
            )}
            {item.badge && (
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                  active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
