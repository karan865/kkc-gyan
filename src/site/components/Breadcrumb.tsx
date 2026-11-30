import * as React from 'react';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className = '' }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumbs"
      className={`flex items-center gap-1.5 text-xs text-[var(--text-3)] mb-4 ${className}`}
    >
      <a href="/" className="flex items-center gap-1 hover:text-[var(--text)] transition-colors">
        <Home className="size-3.5" />
        <span className="sr-only">Home</span>
      </a>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={idx}>
            <ChevronRight className="size-3 text-[var(--text-3)]" />
            {isLast || !item.href ? (
              <span className="font-semibold text-[var(--text)]" aria-current={isLast ? 'page' : undefined}>
                {item.label}
              </span>
            ) : (
              <a href={item.href} className="hover:text-[var(--text)] transition-colors">
                {item.label}
              </a>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
