import * as React from 'react';
import { routes } from '../lib/routes';
import { ShareButton } from './ShareButton';
import { CommunityCtaIsland } from './CommunityCtaIsland';
import { InstallPrompt } from './InstallPrompt';
import { SiteProviders } from '../providers/SiteProviders';
import { studyPlanApi } from '../../mobile/services/api/studyPlanApi';
import { performanceApi } from '../../mobile/services/api/performanceApi';
import { streakApi } from '../../mobile/services/api/streakApi';
import { RichText } from './RichText';
import { Breadcrumb } from './Breadcrumb';
import { PyqSourceBadge } from './PyqSourceBadge';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { TopicPerformanceMetric } from '../../mobile/types/performance';
import type { StudyStreakSummary } from '../../mobile/types/streak';
import {
  ArrowRight,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Flame,
  LayoutDashboard,
  Repeat,
  RotateCcw,
  Trophy,
  X,
} from 'lucide-react';

interface LastPracticeData {
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  marks: number;
  accuracy: number;
  topicName: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  subjectId: string;
  topicId: string;
  examSlug?: string;
  setNumber?: number | null;
  totalSets?: number | null;
  studyPlanItemId?: string | null;
  breakdown?: any[];
  secondsElapsed?: number;
}

function ResultInner() {
  const [data, setData] = React.useState<LastPracticeData | null>(null);
  const [topicMetric, setTopicMetric] = React.useState<TopicPerformanceMetric | null>(null);
  const [streak, setStreak] = React.useState<StudyStreakSummary | null>(null);
  const [planSummary, setPlanSummary] = React.useState<any | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    try {
      const raw = sessionStorage.getItem('practice:last');
      if (raw) {
        const parsed: LastPracticeData = JSON.parse(raw);
        setData(parsed);

        // Record plan completion if from daily plan
        if (parsed.studyPlanItemId) {
          studyPlanApi
            .completeStudyPlanItem(parsed.studyPlanItemId, parsed.totalQuestions)
            .then((res) => {
              if (res?.plan) setPlanSummary(res.plan);
            })
            .catch(() => {});
        }

        // Load historical topic performance
        if (parsed.topicId) {
          performanceApi
            .getTopicPerformance(parsed.topicId)
            .then((m) => {
              if (m) setTopicMetric(m);
            })
            .catch(() => {});
        }
      }
    } catch {
      // Ignored
    }

    streakApi
      .getStudyStreak()
      .then(setStreak)
      .catch(() => {});

    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="py-24 text-center">
        <div className="inline-block size-8 animate-spin rounded-full border-3 border-[var(--brand)] border-t-transparent" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-md mx-auto my-16 rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-4 shadow-[var(--sh-card)]">
        <h3 className="font-display text-lg font-bold text-[var(--text)]">No test result found</h3>
        <p className="text-sm text-[var(--text-3)]">Start a practice session from the syllabus to see your results.</p>
        <a href="/topics">
          <Button size="sm">Go to topics</Button>
        </a>
      </div>
    );
  }

  const accuracy = data.accuracy;
  const timeFormatted = data.secondsElapsed
    ? `${Math.floor(data.secondsElapsed / 60)}m ${data.secondsElapsed % 60}s`
    : '2m 30s';

  const isGood = accuracy >= 80;
  const isModerate = accuracy >= 50;

  return (
    <div className="space-y-8">
      {/* 1. Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'Practice', href: '/topics' },
          { label: data.topicName },
          { label: 'Test summary' },
        ]}
      />

      {/* 2. Hero Score Banner */}
      <div className="rounded-[26px] border border-[var(--border)] bg-gradient-to-br from-[#1e3a8a] via-[#1e293b] to-[#0f172a] text-white p-8 shadow-[var(--sh-card)] flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          {/* Ring */}
          <div className="relative size-32 shrink-0 mx-auto sm:mx-0">
            <svg className="size-full -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="10"
              />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke={isGood ? '#34d399' : isModerate ? '#fbbf24' : '#f87171'}
                strokeWidth="10"
                strokeDasharray={263.9}
                strokeDashoffset={263.9 - (263.9 * accuracy) / 100}
                strokeLinecap="round"
                className="transition-all duration-700"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display text-2xl font-bold">{accuracy}%</span>
              <span className="text-xs text-blue-200 font-medium">accuracy</span>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md px-3 py-1 text-xs font-semibold text-blue-200 border border-white/15">
                <Trophy className="size-3.5 text-yellow-300" />
                {isGood ? 'Great work!' : isModerate ? 'Good effort!' : 'Keep practicing!'}
              </div>
              {data.setNumber && (
                <span className="inline-flex items-center rounded-full bg-violet-500/30 border border-violet-300/40 px-3 py-1 text-xs font-bold text-white tabular-nums">
                  Set {data.setNumber}
                  {data.totalSets ? ` of ${data.totalSets}` : ''}
                </span>
              )}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              You scored {data.marks} / {data.totalQuestions * 2} marks
            </h1>
            <p className="mt-1 text-sm text-blue-200/80 font-medium">
              {data.topicName}
              {data.setNumber ? ` • Set ${data.setNumber}` : ` • ${data.difficulty}`} •{' '}
              {data.totalQuestions} questions • {timeFormatted}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                ✅ {data.correctCount} correct
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-400/30">
                ❌ {data.wrongCount} wrong
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/10 text-white/90 border border-white/10">
                +2 per correct
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 min-w-[200px]">
          {data.setNumber && (!data.totalSets || data.setNumber < data.totalSets) && (
            <a
              href={routes.app.practice({
                examSlug: data.examSlug,
                subjectId: data.subjectId,
                topicId: data.topicId,
                setNum: data.setNumber + 1,
                count: 25,
                difficulty: data.difficulty,
              })}
            >
              <Button variant="white" size="lg" className="w-full gap-2 text-slate-900 font-bold">
                <ArrowRight className="size-4" />
                Next Set (Set {data.setNumber + 1})
              </Button>
            </a>
          )}
          <a
            href={routes.app.practice({
              examSlug: data.examSlug,
              subjectId: data.subjectId,
              topicId: data.topicId,
              setNum: data.setNumber ?? undefined,
              count: data.totalQuestions,
              difficulty: data.difficulty,
            })}
          >
            <Button
              variant={data.setNumber ? 'glass' : 'white'}
              size={data.setNumber ? 'default' : 'lg'}
              className={`w-full gap-2 ${data.setNumber ? '' : 'text-slate-900 font-bold'}`}
            >
              <Repeat className="size-4" />
              {data.setNumber ? `Re-attempt Set ${data.setNumber}` : 'Retry this topic'}
            </Button>
          </a>
          {data.subjectId && data.subjectId !== 'mixed' && data.subjectId !== 'mini-mock' ? (
            <a
              href={routes.app.topics({
                examSlug: data.examSlug,
                subjectId: data.subjectId,
                topicId: data.topicId,
              })}
            >
              <Button variant="glass" size="default" className="w-full gap-2">
                <CalendarCheck2 className="size-4" />
                All Sets &amp; Scores
              </Button>
            </a>
          ) : (
            <a href="/plan">
              <Button variant="glass" size="default" className="w-full gap-2">
                <CalendarCheck2 className="size-4" />
                Back to today's plan
              </Button>
            </a>
          )}
          <a href={routes.app.dashboard()}>
            <Button variant="glass" size="default" className="w-full gap-2">
              <LayoutDashboard className="size-4" />
              Dashboard
            </Button>
          </a>
        </div>
      </div>

      {/* 3. 3-Column Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Topic performance all time */}
        <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)]">
              Topic performance (all time)
            </span>
            <Badge
              variant={topicMetric?.status === 'CRITICAL' ? 'danger' : 'warning'}
              className="text-xs"
            >
              {topicMetric?.status || 'Active'}
            </Badge>
          </div>
          <div className="flex items-center gap-6 my-3">
            <div>
              <span className="text-xs text-[var(--text-3)] block">Accuracy</span>
              <b className="font-display text-2xl font-extrabold text-[var(--text)]">
                {topicMetric?.attempted ? `${Math.round(topicMetric.accuracy)}%` : `${accuracy}%`}
              </b>
            </div>
            <div className="h-8 w-px bg-[var(--border)]" />
            <div>
              <span className="text-xs text-[var(--text-3)] block">Attempts</span>
              <b className="font-display text-2xl font-extrabold text-[var(--text)]">
                {topicMetric?.attempted || data.totalQuestions}
              </b>
            </div>
          </div>
          {topicMetric?.difficultyBreakdown && (
            <div className="grid grid-cols-3 gap-2 mt-4 text-center text-xs">
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-2">
                <span className="text-xs text-[var(--text-3)] block">Easy</span>
                <b className="font-bold text-emerald-700 dark:text-emerald-300">
                  {Math.round(topicMetric.difficultyBreakdown.Easy?.accuracy || 0)}%
                </b>
              </div>
              <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 p-2">
                <span className="text-xs text-[var(--text-3)] block">Medium</span>
                <b className="font-bold text-amber-700 dark:text-amber-300">
                  {Math.round(topicMetric.difficultyBreakdown.Medium?.accuracy || 0)}%
                </b>
              </div>
              <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 p-2">
                <span className="text-xs text-[var(--text-3)] block">Hard</span>
                <b className="font-bold text-rose-700 dark:text-rose-300">
                  {Math.round(topicMetric.difficultyBreakdown.Hard?.accuracy || 0)}%
                </b>
              </div>
            </div>
          )}
        </div>

        {/* Revision Queue Added Banner */}
        <div className="rounded-[22px] border border-[var(--border)] bg-gradient-to-br from-amber-100 via-amber-50 to-[var(--surface)] dark:from-amber-950/40 dark:via-[var(--surface)] dark:from-amber-950/30 p-5 shadow-[var(--sh-card)] flex flex-col justify-between">
          <div>
            <span className="grid size-10 place-items-center rounded-xl bg-orange-100 dark:bg-orange-950/50 text-orange-600 shadow-xs mb-3">
              <RotateCcw className="size-5" />
            </span>
            <h3 className="font-display text-base font-bold text-[var(--text)]">
              {data.wrongCount > 0
                ? `${data.wrongCount} question${data.wrongCount > 1 ? 's' : ''} added to revision`
                : 'No mistakes made!'}
            </h3>
            <p className="mt-1 text-sm text-[var(--text-2)] leading-relaxed">
              {data.wrongCount > 0
                ? "You'll see them again tomorrow. Answer them correctly 5 times in a row (1 → 3 → 7 → 14 → 30 days) to master."
                : '100% accuracy on this set. All concepts verified for this topic.'}
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-[var(--border)]">
            <a href="/revision" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand)] hover:underline">
              Open revision queue
              <ArrowRight className="size-3.5" />
            </a>
          </div>
        </div>

        {/* Study Plan Progress */}
        <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)]">
                Today's plan
              </span>
              <Badge variant="success" className="text-xs">Sprint recorded</Badge>
            </div>
            <h3 className="font-display text-base font-bold text-[var(--text)]">
              Plan progress updated
            </h3>
            <p className="mt-1 text-sm text-[var(--text-3)]">
              {data.totalQuestions} questions credited towards your daily goal.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600">
              <Flame className="size-4 fill-orange-500 text-orange-500" />
              {streak?.currentStreak || 1}-day streak
            </span>
            <a href="/plan" className="text-xs font-semibold text-[var(--brand)] hover:underline">
              View plan checklist →
            </a>
          </div>
        </div>
      </div>

      {/* 4. Question Breakdown Table */}
      {data.breakdown && data.breakdown.length > 0 && (
        <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--sh-card)] overflow-hidden">
          <div className="p-5 border-b border-[var(--border)]">
            <h3 className="font-display text-base font-bold text-[var(--text)]">
              Question breakdown
            </h3>
            <p className="text-sm text-[var(--text-3)]">Review every question, answer choice and score</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]/60 text-xs font-semibold uppercase tracking-wider text-[var(--text-3)]">
                  <th className="py-3 px-4 w-12 text-center">#</th>
                  <th className="py-3 px-4">Question</th>
                  <th className="py-3 px-4 text-center">Your answer</th>
                  <th className="py-3 px-4 text-center">Correct</th>
                  <th className="py-3 px-4 text-right">Marks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {data.breakdown.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[var(--surface-2)]/40 transition-colors">
                    <td className="py-3.5 px-4 text-center font-mono text-xs text-[var(--text-3)]">
                      {idx + 1}
                    </td>
                    <td className="py-3.5 px-4 max-w-md font-medium text-[var(--text)]">
                      <div className="flex items-center justify-between gap-2">
                        <div className="truncate">
                          {row.question.questionText || row.question.textEn || row.question.textHi}
                        </div>
                        <PyqSourceBadge
                          compact
                          pyqExam={row.question.pyqExam}
                          pyqPaper={row.question.pyqPaper}
                          pyqYear={row.question.pyqYear}
                          pyqVerified={row.question.pyqVerified}
                          className="shrink-0"
                        />
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono font-bold">
                      <span className={row.isCorrect ? 'text-emerald-600' : 'text-rose-600'}>
                        {row.selectedOption}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono font-bold text-emerald-600">
                      {row.question.correctAnswer}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-bold">
                      {row.isCorrect ? (
                        <span className="text-emerald-600">+{row.marksAwarded || 2}</span>
                      ) : (
                        <span className="text-[var(--text-3)]">0</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ShareButton
        examName="Practice"
        testName={data.topicName || 'Topic Practice'}
        score={`${data.correctCount}/${data.totalQuestions}`}
        accuracy={`${data.accuracy}%`}
        time="Practice"
        pagePath={typeof window !== 'undefined' ? window.location.pathname : '/app/result/'}
        campaign="practice"
      />
      <CommunityCtaIsland />
      <InstallPrompt afterActivity />
    </div>
  );
}

export function ResultIsland() {
  return (
    <SiteProviders>
      <ResultInner />
    </SiteProviders>
  );
}
