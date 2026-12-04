import { RichText } from './RichText';

interface PassageBoxProps {
  passageText?: string;
  label?: string;
  className?: string;
}

/** Shared bordered passage container for reading comprehension & cloze questions. */
export function PassageBox({
  passageText,
  label = 'Read the passage carefully',
  className = '',
}: PassageBoxProps) {
  const clean = passageText?.trim();
  if (!clean) return null;

  return (
    <div
      className={`rounded-2xl border border-[var(--border)] bg-[var(--surface-2)]/70 p-4 sm:p-5 space-y-2 ${className}`}
    >
      <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--brand)]">
        {label}
      </div>
      <RichText
        text={clean}
        className="whitespace-pre-line text-sm sm:text-[15px] leading-relaxed text-[var(--text)]"
      />
    </div>
  );
}
