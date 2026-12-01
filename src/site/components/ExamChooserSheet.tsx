import * as React from 'react';
import { useEffect, useState } from 'react';
import {
  SESSION_PV_KEY,
  dismissChooser,
  getChooserDelayMs,
  isSearchEngineReferrer,
  hasExplicitFocusPref,
  isChooserDismissed,
  setFocusExam,
} from '../lib/examFocus';
import type { ExamOption } from './ExamChip';

export interface ExamChooserSheetProps {
  exams: ExamOption[];
}

export const ExamChooserSheet: React.FC<ExamChooserSheetProps> = ({ exams }) => {
  const [visible, setVisible] = useState(false);
  const [hintSlug, setHintSlug] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (hasExplicitFocusPref() || isChooserDismissed()) return;

    const path = window.location.pathname;
    const matched = exams.find((e) => path.startsWith(`/${e.slug}/`));
    if (matched) setHintSlug(matched.slug);

    let pv = 1;
    try {
      pv = Number(sessionStorage.getItem(SESSION_PV_KEY) || '0') + 1;
      sessionStorage.setItem(SESSION_PV_KEY, String(pv));
    } catch {
      // ignore
    }

    const delay = getChooserDelayMs(path, pv, isSearchEngineReferrer(document.referrer));
    if (delay === null) return;

    const timer = window.setTimeout(() => setVisible(true), delay);
    return () => window.clearTimeout(timer);
  }, [exams]);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismissChooser();
        setVisible(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible]);

  if (!visible) return null;

  const choose = (slug: string | null) => {
    setFocusExam(slug);
    setVisible(false);
  };

  const close = () => {
    dismissChooser();
    setVisible(false);
  };

  const hintExam = exams.find((e) => e.slug === hintSlug);

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-label="Which exam are you preparing for?"
      className="fixed bottom-0 inset-x-0 md:inset-x-auto md:right-4 md:bottom-4 md:w-80 max-h-[30vh] md:max-h-[24vh] overflow-y-auto z-40 rounded-t-2xl md:rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl p-4 space-y-3"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-bold text-[var(--text)]">
            {hintExam ? `Preparing for ${hintExam.name}?` : 'Which exam are you preparing for?'}
          </p>
          <p className="text-xs text-[var(--text-2)]">
            Filter menus and lists to your exam. Switch anytime.
          </p>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Close exam chooser"
          className="text-xs px-2 py-1 rounded border border-[var(--border)] text-[var(--text-2)] hover:text-[var(--text)]"
        >
          ✕
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {exams.map((ex) => (
          <button
            key={ex.slug}
            type="button"
            onClick={() => choose(ex.slug)}
            className={`px-3 py-1.5 rounded-[var(--r-sm)] text-xs font-semibold border transition-colors ${
              hintSlug === ex.slug
                ? 'bg-[var(--brand)] text-white border-[var(--brand)]'
                : 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--brand)]'
            }`}
          >
            {ex.name}
          </button>
        ))}
        <button
          type="button"
          onClick={() => choose(null)}
          className="px-3 py-1.5 rounded-[var(--r-sm)] text-xs font-medium border border-[var(--border)] text-[var(--text-2)] hover:text-[var(--text)]"
        >
          Show me everything
        </button>
      </div>
    </aside>
  );
};
