import * as React from 'react';
import { ArrowLeftRight } from 'lucide-react';

interface TabItem {
  id: string;
  label: string;
  href: string;
}

interface AnchorTabsProps {
  tabs: TabItem[];
  activeId: string;
  onSwitchExam?: () => void;
  /** Renders a "Switch exam" link (static pages cannot pass callbacks). */
  switchHref?: string;
  className?: string;
}

export function AnchorTabs({ tabs, activeId, onSwitchExam, switchHref, className = '' }: AnchorTabsProps) {
  const [current, setCurrent] = React.useState(activeId || tabs[0]?.id);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;
      for (let i = tabs.length - 1; i >= 0; i--) {
        const el = document.querySelector(tabs[i].href);
        if (el) {
          const top = (el as HTMLElement).offsetTop;
          if (scrollPos >= top) {
            setCurrent(tabs[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tabs]);

  return (
    <div
      className={`sticky top-[68px] z-30 border-b border-[var(--border)] bg-white/94 backdrop-blur-md dark:bg-[#0f1626]/94 ${className}`}
    >
      <div className="container flex items-center justify-between overflow-x-auto py-0">
        <div className="flex items-center gap-6">
          {tabs.map((tab) => {
            const active = current === tab.id;
            return (
              <a
                key={tab.id}
                href={tab.href}
                onClick={() => setCurrent(tab.id)}
                className={`relative py-3.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'text-[var(--brand)] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2.5px] after:bg-[var(--brand)]'
                    : 'text-[var(--text-2)] hover:text-[var(--text)]'
                }`}
              >
                {tab.label}
              </a>
            );
          })}
        </div>

        {switchHref && !onSwitchExam && (
          <a
            href={switchHref}
            className="flex items-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold text-[var(--text-2)] hover:text-[var(--brand)] hover:bg-[var(--brand-50)] transition-colors shrink-0"
          >
            <ArrowLeftRight className="size-3.5" />
            <span>Switch exam</span>
          </a>
        )}
        {onSwitchExam && (
          <button
            type="button"
            onClick={onSwitchExam}
            className="flex items-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold text-[var(--brand)] hover:bg-[var(--brand-50)] transition-colors shrink-0"
          >
            <ArrowLeftRight className="size-3.5" />
            <span className="hidden sm:inline">Switch Exam</span>
          </button>
        )}
      </div>
    </div>
  );
}
