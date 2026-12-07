import * as React from 'react';
import { useEffect, useState } from 'react';
import { FOCUS_CHANGE_EVENT, getFocusExam, setFocusExam } from '../lib/examFocus';
import { routes } from '../lib/routes';

export interface OtherExamBannerProps {
  pageExamSlug: string;
  pageExamName: string;
}

const EXAM_NAMES: Record<string, string> = {
  'ssc-cgl': 'SSC CGL',
  jpsc: 'JPSC',
};

export const OtherExamBanner: React.FC<OtherExamBannerProps> = ({
  pageExamSlug,
  pageExamName,
}) => {
  const [focus, setFocus] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setFocus(getFocusExam());
    const onChange = () => {
      setFocus(getFocusExam());
      setDismissed(false);
    };
    window.addEventListener(FOCUS_CHANGE_EVENT, onChange);
    return () => window.removeEventListener(FOCUS_CHANGE_EVENT, onChange);
  }, []);

  if (dismissed || !focus || focus === pageExamSlug) return null;

  const focusName = EXAM_NAMES[focus] ?? focus.toUpperCase();

  return (
    <aside
      aria-label="Exam focus notice"
      className="mb-4 p-3 rounded-[var(--r-md)] border border-[var(--brand)] bg-[var(--surface-2)] flex flex-wrap items-center justify-between gap-2 text-xs"
    >
      <p className="text-[var(--text)]">
        This page is for <strong>{pageExamName}</strong>. You&apos;re preparing for{' '}
        <strong>{focusName}</strong>.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={focus === 'jpsc' ? routes.examPage('jpsc', 'practice') : routes.examHub(focus)}
          className="px-2.5 py-1 rounded-[var(--r-sm)] font-semibold bg-[var(--brand)] text-white hover:opacity-90"
        >
          Go to {focusName}
        </a>
        <button
          type="button"
          onClick={() => setFocusExam(pageExamSlug)}
          className="px-2.5 py-1 rounded-[var(--r-sm)] font-semibold border border-[var(--border)] text-[var(--text)] hover:border-[var(--brand)]"
        >
          Switch to {pageExamName}
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss notice"
          className="px-1.5 py-1 text-[var(--text-3)] hover:text-[var(--text)]"
        >
          ✕
        </button>
      </div>
    </aside>
  );
};
