import * as React from 'react';
import { useEffect, useState } from 'react';
import { FOCUS_CHANGE_EVENT, getFocusExam, setFocusExam } from '../lib/examFocus';

export interface ExamOption {
  slug: string;
  name: string;
}

export interface ExamChipProps {
  exams: ExamOption[];
}

export const ExamChip: React.FC<ExamChipProps> = ({ exams }) => {
  const [current, setCurrent] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setCurrent(getFocusExam());
    const onChange = (e: Event) => {
      const next = getFocusExam();
      setCurrent(next);
      if (e.type === FOCUS_CHANGE_EVENT) {
        const label = exams.find((x) => x.slug === next)?.name ?? 'All exams';
        setToast(`Showing ${label} content. Change anytime from the header.`);
        window.setTimeout(() => setToast(null), 3500);
      }
    };
    window.addEventListener(FOCUS_CHANGE_EVENT, onChange);
    window.addEventListener('storage', onChange);
    return () => {
      window.removeEventListener(FOCUS_CHANGE_EVENT, onChange);
      window.removeEventListener('storage', onChange);
    };
  }, [exams]);

  const activeName = exams.find((e) => e.slug === current)?.name;

  const select = (slug: string | null) => {
    setFocusExam(slug);
    setCurrent(slug);
    setOpen(false);
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--brand)] transition-colors"
      >
        {activeName ? <span>{activeName}</span> : <><span className="hidden min-[420px]:inline">Choose exam</span><span className="min-[420px]:hidden">Exam</span></>}
        <span aria-hidden="true">▾</span>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Select exam focus"
          className="absolute right-0 mt-1.5 w-48 rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface)] shadow-lg z-50 py-1"
        >
          {exams.map((ex) => (
            <button
              key={ex.slug}
              type="button"
              role="option"
              aria-selected={current === ex.slug}
              onClick={() => select(ex.slug)}
              className={`w-full text-left px-3 py-1.5 text-xs hover:bg-[var(--surface-2)] ${
                current === ex.slug ? 'font-bold text-[var(--brand)]' : 'text-[var(--text)]'
              }`}
            >
              {ex.name}
            </button>
          ))}
          <div className="my-1 border-t border-[var(--border)]" />
          <button
            type="button"
            role="option"
            aria-selected={current === null}
            onClick={() => select(null)}
            className={`w-full text-left px-3 py-1.5 text-xs hover:bg-[var(--surface-2)] ${
              current === null ? 'font-bold text-[var(--brand)]' : 'text-[var(--text-2)]'
            }`}
          >
            Show all exams
          </button>
        </div>
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[var(--text)] text-[var(--surface)] text-xs font-semibold shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
};
