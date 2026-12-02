import * as React from 'react';
import { DAILY_REBUILD } from '../../lib/dailyRebuild';
import { ShareButton } from '../ShareButton';
import { practiceApi } from '../../../mobile/services/api/practiceApi';

export interface DailyQuizQuestionProp {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation?: string;
  explanationHref?: string;
}

interface Props {
  examSlug: string;
  examName: string;
  date: string;
  questions: DailyQuizQuestionProp[];
  practiceHref: string;
}

export const DailyQuizIsland: React.FC<Props> = ({
  examSlug,
  examName,
  date,
  questions,
  practiceHref,
}) => {
  const doneKey = `dq:done:${examSlug}:${date}`;
  const streakKey = `dq:streak:${examSlug}`;

  const [answers, setAnswers] = React.useState<Record<string, number>>({});
  const [streak, setStreak] = React.useState<number>(0);
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    try {
      const savedDone = localStorage.getItem(doneKey);
      if (savedDone) {
        const parsed = JSON.parse(savedDone) as { answers?: Record<string, number> };
        if (parsed.answers) setAnswers(parsed.answers);
      }
      const savedStreak = localStorage.getItem(streakKey);
      if (savedStreak) {
        const parsed = JSON.parse(savedStreak) as { count?: number };
        if (typeof parsed.count === 'number') setStreak(parsed.count);
      }
    } catch {
      // ignore localStorage errors
    }
  }, [doneKey, streakKey]);

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctOptionIndex).length;
  const isComplete = answeredCount === questions.length && questions.length > 0;

  const handleSelect = async (q: DailyQuizQuestionProp, optIdx: number) => {
    if (answers[q.id] !== undefined) return;
    const next = { ...answers, [q.id]: optIdx };
    setAnswers(next);

    try {
      const selectedAnswer = (['A', 'B', 'C', 'D'] as const)[optIdx] ?? 'A';
      await practiceApi.answerQuestion({ questionId: q.id, selectedAnswer });
    } catch {
      // ignore if engine storage is unavailable
    }

    if (Object.keys(next).length === questions.length) {
      try {
        localStorage.setItem(doneKey, JSON.stringify({ answers: next }));
        const prevRaw = localStorage.getItem(streakKey);
        const prev = prevRaw ? (JSON.parse(prevRaw) as { lastDate?: string; count?: number }) : {};
        const nextCount = prev.lastDate === date ? prev.count ?? 1 : (prev.count ?? 0) + 1;
        localStorage.setItem(streakKey, JSON.stringify({ lastDate: date, count: nextCount }));
        setStreak(nextCount);
      } catch {
        // ignore
      }
    }
  };

  const handleShare = async () => {
    const text = `I scored ${correctCount}/${questions.length} on today's ${examName} Daily Quiz (${date}) on KKC Gyan!`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: `${examName} Daily Quiz`, text, url: window.location.href });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(`${text} ${window.location.href}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface-2)] text-xs">
        <span className="font-semibold text-[var(--text)]">
          Interactive Mode: {answeredCount}/{questions.length} answered · Score: {correctCount}/{questions.length}
        </span>
        {streak > 0 && (
          <span className="font-semibold text-[var(--brand)]">Daily streak: {streak} day{streak > 1 ? 's' : ''}</span>
        )}
      </div>

      {questions.map((q, idx) => {
        const chosen = answers[q.id];
        const locked = chosen !== undefined;
        return (
          <div key={q.id} className="p-4 rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface)] space-y-3">
            <p className="text-sm font-semibold text-[var(--text)]">
              <span className="text-[var(--text-3)] mr-1.5">Q{idx + 1}.</span>
              {q.question}
            </p>
            <div className="grid gap-2">
              {q.options.map((opt, optIdx) => {
                const isChosen = chosen === optIdx;
                const isCorrect = q.correctOptionIndex === optIdx;
                let cls = 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--brand)]';
                if (locked) {
                  if (isCorrect) cls = 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold';
                  else if (isChosen) cls = 'border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-300';
                  else cls = 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-3)]';
                }
                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={locked}
                    onClick={() => handleSelect(q, optIdx)}
                    className={`text-left px-3 py-2 rounded-[var(--r-md)] border text-xs transition ${cls}`}
                  >
                    <span className="font-semibold mr-1.5">{String.fromCharCode(65 + optIdx)}.</span>
                    {opt}
                  </button>
                );
              })}
            </div>
            {locked && q.explanation && (
              <div className="p-3 rounded-[var(--r-md)] bg-[var(--surface-2)] text-xs text-[var(--text-2)]">
                <strong className="text-[var(--text)]">Explanation: </strong>
                {q.explanation}
              </div>
            )}
            {locked && !q.explanation && q.explanationHref && (
              <a className="inline-block text-xs font-semibold text-[var(--brand)] underline" href={q.explanationHref}>
                Full explanation →
              </a>
            )}
          </div>
        );
      })}

      {isComplete && (
        <div className="p-5 rounded-[var(--r-lg)] border border-[var(--brand)] bg-[var(--surface)] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[var(--text)]">
              Quiz Complete: {correctCount}/{questions.length}
            </h3>
            <p className="text-xs text-[var(--text-2)]">
              {DAILY_REBUILD ? 'Come back tomorrow at 12:00 AM IST for 10 new questions.' : 'Try a mock test or topic practice next.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={practiceHref}
              className="px-3 py-1.5 rounded-[var(--r-sm)] text-xs font-semibold bg-[var(--brand)] text-white hover:opacity-90"
            >
              Practise these 10 again →
            </a>
            <button
              type="button"
              onClick={handleShare}
              className="px-3 py-1.5 rounded-[var(--r-sm)] text-xs font-semibold border border-[var(--border)] text-[var(--text)] hover:border-[var(--brand)]"
            >
              {copied ? 'Link copied!' : 'Share score'}
            </button>
          </div>
          <div className="w-full">
            <ShareButton
              examName={examName}
              testName={`Daily Quiz (${date})`}
              score={`${correctCount}/${questions.length}`}
              accuracy={`${Math.round((correctCount / Math.max(1, questions.length)) * 100)}%`}
              time="Daily"
              pagePath={typeof window !== 'undefined' ? window.location.pathname : '/daily-quiz/'}
              campaign="quiz"
            />
          </div>
        </div>
      )}
    </div>
  );
};
