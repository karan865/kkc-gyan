import * as React from 'react';
import { SiteProviders } from '../providers/SiteProviders';
import { useExam } from '../../mobile/context/ExamContext';
import { useLanguage } from '../../mobile/context/LanguageContext';
import { practiceApi } from '../../mobile/services/api/practiceApi';
import { mockTestApi } from '../../mobile/services/api/mockTestApi';
import { loadHierarchy, getTopicBySlug, getSubjectBySlug, getQuestionsByIds } from '../../engine/data';
import { orderQuestionsByIds } from '../lib/setLoader';
import { routes } from '../lib/routes';
import { RichText } from './RichText';
import { PassageBox } from './PassageBox';
import { Breadcrumb } from './Breadcrumb';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Question, OptionChoice, AnswerResponse, SelectionInfo } from '../../mobile/types/question';
import {
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  HelpCircle,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';

interface QuestionRecord {
  question: Question;
  selectedOption: OptionChoice;
  isCorrect: boolean;
  marksAwarded: number;
}

function PracticeInner() {
  const { activeExam, examSlug } = useExam();
  const { language, toggleLanguage, isHindi, isBoth } = useLanguage();

  const [questions, setQuestions] = React.useState<Question[]>([]);
  const [selectionInfo, setSelectionInfo] = React.useState<SelectionInfo | null>(null);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [selectedOption, setSelectedOption] = React.useState<OptionChoice | null>(null);
  const [answerResult, setAnswerResult] = React.useState<AnswerResponse | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const [correctCount, setCorrectCount] = React.useState(0);
  const [wrongCount, setWrongCount] = React.useState(0);
  const [markedIds, setMarkedIds] = React.useState<Record<string, boolean>>({});
  const [breakdown, setBreakdown] = React.useState<QuestionRecord[]>([]);

  // Timer
  const [secondsElapsed, setSecondsElapsed] = React.useState(0);

  // Params
  const [topicId, setTopicId] = React.useState<string>('');
  const [topicName, setTopicName] = React.useState<string>('Topic Practice');
  const [subjectId, setSubjectId] = React.useState<string>('');
  const [difficulty, setDifficulty] = React.useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [studyPlanItemId, setStudyPlanItemId] = React.useState<string | null>(null);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const setId = params.get('set');
    const isMiniMock = params.get('mode') === 'mini-mock';
    const topId = setId ? setId : isMiniMock ? 'mixed' : params.get('topicId') || '';
    const rawDiff = params.get('difficulty');
    const diff: 'Easy' | 'Medium' | 'Hard' =
      rawDiff === 'Easy' || rawDiff === 'Hard' ? rawDiff : 'Medium';
    const parsedCount = parseInt(params.get('count') || '', 10);
    const count = Number.isFinite(parsedCount) && parsedCount > 0 ? parsedCount : 5;
    const planItem = params.get('studyPlanItemId');

    setTopicId(topId);
    setDifficulty(diff);
    setStudyPlanItemId(planItem);
    if (isMiniMock) setTopicName('Mini Mock Sprint');

    // Start practice test. Links from the plan, dashboard and analytics may only carry
    // a topicId, so the subject is resolved from the hierarchy (as mobile always passed it).
    loadHierarchy()
      .then(async () => {
        if (setId) {
          const resp = await fetch(`/data/sets/${encodeURIComponent(setId)}.json`);
          if (!resp.ok) throw new Error('Question set not found.');
          const setData = (await resp.json()) as {
            id: string;
            title: string;
            questionIds: string[];
            subjectHints?: string[];
          };
          setTopicName(setData.title || 'Practice Set');
          setSubjectId(setData.subjectHints?.[0] || 'mixed');
          const rawQs = await getQuestionsByIds(setData.questionIds, setData.subjectHints);
          const ordered = orderQuestionsByIds(setData.questionIds, Array.from(rawQs.values()));
          if (ordered.length === 0) {
            throw new Error('No questions in this set are currently available.');
          }
          return { questions: ordered, selectionInfo: null };
        }
        let subId = isMiniMock ? 'mini-mock' : params.get('subjectId') || '';
        if (!isMiniMock && topId) {
          const topic = getTopicBySlug(topId);
          if (topic && (!subId || topic.subjectId !== subId)) subId = topic.subjectId;
          if (topic?.name) setTopicName(topic.name);
        }
        if (!topId && !subId) {
          throw new Error('Choose a topic to start practising.');
        }
        setSubjectId(subId);
        // Filter by the subject's own exam so a JPSC link works while SSC is active
        const rawSub = (isMiniMock ? null : getSubjectBySlug(subId)) as any;
        const subjectExam: string | undefined =
          typeof rawSub?.examId === 'string' ? rawSub.examId : rawSub?.examId?._id;
        return practiceApi.startPractice({
          topicId: topId || 'mixed',
          subjectId: subId || 'mini-mock',
          difficulty: diff,
          count,
          examId: subjectExam || activeExam.slug,
        });
      })
      .then((res) => {
        if (!res.questions || res.questions.length === 0) {
          setError('No questions available for this selection.');
          setLoading(false);
          return;
        }
        setQuestions(res.questions);
        setSelectionInfo(res.selectionInfo || null);
        if ((res.questions[0] as any)?.topicName) {
          setTopicName((res.questions[0] as any).topicName);
        }

        // Check bookmarks
        mockTestApi
          .getMarkedQuestions(activeExam.slug)
          .then((mRes) => {
            if (mRes?.questions) {
              const map: Record<string, boolean> = {};
              mRes.questions.forEach((q: any) => {
                const id = q.question?._id || q.questionId || q.id;
                if (id) map[id] = true;
              });
              setMarkedIds(map);
            }
          })
          .catch(() => {});

        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to start practice session.');
        setLoading(false);
      });
  }, [activeExam.slug]);

  // Timer interval
  React.useEffect(() => {
    if (loading || error || questions.length === 0) return;
    const timer = setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [loading, error, questions.length]);

  const currentQ = questions[currentIndex];
  const isCurrentMarked = currentQ ? !!markedIds[currentQ._id || (currentQ as any).id] : false;

  const handleSelectOption = async (choice: OptionChoice) => {
    if (selectedOption || submitting || !currentQ) return;
    setSelectedOption(choice);
    setSubmitting(true);

    try {
      const qId = currentQ._id || (currentQ as any).id;
      const res = await practiceApi.answerQuestion({
        questionId: qId,
        selectedAnswer: choice,
      });

      setAnswerResult(res);
      const isCorr = res.isCorrect;
      if (isCorr) {
        setCorrectCount((c) => c + 1);
      } else {
        setWrongCount((w) => w + 1);
      }

      setBreakdown((prev) => [
        ...prev,
        {
          question: currentQ,
          selectedOption: choice,
          isCorrect: isCorr,
          marksAwarded: (res as any).marksAwarded ?? res.marks ?? (isCorr ? 2 : 0),
        },
      ]);
    } catch {
      // Offline fallback evaluation
      const isCorr = choice === (currentQ as any).correctAnswer;
      if (isCorr) setCorrectCount((c) => c + 1);
      else setWrongCount((w) => w + 1);

      setAnswerResult({
        isCorrect: isCorr,
        selectedAnswer: choice,
        correctAnswer: (currentQ as any).correctAnswer || choice,
        explanation: (currentQ as any).explanation || '',
        explanation_hi: (currentQ as any).explanation_hi,
        marks: isCorr ? 2 : 0,
      });

      setBreakdown((prev) => [
        ...prev,
        {
          question: currentQ,
          selectedOption: choice,
          isCorrect: isCorr,
          marksAwarded: isCorr ? 2 : 0,
        },
      ]);
    } finally {
      setSubmitting(false);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setAnswerResult(null);
    } else {
      // Test finished: save to sessionStorage and open the canonical result page.
      const total = questions.length;
      const finalMarks = correctCount * 2;
      const acc = total > 0 ? Math.round((correctCount / total) * 100) : 0;

      const payload = {
        totalQuestions: total,
        correctCount,
        wrongCount,
        marks: finalMarks,
        accuracy: acc,
        topicName,
        difficulty,
        subjectId,
        topicId,
        studyPlanItemId,
        breakdown,
        secondsElapsed,
      };

      try {
        sessionStorage.setItem('practice:last', JSON.stringify(payload));
      } catch {
        // Ignored
      }

      window.location.href = routes.app.result();
    }
  };

  const handleToggleBookmark = async () => {
    if (!currentQ) return;
    const qId = currentQ._id || (currentQ as any).id;
    const nextState = !isCurrentMarked;
    setMarkedIds((prev) => ({ ...prev, [qId]: nextState }));

    try {
      await practiceApi.markQuestion({
        questionId: qId,
        userSelectedAnswer: selectedOption,
        isMarked: nextState,
      });
    } catch {
      // Non-fatal
    }
  };

  // Keyboard shortcuts
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (loading || error || questions.length === 0) return;
      const key = e.key.toLowerCase();

      if (!selectedOption && !submitting) {
        if (key === '1' || key === 'a') {
          e.preventDefault();
          handleSelectOption('A');
        } else if (key === '2' || key === 'b') {
          e.preventDefault();
          handleSelectOption('B');
        } else if (key === '3' || key === 'c') {
          e.preventDefault();
          handleSelectOption('C');
        } else if (key === '4' || key === 'd') {
          e.preventDefault();
          handleSelectOption('D');
        }
      } else if (selectedOption && e.key === 'Enter') {
        e.preventDefault();
        handleNext();
      }

      if (e.key.toLowerCase() === 'b' && !e.ctrlKey && !e.metaKey && selectedOption) {
        e.preventDefault();
        handleToggleBookmark();
      }
      if (e.key.toLowerCase() === 'l' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        toggleLanguage();
      }
      if (e.key === 'Escape') {
        if (confirm('Exit this practice session? Your progress in this test will be lost.')) {
          window.location.href = '/topics';
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [loading, error, questions.length, selectedOption, submitting, currentIndex]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="py-24 text-center space-y-4">
        <div className="inline-block size-8 animate-spin rounded-full border-3 border-[var(--brand)] border-t-transparent" />
        <p className="text-sm font-semibold text-[var(--text-2)]">Preparing practice questions...</p>
      </div>
    );
  }

  if (error || questions.length === 0) {
    return (
      <div className="max-w-md mx-auto my-16 rounded-[22px] border border-rose-200 bg-rose-50/50 dark:bg-rose-950/20 p-8 text-center space-y-4">
        <XCircle className="size-10 text-rose-500 mx-auto" />
        <h3 className="font-display text-lg font-bold text-[var(--text)]">Practice Session</h3>
        <p className="text-sm text-[var(--text-3)] leading-relaxed">{error || 'No questions available.'}</p>
        <a href="/topics">
          <Button variant="outline-brand" size="sm">Back to syllabus topics</Button>
        </a>
      </div>
    );
  }

  const progressPct = Math.round(((currentIndex + 1) / questions.length) * 100);

  return (
    <div className="space-y-6">
      {/* 1. Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'Syllabus', href: '/topics' },
          { label: topicName },
          { label: 'Practice session' },
        ]}
      />

      {/* 2. Session Header Card */}
      <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => {
              if (confirm('Exit this practice session?')) window.location.href = '/topics';
            }}
            title="Exit session (Esc)"
            className="grid size-10 place-items-center rounded-xl bg-[var(--surface-2)] text-[var(--text-2)] hover:bg-rose-50 hover:text-rose-600 transition-colors"
          >
            <X className="size-5" />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <Badge variant="brand" className="text-xs">Practice</Badge>
              <Badge
                variant={difficulty === 'Hard' ? 'danger' : difficulty === 'Medium' ? 'warning' : 'success'}
                className="text-xs"
              >
                {difficulty}
              </Badge>
              {Boolean(selectionInfo && selectionInfo.unseenCount > 0) && (
                <Badge variant="info" className="text-xs">✨ Fresh questions</Badge>
              )}
            </div>
            <h1 className="font-display text-lg font-bold text-[var(--text)]">{topicName}</h1>
          </div>
        </div>

        {/* Progress & Marks */}
        <div className="w-full md:w-72">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-2)] mb-1.5">
            <span>
              Question <b className="text-[var(--text)]">{currentIndex + 1}</b> of {questions.length}
            </span>
            <span>
              Marks <b className="text-emerald-600">+{correctCount * 2}</b>
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-[var(--surface-3)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--cta)] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* 3. Main Question & Options Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left (8 cols): Question, Options, Explanation, Next */}
        <div className="lg:col-span-8 space-y-4">
          {/* Question Card */}
          <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)]">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs font-bold text-[var(--brand)] bg-[var(--brand-50)] px-2.5 py-1 rounded-md">
                Q{currentIndex + 1}
              </span>
              <Button
                variant={isCurrentMarked ? 'secondary' : 'ghost'}
                size="sm"
                onClick={handleToggleBookmark}
                className="text-xs gap-1.5"
              >
                <Bookmark className={`size-3.5 ${isCurrentMarked ? 'fill-[var(--brand)] text-[var(--brand)]' : ''}`} />
                <span>{isCurrentMarked ? 'Marked for revision' : 'Mark for revision'}</span>
                <span className="px-1 py-0.5 rounded text-xs bg-[var(--surface-3)] text-[var(--text-3)] font-mono">B</span>
              </Button>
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
            {(['A', 'B', 'C', 'D'] as OptionChoice[]).map((optKey, idx) => {
              const optTextEn = (currentQ as any)[`option${optKey}`] ?? (currentQ as any).options?.[optKey] ?? '';
              const optTextHi = (currentQ as any)[`option${optKey}_hi`] ?? (currentQ as any).optionsHi?.[optKey] ?? '';

              const isPicked = selectedOption === optKey;
              const isCorrectAnswer = answerResult?.correctAnswer === optKey;
              const hasAnswered = !!selectedOption;

              let cardStyle =
                'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--brand-200)] hover:bg-[var(--surface-2)]/60';
              let badgeState: React.ReactNode = null;

              if (hasAnswered) {
                if (isCorrectAnswer) {
                  cardStyle = 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 ring-2 ring-emerald-500/20';
                  badgeState = (
                    <Badge variant="success" className="text-xs gap-1">
                      <Check className="size-3" /> Correct answer
                    </Badge>
                  );
                } else if (isPicked && !isCorrectAnswer) {
                  cardStyle = 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100 ring-2 ring-rose-500/20';
                  badgeState = (
                    <Badge variant="danger" className="text-xs gap-1">
                      <X className="size-3" /> Your answer
                    </Badge>
                  );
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
                  className={`w-full flex items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-200 ${cardStyle}`}
                >
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-xl font-mono text-sm font-bold ${
                      hasAnswered && isCorrectAnswer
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
                      <div className="text-sm font-medium text-[var(--text)] leading-snug">
                        <RichText text={optTextEn} />
                      </div>
                    )}
                    {(isHindi || isBoth) && optTextHi && (
                      <div className="text-sm text-[var(--text-2)] leading-relaxed font-hindi">
                        <RichText text={optTextHi} />
                      </div>
                    )}
                  </div>

                  {badgeState ? (
                    <div className="shrink-0">{badgeState}</div>
                  ) : !hasAnswered ? (
                    <span className="shrink-0 px-1.5 py-0.5 rounded text-xs bg-[var(--surface-2)] text-[var(--text-3)] font-mono">
                      {idx + 1}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Explanation Box */}
          {answerResult && (
            <div className="rounded-[22px] border border-[var(--brand)]/30 bg-gradient-to-br from-[var(--brand-50)]/50 via-[var(--surface)] to-[var(--surface)] p-6 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                <Lightbulb className="size-4" />
                Explanation
              </div>
              {(answerResult.explanation || (answerResult as any).explanationEn) && (
                <div className="text-sm text-[var(--text)] leading-relaxed">
                  <RichText text={answerResult.explanation || (answerResult as any).explanationEn} />
                </div>
              )}
              {(answerResult.explanation_hi || (answerResult as any).explanationHi) && (
                <div className="text-sm text-[var(--text-2)] leading-relaxed font-hindi pt-1 border-t border-[var(--border)]">
                  <RichText text={answerResult.explanation_hi || (answerResult as any).explanationHi} />
                </div>
              )}
            </div>
          )}

          {/* Bottom Action Row */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs text-[var(--text-3)]">
              Wrong answers are automatically scheduled into your spaced revision queue.
            </span>

            {selectedOption && (
              <Button size="lg" onClick={handleNext} className="gap-2 shadow-[var(--sh-cta)]">
                <span>{currentIndex < questions.length - 1 ? 'Next question' : 'Finish & see result'}</span>
                <span className="px-1.5 py-0.5 rounded text-xs bg-white/20 text-white font-mono">
                  Enter
                </span>
              </Button>
            )}
          </div>
        </div>

        {/* Right Rail (4 cols): Session Map, Topic Info, Shortcuts */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Session Map */}
          <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)]">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)] block mb-3">
              Session map
            </span>
            <div className="flex flex-wrap gap-2">
              {questions.map((_, i) => {
                const rec = breakdown[i];
                let bg = 'bg-[var(--surface-2)] text-[var(--text-2)] border border-[var(--border)]';
                if (rec) {
                  bg = rec.isCorrect ? 'bg-emerald-600 text-white font-bold' : 'bg-rose-600 text-white font-bold';
                } else if (i === currentIndex) {
                  bg = 'bg-[var(--brand)] text-white font-bold ring-2 ring-[var(--brand)]/30';
                }

                return (
                  <span
                    key={i}
                    className={`grid size-8 place-items-center rounded-lg text-xs font-mono transition-transform ${bg}`}
                  >
                    {i + 1}
                  </span>
                );
              })}
            </div>

            {/* Quick Stats */}
            <div className="mt-5 pt-4 border-t border-[var(--border)] grid grid-cols-3 gap-2 text-center">
              <div>
                <span className="text-xs text-[var(--text-3)] block">Correct</span>
                <b className="font-display text-lg text-emerald-600">{correctCount}</b>
              </div>
              <div>
                <span className="text-xs text-[var(--text-3)] block">Wrong</span>
                <b className="font-display text-lg text-rose-600">{wrongCount}</b>
              </div>
              <div>
                <span className="text-xs text-[var(--text-3)] block">Time</span>
                <b className="font-mono text-base text-[var(--text)]">{formatTime(secondsElapsed)}</b>
              </div>
            </div>
          </div>

          {/* Topic Card */}
          <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)]">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)] block">
              Topic
            </span>
            <h4 className="mt-1 font-display text-sm font-bold text-[var(--text)]">{topicName}</h4>
            <p className="mt-0.5 text-sm text-[var(--text-3)]">
              {activeExam.name} • {questions.length} question sprint
            </p>
          </div>

          {/* Keyboard Shortcuts */}
          <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)]">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)] block mb-3">
              Keyboard shortcuts
            </span>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-[var(--text-2)]">
                <span>Select option</span>
                <span className="font-mono text-xs text-[var(--text)]">1–4 or A–D</span>
              </div>
              <div className="flex items-center justify-between text-[var(--text-2)]">
                <span>Next question</span>
                <span className="font-mono text-xs text-[var(--text)]">Enter</span>
              </div>
              <div className="flex items-center justify-between text-[var(--text-2)]">
                <span>Mark for revision</span>
                <span className="font-mono text-xs text-[var(--text)]">B</span>
              </div>
              <div className="flex items-center justify-between text-[var(--text-2)]">
                <span>Toggle language</span>
                <span className="font-mono text-xs text-[var(--text)]">L</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function PracticeIsland() {
  return (
    <SiteProviders>
      <PracticeInner />
    </SiteProviders>
  );
}

