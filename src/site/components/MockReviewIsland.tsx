import * as React from 'react';
import { routes } from '../lib/routes';
import { SiteProviders } from '../providers/SiteProviders';
import { useLanguage } from '../../mobile/context/LanguageContext';
import { mockTestApi } from '../../mobile/services/api/mockTestApi';
import { practiceApi } from '../../mobile/services/api/practiceApi';
import { Breadcrumb } from './Breadcrumb';
import { RichText } from './RichText';
import { PassageBox } from './PassageBox';
import { PyqSourceBadge } from './PyqSourceBadge';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type {
  MockReviewQuestion,
  MockReviewResponse,
} from '../../mobile/types/mockTest';
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  X,
} from 'lucide-react';
import { toast } from 'sonner';

export function MockReviewIsland() {
  return (
    <SiteProviders>
      <MockReviewInner />
    </SiteProviders>
  );
}

function MockReviewInner() {
  const { language, toggleLanguage, isHindi, isBoth } = useLanguage();

  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [reviewData, setReviewData] = React.useState<MockReviewResponse | null>(null);

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [statusFilter, setStatusFilter] = React.useState<'all' | 'correct' | 'wrong' | 'unanswered' | 'marked'>('all');
  const [sectionFilter, setSectionFilter] = React.useState<number | 'all'>('all');
  const [markedMap, setMarkedMap] = React.useState<Record<string, boolean>>({});

  const sessionId = React.useMemo(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('session') || '';
  }, []);

  React.useEffect(() => {
    if (!sessionId) {
      setError('No session ID provided. Please navigate from the scorecard.');
      setLoading(false);
      return;
    }

    mockTestApi
      .getMockReview(sessionId)
      .then((res) => {
        if (!res || !res.questions || res.questions.length === 0) {
          setError('No review questions found for this session.');
          setLoading(false);
          return;
        }

        setReviewData(res);

        // Populate initial marked state
        const marks: Record<string, boolean> = {};
        res.questions.forEach((q) => {
          if (q.isMarkedForReview) marks[q.questionId] = true;
        });
        setMarkedMap(marks);

        setLoading(false);
      })
      .catch((err) => {
        setError(err?.message || 'Failed to load test review.');
        setLoading(false);
      });
  }, [sessionId]);

  const questions = reviewData?.questions || [];

  // Filter questions based on status and section
  const filteredQuestions = React.useMemo(() => {
    return questions.filter((q) => {
      // Status filter
      if (statusFilter === 'correct' && !q.isCorrect) return false;
      if (statusFilter === 'wrong' && (!q.userSelectedAnswer || q.isCorrect)) return false;
      if (statusFilter === 'unanswered' && q.userSelectedAnswer !== null) return false;
      if (statusFilter === 'marked' && !markedMap[q.questionId]) return false;

      // Section filter
      if (sectionFilter !== 'all' && q.sectionIndex !== sectionFilter) return false;

      return true;
    });
  }, [questions, statusFilter, sectionFilter, markedMap]);

  // Ensure current index is within filtered range
  React.useEffect(() => {
    if (currentIndex >= filteredQuestions.length && filteredQuestions.length > 0) {
      setCurrentIndex(0);
    }
  }, [filteredQuestions.length, currentIndex]);

  const currentQ: MockReviewQuestion | undefined = filteredQuestions[currentIndex];

  // Keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIndex((prev) => (prev < filteredQuestions.length - 1 ? prev + 1 : prev));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredQuestions.length]);

  const handleToggleBookmark = async () => {
    if (!currentQ) return;
    const isCurrentlyMarked = !!markedMap[currentQ.questionId];

    try {
      await practiceApi.markQuestion({
        questionId: currentQ.questionId,
        userSelectedAnswer: currentQ.userSelectedAnswer as any,
        isMarked: !isCurrentlyMarked,
      });

      setMarkedMap((prev) => ({
        ...prev,
        [currentQ.questionId]: !isCurrentlyMarked,
      }));

      toast.success(
        !isCurrentlyMarked ? 'Added to your revision bookmarks' : 'Removed from bookmarks'
      );
    } catch {
      toast.error('Failed to update bookmark');
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center space-y-3">
        <div className="size-8 border-3 border-[var(--brand)] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm text-[var(--text-3)]">Loading bilingual test solutions and explanations…</p>
      </div>
    );
  }

  if (error || !reviewData || questions.length === 0) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-center space-y-4">
        <AlertCircle className="size-10 text-rose-500 mx-auto" />
        <h2 className="font-display text-lg font-bold text-[var(--text)]">Review Unavailable</h2>
        <p className="text-sm text-[var(--text-2)]">{error || 'Session not found.'}</p>
        <Button onClick={() => (window.location.href = '/mock')} className="w-full">
          Back to Mock Tests
        </Button>
      </div>
    );
  }

  const sum = reviewData.scoreSummary;
  const isMarked = currentQ ? !!markedMap[currentQ.questionId] : false;

  const sections = Array.from(new Set(questions.map((q) => q.sectionIndex))).sort();

  return (
    <div className="space-y-6">
      {/* 1. Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'Home', href: '/home' },
          { label: 'Mock Tests', href: '/mock' },
          { label: 'Scorecard', href: routes.app.mockResult(sessionId) },
          { label: 'Solutions' },
        ]}
      />

      {/* 2. Page Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[var(--text)]">
            Detailed Solutions
          </h1>
          <p className="text-sm sm:text-sm text-[var(--text-3)] mt-0.5">
            Full Mock Exam Review · Final Score: <b className="text-[var(--text)]">{sum.totalScore}</b> / {sum.maxMarks} marks
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => (window.location.href = routes.app.mockResult(sessionId))}
            className="gap-1.5 text-xs font-semibold"
          >
            <ChevronLeft className="size-4" />
            Back to Scorecard
          </Button>
        </div>
      </div>

      {/* 3. Filters: Status Tabs + Section Pills */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Status Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              statusFilter === 'all'
                ? 'bg-[var(--brand)] text-white shadow-xs'
                : 'text-[var(--text-2)] hover:bg-[var(--surface-2)]'
            }`}
          >
            All <span className="ml-1 text-xs opacity-80">{questions.length}</span>
          </button>
          <button
            onClick={() => setStatusFilter('correct')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              statusFilter === 'correct'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
            }`}
          >
            Correct <span className="ml-1 text-xs opacity-80">{sum.totalCorrect}</span>
          </button>
          <button
            onClick={() => setStatusFilter('wrong')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              statusFilter === 'wrong'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40'
            }`}
          >
            Wrong <span className="ml-1 text-xs opacity-80">{sum.totalWrong}</span>
          </button>
          <button
            onClick={() => setStatusFilter('unanswered')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              statusFilter === 'unanswered'
                ? 'bg-slate-700 text-white shadow-xs'
                : 'text-[var(--text-2)] hover:bg-[var(--surface-2)]'
            }`}
          >
            Unanswered <span className="ml-1 text-xs opacity-80">{sum.totalUnanswered}</span>
          </button>
          <button
            onClick={() => setStatusFilter('marked')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              statusFilter === 'marked'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-purple-700 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/40'
            }`}
          >
            Marked <span className="ml-1 text-xs opacity-80">{Object.keys(markedMap).length}</span>
          </button>
        </div>

        {/* Section Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setSectionFilter('all')}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
              sectionFilter === 'all'
                ? 'border-[var(--brand)] bg-[var(--brand-50)] text-[var(--brand)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:bg-[var(--surface-2)]'
            }`}
          >
            All sections
          </button>
          {sections.map((secIdx) => {
            const secName =
              sum.sectionResults[secIdx]?.name || `Section ${secIdx + 1}`;
            return (
              <button
                key={secIdx}
                onClick={() => setSectionFilter(secIdx)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                  sectionFilter === secIdx
                    ? 'border-[var(--brand)] bg-[var(--brand-50)] text-[var(--brand)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:bg-[var(--surface-2)]'
                }`}
              >
                {secName}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Main Solutions Grid (Left 280px Navigator + Right Solution Details) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Navigator Aside (4 cols on lg, 3 on xl) */}
        <aside className="lg:col-span-4 xl:col-span-3 rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)] space-y-4 lg:sticky lg:top-[88px]">
          <div className="flex items-center justify-between text-xs font-bold text-[var(--text)]">
            <span>Questions Navigator</span>
            <span className="text-[var(--text-3)] font-normal">
              {filteredQuestions.length} matching
            </span>
          </div>

          {filteredQuestions.length === 0 ? (
            <p className="text-sm text-[var(--text-3)] text-center py-6">
              No questions match the selected filter.
            </p>
          ) : (
            <div className="grid grid-cols-5 gap-2 max-h-[380px] overflow-y-auto p-1">
              {filteredQuestions.map((q, idx) => {
                const isCur = idx === currentIndex;
                const isCorr = q.isCorrect;
                const isWrong = q.userSelectedAnswer !== null && !q.isCorrect;

                let colorClasses = 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200';
                if (isCorr) colorClasses = 'bg-emerald-600 text-white';
                else if (isWrong) colorClasses = 'bg-rose-600 text-white';

                return (
                  <button
                    key={q.questionId}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`size-9 rounded-xl font-bold text-xs grid place-items-center cursor-pointer transition-all ${colorClasses} ${
                      isCur ? 'ring-2 ring-amber-500 ring-offset-2 ring-offset-[var(--surface)] scale-105 z-10' : 'hover:opacity-85'
                    }`}
                  >
                    {questions.findIndex((item) => item.questionId === q.questionId) + 1}
                  </button>
                );
              })}
            </div>
          )}

          {/* Legend */}
          <div className="pt-3 border-t border-[var(--border)] space-y-2 text-xs text-[var(--text-2)] font-medium">
            <div className="flex items-center gap-2">
              <span className="size-3.5 rounded-md bg-emerald-600" />
              <span>Correct Answer</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-3.5 rounded-md bg-rose-600" />
              <span>Incorrect Answer</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-3.5 rounded-md bg-slate-300 dark:bg-slate-700" />
              <span>Unanswered / Skipped</span>
            </div>
          </div>
        </aside>

        {/* Right Solution Detail Column */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-6">
          {currentQ ? (
            <>
              {/* Question Card */}
              <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-[var(--sh-card)] space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--brand)] bg-[var(--brand-50)] px-2.5 py-1 rounded-md">
                      Q{questions.findIndex((item) => item.questionId === currentQ.questionId) + 1}
                    </span>
                    <Badge variant="neutral" className="text-xs">{currentQ.difficulty}</Badge>
                    {isMarked && (
                      <Badge variant="brand" className="text-xs gap-1">
                        ★ Bookmarked
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <PyqSourceBadge
                      pyqExam={currentQ.pyqExam}
                      pyqPaper={currentQ.pyqPaper}
                      pyqYear={currentQ.pyqYear}
                      pyqVerified={currentQ.pyqVerified}
                    />
                    <Badge
                      variant={currentQ.isCorrect ? 'success' : currentQ.userSelectedAnswer ? 'danger' : 'neutral'}
                      className="text-xs font-mono"
                    >
                      {currentQ.isCorrect
                        ? `+${currentQ.marksAwarded}.00 marks`
                        : currentQ.userSelectedAnswer
                        ? `${currentQ.marksAwarded}0 marks`
                        : '0.00 marks'}
                    </Badge>
                  </div>
                </div>

                {/* Question Text */}
                <div className="space-y-3">
                  <PassageBox passageText={currentQ.passageText} />
                  {(!isHindi || isBoth) && (
                    <div className="font-display text-base sm:text-lg font-semibold text-[var(--text)] leading-relaxed">
                      <RichText text={currentQ.questionText} />
                    </div>
                  )}
                  {(isHindi || isBoth) && currentQ.questionText_hi && (
                    <div className="text-base text-[var(--text-2)] leading-relaxed font-hindi pt-2 border-t border-[var(--border)]">
                      <RichText text={currentQ.questionText_hi} />
                    </div>
                  )}
                </div>

                {/* Options Highlight */}
                <div className="space-y-3 pt-2">
                  {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                    const optTextEn = (currentQ as any)[`option${optKey}`] || '';
                    const optTextHi = (currentQ as any)[`option${optKey}_hi`] || '';

                    const isCorrectAnswer = currentQ.correctAnswer === optKey;
                    const isUserChoice = currentQ.userSelectedAnswer === optKey;

                    let rowStyle = 'border-[var(--border)] bg-[var(--surface)] opacity-60';
                    let badgeNode: React.ReactNode = null;

                    if (isCorrectAnswer) {
                      rowStyle =
                        'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 ring-2 ring-emerald-500/20';
                      badgeNode = (
                        <Badge variant="success" className="text-xs gap-1">
                          <Check className="size-3" /> Correct Answer
                        </Badge>
                      );
                    } else if (isUserChoice) {
                      rowStyle =
                        'border-rose-500 bg-rose-50/80 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100 ring-2 ring-rose-500/20';
                      badgeNode = (
                        <Badge variant="danger" className="text-xs gap-1">
                          <X className="size-3" /> Your Answer
                        </Badge>
                      );
                    }

                    return (
                      <div
                        key={optKey}
                        className={`w-full flex items-start gap-4 rounded-2xl border p-4 text-left transition-all ${rowStyle}`}
                      >
                        <span
                          className={`grid size-7 shrink-0 place-items-center rounded-full font-mono text-xs font-bold ${
                            isCorrectAnswer
                              ? 'bg-emerald-600 text-white'
                              : isUserChoice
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

                        {badgeNode && <div className="shrink-0">{badgeNode}</div>}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Solution / Explanation Box */}
              <div className="rounded-[22px] border border-[var(--brand)]/30 bg-gradient-to-br from-[var(--brand-50)]/50 via-[var(--surface)] to-[var(--surface)] p-6 sm:p-7 shadow-sm space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                  <Lightbulb className="size-4" />
                  Detailed Solution & Explanation
                </div>

                {currentQ.explanation && (
                  <div className="text-sm text-[var(--text)] leading-relaxed">
                    <RichText text={currentQ.explanation} />
                  </div>
                )}
                {currentQ.explanation_hi && (
                  <div className="text-sm text-[var(--text-2)] leading-relaxed font-hindi pt-2 border-t border-[var(--border)]">
                    <RichText text={currentQ.explanation_hi} />
                  </div>
                )}
              </div>

              {/* Navigation Action Row */}
              <div className="flex items-center justify-between gap-4 pt-2">
                <Button
                  variant="outline"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((prev) => prev - 1)}
                  className="gap-2 text-xs"
                >
                  <ChevronLeft className="size-4" />
                  <span>Previous</span>
                  <span className="px-1.5 py-0.5 rounded bg-[var(--surface-3)] text-xs font-mono hidden sm:inline">←</span>
                </Button>

                <Button
                  variant="ghost"
                  onClick={handleToggleBookmark}
                  className="gap-2 text-xs"
                >
                  <Bookmark className={`size-4 ${isMarked ? 'fill-[var(--brand)] text-[var(--brand)]' : ''}`} />
                  <span>{isMarked ? 'Bookmarked' : 'Bookmark Question'}</span>
                </Button>

                <Button
                  disabled={currentIndex === filteredQuestions.length - 1}
                  onClick={() => setCurrentIndex((prev) => prev + 1)}
                  className="gap-2 text-xs"
                >
                  <span>Next</span>
                  <ChevronRight className="size-4" />
                  <span className="px-1.5 py-0.5 rounded bg-white/20 text-xs font-mono hidden sm:inline">→</span>
                </Button>
              </div>
            </>
          ) : (
            <div className="p-12 text-center text-sm text-[var(--text-3)] rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              No questions found matching this filter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
