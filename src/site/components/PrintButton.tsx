import * as React from 'react';

type PrintMode = 'questions' | 'answers' | 'key';

interface Props {
  /** Optional label override (e.g. the exam name) for the hint line. */
  label?: string;
}

const MODE_LABELS: { mode: PrintMode; label: string }[] = [
  { mode: 'questions', label: 'Questions only' },
  { mode: 'answers', label: 'Questions + answers' },
  { mode: 'key', label: 'Answer key at end' },
];

/**
 * Print / "Save as PDF" control (S13).
 * Sets data-print-mode on <html>, opens <details>, optionally builds an answer-key
 * table from [data-correct-answer] elements, calls window.print(), then restores.
 */
export const PrintButton: React.FC<Props> = ({ label }) => {
  const [busy, setBusy] = React.useState(false);

  const run = React.useCallback((mode: PrintMode) => {
    if (typeof window === 'undefined') return;
    const html = document.documentElement;
    const prevTheme = html.dataset.theme;
    const prevMode = html.dataset.printMode;

    html.dataset.printMode = mode;
    // Dark theme must print as light.
    if (prevTheme === 'dark') {
      html.dataset.theme = 'light';
      html.style.colorScheme = 'light';
    }

    // Open every <details> so questions (and the static fallback) are visible.
    const opened: HTMLDetailsElement[] = [];
    document.querySelectorAll<HTMLDetailsElement>('details').forEach((d) => {
      if (!d.open) {
        d.open = true;
        opened.push(d);
      }
    });

    // Build the answer-key table at the end of the content in "key" mode.
    let keyEl: HTMLElement | null = null;
    if (mode === 'key') {
      const items = Array.from(
        document.querySelectorAll<HTMLElement>('[data-correct-answer]'),
      );
      if (items.length > 0) {
        keyEl = document.createElement('section');
        keyEl.id = 'print-answer-key';
        const heading = document.createElement('h2');
        heading.textContent = 'Answer Key';
        keyEl.appendChild(heading);

        const table = document.createElement('table');
        const tbody = document.createElement('tbody');
        const perRow = 4;
        for (let i = 0; i < items.length; i += perRow) {
          const tr = document.createElement('tr');
          for (let c = 0; c < perRow; c++) {
            const item = items[i + c];
            const td = document.createElement('td');
            if (item) {
              const qnum = item.dataset.qnum ?? String(i + c + 1);
              const ans = item.dataset.correctAnswer ?? '';
              td.textContent = `Q${qnum}: ${ans}`;
            }
            tr.appendChild(td);
          }
          tbody.appendChild(tr);
        }
        table.appendChild(tbody);
        keyEl.appendChild(table);
        (document.querySelector('main') ?? document.body).appendChild(keyEl);
      }
    }

    const cleanup = () => {
      html.removeAttribute('data-print-mode');
      if (prevMode) html.dataset.printMode = prevMode;
      if (prevTheme === 'dark') {
        html.dataset.theme = 'dark';
        html.style.colorScheme = 'dark';
      }
      opened.forEach((d) => {
        d.open = false;
      });
      keyEl?.remove();
      window.removeEventListener('afterprint', cleanup);
      setBusy(false);
    };

    window.addEventListener('afterprint', cleanup);
    setBusy(true);
    window.print();
  }, []);

  return (
    <div className="print-hide rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface-2)] p-4 space-y-2">
      <div>
        <p className="text-sm font-bold text-[var(--text)]">
          Download PDF (Print → Save as PDF)
        </p>
        <p className="text-xs text-[var(--text-2)]">
          {label ? `${label} · ` : ''}Choose a format, then pick “Save as PDF” in the print
          dialog. On mobile, open this page in Chrome and use Share → Print.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {MODE_LABELS.map(({ mode, label: modeLabel }) => (
          <button
            key={mode}
            type="button"
            disabled={busy}
            onClick={() => run(mode)}
            className="px-3 py-1.5 rounded-[var(--r-md)] text-xs font-semibold bg-[var(--brand)] text-white hover:opacity-90 disabled:opacity-50 cursor-pointer"
          >
            {modeLabel}
          </button>
        ))}
      </div>
    </div>
  );
};