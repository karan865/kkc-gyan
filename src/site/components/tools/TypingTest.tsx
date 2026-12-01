import * as React from 'react';
import { scoreTyping, type TypingScoreResult } from '../../lib/typingScore';
import type { TypingPreset } from '../../../data/tools/typing';
import type { TypingPassage } from '../../../data/tools/typingPassages';

interface HistoryEntry {
  date: string;
  preset: string;
  wpm: number;
  accuracy: number;
  errorPercent: number;
}

interface Props {
  preset: TypingPreset;
  passages: TypingPassage[];
}

const HISTORY_KEY = 'typing:history';

export const TypingTest: React.FC<Props> = ({ preset, passages }) => {
  const defaultMinutes = preset.durationMinutes ?? 15;
  const [durationMin, setDurationMin] = React.useState(defaultMinutes);
  const [passageIdx, setPassageIdx] = React.useState(0);
  const [typed, setTyped] = React.useState('');
  const [started, setStarted] = React.useState(false);
  const [secondsLeft, setSecondsLeft] = React.useState(defaultMinutes * 60);
  const [result, setResult] = React.useState<TypingScoreResult | null>(null);
  const [pasteMsg, setPasteMsg] = React.useState('');
  const [history, setHistory] = React.useState<HistoryEntry[]>([]);

  const passage = passages[passageIdx] ?? passages[0];

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (raw) setHistory(JSON.parse(raw) as HistoryEntry[]);
    } catch {
      // ignore
    }
  }, []);

  const finishTest = React.useCallback(
    (finalText: string, elapsedSec: number) => {
      const res = scoreTyping(passage.text, finalText, Math.max(elapsedSec / 60, 1 / 60));
      setResult(res);
      setStarted(false);
      const entry: HistoryEntry = {
        date: new Date().toISOString().slice(0, 10),
        preset: preset.title,
        wpm: res.grossWpm,
        accuracy: res.accuracyPercent,
        errorPercent: res.errorPercent,
      };
      setHistory((prev) => {
        const next = [entry, ...prev].slice(0, 20);
        try {
          localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    [passage.text, preset.title],
  );

  React.useEffect(() => {
    if (!started || result) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          finishTest(typed, durationMin * 60);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [started, result, typed, durationMin, finishTest]);

  const handleReset = (newIdx = passageIdx, newMin = durationMin) => {
    setPassageIdx(newIdx);
    setDurationMin(newMin);
    setTyped('');
    setStarted(false);
    setSecondsLeft(newMin * 60);
    setResult(null);
    setPasteMsg('');
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (result) return;
    if (!started) setStarted(true);
    setTyped(e.target.value);
  };

  const elapsedSec = Math.max(1, durationMin * 60 - secondsLeft);
  const liveWpm = started ? Math.round((typed.length / 5) / (elapsedSec / 60)) : 0;
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="space-y-4">
      <div className="sm:hidden p-3 rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface-2)] text-xs text-[var(--text-2)]">
        Tip: Use a physical keyboard for realistic exam typing practice.
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface)] text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-1.5 text-[var(--text-2)]">
            Passage:
            <select
              value={passageIdx}
              onChange={(e) => handleReset(Number(e.target.value), durationMin)}
              className="px-2 py-1 rounded border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]"
            >
              {passages.map((p, i) => (
                <option key={p.id} value={i}>{p.title}</option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-1.5 text-[var(--text-2)]">
            Duration:
            <select
              value={durationMin}
              onChange={(e) => handleReset(passageIdx, Number(e.target.value))}
              className="px-2 py-1 rounded border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]"
            >
              {[1, 2, 5, 10, 15].map((m) => (
                <option key={m} value={m}>{m} min</option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex items-center gap-3 font-mono font-bold text-[var(--text)]">
          <span>Time: {mm}:{ss}</span>
          <span>Keys: {typed.length}</span>
          <span>WPM: {liveWpm}</span>
        </div>
      </div>

      {/* Passage box */}
      <div className="p-4 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface)] text-sm leading-relaxed text-[var(--text)] select-none max-h-56 overflow-y-auto">
        {passage.text}
      </div>

      {/* Typing area */}
      <div className="space-y-2">
        <textarea
          aria-label="Typing practice input"
          rows={5}
          value={typed}
          disabled={Boolean(result)}
          onChange={handleChange}
          onPaste={(e) => {
            e.preventDefault();
            setPasteMsg('Paste is disabled during typing practice.');
          }}
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="off"
          placeholder="Start typing the passage above — timer begins on your first keystroke..."
          className="w-full p-3 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface-2)] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--brand)]"
        />
        {pasteMsg && <p className="text-xs text-amber-600 dark:text-amber-400">{pasteMsg}</p>}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {!result && (
          <button
            type="button"
            onClick={() => finishTest(typed, elapsedSec)}
            disabled={!started}
            className="px-4 py-2 rounded-[var(--r-md)] text-xs font-semibold bg-[var(--brand)] text-white hover:opacity-90 disabled:opacity-50"
          >
            Submit Test
          </button>
        )}
        <button
          type="button"
          onClick={() => handleReset(passageIdx, durationMin)}
          className="px-4 py-2 rounded-[var(--r-md)] text-xs font-semibold border border-[var(--border)] text-[var(--text)] hover:border-[var(--brand)]"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={() => handleReset(Math.floor(Math.random() * passages.length), durationMin)}
          className="px-4 py-2 rounded-[var(--r-md)] text-xs font-semibold border border-[var(--border)] text-[var(--text)] hover:border-[var(--brand)]"
        >
          Random Passage
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="p-5 rounded-[var(--r-lg)] border border-[var(--brand)] bg-[var(--surface)] space-y-3">
          <h3 className="text-base font-bold text-[var(--text)]">Typing Test Result</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-2.5 rounded bg-[var(--surface-2)]">
              <div className="text-[var(--text-3)]">Gross WPM</div>
              <div className="text-base font-bold text-[var(--text)]">{result.grossWpm}</div>
            </div>
            <div className="p-2.5 rounded bg-[var(--surface-2)]">
              <div className="text-[var(--text-3)]">Net WPM</div>
              <div className="text-base font-bold text-[var(--text)]">{result.netWpm}</div>
            </div>
            <div className="p-2.5 rounded bg-[var(--surface-2)]">
              <div className="text-[var(--text-3)]">Key Depressions</div>
              <div className="text-base font-bold text-[var(--text)]">{result.keyDepressions}</div>
            </div>
            <div className="p-2.5 rounded bg-[var(--surface-2)]">
              <div className="text-[var(--text-3)]">Error % (approx.)</div>
              <div className="text-base font-bold text-[var(--text)]">{result.errorPercent}%</div>
            </div>
          </div>
          <p className="text-xs text-[var(--text-2)]">
            Full errors: {result.fullErrors} · Half errors: {result.halfErrors} · Accuracy: {result.accuracyPercent}%
          </p>
        </div>
      )}

      {/* History */}
      {history.length > 0 && (
        <div className="p-4 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface)]">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)] mb-2">Recent Attempts</h4>
          <div className="space-y-1 text-xs">
            {history.slice(0, 5).map((h, i) => (
              <div key={i} className="flex items-center justify-between text-[var(--text-2)]">
                <span>{h.date} · {h.preset}</span>
                <span className="font-semibold text-[var(--text)]">{h.wpm} WPM · {h.errorPercent}% err</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
