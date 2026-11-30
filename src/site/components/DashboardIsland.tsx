import * as React from 'react';
import { SiteProviders } from '../providers/SiteProviders';
import { useExam } from '../../mobile/context/ExamContext';
import { studyPlanApi } from '../../mobile/services/api/studyPlanApi';
import { streakApi } from '../../mobile/services/api/streakApi';
import { performanceApi } from '../../mobile/services/api/performanceApi';
import { revisionApi } from '../../mobile/services/api/revisionApi';
import { subjectApi } from '../../mobile/services/api/subjectApi';
import { insightsApi } from '../../mobile/services/api/insightsApi';
import { mockTestApi } from '../../mobile/services/api/mockTestApi';
import { SUBJECT_METAS } from '../lib/subjectMeta';
import { StatCard } from './StatCard';
import { SubjectCard } from './SubjectCard';
import { AreaTrend } from './charts/AreaTrend';
import { ActivityHeatmap } from './charts/ActivityHeatmap';
import { Breadcrumb } from './Breadcrumb';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Subject } from '../../mobile/types/subject';
import type { DailyStudyPlanSummary } from '../../mobile/types/studyPlan';
import type { UserPerformanceSummary, PracticeRecommendation } from '../../mobile/types/performance';
import type { RevisionSummary } from '../../mobile/types/revision';
import type { ActivityDay, WeeklyDelta, MockSessionListItem } from '../../engine/insights';
import type { MockReviewQuestion } from '../../mobile/types/mockTest';
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  Flame,
  History,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  Zap,
} from 'lucide-react';

function DashboardInner() {
  const { activeExam } = useExam();

  const [subjects, setSubjects] = React.useState<Subject[]>([]);
  const [plan, setPlan] = React.useState<DailyStudyPlanSummary | null>(null);
  const [streakDays, setStreakDays] = React.useState(0);
  const [perf, setPerf] = React.useState<UserPerformanceSummary | null>(null);
  const [rec, setRec] = React.useState<PracticeRecommendation | null>(null);
  const [revision, setRevision] = React.useState<RevisionSummary | null>(null);
  const [weeklyDelta, setWeeklyDelta] = React.useState<WeeklyDelta>({
    attemptedThisWeek: 0,
    accuracyThisWeek: null,
    accuracyLastWeek: null,
  });
  const [recentMocks, setRecentMocks] = React.useState<MockSessionListItem[]>([]);
  const [bestMockScore, setBestMockScore] = React.useState<number | null>(null);
  const [activity, setActivity] = React.useState<ActivityDay[]>([]);
  const [trend, setTrend] = React.useState<{ dateKey: string; attempted: number; accuracy: number | null }[]>([]);
  const [markedCount, setMarkedCount] = React.useState(0);
  const [markedPreview, setMarkedPreview] = React.useState<MockReviewQuestion[]>([]);

  const defaultPaperSlug = activeExam.slug === 'ssc-cgl' ? 'tier-1' : 'paper-1';

  React.useEffect(() => {
    let mounted = true;

    Promise.all([
      subjectApi.getSubjects(activeExam.slug).catch(() => []),
      studyPlanApi.getTodayStudyPlan(activeExam.slug).catch(() => null),
      streakApi.getStudyStreak().catch(() => null),
      performanceApi.getPerformanceSummary(activeExam.slug).catch(() => null),
      performanceApi.getRecommendations(activeExam.slug).catch(() => null),
      revisionApi.getRevisionSummary(activeExam.slug).catch(() => null),
      insightsApi.getWeeklyDelta(activeExam.slug).catch(() => ({
        attemptedThisWeek: 0,
        accuracyThisWeek: null,
        accuracyLastWeek: null,
      })),
      insightsApi.listMockSessions(activeExam.slug).catch(() => []),
      insightsApi.getActivityCalendar(84, activeExam.slug).catch(() => []),
      insightsApi.getAccuracyTrend(14, activeExam.slug).catch(() => []),
      mockTestApi.getMarkedQuestions(activeExam.slug).catch(() => ({ totalMarked: 0, questions: [] })),
    ]).then(([subs, stPlan, stStreak, userPerf, userRec, revSum, wDelta, mocks, actCal, accTrend, marked]) => {
      if (!mounted) return;

      setSubjects(subs || []);
      setPlan(stPlan);
      if (stStreak) setStreakDays(stStreak.currentStreak || 0);
      setPerf(userPerf);
      setRec(userRec);
      setRevision(revSum);
      setWeeklyDelta(wDelta);

      if (Array.isArray(mocks)) {
        const completed = mocks.filter((m) => m.status === 'COMPLETED');
        setRecentMocks(completed.slice(0, 3));
        if (completed.length > 0) {
          const maxScore = Math.max(...completed.map((m) => m.totalScore ?? 0));
          setBestMockScore(Math.round(maxScore));
        }
      }

      setActivity(actCal || []);
      setTrend(accTrend || []);

      if (marked) {
        setMarkedCount(marked.totalMarked || 0);
        setMarkedPreview((marked.questions || []).slice(0, 3));
      }
    });

    return () => {
      mounted = false;
    };
  }, [activeExam.slug]);

  const handleStartPlan = async () => {
    try {
      const res = await studyPlanApi.startStudyPlan(activeExam.slug);
      if (res?.nextItem) {
        routeToPlanItem(res.nextItem);
      } else {
        window.location.href = '/plan';
      }
    } catch {
      window.location.href = '/plan';
    }
  };

  const routeToPlanItem = (item: any) => {
    if (item.type === 'REVISION') {
      window.location.href = `/revision?studyPlanItemId=${encodeURIComponent(item.id)}`;
    } else if (item.type === 'MINI_MOCK') {
      window.location.href = `/practice?mode=mini-mock&studyPlanItemId=${encodeURIComponent(item.id)}`;
    } else if (item.topicId) {
      window.location.href = `/practice?topicId=${encodeURIComponent(item.topicId)}&difficulty=${item.difficulty || 'Medium'}&studyPlanItemId=${encodeURIComponent(item.id)}`;
    } else {
      window.location.href = '/plan';
    }
  };

  const handleContinuePlan = () => {
    if (!plan?.items) {
      window.location.href = '/plan';
      return;
    }
    const nextItem = plan.items.find((i) => !i.completed);
    if (nextItem) {
      routeToPlanItem(nextItem);
    } else {
      window.location.href = '/plan';
    }
  };

  const now = new Date();
  const dateFormatted = now.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  const hour = now.getHours();
  const timeOfDay = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';

  const planDone = plan?.completedQuestions || 0;
  const planGoal = plan?.goalQuestions || 35;
  const planRemaining = Math.max(0, planGoal - planDone);
  const planPercent = Math.min(100, Math.round((planDone / (planGoal || 1)) * 100));
  const planStatus = plan?.status || 'NOT_STARTED';

  const totalAttempts = perf?.totalAttempted || 0;
  const overallAccuracy = perf?.overallAccuracy || 0;
  const correctCount = perf?.totalCorrect || 0;
  const wrongCount = perf?.totalWrong || 0;
  const netMarks = perf?.totalMarks || 0;
  const dueCount = revision?.dueCount || 0;
  const criticalCount = revision?.criticalCount || 0;

  const accuracyDelta =
    weeklyDelta.accuracyThisWeek !== null && weeklyDelta.accuracyLastWeek !== null
      ? weeklyDelta.accuracyThisWeek - weeklyDelta.accuracyLastWeek
      : null;

  return (
    <div className="space-y-8">
      {/* 1. Breadcrumb & Greeting */}
      <div>
        <Breadcrumb items={[{ label: 'Dashboard' }]} />
        <div className="mt-3 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
              {dateFormatted}
            </div>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text)]">
              Good {timeOfDay}, Aspirant 👋
            </h1>
            <p className="mt-1.5 text-sm text-[var(--text-2)] max-w-xl">
              {planStatus === 'COMPLETED'
                ? "🎉 You've hit today's daily goal! Keep your momentum or take a timed mock test."
                : planStatus === 'IN_PROGRESS'
                  ? `You're ${planRemaining} questions away from today's goal. Keep the ${streakDays}-day streak alive.`
                  : 'Your smart daily plan is ready. Practise spaced revision, weak topics, and targeted modules.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a href={`/exam/${activeExam.slug}/#syllabus`}>
              <Button variant="secondary" size="default" className="gap-2">
                <BookOpen className="size-4" />
                Browse syllabus
              </Button>
            </a>
            {planStatus === 'NOT_STARTED' ? (
              <Button size="default" onClick={handleStartPlan} className="gap-2 shadow-[var(--sh-green)]">
                <Play className="size-4" />
                Start today's plan
              </Button>
            ) : planStatus === 'IN_PROGRESS' ? (
              <Button size="default" onClick={handleContinuePlan} className="gap-2 shadow-[var(--sh-green)]">
                <Play className="size-4" />
                Continue plan
              </Button>
            ) : (
              <a href="/plan">
                <Button size="default" variant="outline-brand" className="gap-2">
                  <CheckCircle2 className="size-4" />
                  View checklist
                </Button>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* 2. HERO ROW: Study Plan Hero + Mock Test Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Study Plan Hero (7 cols) */}
        <div className="lg:col-span-7 rounded-[24px] border border-[var(--border)] bg-gradient-to-br from-[#1e3a8a] via-[#1e293b] to-[#0f172a] text-white p-6 shadow-[var(--sh-card)] relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md px-3 py-1 text-xs font-semibold text-blue-200 border border-white/15">
              <Sparkles className="size-3.5 text-yellow-300" />
              TODAY'S SMART STUDY PLAN
            </div>
            {streakDays > 0 && (
              <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/20 backdrop-blur-md px-3 py-1 text-xs font-semibold text-orange-200 border border-orange-400/30">
                <Flame className="size-3.5 text-orange-400" />
                {streakDays}-day streak
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6 my-2">
            <div className="relative size-28 shrink-0 mx-auto sm:mx-0">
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
                  stroke="url(#planGrad)"
                  strokeWidth="10"
                  strokeDasharray={251.2}
                  strokeDashoffset={251.2 - (251.2 * planPercent) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-700"
                />
                <defs>
                  <linearGradient id="planGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#22c55e" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-display text-xl font-bold">{planPercent}%</span>
                <span className="text-[10px] text-blue-200 font-medium">done</span>
              </div>
            </div>

            <div className="grow text-center sm:text-left">
              <h2 className="font-display text-2xl font-extrabold text-white">
                {planDone} of {planGoal} questions done
              </h2>
              <p className="mt-1 text-xs text-blue-200/90 leading-relaxed">
                {planStatus === 'COMPLETED'
                  ? 'All tasks completed for today! Great dedication.'
                  : `≈ ${plan?.estimatedMinutes || 25} min left • ${plan?.items?.filter((i) => !i.completed).length || 0} tasks remaining`}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 justify-center sm:justify-start">
                {plan?.items?.map((item) => (
                  <span
                    key={item.id}
                    className={`px-2 py-0.5 rounded-md text-[10.5px] font-semibold backdrop-blur-md border ${
                      item.completed
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'
                        : 'bg-white/10 text-white/90 border-white/10'
                    }`}
                  >
                    {item.completed ? '✓ ' : ''}
                    {item.title}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {planStatus === 'NOT_STARTED' ? (
                <Button variant="white" size="sm" onClick={handleStartPlan} className="gap-2 font-bold text-slate-900">
                  <Play className="size-4 fill-current" />
                  Start today's plan
                </Button>
              ) : planStatus === 'IN_PROGRESS' ? (
                <Button variant="white" size="sm" onClick={handleContinuePlan} className="gap-2 font-bold text-slate-900">
                  <Play className="size-4 fill-current" />
                  Continue plan
                </Button>
              ) : (
                <a href="/topics">
                  <Button variant="white" size="sm" className="gap-2 font-bold text-slate-900">
                    <BookOpen className="size-4" />
                    Practise more
                  </Button>
                </a>
              )}
              <a href="/plan" className="text-xs font-semibold text-blue-200 hover:text-white transition-colors">
                View checklist →
              </a>
            </div>

            <span className="text-[11px] text-blue-300">
              Daily goal: <b className="text-white">{planGoal} Qs</b> · change in plan
            </span>
          </div>
        </div>

        {/* Mock Test Hero (5 cols) */}
        <div className="lg:col-span-5 rounded-[24px] border border-[var(--border)] bg-gradient-to-br from-[#1e1b4b] via-[#311042] to-[#180d2b] text-white p-6 shadow-[var(--sh-card)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md px-3 py-1 text-xs font-semibold text-purple-200 border border-white/15">
                {activeExam.slug === 'ssc-cgl' ? '🏆 OFFICIAL TIER-I EXAM' : '🏛️ OFFICIAL PRELIMS EXAM'}
              </span>
              <span className="text-xs font-medium text-purple-300">
                {activeExam.slug === 'ssc-cgl' ? '15m / sec · +2 / -0.5' : '120m · +2 / 0'}
              </span>
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-bold text-white mt-2">
              Full {activeExam.name} Mock Test
            </h2>
            <p className="mt-1 text-xs text-purple-200/80 leading-relaxed">
              Real computer-based exam simulation — 100 questions with timer, palette and instant solutions.
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 text-center">
                <span className="text-[10px] text-purple-300 block">Questions</span>
                <b className="font-display text-base text-white">100</b>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 text-center">
                <span className="text-[10px] text-purple-300 block">Duration</span>
                <b className="font-display text-base text-white">
                  {activeExam.slug === 'ssc-cgl' ? '60 min' : '120 min'}
                </b>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 text-center">
                <span className="text-[10px] text-purple-300 block">Max Marks</span>
                <b className="font-display text-base text-white">200</b>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
            <a href={`/mock/instructions?examSlug=${activeExam.slug}&paperSlug=${defaultPaperSlug}`}>
              <Button variant="white" size="sm" className="gap-2 font-bold text-slate-900">
                <Timer className="size-4" />
                Take 100-question mock
              </Button>
            </a>
            {bestMockScore !== null ? (
              <a href="/mock" className="text-xs font-semibold text-yellow-300 hover:underline">
                Best: {bestMockScore}/200 →
              </a>
            ) : (
              <span className="text-xs text-purple-300">Fresh simulation</span>
            )}
          </div>
        </div>
      </div>

      {/* 3. KPI STATS RIBBON */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Questions attempted"
          value={totalAttempts.toLocaleString('en-IN')}
          delta={weeklyDelta.attemptedThisWeek > 0 ? `▲ ${weeklyDelta.attemptedThisWeek} this week` : null}
          tone="blue"
        />
        <StatCard
          label="Overall accuracy"
          value={`${Math.round(overallAccuracy)}%`}
          delta={
            accuracyDelta !== null
              ? `${accuracyDelta >= 0 ? '▲' : '▼'} ${Math.abs(accuracyDelta).toFixed(1)}% vs last week`
              : null
          }
          tone="green"
        />
        <StatCard
          label="Revision due today"
          value={dueCount}
          delta={criticalCount > 0 ? `${criticalCount} critical mistakes` : 'Queue on track'}
          deltaType={criticalCount > 0 ? 'negative' : 'positive'}
          tone="orange"
        />
        <StatCard
          label="Best mock score"
          value={bestMockScore !== null ? `${bestMockScore}/200` : '—'}
          delta={recentMocks.length > 0 ? `${recentMocks.length} mocks completed` : 'No attempts yet'}
          deltaType="neutral"
          tone="violet"
        />
      </div>

      {/* 4. PERFORMANCE PULSE & RECOMMENDATIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left (8 cols): Pulse or Onboarding */}
        <div className="lg:col-span-8 rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)]">
          {totalAttempts < 5 ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--text)]">
                    Welcome to {activeExam.name} Preparation
                  </h3>
                  <p className="text-xs text-[var(--text-3)]">
                    Complete 5 questions to unlock your personal Performance Pulse and weak topic breakdown.
                  </p>
                </div>
                <Badge variant="brand">Onboarding</Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                  <div className="flex items-center gap-2 font-bold text-xs text-[var(--text)]">
                    <span className="grid size-6 place-items-center rounded-full bg-emerald-600 text-white text-[11px]">1</span>
                    Choose Your Topic
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-3)]">
                    Pick any subject below and start a 5-question sprint.
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                  <div className="flex items-center gap-2 font-bold text-xs text-[var(--text)]">
                    <span className="grid size-6 place-items-center rounded-full bg-blue-600 text-white text-[11px]">2</span>
                    Instant Feedback
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-3)]">
                    Review bilingual explanations right after answering.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="size-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <h3 className="font-display text-lg font-bold text-[var(--text)]">
                    Performance pulse
                  </h3>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant={overallAccuracy >= 75 ? 'success' : overallAccuracy >= 50 ? 'warning' : 'danger'}
                    className="text-xs"
                  >
                    {overallAccuracy >= 75 ? '⚡ Strong' : overallAccuracy >= 50 ? '⚡ Moderate' : '⚡ Needs Drill'}
                  </Badge>
                  <a href="/performance" className="text-xs font-semibold text-[var(--brand)] hover:underline">
                    Full analytics →
                  </a>
                </div>
              </div>

              {/* Accuracy bar vs 85% */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
                  <span className="text-[var(--text-2)]">Overall accuracy</span>
                  <span className="text-[var(--text)] font-bold">
                    {Math.round(overallAccuracy)}% <span className="text-[var(--text-3)] font-normal">/ 85% target</span>
                  </span>
                </div>
                <div className="relative h-2.5 w-full rounded-full bg-[var(--surface-3)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-700"
                    style={{ width: `${Math.min(100, overallAccuracy)}%` }}
                  />
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-rose-500 z-10"
                    style={{ left: '85%' }}
                    title="85% Exam-Ready Target"
                  />
                </div>
              </div>

              {/* 3 Metrics: Correct, Wrong, Net */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-[var(--surface-2)] p-3 text-center">
                  <span className="text-[11px] text-[var(--text-3)] block">Correct</span>
                  <b className="font-display text-lg text-emerald-600">{correctCount}</b>
                </div>
                <div className="rounded-xl bg-[var(--surface-2)] p-3 text-center">
                  <span className="text-[11px] text-[var(--text-3)] block">Wrong</span>
                  <b className="font-display text-lg text-rose-600">{wrongCount}</b>
                </div>
                <div className="rounded-xl bg-[var(--surface-2)] p-3 text-center">
                  <span className="text-[11px] text-[var(--text-3)] block">Net marks</span>
                  <b className="font-display text-lg text-[var(--text)]">{netMarks}</b>
                </div>
              </div>

              {/* Focus areas & 14-day trend */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)] mb-3">
                    Focus areas
                  </div>
                  {perf?.weakTopics && perf.weakTopics.length > 0 ? (
                    <div className="space-y-2">
                      {perf.weakTopics.slice(0, 3).map((w) => (
                        <a
                          key={w.topicId}
                          href={`/practice?topicId=${encodeURIComponent(w.topicId)}`}
                          className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] p-2.5 text-xs transition-colors hover:border-[var(--brand)] hover:bg-[var(--surface-2)]"
                        >
                          <div className="flex items-center gap-2 truncate">
                            <span className="size-2 rounded-full bg-rose-500 shrink-0" />
                            <div className="truncate">
                              <b className="text-[var(--text)] block truncate">{w.topicName}</b>
                              <span className="text-[10px] text-[var(--text-3)]">
                                {w.subjectName} • {Math.round(w.accuracy)}%
                              </span>
                            </div>
                          </div>
                          <Badge variant="danger" className="text-[10px] shrink-0">
                            {w.status === 'CRITICAL' ? 'Critical' : 'Practice'}
                          </Badge>
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-[var(--text-3)]">No critical weak topics. Keep practicing!</p>
                  )}
                </div>

                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)] mb-2">
                    Accuracy · Last 14 days
                  </div>
                  <AreaTrend data={trend} height={140} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right (4 cols): Today's Revision & Recommended */}
        <div className="lg:col-span-4 space-y-4">
          {/* Today's Revision Card */}
          <div className="rounded-[22px] border border-[var(--border)] bg-gradient-to-br from-amber-50/70 via-[var(--surface)] to-[var(--surface)] dark:from-amber-950/20 p-5 shadow-[var(--sh-card)]">
            <div className="flex items-center justify-between mb-3">
              <span className="grid size-10 place-items-center rounded-xl bg-orange-100 dark:bg-orange-950/50 text-orange-600 shadow-xs">
                <RotateCcw className="size-5" />
              </span>
              {criticalCount > 0 && (
                <Badge variant="danger" className="text-[10.5px]">
                  {criticalCount} critical
                </Badge>
              )}
            </div>
            <h3 className="font-display text-base font-bold text-[var(--text)]">
              Today's revision
            </h3>
            <p className="mt-1 text-xs text-[var(--text-2)] leading-relaxed">
              {dueCount > 0
                ? `${dueCount} mistakes are due for review. Spaced repetition: 1 → 3 → 7 → 14 → 30 days.`
                : 'No mistakes due today! Great job staying on top of your revision queue.'}
            </p>
            <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between">
              <a href="/revision">
                <Button size="sm" className="gap-1.5 shadow-[var(--sh-green)]">
                  Start revision
                </Button>
              </a>
              <span className="text-[11px] text-[var(--text-3)]">
                {revision?.lastRevisionAt ? 'Active SRS queue' : 'Fresh queue'}
              </span>
            </div>
          </div>

          {/* Recommended for you */}
          <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--brand)]">
                Recommended for you
              </span>
              <Badge variant="brand" className="text-[10px]">1-tap</Badge>
            </div>
            {rec ? (
              <div>
                <h3 className="font-display text-sm font-bold text-[var(--text)]">
                  {rec.topicName} · {rec.difficulty}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-3)] leading-relaxed">
                  {rec.reason}
                </p>
                <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between">
                  <a href={`/practice?topicId=${encodeURIComponent(rec.topicId)}&difficulty=${rec.difficulty}`}>
                    <Button size="sm" variant="secondary" className="gap-1.5">
                      <Zap className="size-3.5" />
                      Practice 10 Qs
                    </Button>
                  </a>
                  <span className="text-[11px] text-[var(--text-3)]">
                    {rec.availableQuestions} available
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-[var(--text-3)]">
                Solve a few questions to get personalized recommendations.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 5. SYLLABUS SECTION */}
      <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-bold text-[var(--text)]">
              {activeExam.name} Syllabus &amp; Modules
            </h3>
            <p className="mt-1 text-xs text-[var(--text-3)]">
              Official exam structure. Click any subject for topic-wise practice.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a href={`/exam/${activeExam.slug}/#syllabus`} className="text-xs font-semibold text-[var(--brand)] hover:underline">
              Open exam syllabus →
            </a>
          </div>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {subjects.map((sub) => {
            const meta = SUBJECT_METAS[sub.slug] || {
              icon: '📚',
              badge: 'Module',
              color: '#2563eb',
              bgLight: '#eff6ff',
              tagline: sub.description || '',
            };

            const subPerf = perf?.subjects?.find((s) => s.subjectId === sub.slug);
            const accuracy = subPerf?.attempted ? Math.round(subPerf.accuracy) : null;
            const isSoon = (sub.totalQuestions ?? 0) === 0;

            return (
              <SubjectCard
                key={sub.slug}
                slug={sub.slug}
                name={sub.name}
                icon={meta.icon}
                color={meta.color}
                bgLight={meta.bgLight}
                badge={meta.badge}
                questionCount={sub.totalQuestions ?? 0}
                topicCount={10}
                accuracy={accuracy}
                href={`/topics?examSlug=${activeExam.slug}&subjectId=${sub.slug}`}
                isSoon={isSoon}
              />
            );
          })}
        </div>
      </div>

      {/* 6. BOTTOM ROW: Study Activity, Recent Mocks, Bookmarked */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Heat Map */}
        <ActivityHeatmap data={activity} />

        {/* Recent Mocks */}
        <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <History className="size-4 text-[var(--brand)]" />
              <h3 className="font-display text-sm font-bold text-[var(--text)]">Recent Mock Tests</h3>
            </div>
            <a href="/mock" className="text-xs font-semibold text-[var(--brand)] hover:underline">
              All mocks
            </a>
          </div>

          {recentMocks.length > 0 ? (
            <div className="space-y-2.5">
              {recentMocks.map((m) => (
                <a
                  key={m.sessionId}
                  href={`/mock/result?session=${m.sessionId}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] p-3 text-xs hover:bg-[var(--surface-2)] transition-colors"
                >
                  <div>
                    <b className="text-[var(--text)] block">{m.examTitle || activeExam.name}</b>
                    <span className="text-[11px] text-[var(--text-3)]">
                      {new Date(m.startedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </span>
                  </div>
                  <div className="text-right">
                    <b className="font-display text-sm text-[var(--brand)]">
                      {Math.round(m.totalScore ?? 0)}
                      <span className="text-[11px] text-[var(--text-3)] font-normal">/200</span>
                    </b>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[var(--text-3)]">No mock tests completed yet.</p>
          )}
        </div>

        {/* Bookmarks Preview */}
        <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Bookmark className="size-4 text-[var(--brand)]" />
              <h3 className="font-display text-sm font-bold text-[var(--text)]">Bookmarked</h3>
            </div>
            <a href="/bookmarks" className="text-xs font-semibold text-[var(--brand)] hover:underline">
              {markedCount} saved
            </a>
          </div>

          {markedPreview.length > 0 ? (
            <div className="space-y-2.5">
              {markedPreview.map((q) => (
                <a
                  key={q.questionId}
                  href={`/bookmarks?q=${q.questionId}`}
                  className="block rounded-xl border border-[var(--border)] p-3 text-xs hover:bg-[var(--surface-2)] transition-colors truncate"
                >
                  <div className="truncate font-medium text-[var(--text)]">
                    {q.questionText || q.questionText_hi || 'Question'}
                  </div>
                  <span className="text-[10px] text-[var(--text-3)] mt-0.5 block truncate">
                    {q.topicId || 'Practice'}
                  </span>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[var(--text-3)]">No questions bookmarked yet.</p>
          )}
        </div>
      </div>

      {/* 7. PRO TIP */}
      <div className="rounded-[20px] border border-[var(--border)] bg-gradient-to-r from-[var(--brand-50)]/80 via-[var(--surface)] to-[var(--surface)] p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="grid size-11 place-items-center rounded-xl bg-[var(--brand)] text-white shadow-xs">
            <Lightbulb className="size-5" />
          </span>
          <div>
            <b className="font-display text-sm font-bold text-[var(--text)]">Pro tip</b>
            <p className="text-xs text-[var(--text-2)] mt-0.5">
              Attempt one full mock every Sunday and revise its wrong answers on Monday — revision cards are created automatically.
            </p>
          </div>
        </div>
        <a href="/mock">
          <Button variant="secondary" size="sm" className="shrink-0">
            Schedule a mock
          </Button>
        </a>
      </div>
    </div>
  );
}

export function DashboardIsland() {
  return (
    <SiteProviders>
      <DashboardInner />
    </SiteProviders>
  );
}
