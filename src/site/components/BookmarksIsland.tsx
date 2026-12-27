import * as React from 'react';
import { routes } from '../lib/routes';
import { SiteProviders } from '../providers/SiteProviders';
import { useExam } from '../../mobile/context/ExamContext';
import { useLanguage } from '../../mobile/context/LanguageContext';
import { mockTestApi } from '../../mobile/services/api/mockTestApi';
import { practiceApi } from '../../mobile/services/api/practiceApi';
import { Breadcrumb } from './Breadcrumb';
import { RichText } from './RichText';
import { PassageBox } from './PassageBox';
import { PyqSourceBadge } from './PyqSourceBadge';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { MockReviewQuestion } from '../../mobile/types/mockTest';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookmarkMinus,
  Check,
  CheckCircle2,
  FileQuestion,
  Lightbulb,
  Search,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import { toast } from 'sonner';

export function BookmarksIsland() {
  return (
    <SiteProviders>
      <BookmarksInner />
    </SiteProviders>
  );
}

function BookmarksInner() {
  const { activeExam } = useExam();
  const { language, isHindi, isBoth } = useLanguage();

  const [questions, setQuestions] = React.useState<MockReviewQuestion[]>([]);
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [filter, setFilter] = React.useState<'all' | 'practice' | 'mock' | 'wrong' | 'unanswered'>('all');
  const [loading, setLoading] = React.useState(true);

  const loadBookmarks = React.useCallback(async () => {
    try {
      const res = await mockTestApi.getMarkedQuestions(undefined, activeExam.slug);
      const list = res?.questions || [];
      setQuestions(list);
      if (list.length > 0 && !selectedId) {
        setSelectedId(list[0].questionId);
      }
      setLoading(false);
    } catch {
      setLoading(false);
    }
  }, [activeExam.slug, selectedId]);

  React.useEffect(() => {
    loadBookmarks();
  }, [loadBookmarks]);

  const filteredQuestions = React.useMemo(() => {
    return questions.filter((q) => {
      const isFromMock = q.sectionIndex > 0 || q.marksAwarded === -0.5 || q.marksAwarded === 2;
      if (filter === 'practice' && isFromMock) return false;
      if (filter === 'mock' && !isFromMock) return false;
      if (filter === 'wrong' && (!q.userSelectedAnswer || q.isCorrect)) return false;
      if (filter === 'unanswered' && q.userSelectedAnswer !== null) return false;
      return true;
    });
  }, [questions, filter]);

  const selectedQ = React.useMemo(() => {
    return questions.find((q) => q.questionId === selectedId) || filteredQuestions[0] || null;
  }, [questions, selectedId, filteredQuestions]);

  const handleUnmark = async (q: MockReviewQuestion) => {
    const backup = [...questions];
    // Optimistic removal
    setQuestions((prev) => prev.filter((item) => item.questionId !== q.questionId));

    try {
      await practiceApi.markQuestion({
        questionId: q.questionId,
        userSelectedAnswer: q.userSelectedAnswer as any,
        isMarked: false,
      });

      toast('Question removed from bookmarks', {
        action: {
          label: 'Undo',
          onClick: async () => {
            setQuestions(backup);
            await practiceApi.markQuestion({
              questionId: q.questionId,
              userSelectedAnswer: q.userSelectedAnswer as any,
              isMarked: true,
            });
          },
        },
      });
    } catch {
      setQuestions(backup);
      toast.error('Failed to unmark question');
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center space-y-3">
        <div className="size-8 border-3 border-[var(--brand)] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm text-[var(--text-3)]">Loading your bookmarked questions…</p>
      </div>
    );
  }

  const getSubjectIcon = (slug?: string) => {
    if (!slug) return '📚';
    if (slug.includes('quant') || slug.includes('math')) return '📐';
    if (slug.includes('reasoning') || slug.includes('intel')) return '🧠';
    if (slug.includes('english')) return '📖';
    if (slug.includes('awareness') || slug.includes('gs') || slug.includes('gk')) return '🌍';
    return '📝';
  };

  return (
    <div className="space-y-6">
      {/* 1. Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'Home', href: '/home' },
          { label: 'Bookmarks' },
        ]}
      />

      {/* 2. Page Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[var(--text)]">
            Bookmarked & Marked Questions
          </h1>
          <p className="text-sm sm:text-sm text-[var(--text-3)] mt-0.5">
            Questions you flagged during topic practice plus "marked for review" items from full mock exams.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              filter === 'all'
                ? 'border-[var(--brand)] bg-[var(--brand-50)] text-[var(--brand)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:bg-[var(--surface-2)]'
            }`}
          >
            All {questions.length}
          </button>
          <button
            onClick={() => setFilter('practice')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              filter === 'practice'
                ? 'border-[var(--brand)] bg-[var(--brand-50)] text-[var(--brand)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:bg-[var(--surface-2)]'
            }`}
          >
            Practice
          </button>
          <button
            onClick={() => setFilter('mock')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              filter === 'mock'
                ? 'border-[var(--brand)] bg-[var(--brand-50)] text-[var(--brand)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:bg-[var(--surface-2)]'
            }`}
          >
            Mock
          </button>
          <button
            onClick={() => setFilter('wrong')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              filter === 'wrong'
                ? 'border-rose-500 bg-rose-50 text-rose-700'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:bg-[var(--surface-2)]'
            }`}
          >
            Wrong
          </button>
          <button
            onClick={() => setFilter('unanswered')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              filter === 'unanswered'
                ? 'border-slate-500 bg-slate-100 text-slate-800'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:bg-[var(--surface-2)]'
            }`}
          >
            Unanswered
          </button>
        </div>
      </div>

      {/* 3. Master-Detail Layout */}
      {questions.length === 0 ? (
        <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-12 text-center space-y-3">
          <div className="grid size-12 place-items-center rounded-2xl bg-[var(--brand-50)] text-[var(--brand)] mx-auto">
            <Bookmark className="size-6" />
          </div>
          <h3 className="font-display text-base font-bold text-[var(--text)]">No Bookmarked Questions Yet</h3>
          <p className="text-sm text-[var(--text-3)] max-w-sm mx-auto">
            While practising topics or reviewing mock exam solutions, click the "Bookmark" icon to save questions here for quick revision.
          </p>
          <Button onClick={() => (window.location.href = '/topics')} className="mt-2 text-xs">
            Browse Syllabus Topics
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (5 cols): Question List */}
          <div className="lg:col-span-5 rounded-[22px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--sh-card)] overflow-hidden divide-y divide-[var(--border)] max-h-[750px] overflow-y-auto">
            {filteredQuestions.length === 0 ? (
              <div className="p-8 text-center text-xs text-[var(--text-3)]">
                No bookmarked questions match this filter.
              </div>
            ) : (
              filteredQuestions.map((q, idx) => {
                const isSelected = selectedQ?.questionId === q.questionId;
                const isFromMock = q.sectionIndex > 0 || q.marksAwarded === -0.5 || q.marksAwarded === 2;

                return (
                  <div
                    key={q.questionId}
                    onClick={() => setSelectedId(q.questionId)}
                    className={`p-4 cursor-pointer transition-colors flex items-start gap-3 ${
                      isSelected
                        ? 'bg-[var(--brand-50)]/70 dark:bg-[var(--brand-50)]/15 border-l-4 border-l-[var(--brand)]'
                        : 'hover:bg-[var(--surface-2)]/60'
                    }`}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--surface-2)] text-base shadow-xs">
                      {getSubjectIcon(q.subjectSlug)}
                    </span>

                    <div className="grow min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[var(--text-3)] truncate">
                          #{idx + 1} · {q.subjectSlug?.toUpperCase() || 'TOPIC'} · {isFromMock ? 'Mock' : 'Practice'}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <PyqSourceBadge compact pyqExam={q.pyqExam} pyqPaper={q.pyqPaper} pyqYear={q.pyqYear} pyqVerified={q.pyqVerified} />
                          {q.isCorrect ? (
                            <Badge variant="success" className="text-xs">Correct</Badge>
                          ) : q.userSelectedAnswer ? (
                            <Badge variant="danger" className="text-xs">Wrong</Badge>
                          ) : (
                            <Badge variant="neutral" className="text-xs">Marked</Badge>
                          )}
                        </div>
                      </div>

                      <p className="text-sm font-medium text-[var(--text)] line-clamp-2 leading-relaxed">
                        {q.questionText}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right Column (7 cols): Question Solution Detail */}
          {selectedQ && (
            <div className="lg:col-span-7 rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-[var(--sh-card)] space-y-6 lg:sticky lg:top-[88px]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                <div className="flex items-center gap-2">
                  <Badge variant="brand" className="text-xs uppercase">{selectedQ.subjectSlug}</Badge>
                  <Badge variant="neutral" className="text-xs">{selectedQ.difficulty}</Badge>
                </div>

                <div className="flex items-center gap-2">
                  <PyqSourceBadge
                    pyqExam={selectedQ.pyqExam}
                    pyqPaper={selectedQ.pyqPaper}
                    pyqYear={selectedQ.pyqYear}
                    pyqVerified={selectedQ.pyqVerified}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleUnmark(selectedQ)}
                    className="gap-1.5 text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50"
                  >
                    <BookmarkMinus className="size-3.5" />
                    Unmark
                  </Button>
                </div>
              </div>

              {/* Question Text */}
              <div className="space-y-3">
                <PassageBox passageText={selectedQ.passageText} />
                {(!isHindi || isBoth) && (
                  <div className="font-display text-base font-semibold text-[var(--text)] leading-relaxed">
                    <RichText text={selectedQ.questionText} />
                  </div>
                )}
                {(isHindi || isBoth) && selectedQ.questionText_hi && (
                  <div className="text-sm text-[var(--text-2)] leading-relaxed font-hindi pt-2 border-t border-[var(--border)]">
                    <RichText text={selectedQ.questionText_hi} />
                  </div>
                )}
              </div>

              {/* Options */}
              <div className="space-y-2.5 pt-2">
                {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                  const optTextEn = (selectedQ as any)[`option${optKey}`] || '';
                  const optTextHi = (selectedQ as any)[`option${optKey}_hi`] || '';

                  const isCorrect = selectedQ.correctAnswer === optKey;
                  const isUserChoice = selectedQ.userSelectedAnswer === optKey;

                  let style = 'border-[var(--border)] bg-[var(--surface)] opacity-60';
                  let badgeNode: React.ReactNode = null;

                  if (isCorrect) {
                    style =
                      'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 ring-2 ring-emerald-500/20';
                    badgeNode = (
                      <Badge variant="success" className="text-xs gap-1">
                        <Check className="size-3" /> Correct
                      </Badge>
                    );
                  } else if (isUserChoice) {
                    style =
                      'border-rose-500 bg-rose-50/80 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100 ring-2 ring-rose-500/20';
                    badgeNode = (
                      <Badge variant="danger" className="text-xs gap-1">
                        <X className="size-3" /> Your Choice
                      </Badge>
                    );
                  }

                  return (
                    <div
                      key={optKey}
                      className={`w-full flex items-start gap-3.5 rounded-xl border p-3 text-left transition-all ${style}`}
                    >
                      <span
                        className={`grid size-6 shrink-0 place-items-center rounded-full font-mono text-xs font-bold ${
                          isCorrect
                            ? 'bg-emerald-600 text-white'
                            : isUserChoice
                            ? 'bg-rose-600 text-white'
                            : 'bg-[var(--surface-2)] text-[var(--text)]'
                        }`}
                      >
                        {optKey}
                      </span>

                      <div className="grow space-y-0.5">
                        {(!isHindi || isBoth) && (
                          <div className="text-xs font-medium text-[var(--text)]">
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

              {/* Solution Box */}
              <div className="rounded-2xl border border-[var(--brand)]/30 bg-gradient-to-br from-[var(--brand-50)]/40 via-[var(--surface)] to-[var(--surface)] p-5 space-y-2.5 shadow-xs">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                  <Lightbulb className="size-4" />
                  Explanation
                </div>
                {selectedQ.explanation && (
                  <div className="text-sm sm:text-sm text-[var(--text)] leading-relaxed">
                    <RichText text={selectedQ.explanation} />
                  </div>
                )}
                {selectedQ.explanation_hi && (
                  <div className="text-sm text-[var(--text-2)] leading-relaxed font-hindi pt-1.5 border-t border-[var(--border)]">
                    <RichText text={selectedQ.explanation_hi} />
                  </div>
                )}
              </div>

              {/* Practise Button */}
              <div className="pt-2 flex justify-end">
                <a
                  href={routes.app.difficulty({ topicId: selectedQ.topicId, subjectId: selectedQ.subjectSlug })}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[var(--brand)] text-white hover:bg-[var(--brand-700)] shadow-xs transition-colors"
                >
                  <span>Practise This Topic</span>
                  <ArrowRight className="size-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
