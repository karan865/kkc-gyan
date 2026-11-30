import * as React from 'react';
import { SiteProviders } from '../providers/SiteProviders';
import { useExam } from '../../mobile/context/ExamContext';
import { studyPlanApi } from '../../mobile/services/api/studyPlanApi';
import { streakApi } from '../../mobile/services/api/streakApi';
import { Breadcrumb } from './Breadcrumb';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { DailyStudyPlanSummary, StudyPlanItem } from '../../mobile/types/studyPlan';
import type { StudyStreakSummary } from '../../mobile/types/streak';
import {
  AlertTriangle,
  BookOpen,
  CalendarCheck2,
  Check,
  CheckCircle2,
  FileText,
  Flame,
  PartyPopper,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

function PlanInner() {
  const { activeExam } = useExam();

  const [plan, setPlan] = React.useState<DailyStudyPlanSummary | null>(null);
  const [streak, setStreak] = React.useState<StudyStreakSummary | null>(null);
  const [loading, setLoading] = React.useState(true);

  const loadData = React.useCallback(async () => {
    setLoading(true);
    try {
      const [p, s] = await Promise.all([
        studyPlanApi.getTodayStudyPlan(activeExam.slug),
        streakApi.getStudyStreak().catch(() => null),
      ]);
      setPlan(p);
      setStreak(s);
    } catch {
      // Ignored
    } finally {
      setLoading(false);
    }
  }, [activeExam.slug]);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const handleUpdateGoal = async (newGoal: number) => {
    if (!plan) return;
    if (plan.status === 'IN_PROGRESS') {
      if (
        !confirm(
          `Change your daily goal to ${newGoal} questions? Your current progress today will be retained.`
        )
      ) {
        return;
      }
    }
    try {
      const updated = await studyPlanApi.updateDailyGoal(newGoal, activeExam.slug);
      setPlan(updated);
    } catch {
      // Ignored
    }
  };

  const handleStartPlan = async () => {
    try {
      const res = await studyPlanApi.startStudyPlan(activeExam.slug);
      if (res?.nextItem) {
        handleStartItem(res.nextItem);
      } else {
        loadData();
      }
    } catch {
      loadData();
    }
  };

  const handleStartItem = (item: StudyPlanItem) => {
    if (item.type === 'REVISION') {
      window.location.href = `/revision?studyPlanItemId=${encodeURIComponent(item.id)}`;
    } else if (item.type === 'MINI_MOCK') {
      window.location.href = `/practice?mode=mini-mock&studyPlanItemId=${encodeURIComponent(item.id)}`;
    } else if (item.topicId) {
      window.location.href = `/practice?topicId=${encodeURIComponent(item.topicId)}&difficulty=${item.difficulty || 'Medium'}&studyPlanItemId=${encodeURIComponent(item.id)}`;
    } else {
      window.location.href = `/practice?studyPlanItemId=${encodeURIComponent(item.id)}`;
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center">
        <div className="inline-block size-8 animate-spin rounded-full border-3 border-[var(--brand)] border-t-transparent" />
      </div>
    );
  }

  const completedCount = plan?.completedQuestions || 0;
  const goalCount = plan?.goalQuestions || 35;
  const progressPct = Math.min(100, Math.round((completedCount / (goalCount || 1)) * 100));
  const isGoalComplete = plan?.status === 'COMPLETED' || completedCount >= goalCount;

  const nextItem = plan?.items?.find((i) => !i.completed);
  const tasksDoneCount = plan?.items?.filter((i) => i.completed).length || 0;

  const today = new Date();
  const dateFormatted = today.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <div className="space-y-8">
      {/* 1. Breadcrumb & Page Head */}
      <div>
        <Breadcrumb items={[{ label: 'Today’s plan' }]} />
        <div className="mt-3 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
              {dateFormatted}
            </div>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text)]">
              Today's smart study plan
            </h1>
            <p className="mt-1.5 text-sm text-[var(--text-2)] max-w-xl">
              Built from your revision queue, weak topics and syllabus balance. Resets at midnight.
            </p>
          </div>

          {/* Goal Selector */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-[var(--text-3)]">Daily goal:</span>
            <div className="flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-1">
              {[20, 35, 50].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleUpdateGoal(g)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    goalCount === g
                      ? 'bg-[var(--brand)] text-white shadow-xs'
                      : 'text-[var(--text-2)] hover:text-[var(--text)]'
                  }`}
                >
                  {g} Qs
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Grid: Left (8 cols) + Right (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Progress Hero + Task Checklist */}
        <div className="lg:col-span-8 space-y-6">
          {/* Progress Hero */}
          <div className="rounded-[26px] border border-[var(--border)] bg-gradient-to-br from-[#1e3a8a] via-[#1e293b] to-[#0f172a] text-white p-7 shadow-[var(--sh-card)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              {/* Ring */}
              <div className="relative size-24 shrink-0">
                <svg className="size-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="rgba(255,255,255,0.15)"
                    strokeWidth="10"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke={isGoalComplete ? '#34d399' : '#38bdf8'}
                    strokeWidth="10"
                    strokeDasharray={251.2}
                    strokeDashoffset={251.2 - (251.2 * progressPct) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-700"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-display text-xl font-bold">
                  {progressPct}%
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-extrabold text-white">
                  {completedCount} of {goalCount} questions
                </h2>
                <p className="mt-1 text-xs text-blue-200/90 font-medium">
                  {isGoalComplete
                    ? '🎉 Daily goal complete! Great work today.'
                    : `≈ ${plan?.estimatedMinutes || 25} minutes left · ${tasksDoneCount} of ${plan?.items?.length || 5} tasks done`}
                </p>
                <div className="mt-3 h-2 w-48 rounded-full bg-white/20 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>

            {nextItem ? (
              <Button
                variant="white"
                size="lg"
                onClick={() => handleStartItem(nextItem)}
                className="gap-2 text-slate-900 font-bold shrink-0 shadow-sm"
              >
                <Play className="size-4 fill-current" />
                Continue: {nextItem.title}
              </Button>
            ) : isGoalComplete ? (
              <a href="/topics">
                <Button variant="white" size="lg" className="gap-2 text-slate-900 font-bold shrink-0">
                  <BookOpen className="size-4" />
                  Practise more
                </Button>
              </a>
            ) : (
              <Button
                variant="white"
                size="lg"
                onClick={handleStartPlan}
                className="gap-2 text-slate-900 font-bold shrink-0"
              >
                <Play className="size-4 fill-current" />
                Start plan
              </Button>
            )}
          </div>

          {/* Checklist Card */}
          <div className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--sh-card)] overflow-hidden">
            <div className="p-5 border-b border-[var(--border)] flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-[var(--text)]">
                  Task checklist
                </h3>
                <p className="text-xs text-[var(--text-3)]">
                  Tasks run in recommended order · click any task to start it
                </p>
              </div>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {plan?.items?.map((item) => {
                const isCompleted = item.completed;
                const isNext = nextItem?.id === item.id;

                let iconNode = <Sparkles className="size-5" />;
                let iconColor = 'bg-blue-50 text-blue-600 dark:bg-blue-950/40';

                if (item.type === 'REVISION') {
                  iconNode = <RotateCcw className="size-5" />;
                  iconColor = 'bg-orange-100 text-orange-600 dark:bg-orange-950/40';
                } else if (item.type === 'WEAK_TOPIC') {
                  iconNode = <AlertTriangle className="size-5" />;
                  iconColor = 'bg-rose-100 text-rose-600 dark:bg-rose-950/40';
                } else if (item.type === 'BALANCED_PRACTICE') {
                  iconNode = <BookOpen className="size-5" />;
                  iconColor = 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40';
                } else if (item.type === 'MINI_MOCK') {
                  iconNode = <FileText className="size-5" />;
                  iconColor = 'bg-purple-100 text-purple-600 dark:bg-purple-950/40';
                }

                return (
                  <div
                    key={item.id}
                    className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                      isNext
                        ? 'bg-[var(--brand-50)]/70'
                        : isCompleted
                          ? 'bg-[var(--surface)]/40 opacity-75'
                          : 'hover:bg-[var(--surface-2)]/50'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`grid size-6 place-items-center rounded-full border text-xs ${
                          isCompleted
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : isNext
                              ? 'border-[var(--brand)] text-[var(--brand)] font-bold'
                              : 'border-[var(--border)]'
                        }`}
                      >
                        {isCompleted ? <Check className="size-3.5 stroke-[3]" /> : ''}
                      </span>

                      <span className={`grid size-11 place-items-center rounded-xl shadow-xs ${iconColor}`}>
                        {iconNode}
                      </span>

                      <div>
                        <h4
                          className={`font-display text-sm font-bold ${
                            isCompleted ? 'line-through text-[var(--text-3)]' : 'text-[var(--text)]'
                          }`}
                        >
                          {item.title}
                        </h4>
                        <p className="text-xs text-[var(--text-3)] mt-0.5">
                          {item.type} • {item.questionCount} questions
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 border-t sm:border-t-0 border-[var(--border)] pt-2 sm:pt-0">
                      <span
                        className={`text-xs font-mono font-bold ${
                          isCompleted ? 'text-emerald-600' : 'text-[var(--text-3)]'
                        }`}
                      >
                        {item.completedCount || 0} / {item.questionCount}
                      </span>

                      {isCompleted ? (
                        <Badge variant="success" className="text-xs">
                          Done
                        </Badge>
                      ) : (
                        <Button
                          size="sm"
                          variant={isNext ? 'default' : 'secondary'}
                          onClick={() => handleStartItem(item)}
                          className="gap-1.5 shadow-xs"
                        >
                          <Play className="size-3.5 fill-current" />
                          {isNext ? 'Continue' : 'Start'}
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right (4 cols): Streak + How it is built */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Streak Card */}
          <div className="rounded-[22px] border border-[var(--border)] bg-gradient-to-br from-orange-50/80 via-[var(--surface)] to-[var(--surface)] dark:from-orange-950/20 p-5 shadow-[var(--sh-card)]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
                Streak
              </span>
              <span className="text-2xl">🔥</span>
            </div>
            <div className="mt-2 font-display text-3xl font-extrabold text-[var(--text)]">
              {streak?.currentStreak || 1} days
            </div>
            <p className="mt-1 text-xs text-[var(--text-2)]">
              Complete today's goal to extend your streak to {(streak?.currentStreak || 1) + 1} days.
            </p>

            {/* 7-day strip */}
            <div className="mt-4 grid grid-cols-7 gap-1.5 text-center text-xs">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
                <div key={idx} className="space-y-1">
                  <div
                    className={`size-7 rounded-lg grid place-items-center font-bold text-xs mx-auto ${
                      idx < 6
                        ? 'bg-orange-500 text-white shadow-xs'
                        : isGoalComplete
                          ? 'bg-orange-500 text-white shadow-xs'
                          : 'border-2 border-dashed border-orange-400 text-orange-500'
                    }`}
                  >
                    {idx < 6 || isGoalComplete ? '✓' : '•'}
                  </div>
                  <span className="text-[10px] text-[var(--text-3)] font-semibold">{day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* How the plan is built */}
          <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-3)] block mb-3">
              How the plan is built
            </span>
            <div className="space-y-2.5 text-xs text-[var(--text-2)]">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-orange-500 shrink-0" />
                <span>Spaced revision first (≈35% of goal, max 10)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-rose-500 shrink-0" />
                <span>Weakest topics by priority score</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-blue-500 shrink-0" />
                <span>Recommended next syllabus topic</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-500 shrink-0" />
                <span>Balanced practice across subjects</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-purple-500 shrink-0" />
                <span>Mixed mini mock to finish</span>
              </div>
            </div>
          </div>

          {/* Completed State Banner */}
          {isGoalComplete && (
            <div className="rounded-[22px] border border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-950/40 p-5 shadow-xs flex items-center gap-3.5">
              <span className="grid size-10 place-items-center rounded-xl bg-emerald-600 text-white shadow-xs">
                <PartyPopper className="size-5" />
              </span>
              <div>
                <b className="font-display text-sm font-bold text-emerald-900 dark:text-emerald-200 block">
                  🎉 Daily goal complete!
                </b>
                <span className="text-xs text-emerald-700 dark:text-emerald-300">
                  Streak extended. Rest or continue topic practice.
                </span>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export function PlanIsland() {
  return (
    <SiteProviders>
      <PlanInner />
    </SiteProviders>
  );
}
