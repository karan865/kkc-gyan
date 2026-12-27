import * as React from 'react';
import { routes } from '../lib/routes';
import { SiteProviders } from '../providers/SiteProviders';
import { useExam } from '../../mobile/context/ExamContext';
import { useLanguage } from '../../mobile/context/LanguageContext';
import { revisionApi } from '../../mobile/services/api/revisionApi';
import { studyPlanApi } from '../../mobile/services/api/studyPlanApi';
import { insightsApi } from '../../mobile/services/api/insightsApi';
import { RichText } from './RichText';
import { PassageBox } from './PassageBox';
import { Breadcrumb } from './Breadcrumb';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { RevisionSummary, RevisionStats, RevisionQuestion, RevisionAnswerResponse } from '../../mobile/types/revision';
import type { RevisionLevelCounts } from '../../engine/insights';
import type { OptionChoice } from '../../mobile/types/question';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Flame,
  LayoutDashboard,
  PartyPopper,
  Play,
  RotateCcw,
  Sparkles,
  TrendingUp,
  X,
  XCircle,
} from 'lucide-react';

function RevisionInner() {
  const { activeExam } = useExam();
  const { isHindi, isBoth } = useLanguage();

  // Mode: 'summary' | 'session' | 'complete'
  const [viewMode, setViewMode] = React.useState<'summary' | 'session' | 'complete'>('summary');
  const [loading, setLoading] = React.useState(true);

  // Summary data
  const [summary, setSummary] = React.useState<RevisionSummary | null>(null);
  const [stats, setStats] = React.useState<RevisionStats | null>(null);
  const [ladder, setLadder] = React.useState<RevisionLevelCounts | null>(null);
  const [sessionLimit, setSessionLimit] = React.useState<number>(10);

  // In-session state
  const [questions, setQuestions] = React.useState<RevisionQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [selectedOption, setSelectedOption] = React.useState<OptionChoice | null>(null);
  const [answerResult, setAnswerResult] = React.useState<RevisionAnswerResponse | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  // Session counters
  const [promotedCount, setPromotedCount] = React.useState(0);
  const [resetCount, setResetCount] = React.useState(0);
  const [masteredCount, setMasteredCount] = React.useState(0);
  const [history, setHistory] = React.useState<{ isCorrect: boolean }[]>([]);

  // Params
  const [studyPlanItemId, setStudyPlanItemId] = React.useState<string | null>(null);

  const loadSummary = React.useCallback(async () => {
    setLoading(true);
    try {
      const [sum, st, ld] = await Promise.all([
        revisionApi.getRevisionSummary(activeExam.slug),
        revisionApi.getRevisionStats(activeExam.slug),
        insightsApi.getRevisionLevelCounts(activeExam.slug),
      ]);
      setSummary(sum);
      setStats(st);
      setLadder(ld);
    } catch {
      // Ignored
    } finally {
      setLoading(false);
    }
  }, [activeExam.slug]);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const planItem = params.get('studyPlanItemId');
    if (planItem) setStudyPlanItemId(planItem);
    const initialLimit = parseInt(params.get('initialLimit') || '', 10);
    if (Number.isFinite(initialLimit) && initialLimit > 0) setSessionLimit(initialLimit);

    loadSummary();
  }, [loadSummary]);

  const handleStartSession = async (limitOverride?: number) => {
    setLoading(true);
    const lim = limitOverride || sessionLimit;
    try {
      const res = await revisionApi.startRevisionSession(lim, activeExam.slug);
      if (res?.questions && res.questions.length > 0) {
        setQuestions(res.questions);
        setCurrentIndex(0);
        setSelectedOption(null);
        setAnswerResult(null);
        setPromotedCount(0);
        setResetCount(0);
        setMasteredCount(0);
        setHistory([]);
        setViewMode('session');
      } else {
        alert('No revision questions available.');
      }
    } catch (err: any) {
      alert(err.message || 'Failed to start revision session.');
    } finally {
      setLoading(false);
    }
  };

  const currentQ = questions[currentIndex];

  const handleSelectOption = async (choice: OptionChoice) => {
    if (selectedOption || submitting || !currentQ) return;
    setSelectedOption(choice);
    setSubmitting(true);

    try {
      const qId = currentQ._id || (currentQ as any).id;
      const res = await revisionApi.submitRevisionAnswer(qId, choice);
      setAnswerResult(res);

      if (res.isCorrect) {
        setPromotedCount((p) => p + 1);
        if (res.revision?.status === 'MASTERED') {
          setMasteredCount((m) => m + 1);
        }
      } else {
        setResetCount((r) => r + 1);
      }

      setHistory((prev) => [...prev, { isCorrect: res.isCorrect }]);
    } catch {
      // Offline fallback
      const isCorr = choice === (currentQ as any).correctAnswer;
      setAnswerResult({
        isCorrect: isCorr,
        selectedAnswer: choice,
        correctAnswer: (currentQ as any).correctAnswer || choice,
        explanation: (currentQ as any).explanation || '',
        explanation_hi: (currentQ as any).explanation_hi,
        marks: isCorr ? 2 : 0,
        revision: {
          revisionLevel: isCorr ? (currentQ.revisionLevel || 1) + 1 : 0,
          nextRevisionAt: new Date(Date.now() + 86400000).toISOString(),
          status: isCorr ? 'SCHEDULED' : 'DUE',
        },
      });
      if (isCorr) setPromotedCount((p) => p + 1);
      else setResetCount((r) => r + 1);
      setHistory((prev) => [...prev, { isCorrect: isCorr }]);
    } finally {
      setSubmitting(false);
    }
  };

  const handleNext = async () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setAnswerResult(null);
    } else {
      // Session finished: B1 FIX - complete study plan item if present
      if (studyPlanItemId) {
        try {
          await studyPlanApi.completeStudyPlanItem(studyPlanItemId, questions.length);
        } catch {
          // Non-fatal
        }
      }
      setViewMode('complete');
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center">
        <div className="inline-block size-8 animate-spin rounded-full border-3 border-[var(--brand)] border-t-transparent" />
      </div>
    );
  }

  // 1. IN-SESSION VIEW
  if (viewMode === 'session' && currentQ) {
    return (
      <div className="space-y-6">
        <Breadcrumb
          items={[
            { label: 'Revision', href: '/revision' },
            { label: `Question ${currentIndex + 1} of ${questions.length}` },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Question + Options + SRS Banner */}
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[var(--brand)] bg-[var(--brand-50)] px-2.5 py-1 rounded-md">
                    {currentIndex + 1} / {questions.length}
                  </span>
                  {currentQ.wrongRevisionAttempts > 1 && (
                    <Badge variant="danger" className="text-xs">
                      Wrong {currentQ.wrongRevisionAttempts} times
                    </Badge>
                  )}
                  {(currentQ as any).topicName && (
                    <Badge variant="neutral" className="text-xs">
                      {(currentQ as any).topicName}
                    </Badge>
                  )}
                </div>
                <span className="text-xs text-[var(--text-3)] font-medium">
                  Current Level: {currentQ.revisionLevel || 1}
                </span>
              </div>

              <div className="space-y-3">
                <PassageBox passageText={currentQ.passageText} />
                {(!isHindi || isBoth) && (
                  <div className="font-display text-base sm:text-lg font-semibold text-[var(--text)] leading-relaxed">
                    <RichText text={currentQ.questionText || (currentQ as any).textEn || ''} />
                  </div>
                )}
                {(isHindi || isBoth) && (currentQ.questionText_hi || (currentQ as any).textHi) && (
                  <div className="text-base text-[var(--text-2)] leading-relaxed font-hindi">
                    <RichText text={currentQ.questionText_hi || (currentQ as any).textHi || ''} />
                  </div>
                )}
              </div>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {(['A', 'B', 'C', 'D'] as OptionChoice[]).map((optKey) => {
                const optTextEn = (currentQ as any)[`option${optKey}`] ?? (currentQ as any).options?.[optKey] ?? '';
                const optTextHi = (currentQ as any)[`option${optKey}_hi`] ?? (currentQ as any).optionsHi?.[optKey] ?? '';

                const isPicked = selectedOption === optKey;
                const isCorrect = answerResult?.correctAnswer === optKey;
                const hasAnswered = !!selectedOption;

                let cardStyle =
                  'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--brand-200)]';
                if (hasAnswered) {
                  if (isCorrect) {
                    cardStyle = 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 ring-2 ring-emerald-500/20';
                  } else if (isPicked) {
                    cardStyle = 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100 ring-2 ring-rose-500/20';
                  } else {
                    cardStyle = 'border-[var(--border)] bg-[var(--surface)] opacity-50';
                  }
                }

                return (
                  <button
                    key={optKey}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => handleSelectOption(optKey)}
                    className={`w-full flex items-start gap-4 rounded-2xl border p-4 text-left transition-all ${cardStyle}`}
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-xl font-mono text-sm font-bold ${
                        hasAnswered && isCorrect
                          ? 'bg-emerald-600 text-white'
                          : hasAnswered && isPicked
                            ? 'bg-rose-600 text-white'
                            : 'bg-[var(--surface-2)] text-[var(--text)]'
                      }`}
                    >
                      {optKey}
                    </span>
                    <div className="grow space-y-1">
                      {(!isHindi || isBoth) && (
                        <div className="text-sm font-medium text-[var(--text)]">
                          <RichText text={optTextEn} />
                        </div>
                      )}
                      {(isBoth ? optTextHi && optTextHi !== optTextEn : isHindi && optTextHi) && (
                        <div className="text-xs text-[var(--text-2)] font-hindi">
                          <RichText text={optTextHi} />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* SRS Feedback Card */}
            {answerResult && (
              <div
                className={`rounded-[22px] border p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  answerResult.isCorrect
                    ? 'border-emerald-500/40 bg-emerald-50/80 dark:bg-emerald-950/40'
                    : 'border-rose-500/40 bg-rose-50/80 dark:bg-rose-950/40'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`grid size-11 place-items-center rounded-xl text-white shadow-xs ${
                      answerResult.isCorrect ? 'bg-emerald-600' : 'bg-rose-600'
                    }`}
                  >
                    {answerResult.isCorrect ? (
                      <TrendingUp className="size-5" />
                    ) : (
                      <RotateCcw className="size-5" />
                    )}
                  </span>
                  <div>
                    <b className="font-display text-sm font-bold text-[var(--text)] block">
                      {answerResult.isCorrect
                        ? answerResult.revision?.status === 'MASTERED'
                          ? '🎉 Question Mastered!'
                          : `Level Up! Level ${currentQ.revisionLevel || 1} → Level ${answerResult.revision?.revisionLevel}`
                        : 'Reset to Level 0'}
                    </b>
                    <span className="text-xs text-[var(--text-2)]">
                      {answerResult.isCorrect
                        ? `Next revision on ${new Date(answerResult.revision?.nextRevisionAt || Date.now()).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}`
                        : 'Will return tomorrow for spaced review.'}
                    </span>
                  </div>
                </div>

                <Button size="lg" onClick={handleNext} className="gap-2 shadow-[var(--sh-cta)] shrink-0">
                  <span>{currentIndex < questions.length - 1 ? 'Next' : 'Finish revision'}</span>
                  <span className="px-1.5 py-0.5 rounded text-xs bg-white/20 text-white font-mono">
                    Enter
                  </span>
                </Button>
              </div>
            )}
          </div>

          {/* Right: Session Stats */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)]">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)] block mb-3">
                This session
              </span>
              <div className="flex flex-wrap gap-2">
                {questions.map((_, i) => {
                  const rec = history[i];
                  let bg = 'bg-[var(--surface-2)] text-[var(--text-2)] border border-[var(--border)]';
                  if (rec) {
                    bg = rec.isCorrect ? 'bg-emerald-600 text-white font-bold' : 'bg-rose-600 text-white font-bold';
                  } else if (i === currentIndex) {
                    bg = 'bg-[var(--brand)] text-white font-bold ring-2 ring-[var(--brand)]/30';
                  }

                  return (
                    <span
                      key={i}
                      className={`grid size-8 place-items-center rounded-lg text-xs font-mono ${bg}`}
                    >
                      {i + 1}
                    </span>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-[var(--border)] space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-2)]">Promoted</span>
                  <b className="font-mono text-emerald-600">{promotedCount}</b>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-2)]">Reset to level 0</span>
                  <b className="font-mono text-rose-600">{resetCount}</b>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-2)]">Mastered this session</span>
                  <b className="font-mono text-[var(--brand)]">{masteredCount}</b>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // 2. COMPLETE SUMMARY VIEW
  if (viewMode === 'complete') {
    return (
      <div className="max-w-xl mx-auto my-12 rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-8 shadow-[var(--sh-card)] text-center space-y-6">
        <span className="grid size-16 place-items-center rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 text-3xl mx-auto shadow-xs">
          🎉
        </span>
        <div>
          <h2 className="font-display text-2xl font-extrabold text-[var(--text)]">
            Revision Session Complete!
          </h2>
          <p className="mt-1 text-sm text-[var(--text-3)]">
            Reviewed {questions.length} questions across your spaced repetition queue.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-[var(--surface-2)] p-3">
            <span className="text-xs text-[var(--text-3)] block">Promoted</span>
            <b className="font-display text-xl text-emerald-600">{promotedCount}</b>
          </div>
          <div className="rounded-xl bg-[var(--surface-2)] p-3">
            <span className="text-xs text-[var(--text-3)] block">Reset</span>
            <b className="font-display text-xl text-rose-600">{resetCount}</b>
          </div>
          <div className="rounded-xl bg-[var(--surface-2)] p-3">
            <span className="text-xs text-[var(--text-3)] block">Mastered</span>
            <b className="font-display text-xl text-[var(--brand)]">{masteredCount}</b>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a href="/plan">
            <Button size="lg" className="shadow-[var(--sh-cta)]">Back to today's plan</Button>
          </a>
          <a href={routes.app.dashboard()}>
            <Button size="lg" variant="outline-brand">Dashboard</Button>
          </a>
        </div>
      </div>
    );
  }

  // 3. EMPTY STATE VIEW (0 due)
  if (!summary?.dueCount || summary.dueCount === 0) {
    return (
      <div className="space-y-8">
        <Breadcrumb items={[{ label: 'Revision' }]} />
        <div className="max-w-lg mx-auto my-12 rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-4 shadow-[var(--sh-card)]">
          <span className="grid size-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-600 text-2xl mx-auto">
            <PartyPopper className="size-7" />
          </span>
          <h2 className="font-display text-2xl font-bold text-[var(--text)]">
            No revision due today
          </h2>
          <p className="text-sm text-[var(--text-3)] leading-relaxed max-w-sm mx-auto">
            Great job! Mistakes you make in practice and mock tests will automatically appear here on their scheduled review date.
          </p>
          <div className="pt-3 flex justify-center gap-3">
            <a href={routes.app.topics()}>
              <Button size="default" className="shadow-[var(--sh-cta)]">Practise a topic</Button>
            </a>
            <a href={routes.app.mocks()}>
              <Button size="default" variant="outline-brand">Take a mock</Button>
            </a>
          </div>
        </div>
      </div>
    );
  }

  // 4. SUMMARY VIEW (Queue has items)
  const dueTotal = summary.dueCount;
  const critical = summary.criticalCount;

  return (
    <div className="space-y-8">
      {/* Page Head */}
      <div>
        <Breadcrumb items={[{ label: 'Revision' }]} />
        <div className="mt-3">
          <div className="text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
            Spaced repetition
          </div>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text)]">
            Revision Queue
          </h1>
          <p className="mt-1.5 text-sm text-[var(--text-2)] max-w-xl">
            Your mistakes come back at 1 → 3 → 7 → 14 → 30 day intervals until you achieve permanent mastery.
          </p>
        </div>
      </div>

      {/* Hero + Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Orange Hero (8 cols) */}
        <div className="lg:col-span-8 rounded-[26px] border border-[var(--border)] bg-gradient-to-br from-[#1c1917] via-[#431407] to-[#c2410c] text-white p-8 shadow-[var(--sh-card)] flex flex-col justify-between space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md px-3 py-1 text-xs font-semibold text-orange-200 border border-white/15">
              🔁 DUE TODAY
            </span>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-5xl sm:text-6xl font-extrabold leading-none">
                {dueTotal}
              </span>
              <span className="text-orange-200 text-base font-medium">
                questions across {summary.topicCount || 1} topics
              </span>
            </div>

            <p className="mt-2 text-sm text-orange-200/90">
              {critical > 0 ? `${critical} are critical (answered wrong more than once).` : 'Regular queue intervals.'}
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-orange-200">Session size:</span>
              <div className="flex items-center rounded-xl border border-white/20 bg-white/10 p-1">
                {[5, 10, dueTotal].map((lim) => (
                  <button
                    key={lim}
                    type="button"
                    onClick={() => setSessionLimit(lim)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      sessionLimit === lim
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {lim === dueTotal ? `${lim} (all)` : lim}
                  </button>
                ))}
              </div>
            </div>

            <Button
              variant="white"
              size="lg"
              onClick={() => handleStartSession()}
              className="gap-2 text-slate-900 font-bold shadow-sm"
            >
              <Play className="size-4 fill-current" />
              Start revision
            </Button>
          </div>
        </div>

        {/* Stats (4 cols) */}
        <div className="lg:col-span-4 rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)]">
          <h3 className="font-display text-base font-bold text-[var(--text)] mb-4">
            Revision stats
          </h3>
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 p-3">
              <span className="text-xs text-[var(--text-3)] block">Due today</span>
              <b className="font-display text-xl text-rose-600">{dueTotal}</b>
            </div>
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-3">
              <span className="text-xs text-[var(--text-3)] block">Mastered</span>
              <b className="font-display text-xl text-emerald-600">{stats?.mastered || 0}</b>
            </div>
            <div className="rounded-xl bg-blue-50 dark:bg-blue-950/40 p-3">
              <span className="text-xs text-[var(--text-3)] block">In revision</span>
              <b className="font-display text-xl text-blue-600">{stats?.inRevision || 0}</b>
            </div>
            <div className="rounded-xl bg-[var(--surface-2)] p-3">
              <span className="text-xs text-[var(--text-3)] block">Total mistakes</span>
              <b className="font-display text-xl text-[var(--text)]">{stats?.totalMistakes || 0}</b>
            </div>
          </div>
        </div>
      </div>

      {/* Mastery Ladder */}
      <div className="rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)]">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)] block mb-3">
          Mastery ladder
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 text-center text-xs">
          <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 p-3 border border-rose-200 dark:border-rose-900">
            <b className="font-display text-lg text-rose-600 block">{ladder?.due || dueTotal}</b>
            <span className="text-xs text-[var(--text-3)]">Level 0 · due</span>
          </div>
          <div className="rounded-xl bg-[var(--surface-2)] p-3 border border-[var(--border)]">
            <b className="font-display text-lg text-[var(--text)] block">{ladder?.levels[1] || 0}</b>
            <span className="text-xs text-[var(--text-3)]">L1 · 1 day</span>
          </div>
          <div className="rounded-xl bg-[var(--surface-2)] p-3 border border-[var(--border)]">
            <b className="font-display text-lg text-[var(--text)] block">{ladder?.levels[2] || 0}</b>
            <span className="text-xs text-[var(--text-3)]">L2 · 3 days</span>
          </div>
          <div className="rounded-xl bg-[var(--surface-2)] p-3 border border-[var(--border)]">
            <b className="font-display text-lg text-[var(--text)] block">{ladder?.levels[3] || 0}</b>
            <span className="text-xs text-[var(--text-3)]">L3 · 7 days</span>
          </div>
          <div className="rounded-xl bg-[var(--surface-2)] p-3 border border-[var(--border)]">
            <b className="font-display text-lg text-[var(--text)] block">{ladder?.levels[4] || 0}</b>
            <span className="text-xs text-[var(--text-3)]">L4 · 14 days</span>
          </div>
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-3 border border-emerald-200 dark:border-emerald-900">
            <b className="font-display text-lg text-emerald-600 block">{ladder?.mastered || 0}</b>
            <span className="text-xs text-[var(--text-3)]">Mastered ✨</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RevisionIsland() {
  return (
    <SiteProviders>
      <RevisionInner />
    </SiteProviders>
  );
}

