import * as React from 'react';
import { BadgeIndianRupee, Layers, LibraryBig, Timer } from 'lucide-react';

interface StatsStripProps {
  questionsCount?: number;
  papersCount?: number;
  modulesCount?: number;
  className?: string;
}

export function StatsStrip({
  questionsCount = 4568,
  papersCount = 3,
  modulesCount = 59,
  className = '',
}: StatsStripProps) {
  return (
    <div
      className={`stats-strip grid grid-cols-2 lg:grid-cols-4 gap-4 rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_24px_50px_-20px_rgba(37,99,235,0.35)] ${className}`}
    >
      {/* Tile 1 */}
      <div className="s flex items-center gap-3.5 rounded-xl p-2.5 transition-all duration-200 hover:-translate-y-0.5">
        <span className="tile grid size-11 shrink-0 place-items-center rounded-2xl bg-emerald-600 text-white shadow-xs">
          <LibraryBig className="size-5" />
        </span>
        <div>
          <b className="font-display text-xl font-extrabold text-[var(--text)] tracking-tight block">
            {questionsCount.toLocaleString('en-IN')}+
          </b>
          <span className="text-xs text-[var(--text-3)] font-medium">Bilingual questions</span>
        </div>
      </div>

      {/* Tile 2 */}
      <div className="s flex items-center gap-3.5 rounded-xl p-2.5 transition-all duration-200 hover:-translate-y-0.5">
        <span className="tile grid size-11 shrink-0 place-items-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300 shadow-xs">
          <Timer className="size-5" />
        </span>
        <div>
          <b className="font-display text-xl font-extrabold text-[var(--text)] tracking-tight block">
            {papersCount} papers
          </b>
          <span className="text-xs text-[var(--text-3)] font-medium">Real-exam mock tests</span>
        </div>
      </div>

      {/* Tile 3 */}
      <div className="s flex items-center gap-3.5 rounded-xl p-2.5 transition-all duration-200 hover:-translate-y-0.5">
        <span className="tile grid size-11 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-300 shadow-xs">
          <Layers className="size-5" />
        </span>
        <div>
          <b className="font-display text-xl font-extrabold text-[var(--text)] tracking-tight block">
            {modulesCount} modules
          </b>
          <span className="text-xs text-[var(--text-3)] font-medium">Across 2 exams</span>
        </div>
      </div>

      {/* Tile 4 */}
      <div className="s flex items-center gap-3.5 rounded-xl p-2.5 transition-all duration-200 hover:-translate-y-0.5">
        <span className="tile grid size-11 shrink-0 place-items-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300 shadow-xs">
          <BadgeIndianRupee className="size-5" />
        </span>
        <div>
          <b className="font-display text-xl font-extrabold text-[var(--text)] tracking-tight block">
            100% free
          </b>
          <span className="text-xs text-[var(--text-3)] font-medium">No sign-up, no ads</span>
        </div>
      </div>
    </div>
  );
}
