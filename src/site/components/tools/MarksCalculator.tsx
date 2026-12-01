import * as React from 'react';
import { useState } from 'react';
import { parseResponseSheetByExam, scoreResponseSheet, type ScoreSummary } from '../../lib/responseSheet';

export interface MarksCalculatorProps {
  examSlug: string;
  examName: string;
  marksPerCorrect: number;
  negativePerWrong: number;
  cutoffHref?: string;
}

export const MarksCalculator: React.FC<MarksCalculatorProps> = ({
  examSlug,
  examName,
  marksPerCorrect,
  negativePerWrong,
  cutoffHref,
}) => {
  const [summary, setSummary] = useState<ScoreSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setSummary(null);
    setFileName(file.name);

    try {
      const html = await file.text();
      const parsed = parseResponseSheetByExam(examSlug, html);
      const scored = scoreResponseSheet(parsed, marksPerCorrect, negativePerWrong);
      setSummary(scored);
    } catch (err) {
      setError((err as Error)?.message || "This response sheet format isn't supported yet");
    }
  };

  return (
    <div className="p-5 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface)] space-y-4">
      <div>
        <h2 className="text-base font-bold text-[var(--text)]">
          Upload Saved {examName} Response Sheet (.html)
        </h2>
        <p className="text-xs text-[var(--text-2)] mt-1">
          Everything is calculated locally in your browser. Nothing leaves your device.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <label className="px-4 py-2 rounded-[var(--r-sm)] text-xs font-semibold bg-[var(--brand)] text-white cursor-pointer hover:opacity-90">
          Choose Response Sheet HTML
          <input
            type="file"
            accept=".html,.htm,text/html"
            onChange={handleFile}
            className="hidden"
          />
        </label>
        {fileName && <span className="text-xs text-[var(--text-2)]">{fileName}</span>}
      </div>

      {error && (
        <div className="p-3 rounded-[var(--r-sm)] border border-rose-500/40 bg-rose-500/10 text-xs text-rose-700 dark:text-rose-300" role="alert">
          {error}
        </div>
      )}

      {summary && (
        <div className="space-y-4">
          <div className="p-4 rounded-[var(--r-md)] border border-[var(--brand)] bg-[var(--surface-2)] flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-wider text-[var(--text-3)] font-semibold">Total Raw Score</p>
              <p className="text-2xl font-extrabold text-[var(--text)]">{summary.totalMarks}</p>
            </div>
            <div className="text-xs text-[var(--text-2)] space-y-0.5">
              <p>Attempted: <strong>{summary.totalAttempted}</strong> / {summary.totalQuestions}</p>
              <p>Correct: <strong className="text-emerald-600">{summary.totalCorrect}</strong> · Wrong: <strong className="text-rose-600">{summary.totalWrong}</strong></p>
            </div>
            {cutoffHref && (
              <a href={cutoffHref} className="text-xs font-semibold text-[var(--brand)] hover:underline">
                Compare with past cut-offs →
              </a>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-[var(--border)] text-left text-[var(--text-3)]">
                  <th className="py-2 pr-3">Section</th>
                  <th className="py-2 px-2">Attempted</th>
                  <th className="py-2 px-2">Correct</th>
                  <th className="py-2 px-2">Wrong</th>
                  <th className="py-2 px-2">Unattempted</th>
                  <th className="py-2 pl-2 text-right">Marks</th>
                </tr>
              </thead>
              <tbody>
                {summary.sections.map((sec) => (
                  <tr key={sec.name} className="border-b border-[var(--border)]">
                    <td className="py-2 pr-3 font-medium text-[var(--text)]">{sec.name}</td>
                    <td className="py-2 px-2">{sec.attempted}</td>
                    <td className="py-2 px-2 text-emerald-600 font-semibold">{sec.correct}</td>
                    <td className="py-2 px-2 text-rose-600 font-semibold">{sec.wrong}</td>
                    <td className="py-2 px-2">{sec.unattempted}</td>
                    <td className="py-2 pl-2 text-right font-bold">{sec.marks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-[var(--text-3)]">
            Note: This is your raw score (+{marksPerCorrect} / -{negativePerWrong}). Official normalised marks depend on shift difficulty and commission formula.
          </p>
        </div>
      )}
    </div>
  );
};
