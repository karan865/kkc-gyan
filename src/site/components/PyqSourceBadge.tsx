import { Landmark } from 'lucide-react';

export interface PyqSourceBadgeProps {
  pyqExam?: string;
  pyqPaper?: string;
  pyqYear?: number;
  /** True only when the question was checked against the official paper (VERIFIED_PYQ_SETS). */
  pyqVerified?: boolean;
  className?: string;
  compact?: boolean;
}

/**
 * Shows which exam and year a question is reported from, on the right of the question header.
 * Unverified sources read "Reported", never "PYQ": the label is a factual claim and needs the official paper.
 */
export function PyqSourceBadge({
  pyqExam,
  pyqPaper,
  pyqYear,
  pyqVerified = false,
  className = '',
  compact = false,
}: PyqSourceBadgeProps) {
  const exam = (pyqExam || '').trim();
  const paper = (pyqPaper || '').trim();
  const year = typeof pyqYear === 'number' && Number.isFinite(pyqYear) ? pyqYear : null;

  // The build only sends a source when both exam and year are known; never show a guess.
  if (!exam || !year) return null;

  const shortPaper =
    paper && paper.length <= 20 && !paper.toLowerCase().includes(exam.toLowerCase()) ? paper : '';

  const prefix = pyqVerified ? 'PYQ' : 'Reported';
  const mainLabel = `${exam} · ${year}`;

  const tooltip = pyqVerified
    ? ['Previous year question, checked against the official paper', exam, paper, String(year)]
    : ['Reported as asked in', exam, paper, String(year), 'not yet checked against the official paper'];

  const tone = pyqVerified
    ? 'border-amber-300/90 bg-amber-50/95 text-amber-900 dark:border-amber-700/80 dark:bg-amber-950/55 dark:text-amber-200'
    : 'border-slate-300/90 bg-slate-50/95 text-slate-700 dark:border-slate-600/80 dark:bg-slate-800/60 dark:text-slate-200';

  return (
    <span
      title={tooltip.filter(Boolean).join(' — ')}
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold shadow-2xs whitespace-nowrap ${tone} ${className}`}
    >
      <Landmark className="size-3 shrink-0 opacity-80" />
      <span>{`${prefix} · ${mainLabel}`}</span>
      {!compact && shortPaper && (
        <span className="hidden md:inline font-medium opacity-85">({shortPaper})</span>
      )}
    </span>
  );
}
