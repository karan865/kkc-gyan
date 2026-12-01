import * as React from 'react';
import { Award, FileText, Layers, Users } from 'lucide-react';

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
      className={`stats-strip-card grid grid-cols-2 lg:grid-cols-4 items-center gap-4 lg:gap-0 p-5 sm:p-7 bg-[var(--surface)] border border-[var(--border)] rounded-[28px] shadow-[0_30px_60px_-28px_rgba(109,40,217,0.35)] ${className}`}
    >
      {/* Cell 1: Questions */}
      <div className="stats-cell flex items-center gap-4 px-2 sm:px-4 lg:px-[1vw] py-2 lg:justify-center transition-transform duration-200 hover:-translate-y-0.5">
        <span className="tile grid size-14 sm:size-16 lg:size-[clamp(46px,3.9vw,64px)] shrink-0 place-items-center rounded-full bg-[#e7f8f0] text-[#16a34a] shadow-xs">
          <Users className="size-7" strokeWidth={2} />
        </span>
        <div>
          <b className="font-display text-2xl sm:text-[26px] lg:text-[clamp(20px,1.75vw,30px)] font-extrabold text-[var(--text)] tracking-tight block leading-tight lg:whitespace-nowrap">
            {questionsCount.toLocaleString('en-IN')}+
          </b>
          <span className="text-xs sm:text-sm text-[var(--text-2)] font-medium lg:whitespace-nowrap">Unique Questions</span>
        </div>
      </div>

      {/* Cell 2: Papers */}
      <div className="stats-cell flex items-center gap-4 px-2 sm:px-4 lg:px-[1vw] py-2 lg:justify-center transition-transform duration-200 hover:-translate-y-0.5">
        <span className="tile grid size-14 sm:size-16 lg:size-[clamp(46px,3.9vw,64px)] shrink-0 place-items-center rounded-full bg-[#fff1e3] text-[#ea580c] shadow-xs">
          <FileText className="size-7" strokeWidth={2} />
        </span>
        <div>
          <b className="font-display text-2xl sm:text-[26px] lg:text-[clamp(20px,1.75vw,30px)] font-extrabold text-[var(--text)] tracking-tight block leading-tight lg:whitespace-nowrap">
            {papersCount} Papers
          </b>
          <span className="text-xs sm:text-sm text-[var(--text-2)] font-medium lg:whitespace-nowrap">Full Exam Practice</span>
        </div>
      </div>

      {/* Cell 3: Modules */}
      <div className="stats-cell flex items-center gap-4 px-2 sm:px-4 lg:px-[1vw] py-2 lg:justify-center transition-transform duration-200 hover:-translate-y-0.5">
        <span className="tile grid size-14 sm:size-16 lg:size-[clamp(46px,3.9vw,64px)] shrink-0 place-items-center rounded-full bg-[#e8f0ff] text-[#2563eb] shadow-xs">
          <Layers className="size-7" strokeWidth={2} />
        </span>
        <div>
          <b className="font-display text-2xl sm:text-[26px] lg:text-[clamp(20px,1.75vw,30px)] font-extrabold text-[var(--text)] tracking-tight block leading-tight lg:whitespace-nowrap">
            {modulesCount} Modules
          </b>
          <span className="text-xs sm:text-sm text-[var(--text-2)] font-medium lg:whitespace-nowrap">Cover All Topics</span>
        </div>
      </div>

      {/* Cell 4: 100% Free */}
      <div className="stats-cell flex items-center gap-4 px-2 sm:px-4 lg:px-[1vw] py-2 lg:justify-center transition-transform duration-200 hover:-translate-y-0.5">
        <span className="tile grid size-14 sm:size-16 lg:size-[clamp(46px,3.9vw,64px)] shrink-0 place-items-center rounded-full bg-[#ffe8f0] text-[#e11d48] shadow-xs">
          <Award className="size-7" strokeWidth={2} />
        </span>
        <div>
          <b className="font-display text-2xl sm:text-[26px] lg:text-[clamp(20px,1.75vw,30px)] font-extrabold text-[var(--text)] tracking-tight block leading-tight lg:whitespace-nowrap">
            100% Free
          </b>
          <span className="text-xs sm:text-sm text-[var(--text-2)] font-medium lg:whitespace-nowrap">No Signup &bull; No Hidden Fees</span>
        </div>
      </div>
    </div>
  );
}
