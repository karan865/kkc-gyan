import * as React from 'react';
import { routes } from '../lib/routes';
import { SiteProviders } from '../providers/SiteProviders';
import { useExam } from '../../mobile/context/ExamContext';
import { performanceApi } from '../../mobile/services/api/performanceApi';
import { getStreakRecord, getRevisions } from '../../engine/storage';
import { getTodayPlan } from '../../engine/studyPlan';
import { Breadcrumb } from './Breadcrumb';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type {
  UserPerformanceSummary,
  TopicPerformanceMetric,
  WeaknessStatus,
} from '../../mobile/types/performance';
import type { StudyStreak, DailyPlan, QuestionRevision } from '../../engine/types';
import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from 'lucide-react';

export function PerformanceIsland() {
  return (
    <SiteProviders>
      <PerformanceInner />
    </SiteProviders>
  );
}

function PerformanceInner() {
  const { activeExam } = useExam();

  const [summary, setSummary] = React.useState<UserPerformanceSummary | null>(null);
  const [streak, setStreak] = React.useState<StudyStreak | null>(null);
  const [todayPlan, setTodayPlan] = React.useState<DailyPlan | null>(null);
  const [revisions, setRevisions] = React.useState<QuestionRevision[]>([]);
  const [loading, setLoading] = React.useState(true);

  // Filters
  const [period, setPeriod] = React.useState<'7d' | '30d' | 'all'>('30d');
  const [subjectFilter, setSubjectFilter] = React.useState<string>('all');
  const [onlyWeak, setOnlyWeak] = React.useState(false);

  React.useEffect(() => {
    Promise.all([
      performanceApi.getPerformanceSummary(activeExam.slug),
      getStreakRecord(),
      getTodayPlan(activeExam.slug),
      getRevisions(),
    ]).then(([perf, strk, plan, revs]) => {
      setSummary(perf);
      setStreak(strk);
      setTodayPlan(plan);
      setRevisions(Object.values(revs));
      setLoading(false);
    });
  }, [activeExam.slug]);

  if (loading) {
    return (
      <div className="py-20 text-center space-y-3">
        <div className="size-8 border-3 border-[var(--brand)] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm text-[var(--text-3)]">Analyzing your performance across subjects and topics…</p>
      </div>
    );
  }

  const overallAcc = summary?.overallAccuracy ? Math.round(summary.overallAccuracy) : 0;
  const isExamReady = overallAcc >= 85;

  const masteredCount = revisions.filter((r) => r.status === 'MASTERED').length;
  const inRevisionCount = revisions.filter((r) => r.status === 'SCHEDULED' || r.status === 'DUE').length;
  const dueRevisionCount = revisions.filter((r) => r.status === 'DUE').length;

  const topics = summary?.topics || [];
  const subjects = summary?.subjects || [];

  const filteredTopics = topics.filter((t) => {
    if (subjectFilter !== 'all' && t.subjectSlug !== subjectFilter && t.subjectId !== subjectFilter) {
      return false;
    }
    if (onlyWeak && (t.status === 'STRONG' || t.status === 'GOOD')) {
      return false;
    }
    return true;
  });

  const getStatusBadge = (status: WeaknessStatus) => {
    switch (status) {
      case 'CRITICAL':
        return <Badge variant="danger" className="text-xs">Critical</Badge>;
      case 'NEEDS_PRACTICE':
        return <Badge variant="warning" className="text-xs">Needs Practice</Badge>;
      case 'GOOD':
        return <Badge variant="info" className="text-xs">Good</Badge>;
      case 'STRONG':
        return <Badge variant="success" className="text-xs">Strong</Badge>;
      default:
        return <Badge variant="neutral" className="text-xs">Unrated</Badge>;
    }
  };

  return (
    <div className="space-y-8">
      {/* 1. Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'Home', href: '/home' },
          { label: activeExam.name, href: `/exam/${activeExam.slug}/` },
          { label: 'Performance Analytics' },
        ]}
      />

      {/* 2. Page Head Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
            {activeExam.name} · {isExamReady ? 'Exam Ready' : 'In Preparation'}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text)] mt-1">
            Performance Analytics
          </h1>
          <p className="text-sm sm:text-sm text-[var(--text-3)] mt-0.5">
            Calculated locally from your practice sessions and mock tests on this device.
          </p>
        </div>

        {/* Period Selector */}
        <div className="flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-1 text-xs">
          <button
            onClick={() => setPeriod('7d')}
            className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
              period === '7d' ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs' : 'text-[var(--text-3)]'
            }`}
          >
            7 days
          </button>
          <button
            onClick={() => setPeriod('30d')}
            className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
              period === '30d' ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs' : 'text-[var(--text-3)]'
            }`}
          >
            30 days
          </button>
          <button
            onClick={() => setPeriod('all')}
            className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
              period === 'all' ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs' : 'text-[var(--text-3)]'
            }`}
          >
            All time
          </button>
        </div>
      </div>

      {/* 3. Overall Accuracy Hero + Difficulty Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left (7 cols): Overall Accuracy Hero */}
        <div className="lg:col-span-7 rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-[var(--sh-card)] flex flex-col sm:flex-row sm:items-center gap-8">
          <div className="relative size-36 shrink-0 mx-auto sm:mx-0">
            <svg viewBox="0 0 150 150" className="size-full -rotate-90">
              <circle
                cx="75"
                cy="75"
                r="62"
                fill="none"
                stroke="var(--surface-3)"
                strokeWidth="14"
              />
              <circle
                cx="75"
                cy="75"
                r="62"
                fill="none"
                stroke="url(#perf-grad)"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray="389.6"
                strokeDashoffset={389.6 - (389.6 * overallAcc) / 100}
              />
              <defs>
                <linearGradient id="perf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display text-3xl font-black text-[var(--text)]">
                {overallAcc}%
              </span>
              <span className="text-xs text-[var(--text-3)] font-semibold uppercase tracking-wider">
                Overall Accuracy
              </span>
            </div>
          </div>

          <div className="grow space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant={overallAcc >= 85 ? 'success' : overallAcc >= 70 ? 'warning' : 'danger'}
                className="text-xs gap-1"
              >
                <Zap className="size-3" />
                {overallAcc >= 85 ? 'Exam Ready' : overallAcc >= 70 ? 'Moderate' : 'Needs Work'}
              </Badge>
              <span className="text-xs text-[var(--text-3)]">
                Target 85% for high-probability qualification
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-[var(--surface-2)]">
                <div className="text-xs font-semibold text-[var(--text-3)] uppercase tracking-wider">Attempted</div>
                <div className="font-display text-xl font-bold text-[var(--text)] mt-0.5">
                  {summary?.totalAttempted ?? 0}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[var(--surface-2)]">
                <div className="text-xs font-semibold text-[var(--text-3)] uppercase tracking-wider">Net Marks</div>
                <div className="font-display text-xl font-bold text-[var(--text)] mt-0.5">
                  {summary?.totalMarks ?? 0}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900">
                <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider">Correct</div>
                <div className="font-display text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                  {summary?.totalCorrect ?? 0}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900">
                <div className="text-xs font-semibold text-rose-800 dark:text-rose-300 uppercase tracking-wider">Wrong</div>
                <div className="font-display text-xl font-bold text-rose-600 dark:text-rose-400 mt-0.5">
                  {summary?.totalWrong ?? 0}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right (5 cols): Difficulty Breakdown */}
        <div className="lg:col-span-5 rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[var(--text)]">Difficulty Breakdown</h3>
            <span className="text-xs text-[var(--text-3)]">Accuracy per tier</span>
          </div>

          <div className="space-y-4 py-4">
            {/* Easy */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  Easy · {summary?.difficulty?.Easy?.attempted ?? 0} attempted
                </span>
                <span className="font-mono font-bold text-[var(--text)]">
                  {Math.round(summary?.difficulty?.Easy?.accuracy ?? 0)}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-[var(--surface-3)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${summary?.difficulty?.Easy?.accuracy ?? 0}%` }}
                />
              </div>
            </div>

            {/* Medium */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400">
                  <span className="size-2 rounded-full bg-amber-500" />
                  Medium · {summary?.difficulty?.Medium?.attempted ?? 0} attempted
                </span>
                <span className="font-mono font-bold text-[var(--text)]">
                  {Math.round(summary?.difficulty?.Medium?.accuracy ?? 0)}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-[var(--surface-3)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-amber-500 transition-all duration-300"
                  style={{ width: `${summary?.difficulty?.Medium?.accuracy ?? 0}%` }}
                />
              </div>
            </div>

            {/* Hard */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-rose-700 dark:text-rose-400">
                  <span className="size-2 rounded-full bg-rose-500" />
                  Hard · {summary?.difficulty?.Hard?.attempted ?? 0} attempted
                </span>
                <span className="font-mono font-bold text-[var(--text)]">
                  {Math.round(summary?.difficulty?.Hard?.accuracy ?? 0)}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-[var(--surface-3)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-rose-500 transition-all duration-300"
                  style={{ width: `${summary?.difficulty?.Hard?.accuracy ?? 0}%` }}
                />
              </div>
            </div>
          </div>

          <div className="text-xs text-[var(--text-3)] text-right">
            Calculated across practice sessions and mock tests
          </div>
        </div>
      </div>

      {/* 4. Study Streak / Today's Plan / Revision Progress Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Streak */}
        <div className="rounded-[22px] border border-orange-200 dark:border-orange-900 bg-gradient-to-br from-orange-100 via-orange-50 to-[var(--surface)] dark:from-orange-950/40 dark:via-[var(--surface)] dark:from-orange-950/20 p-5 space-y-2 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-700 dark:text-orange-400">
              Study Streak
            </span>
            <Flame className="size-5 text-orange-500 fill-orange-500" />
          </div>
          <div className="font-display text-3xl font-black text-[var(--text)]">
            {streak?.currentStreak ?? 0} days
          </div>
          <p className="text-sm text-[var(--text-3)]">
            Longest streak: {streak?.longestStreak ?? 0} · {streak?.totalCompletedDays ?? 0} total active days
          </p>
        </div>

        {/* Today's Plan */}
        <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)]">
              Today's Plan
            </span>
            <Badge variant="brand" className="text-xs">
              {todayPlan?.status === 'COMPLETED' ? 'Completed' : 'In Progress'}
            </Badge>
          </div>
          <div className="font-display text-3xl font-black text-[var(--text)]">
            {todayPlan?.completedQuestions ?? 0} / {todayPlan?.goalQuestions ?? 20}
          </div>
          <div className="h-2 rounded-full bg-[var(--surface-3)] overflow-hidden mt-1">
            <div
              className="h-full rounded-full bg-[var(--cta)]"
              style={{
                width: `${Math.min(
                  100,
                  ((todayPlan?.completedQuestions ?? 0) / Math.max(1, todayPlan?.goalQuestions ?? 20)) * 100
                )}%`,
              }}
            />
          </div>
        </div>

        {/* Revision Queue */}
        <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)]">
              Spaced Revision
            </span>
            {dueRevisionCount > 0 ? (
              <Badge variant="danger" className="text-xs">{dueRevisionCount} Due</Badge>
            ) : (
              <Badge variant="success" className="text-xs">Up to date</Badge>
            )}
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1 text-center">
            <div>
              <div className="text-xs font-semibold text-[var(--text-3)]">Mastered</div>
              <div className="font-display text-xl font-bold text-emerald-600 dark:text-emerald-400">
                {masteredCount}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-[var(--text-3)]">In Queue</div>
              <div className="font-display text-xl font-bold text-[var(--brand)]">
                {inRevisionCount}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-[var(--text-3)]">Mistakes</div>
              <div className="font-display text-xl font-bold text-rose-600 dark:text-rose-400">
                {summary?.totalWrong ?? 0}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Subject-Wise Performance Bar Chart */}
      <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)] space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-[var(--text)]">Subject-Wise Performance</h3>
          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
            <span className="size-2 rounded-full bg-emerald-500" />
            85% Exam-Ready Target
          </span>
        </div>

        <div className="pt-4 overflow-x-auto">
          <svg viewBox="0 0 900 200" className="w-full min-w-[600px] h-52">
            {/* Grid lines */}
            <g stroke="var(--border)" strokeDasharray="4 4">
              <line x1="40" x2="900" y1="20" y2="20" />
              <line x1="40" x2="900" y1="70" y2="70" />
              <line x1="40" x2="900" y1="120" y2="120" />
            </g>
            {/* 85% Target line */}
            <line x1="40" x2="900" y1="47" y2="47" stroke="#10b981" strokeWidth="1.5" strokeDasharray="6 4" />
            <text x="890" y="42" textAnchor="end" fontSize="13" fill="#10b981" fontWeight="700">
              85% Target
            </text>

            <g fontSize="13" fill="var(--text-3)">
              <text x="0" y="24">100%</text>
              <text x="6" y="74">75%</text>
              <text x="6" y="124">50%</text>
            </g>

            {/* Bars */}
            {subjects.map((sub, i) => {
              const count = Math.max(1, subjects.length);
              const barWidth = Math.min(90, 800 / (count * 2));
              const spacing = 860 / (count + 1);
              const x = 40 + spacing * (i + 1) - barWidth / 2;
              const acc = Math.round(sub.accuracy);
              const barHeight = Math.max(8, (acc / 100) * 140);
              const y = 160 - barHeight;

              const colors = ['#1d4ed8', '#6d28d9', '#047857', '#b45309', '#0284c7'];
              const fill = colors[i % colors.length];

              return (
                <g key={sub.subjectId}>
                  <rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={barHeight}
                    rx={8}
                    fill={fill}
                  />
                  <text
                    x={x + barWidth / 2}
                    y={y - 6}
                    fontSize="13"
                    fontWeight="700"
                    fill="var(--text)"
                    textAnchor="middle"
                  >
                    {acc}%
                  </text>
                  <text
                    x={x + barWidth / 2}
                    y="185"
                    fontSize="13"
                    fill="var(--text-2)"
                    textAnchor="middle"
                  >
                    {sub.subjectName.length > 15 ? sub.subjectName.slice(0, 13) + '…' : sub.subjectName}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* 6. Topic Mastery Table */}
      <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--sh-card)] overflow-hidden space-y-4">
        <div className="p-5 sm:p-6 border-b border-[var(--border)] flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-bold text-[var(--text)]">Topic Mastery & Critical Areas</h3>
              <p className="text-sm text-[var(--text-3)] mt-0.5">
                Prioritized by error frequency and learning urgency
              </p>
            </div>

            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[var(--text-2)] shrink-0">
              <input
                type="checkbox"
                checked={onlyWeak}
                onChange={(e) => setOnlyWeak(e.target.checked)}
                className="rounded accent-[var(--brand)] size-4"
              />
              <span>Only weak topics</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setSubjectFilter('all')}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                subjectFilter === 'all'
                  ? 'border-[var(--brand)] bg-[var(--brand-50)] text-[var(--brand)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:bg-[var(--surface-2)]'
              }`}
            >
              All
            </button>
            {subjects.map((s) => (
              <button
                key={s.subjectId}
                onClick={() => setSubjectFilter(s.subjectSlug || s.subjectId)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                  subjectFilter === (s.subjectSlug || s.subjectId)
                    ? 'border-[var(--brand)] bg-[var(--brand-50)] text-[var(--brand)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:bg-[var(--surface-2)]'
                }`}
              >
                {s.subjectName.length > 18 ? s.subjectName.slice(0, 16) + '…' : s.subjectName}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]/60 text-xs text-[var(--text-3)] uppercase font-semibold">
                <th className="py-3 px-4">Topic</th>
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-4 text-center">Attempts</th>
                <th className="py-3 px-4 w-44">Accuracy</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Priority</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {filteredTopics.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-xs text-[var(--text-3)]">
                    No topics found matching this filter criteria.
                  </td>
                </tr>
              ) : (
                filteredTopics.map((topic) => {
                  const acc = Math.round(topic.accuracy);

                  return (
                    <tr key={topic.topicId} className="hover:bg-[var(--surface-2)]/40 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-[var(--text)]">
                        {topic.topicName}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[var(--text-3)] font-medium">
                        {topic.subjectName}
                      </td>
                      <td className="py-3.5 px-4 text-center font-semibold font-mono text-[var(--text)]">
                        {topic.attempted}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <div className="h-2 grow rounded-full bg-[var(--surface-3)] overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                acc >= 75 ? 'bg-emerald-500' : acc >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                              }`}
                              style={{ width: `${acc}%` }}
                            />
                          </div>
                          <span className="text-xs font-bold text-[var(--text)] w-8 text-right font-mono">
                            {acc}%
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        {getStatusBadge(topic.status)}
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono font-bold text-xs text-[var(--text-2)]">
                        {topic.priorityScore}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <a
                          href={routes.app.practice({
                            topicId: topic.topicSlug || topic.topicId,
                            subjectId: topic.subjectSlug || topic.subjectId,
                            difficulty: topic.status === 'CRITICAL' ? 'Easy' : 'Medium',
                          })}
                          className="inline-block px-3 py-1 rounded-lg text-xs font-bold bg-[var(--brand-50)] text-[var(--brand)] hover:bg-[var(--brand-100)] transition-colors"
                        >
                          Practise
                        </a>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
