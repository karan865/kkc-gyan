import * as React from 'react';
import { routes } from '../lib/routes';
import { ShareButton } from './ShareButton';
import { CommunityCtaIsland } from './CommunityCtaIsland';
import { InstallPrompt } from './InstallPrompt';
import { SiteProviders } from '../providers/SiteProviders';
import { getSession } from '../../engine/mock';
import { getMockSessions } from '../../engine/storage';
import { Breadcrumb } from './Breadcrumb';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { MockSession } from '../../engine/types';
import type { MockScoreSummary } from '../../mobile/types/mockTest';
import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Eye,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';

export function MockResultIsland() {
  return (
    <SiteProviders>
      <MockResultInner />
    </SiteProviders>
  );
}

function MockResultInner() {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [session, setSession] = React.useState<MockSession | null>(null);
  const [allCompleted, setAllCompleted] = React.useState<MockSession[]>([]);

  const sessionId = React.useMemo(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('session') || '';
  }, []);

  React.useEffect(() => {
    if (!sessionId) {
      setError('No session ID provided. Please navigate from the mock tests catalog.');
      setLoading(false);
      return;
    }

    Promise.all([getSession(sessionId), getMockSessions()])
      .then(([cur, all]) => {
        if (!cur || !cur.scoreSummary) {
          setError('Mock scorecard not found for this attempt.');
          setLoading(false);
          return;
        }

        setSession(cur);
        const completed = Object.values(all)
          .filter((s) => s.status === 'COMPLETED' && s.scoreSummary)
          .sort((a, b) => new Date(a.startedAt).getTime() - new Date(b.startedAt).getTime());
        setAllCompleted(completed);

        setLoading(false);
      })
      .catch((err) => {
        setError(err?.message || 'Failed to load scorecard.');
        setLoading(false);
      });
  }, [sessionId]);

  if (loading) {
    return (
      <div className="py-20 text-center space-y-3">
        <div className="size-8 border-3 border-[var(--brand)] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm text-[var(--text-3)]">Calculating final scorecard and section metrics…</p>
      </div>
    );
  }

  if (error || !session || !session.scoreSummary) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-center space-y-4">
        <AlertCircle className="size-10 text-rose-500 mx-auto" />
        <h2 className="font-display text-lg font-bold text-[var(--text)]">Scorecard Unavailable</h2>
        <p className="text-sm text-[var(--text-2)]">{error || 'Session not found.'}</p>
        <Button onClick={() => (window.location.href = '/mock')} className="w-full">
          Back to Mock Tests
        </Button>
      </div>
    );
  }

  const sum: MockScoreSummary = session.scoreSummary;
  const isBest =
    allCompleted.length > 0 &&
    sum.totalScore >= Math.max(...allCompleted.map((s) => s.scoreSummary?.totalScore ?? 0));

  // Previous attempt delta
  const myIndex = allCompleted.findIndex((s) => s.sessionId === session.sessionId);
  const prevSession = myIndex > 0 ? allCompleted[myIndex - 1] : null;
  const scoreDelta =
    prevSession?.scoreSummary ? sum.totalScore - prevSession.scoreSummary.totalScore : null;

  const scoringConfig = session.scoringConfig || {
    correctMarks: 2,
    wrongMarks: 0.5,
    unansweredMarks: 0,
  };

  const penaltyMarks = (sum.totalWrong * Math.abs(scoringConfig.wrongMarks)).toFixed(1);
  const positiveMarks = (sum.totalCorrect * scoringConfig.correctMarks).toFixed(1);

  // Time taken
  const startedMs = new Date(session.startedAt).getTime();
  const submittedMs = session.submittedAt ? new Date(session.submittedAt).getTime() : Date.now();
  const durationMins = Math.max(1, Math.round((submittedMs - startedMs) / 60000));

  return (
    <div className="space-y-8">
      {/* 1. Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'Home', href: '/home' },
          { label: 'Mock Tests', href: '/mock' },
          { label: 'Scorecard' },
        ]}
      />

      {/* 2. Hero Scorecard Card (Navy Gradient Banner) */}
      <div className="rounded-[24px] bg-gradient-to-br from-[#0b1329] via-[#101b3d] to-[#0a1024] text-white p-6 sm:p-10 shadow-xl space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-slate-200 border border-white/15">
                🏆 {session.examTitle || 'SSC CGL Tier-I Mock'}
              </span>
              <span className="text-xs text-slate-400">
                {new Date(session.startedAt).toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="font-display text-5xl sm:text-6xl font-black text-white leading-none">
                {sum.totalScore}
              </span>
              <span className="text-xl sm:text-2xl text-slate-400 font-bold">
                / {sum.maxMarks}
              </span>
            </div>

            <p className="text-sm sm:text-sm text-slate-300">
              Net score after {scoringConfig.wrongMarks > 0 ? `−${scoringConfig.wrongMarks}0` : '0'} negative marking penalty · completed in {durationMins} min
            </p>

            <div className="flex items-center gap-2 pt-1">
              {scoreDelta !== null && (
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold border ${
                    scoreDelta >= 0
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                  }`}
                >
                  {scoreDelta >= 0 ? `▲ +${scoreDelta}` : `▼ ${scoreDelta}`} vs previous
                </span>
              )}
              {isBest && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  ✨ Personal Best
                </span>
              )}
            </div>
          </div>

          {/* 4 Stat Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 grow lg:max-w-xl">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Accuracy</div>
              <div className="font-display text-2xl font-black text-white mt-1">
                {Math.round(sum.accuracy)}%
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-950/30 p-4 backdrop-blur-xs">
              <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Correct</div>
              <div className="font-display text-2xl font-black text-emerald-400 mt-1">
                {sum.totalCorrect}
              </div>
              <div className="text-xs text-slate-400 font-mono mt-0.5">+{positiveMarks}</div>
            </div>

            <div className="rounded-2xl border border-rose-500/20 bg-rose-950/30 p-4 backdrop-blur-xs">
              <div className="text-xs font-semibold text-rose-400 uppercase tracking-wider">Wrong</div>
              <div className="font-display text-2xl font-black text-rose-400 mt-1">
                {sum.totalWrong}
              </div>
              <div className="text-xs text-slate-400 font-mono mt-0.5">−{penaltyMarks}</div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Skipped</div>
              <div className="font-display text-2xl font-black text-white mt-1">
                {sum.totalUnanswered}
              </div>
              <div className="text-xs text-slate-400 font-mono mt-0.5">0.0</div>
            </div>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
          <Button
            size="lg"
            onClick={() => (window.location.href = routes.app.mockReview(session.sessionId))}
            className="bg-white hover:bg-slate-100 text-slate-900 font-bold gap-2 shadow-sm"
          >
            <Eye className="size-4 text-[var(--brand)]" />
            Review Solutions
          </Button>

          <Button
            size="lg"
            variant="outline"
            onClick={() => (window.location.href = '/mock')}
            className="border-white/20 text-white hover:bg-white/10 font-bold gap-2"
          >
            <RotateCcw className="size-4" />
            Take Another Mock
          </Button>

          <Button
            size="lg"
            variant="ghost"
            onClick={() => (window.location.href = '/home')}
            className="text-slate-300 hover:text-white hover:bg-white/10 font-bold"
          >
            Go to Dashboard
          </Button>
        </div>
      </div>

      {/* 3. Section-Wise Breakdown & Marks Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (8 cols): Section-Wise Table */}
        <div className="lg:col-span-8 rounded-[22px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--sh-card)] overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-[var(--border)] flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold text-[var(--text)]">Section-Wise Performance</h3>
              <p className="text-sm text-[var(--text-3)] mt-0.5">
                Detailed score, accuracy and attempt metrics per section
              </p>
            </div>
            <div className="text-xs font-mono text-[var(--text-3)]">
              +{scoringConfig.correctMarks} / −{scoringConfig.wrongMarks}0
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]/60 text-xs text-[var(--text-3)] uppercase font-semibold">
                  <th className="py-3 px-4">Section</th>
                  <th className="py-3 px-4">Score</th>
                  <th className="py-3 px-4 text-center">Correct</th>
                  <th className="py-3 px-4 text-center">Wrong</th>
                  <th className="py-3 px-4 text-center">Skipped</th>
                  <th className="py-3 px-4 w-40">Accuracy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {sum.sectionResults.map((sr, idx) => {
                  const acc = Math.round(sr.accuracy);

                  return (
                    <tr key={idx} className="hover:bg-[var(--surface-2)]/40 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-[var(--text)]">
                        {sr.name}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-[var(--text)]">{sr.marks}</span>
                        <span className="text-xs text-[var(--text-3)]">/{sr.totalQuestions * scoringConfig.correctMarks}</span>
                      </td>
                      <td className="py-3.5 px-4 text-center font-semibold text-emerald-600">
                        {sr.correct}
                      </td>
                      <td className="py-3.5 px-4 text-center font-semibold text-rose-600">
                        {sr.wrong}
                      </td>
                      <td className="py-3.5 px-4 text-center font-semibold text-[var(--text-3)]">
                        {sr.unanswered}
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
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column (4 cols): Marks Split Ring Chart */}
        <aside className="lg:col-span-4 rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)] space-y-6">
          <h3 className="font-display text-base font-bold text-[var(--text)]">Attempt Distribution</h3>

          <div className="flex items-center justify-center pt-2">
            <div className="relative size-36">
              <svg viewBox="0 0 140 140" className="size-full -rotate-90">
                <circle
                  cx="70"
                  cy="70"
                  r="56"
                  fill="none"
                  stroke="var(--surface-3)"
                  strokeWidth="16"
                />
                {/* Correct Arc (Emerald) */}
                <circle
                  cx="70"
                  cy="70"
                  r="56"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="16"
                  strokeDasharray={`${(sum.totalCorrect / sum.totalQuestions) * 351.9} 351.9`}
                />
                {/* Wrong Arc (Rose) */}
                <circle
                  cx="70"
                  cy="70"
                  r="56"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="16"
                  strokeDasharray={`${(sum.totalWrong / sum.totalQuestions) * 351.9} 351.9`}
                  strokeDashoffset={`-${(sum.totalCorrect / sum.totalQuestions) * 351.9}`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-display text-2xl font-black text-[var(--text)]">
                  {sum.totalQuestions}
                </span>
                <span className="text-xs text-[var(--text-3)] uppercase tracking-wider font-semibold">
                  Questions
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 text-xs text-[var(--text-2)]">
            <div className="flex items-center justify-between p-2 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900">
              <span className="flex items-center gap-2 font-semibold text-emerald-800 dark:text-emerald-300">
                <span className="size-2.5 rounded-full bg-emerald-500" />
                Correct Answers
              </span>
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                {sum.totalCorrect}
              </span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900">
              <span className="flex items-center gap-2 font-semibold text-rose-800 dark:text-rose-300">
                <span className="size-2.5 rounded-full bg-rose-500" />
                Wrong Answers
              </span>
              <span className="font-mono font-bold text-rose-700 dark:text-rose-400">
                {sum.totalWrong}
              </span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-xl bg-[var(--surface-2)]">
              <span className="flex items-center gap-2 font-semibold text-[var(--text-2)]">
                <span className="size-2.5 rounded-full bg-slate-400" />
                Unanswered (Skipped)
              </span>
              <span className="font-mono font-bold text-[var(--text)]">
                {sum.totalUnanswered}
              </span>
            </div>
          </div>

          {scoringConfig.wrongMarks > 0 && sum.totalWrong > 0 && (
            <div className="p-3.5 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50/60 dark:bg-rose-950/20 text-sm text-rose-900 dark:text-rose-200 leading-relaxed">
              Negative marking deducted <b className="text-rose-600 dark:text-rose-400">{penaltyMarks} marks</b> from your score. Next time, skip questions where you cannot eliminate options.
            </div>
          )}
        </aside>
      </div>

      {/* 4. Revision Callout Banner */}
      {sum.totalWrong > 0 && (
        <div className="rounded-[22px] border border-orange-200 dark:border-orange-900 bg-gradient-to-r from-orange-100 via-amber-50 to-[var(--surface)] dark:from-orange-950/40 dark:via-[var(--surface)] dark:from-orange-950/30 dark:via-amber-950/20 dark:to-[var(--surface)] p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300 shadow-xs">
              <RotateCcw className="size-6" />
            </div>
            <div>
              <h4 className="font-display text-base font-bold text-[var(--text)]">
                {sum.totalWrong} wrong answers automatically scheduled for spaced revision
              </h4>
              <p className="text-sm text-[var(--text-2)] mt-0.5 leading-relaxed">
                Review mistakes right away or practise the weakest topics to convert weak areas into high-scoring strengths.
              </p>
            </div>
          </div>

          <Button
            onClick={() => (window.location.href = '/revision')}
            className="shrink-0 bg-orange-600 hover:bg-orange-700 text-white gap-2 shadow-xs"
          >
            <span>Open Revision Queue</span>
            <ArrowRight className="size-4" />
          </Button>
        </div>
      )}

      <ShareButton
        examName="Mock Test"
        testName="Full-Length Mock"
        score={`${sum.totalScore.toFixed(1)}`}
        accuracy={`${Math.round(sum.accuracy)}%`}
        time="Mock"
        pagePath={typeof window !== 'undefined' ? window.location.pathname : '/app/mock/result/'}
        campaign="mock"
      />
      <CommunityCtaIsland />
      <InstallPrompt afterActivity />
    </div>
  );
}
