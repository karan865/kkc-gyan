import * as React from 'react';
import { routes } from '../lib/routes';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Topic } from '../../mobile/types/topic';
import type { TopicPerformanceMetric } from '../../mobile/types/performance';
import { Flame, Play, Sparkles, Sprout, Zap, SlidersHorizontal } from 'lucide-react';

interface PracticeSetupPanelProps {
  topic: Topic | null;
  subjectName?: string;
  officialTitle?: string;
  officialQuestions?: number | null;
  officialMarks?: number | null;
  poolType?: 'Fixed' | 'Shared Pool';
  selectedChapter?: string | null;
  metric?: TopicPerformanceMetric | null;
  initialCount?: number;
  initialDifficulty?: 'Easy' | 'Medium' | 'Hard';
  studyPlanItemId?: string | null;
  fullPage?: boolean;
}

export function PracticeSetupPanel({
  topic,
  subjectName,
  officialTitle,
  officialQuestions,
  officialMarks,
  poolType,
  selectedChapter,
  metric,
  initialCount = 5,
  initialDifficulty,
  studyPlanItemId,
  fullPage = false,
}: PracticeSetupPanelProps) {
  const isCritical = metric?.status === 'CRITICAL';
  const defaultDifficulty = initialDifficulty || (isCritical ? 'Easy' : 'Medium');

  const [testSize, setTestSize] = React.useState<number>(initialCount);
  const [difficulty, setDifficulty] = React.useState<'Easy' | 'Medium' | 'Hard'>(defaultDifficulty);

  React.useEffect(() => {
    if (initialDifficulty) {
      setDifficulty(initialDifficulty);
    } else if (isCritical) {
      setDifficulty('Easy');
    }
  }, [initialDifficulty, isCritical, topic?._id, topic?.slug]);

  const handleStart = () => {
    if (!topic) return;
    const tId = topic._id || topic.slug;
    const params = new URLSearchParams();
    params.set('topicId', tId);
    params.set('difficulty', difficulty);
    params.set('count', testSize.toString());
    if (selectedChapter) {
      params.set('chapter', selectedChapter);
    }
    if (studyPlanItemId) {
      params.set('studyPlanItemId', studyPlanItemId);
    }
    window.location.href = `${routes.app.practice()}?${params.toString()}`;
  };

  if (!topic) {
    return (
      <aside className={`rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)] text-center ${fullPage ? 'max-w-md mx-auto my-12' : 'sticky top-[88px]'}`}>
        <div className="grid size-12 place-items-center rounded-2xl bg-[var(--surface-2)] text-[var(--brand)] mx-auto mb-3">
          <SlidersHorizontal className="size-6" />
        </div>
        <h3 className="font-display text-base font-bold text-[var(--text)]">Practice Setup</h3>
        <p className="mt-1 text-sm text-[var(--text-3)]">
          Select a topic from the list to customize question count and difficulty level.
        </p>
      </aside>
    );
  }

  const accuracy = metric?.attempted ? Math.round(metric.accuracy) : null;
  const attempted = metric?.attempted || 0;
  const totalQuestions = topic.totalQuestions || 0;

  return (
    <aside
      className={`rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)] space-y-6 ${
        fullPage ? 'max-w-lg mx-auto my-8' : 'sticky top-[88px]'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="size-4 text-[var(--brand)]" />
          <h3 className="font-display text-base font-bold text-[var(--text)]">
            Practice setup
          </h3>
        </div>
        {isCritical ? (
          <Badge variant="danger" className="text-xs">Critical topic</Badge>
        ) : (
          <Badge variant="brand" className="text-xs">Targeted practice</Badge>
        )}
      </div>

      {/* Topic Info */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)] block">
          Selected topic
        </span>
        <h4 className="mt-1 font-display text-base font-bold text-[var(--text)]">
          {officialTitle || topic.name}
        </h4>
        {selectedChapter && (
          <span className="mt-1.5 inline-flex items-center rounded-full border border-[var(--brand-200)] bg-[var(--brand-50)] px-2.5 py-0.5 text-xs font-semibold text-[var(--brand)]">
            Chapter: {selectedChapter}
          </span>
        )}
        {officialQuestions != null && officialMarks != null && (
          <p className="mt-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            Official Exam: {officialQuestions} {officialQuestions === 1 ? 'Q' : 'Qs'} · {officialMarks} Marks
            {poolType ? ` (${poolType})` : ''}
          </p>
        )}
        <p className="mt-0.5 text-sm text-[var(--text-3)] font-medium">
          {totalQuestions} bank questions • {attempted > 0 ? `${attempted} attempted (${accuracy}% acc.)` : 'Not started yet'}
        </p>
      </div>

      {/* Test Size */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)] block mb-2.5">
          Test size
        </span>
        <div className="grid grid-cols-3 gap-2">
          {[
            { size: 5, label: 'Quick Sprint' },
            { size: 10, label: 'Standard Test' },
            { size: 25, label: 'Full Mock' },
          ].map((s) => {
            const active = testSize === s.size;
            return (
              <button
                key={s.size}
                type="button"
                onClick={() => setTestSize(s.size)}
                className={`rounded-xl border p-2.5 text-center transition-all ${
                  active
                    ? 'border-[var(--brand)] bg-[var(--brand-50)] text-[var(--brand)] shadow-xs ring-1 ring-[var(--brand)]/20'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--brand-200)]'
                }`}
              >
                <b className="font-display text-lg block leading-none">{s.size}</b>
                <span className="text-xs text-[var(--text-3)] font-medium block mt-1">
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Difficulty Tier */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)] block mb-2.5">
          Difficulty
        </span>
        <div className="space-y-2">
          {[
            {
              tier: 'Easy' as const,
              desc: 'Build confidence & fundamentals',
              icon: Sprout,
              color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40',
            },
            {
              tier: 'Medium' as const,
              desc: 'Official exam level standard',
              icon: Flame,
              color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40',
            },
            {
              tier: 'Hard' as const,
              desc: 'Advanced / Topper ranker drill',
              icon: Zap,
              color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40',
            },
          ].map((d) => {
            const active = difficulty === d.tier;
            const Icon = d.icon;
            return (
              <button
                key={d.tier}
                type="button"
                onClick={() => setDifficulty(d.tier)}
                className={`w-full flex items-center gap-3 rounded-xl border p-3 text-left transition-all ${
                  active
                    ? 'border-[var(--brand)] bg-[var(--brand-50)] shadow-xs ring-1 ring-[var(--brand)]/20'
                    : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--brand-200)]'
                }`}
              >
                <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${d.color}`}>
                  <Icon className="size-4" />
                </span>
                <div className="grow">
                  <div className="flex items-center justify-between">
                    <b className="text-xs font-bold text-[var(--text)]">{d.tier}</b>
                    <span
                      className={`size-3.5 rounded-full border flex items-center justify-center ${
                        active ? 'border-[var(--brand)] bg-[var(--brand)]' : 'border-[var(--border)]'
                      }`}
                    >
                      {active && <span className="size-1.5 rounded-full bg-white" />}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--text-3)]">{d.desc}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Hint & CTA */}
      <div className="pt-2">
        <div className="flex items-center gap-1.5 text-xs text-[var(--text-3)] mb-4">
          <Sparkles className="size-3.5 text-[var(--brand)] shrink-0" />
          <span>Unseen questions are served first, then your past mistakes.</span>
        </div>

        <Button
          size="lg"
          onClick={handleStart}
          disabled={totalQuestions === 0}
          className="w-full gap-2 shadow-[var(--sh-cta)]"
        >
          <Play className="size-4 fill-current" />
          Start {testSize}-question practice
        </Button>
      </div>
    </aside>
  );
}

