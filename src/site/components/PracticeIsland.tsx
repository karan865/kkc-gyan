import * as React from 'react';
import { SiteProviders } from '../providers/SiteProviders';
import { useExam } from '../../mobile/context/ExamContext';
import { useLanguage } from '../../mobile/context/LanguageContext';
import { practiceApi } from '../../mobile/services/api/practiceApi';
import { mockTestApi } from '../../mobile/services/api/mockTestApi';
import {
  loadHierarchy,
  getTopicBySlug,
  getSubjectBySlug,
  getQuestionsByIds,
} from '../../engine/data';
import { orderQuestionsByIds } from '../lib/setLoader';
import { recordPracticeSetResult } from '../../engine/practiceSets';
import { routes } from '../lib/routes';
import { PaletteButton } from './PaletteButton';
import { PyqSourceBadge } from './PyqSourceBadge';
import { LogoMark } from './LogoMark';
import { getQuestionStatus } from './examStatus';
import { RichText } from './RichText';
import { PassageBox } from './PassageBox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type {
  Question,
  OptionChoice,
  AnswerResponse,
  SelectionInfo,
} from '../../mobile/types/question';
import {
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Eraser,
  Keyboard,
  Lightbulb,
  Maximize2,
  Minimize2,
  Moon,
  Send,
  ShieldCheck,
  Sun,
  UserRound,
  X,
  XCircle,
} from 'lucide-react';

interface QuestionRecord {
  question: Question;
  selectedOption: OptionChoice;
  isCorrect: boolean;
  marksAwarded: number;
}

interface SavedChoice {
  selectedAnswer: OptionChoice | null;
  isMarkedForReview: boolean;
}

function PracticeInner() {
  const { activeExam } = useExam();
  const { language, setLanguage, toggleLanguage, isHindi, isBoth } = useLanguage();

  const [questions, setQuestions] = React.useState<Question[]>([]);
  const [selectionInfo, setSelectionInfo] = React.useState<SelectionInfo | null>(null);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  // CBT Arena States
  const [visitedIds, setVisitedIds] = React.useState<Record<string, boolean>>({});
  const [answers, setAnswers] = React.useState<Record<string, SavedChoice>>({});
  const [checkedResults, setCheckedResults] = React.useState<Record<string, AnswerResponse>>({});
  const [markedIds, setMarkedIds] = React.useState<Record<string, boolean>>({});
  const [checkingAnswer, setCheckingAnswer] = React.useState(false);
  const [submittingTest, setSubmittingTest] = React.useState(false);

  // Chrome & Modals
  // null = follow the site theme; the exam button changes it for this page only
  const [examTheme, setExamTheme] = React.useState<'light' | 'dark' | null>(null);
  const [siteDark, setSiteDark] = React.useState(false);
  React.useEffect(() => setSiteDark(document.documentElement.dataset.theme === 'dark'), []);
  const themeDark = examTheme ? examTheme === 'dark' : siteDark;
  React.useEffect(() => {
    if (!examTheme) return;
    document.documentElement.dataset.theme = examTheme;
    document.documentElement.style.colorScheme = examTheme;
  }, [examTheme]);
  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const [showExplanationModal, setShowExplanationModal] = React.useState(false);
  const [showSubmitModal, setShowSubmitModal] = React.useState(false);
  const [showLeaveModal, setShowLeaveModal] = React.useState(false);
  const [showShortcutsModal, setShowShortcutsModal] = React.useState(false);
  const [showMobilePalette, setShowMobilePalette] = React.useState(false);

  // Timer (elapsed seconds)
  const [secondsElapsed, setSecondsElapsed] = React.useState(0);

  // Params & Return Navigation
  const [topicId, setTopicId] = React.useState<string>('');
  const [topicName, setTopicName] = React.useState<string>('Topic Practice');
  const [subjectId, setSubjectId] = React.useState<string>('');
  const [resolvedExamSlug, setResolvedExamSlug] = React.useState<string>('');
  const [setNumber, setSetNumber] = React.useState<number | null>(null);
  const [difficulty, setDifficulty] = React.useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [studyPlanItemId, setStudyPlanItemId] = React.useState<string | null>(null);

  const paletteRef = React.useRef<HTMLDivElement>(null);

  const getQuestionKey = (q?: Question | null) => (q ? q._id || (q as any).id || '' : '');

  const backToSyllabusUrl = React.useMemo(() => {
    const exam = resolvedExamSlug || activeExam.slug;
    if (subjectId && subjectId !== 'mixed' && subjectId !== 'mini-mock') {
      return routes.app.topics({ examSlug: exam, subjectId });
    }
    if (exam === 'jpsc') return '/jpsc/practice/';
    return routes.app.topics();
  }, [resolvedExamSlug, activeExam.slug, subjectId]);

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
    const parsedSetNum = parseInt(params.get('setNum') || '', 10);
    const activeSetNum = Number.isFinite(parsedSetNum) && parsedSetNum > 0 ? parsedSetNum : null;
    const examSlugParam = params.get('examSlug')?.trim() || '';
    const planItem = params.get('studyPlanItemId');

    setTopicId(topId);
    setSetNumber(activeSetNum);
    setDifficulty(diff);
    setStudyPlanItemId(planItem);
    if (isMiniMock) setTopicName('Mini Mock Sprint');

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
        const chapterParam = params.get('chapter')?.trim() || '';
        const isSubjectMix = topId === 'mixed' && Boolean(subId) && subId !== 'mini-mock';
        if (!isMiniMock && topId && topId !== 'mixed') {
          const topic = getTopicBySlug(topId);
          if (topic && (!subId || topic.subjectId !== subId)) subId = topic.subjectId;
          if (topic?.name) {
            setTopicName(chapterParam ? `${topic.name} · ${chapterParam}` : topic.name);
          }
        } else if (isSubjectMix) {
          const rawMixedSub = getSubjectBySlug(subId);
          setTopicName(
            rawMixedSub?.name ? `${rawMixedSub.name} (All Topics)` : 'Subject Practice',
          );
        }
        if (!topId && !subId) {
          throw new Error('Choose a topic to start practising.');
        }
        setSubjectId(subId);
        const rawSub = (isMiniMock ? null : getSubjectBySlug(subId)) as any;
        const subjectExam: string | undefined =
          typeof rawSub?.examId === 'string' ? rawSub.examId : rawSub?.examId?._id;
        const effectiveExam = subjectExam || examSlugParam || activeExam.slug;
        setResolvedExamSlug(effectiveExam);
        return practiceApi.startPractice({
          topicId: topId || 'mixed',
          subjectId: subId || 'mini-mock',
          difficulty: diff,
          count,
          setNumber: activeSetNum ?? undefined,
          examId: effectiveExam,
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
        const firstKey = getQuestionKey(res.questions[0]);
        if (firstKey) {
          setVisitedIds({ [firstKey]: true });
        }

        const paramTopicId = new URLSearchParams(window.location.search).get('topicId');
        const hasSubjectHeader =
          paramTopicId === 'mixed' && Boolean(new URLSearchParams(window.location.search).get('subjectId'));
        const hasChapter = Boolean(new URLSearchParams(window.location.search).get('chapter'));
        if (!hasSubjectHeader && !hasChapter && (res.questions[0] as any)?.topicName) {
          setTopicName((res.questions[0] as any).topicName);
        }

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

  React.useEffect(() => {
    if (loading || error || questions.length === 0) return;
    const timer = setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [loading, error, questions.length]);

  const currentQ = questions[currentIndex];
  const currentKey = getQuestionKey(currentQ);
  const currentSaved = currentKey ? answers[currentKey] : undefined;
  const selectedOption = currentSaved?.selectedAnswer ?? null;
  const currentChecked = currentKey ? checkedResults[currentKey] : undefined;
  const isCurrentRevisionMarked = currentKey ? !!markedIds[currentKey] : false;

  const goToQuestion = React.useCallback(
    (idx: number) => {
      if (idx < 0 || idx >= questions.length) return;
      const targetKey = getQuestionKey(questions[idx]);
      if (targetKey) {
        setVisitedIds((prev) => (prev[targetKey] ? prev : { ...prev, [targetKey]: true }));
      }
      setCurrentIndex(idx);
      setShowMobilePalette(false);
    },
    [questions],
  );

  const handleSelectOption = (choice: OptionChoice) => {
    if (!currentQ || !currentKey || currentChecked || submittingTest) return;
    setAnswers((prev) => ({
      ...prev,
      [currentKey]: {
        selectedAnswer: choice,
        isMarkedForReview: prev[currentKey]?.isMarkedForReview ?? false,
      },
    }));
  };

  const handleClearResponse = () => {
    if (!currentKey || currentChecked || submittingTest) return;
    setAnswers((prev) => ({
      ...prev,
      [currentKey]: {
        selectedAnswer: null,
        isMarkedForReview: prev[currentKey]?.isMarkedForReview ?? false,
      },
    }));
  };

  const handleMarkForReviewAndNext = () => {
    if (!currentKey || submittingTest) return;
    setAnswers((prev) => ({
      ...prev,
      [currentKey]: {
        selectedAnswer: prev[currentKey]?.selectedAnswer ?? null,
        isMarkedForReview: true,
      },
    }));
    if (currentIndex < questions.length - 1) {
      goToQuestion(currentIndex + 1);
    } else {
      setShowSubmitModal(true);
    }
  };

  const handleSaveAndNext = () => {
    if (!currentKey || submittingTest) return;
    setAnswers((prev) => ({
      ...prev,
      [currentKey]: {
        selectedAnswer: prev[currentKey]?.selectedAnswer ?? null,
        isMarkedForReview: false,
      },
    }));
    if (currentIndex < questions.length - 1) {
      goToQuestion(currentIndex + 1);
    } else {
      setShowSubmitModal(true);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      goToQuestion(currentIndex - 1);
    }
  };

  const evaluateSingleQuestion = async (
    q: Question,
    choice: OptionChoice,
  ): Promise<AnswerResponse> => {
    const qId = getQuestionKey(q);
    try {
      return await practiceApi.answerQuestion({
        questionId: qId,
        selectedAnswer: choice,
      });
    } catch {
      const correctAns = ((q as any).correctAnswer as OptionChoice) || choice;
      const isCorr = choice === correctAns;
      return {
        isCorrect: isCorr,
        selectedAnswer: choice,
        correctAnswer: correctAns,
        explanation: (q as any).explanation || '',
        explanation_hi: (q as any).explanation_hi,
        marks: isCorr ? 1 : 0,
      };
    }
  };

  const handleCheckAndExplain = async () => {
    if (!currentQ || !currentKey || checkingAnswer) return;
    if (currentChecked) {
      setShowExplanationModal(true);
      return;
    }
    if (!selectedOption) return;
    setCheckingAnswer(true);
    const res = await evaluateSingleQuestion(currentQ, selectedOption);
    setCheckedResults((prev) => ({ ...prev, [currentKey]: res }));
    setCheckingAnswer(false);
    setShowExplanationModal(true);
  };

  const handleToggleBookmark = async () => {
    if (!currentQ || !currentKey) return;
    const nextState = !isCurrentRevisionMarked;
    setMarkedIds((prev) => ({ ...prev, [currentKey]: nextState }));
    try {
      await practiceApi.markQuestion({
        questionId: currentKey,
        userSelectedAnswer: selectedOption,
        isMarked: nextState,
      });
    } catch {
      // Non-fatal
    }
  };

  const handleFinalSubmit = async () => {
    if (submittingTest || questions.length === 0) return;
    setSubmittingTest(true);

    const resolvedResults: Record<string, AnswerResponse> = { ...checkedResults };
    for (const q of questions) {
      const qKey = getQuestionKey(q);
      const ans = answers[qKey]?.selectedAnswer;
      if (ans && !resolvedResults[qKey]) {
        resolvedResults[qKey] = await evaluateSingleQuestion(q, ans);
      }
    }

    const breakdown: QuestionRecord[] = [];
    let finalCorrect = 0;
    let finalWrong = 0;

    for (const q of questions) {
      const qKey = getQuestionKey(q);
      const ans = answers[qKey]?.selectedAnswer;
      const res = resolvedResults[qKey];
      if (ans && res) {
        if (res.isCorrect) finalCorrect += 1;
        else finalWrong += 1;
        breakdown.push({
          question: q,
          selectedOption: ans,
          isCorrect: res.isCorrect,
          marksAwarded: res.isCorrect ? 2 : 0,
        });
      }
    }

    const total = questions.length;
    const finalMarks = finalCorrect * 2;
    const acc = total > 0 ? Math.round((finalCorrect / total) * 100) : 0;
    const effectiveSetNumber = setNumber ?? selectionInfo?.setNumber ?? null;
    const effectiveExamSlug = resolvedExamSlug || activeExam.slug;

    if (
      effectiveSetNumber &&
      subjectId &&
      subjectId !== 'mixed' &&
      subjectId !== 'mini-mock'
    ) {
      try {
        await recordPracticeSetResult({
          examSlug: effectiveExamSlug,
          subjectId,
          topicId: topicId || 'mixed',
          setNumber: effectiveSetNumber,
          totalQuestions: total,
          correctCount: finalCorrect,
          wrongCount: finalWrong,
          marks: finalMarks,
          maxMarks: total * 2,
          accuracy: acc,
          secondsElapsed,
        });
      } catch {
        // Non-fatal
      }
    }

    const payload = {
      totalQuestions: total,
      correctCount: finalCorrect,
      wrongCount: finalWrong,
      marks: finalMarks,
      accuracy: acc,
      topicName,
      difficulty,
      subjectId,
      topicId,
      examSlug: effectiveExamSlug,
      setNumber: effectiveSetNumber,
      totalSets: selectionInfo?.totalSets ?? null,
      studyPlanItemId,
      breakdown,
      secondsElapsed,
    };

    try {
      sessionStorage.setItem('practice:last', JSON.stringify(payload));
    } catch {
      // Ignored
    }

    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {}
    }

    window.location.href = routes.app.result();
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {}
  };

  const anyModalOpen =
    showExplanationModal || showSubmitModal || showLeaveModal || showShortcutsModal;

  const keyHandlerRef = React.useRef<(e: KeyboardEvent) => void>(() => {});
  keyHandlerRef.current = (e: KeyboardEvent) => {
    if (loading || error || questions.length === 0) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

    if (e.key === 'Escape') {
      if (showExplanationModal) {
        setShowExplanationModal(false);
      } else if (showSubmitModal) {
        setShowSubmitModal(false);
      } else if (showLeaveModal) {
        setShowLeaveModal(false);
      } else if (showShortcutsModal) {
        setShowShortcutsModal(false);
      } else if (showMobilePalette) {
        setShowMobilePalette(false);
      } else {
        setShowLeaveModal(true);
      }
      return;
    }

    if (anyModalOpen) return;

    const key = e.key.toLowerCase();
    if (key === '1') {
      e.preventDefault();
      handleSelectOption('A');
    } else if (key === '2') {
      e.preventDefault();
      handleSelectOption('B');
    } else if (key === '3') {
      e.preventDefault();
      handleSelectOption('C');
    } else if (key === '4') {
      e.preventDefault();
      handleSelectOption('D');
    } else if (e.key === 'Enter') {
      if (target && target.tagName === 'BUTTON') return;
      e.preventDefault();
      handleSaveAndNext();
    } else if (key === 'm') {
      e.preventDefault();
      handleMarkForReviewAndNext();
    } else if (key === 'c') {
      e.preventDefault();
      handleClearResponse();
    } else if (key === 'e') {
      e.preventDefault();
      handleCheckAndExplain();
    } else if (key === 'b') {
      e.preventDefault();
      handleToggleBookmark();
    } else if (key === 'l') {
      e.preventDefault();
      toggleLanguage();
    } else if (key === 'f') {
      e.preventDefault();
      toggleFullscreen();
    } else if (key === 'p') {
      e.preventDefault();
      const firstBtn =
        paletteRef.current?.querySelector<HTMLButtonElement>('button[data-current="true"]') ||
        paletteRef.current?.querySelector<HTMLButtonElement>('button');
      firstBtn?.focus();
    } else if (e.key === '?') {
      e.preventDefault();
      setShowShortcutsModal(true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrevious();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleSaveAndNext();
    }
  };

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => keyHandlerRef.current(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const counts = React.useMemo(() => {
    let answered = 0;
    let notAnswered = 0;
    let notVisited = 0;
    let marked = 0;
    let answeredMarked = 0;

    questions.forEach((q) => {
      const qKey = getQuestionKey(q);
      const st = getQuestionStatus(qKey, Boolean(visitedIds[qKey]), answers[qKey]);
      if (st === 'answered') answered++;
      else if (st === 'notAnswered') notAnswered++;
      else if (st === 'notVisited') notVisited++;
      else if (st === 'marked') marked++;
      else if (st === 'answeredMarked') answeredMarked++;
    });

    return { answered, notAnswered, notVisited, marked, answeredMarked };
  }, [questions, visitedIds, answers]);

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center bg-[#f3f5f9] text-center p-6">
        <div className="space-y-3">
          <div className="inline-block size-9 animate-spin rounded-full border-3 border-[var(--brand)] border-t-transparent" />
          <h2 className="font-display text-base font-bold text-slate-800">
            Preparing CBT Practice Arena…
          </h2>
          <p className="text-sm text-slate-500">
            Loading bilingual questions and question palette.
          </p>
        </div>
      </div>
    );
  }

  if (error || questions.length === 0 || !currentQ) {
    return (
      <div className="min-h-screen grid place-items-center bg-[#f3f5f9] text-center p-6">
        <div className="max-w-md rounded-2xl border border-rose-300 bg-white p-6 shadow-xl space-y-4">
          <XCircle className="size-10 text-rose-500 mx-auto" />
          <h3 className="font-display text-lg font-bold text-slate-900">Practice Session</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {error || 'No questions available.'}
          </p>
          <a href={backToSyllabusUrl}>
            <Button variant="outline-brand" size="sm">
              Back to Syllabus Topics
            </Button>
          </a>
        </div>
      </div>
    );
  }

  const totalAttemptedInSession = counts.answered + counts.answeredMarked;

  const renderLegend = () => (
    <div className="grid grid-cols-2 gap-1.5 text-xs text-[var(--text-2)]">
      <div className="flex items-center gap-2">
        <PaletteButton number={counts.answered} status="answered" size="sm" />
        <span>Answered</span>
      </div>
      <div className="flex items-center gap-2">
        <PaletteButton number={counts.notAnswered} status="notAnswered" size="sm" />
        <span>Not Answered</span>
      </div>
      <div className="flex items-center gap-2">
        <PaletteButton number={counts.notVisited} status="notVisited" size="sm" />
        <span>Not Visited</span>
      </div>
      <div className="flex items-center gap-2">
        <PaletteButton number={counts.marked} status="marked" size="sm" />
        <span>Marked</span>
      </div>
      <div className="flex items-center gap-2 col-span-2">
        <PaletteButton number={counts.answeredMarked} status="answeredMarked" size="sm" />
        <span>Answered &amp; Marked (evaluated)</span>
      </div>
    </div>
  );

  return (
    <div
      className={`h-dvh overflow-hidden flex flex-col select-none ${
        themeDark ? 'dark bg-slate-950 text-slate-100' : 'bg-[#f3f5f9] text-slate-900'
      }`}
    >
      {/* 1. Navy Exam Top Bar (54px) */}
      <header className="h-[54px] px-4 sm:px-6 bg-[#0b1329] text-white flex items-center justify-between shrink-0 shadow-md gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <LogoMark size={32} />
          <div className="min-w-0">
            <div className="font-display text-sm font-bold tracking-tight text-white truncate">
              {topicName}
            </div>
            <div className="text-[11px] text-slate-300 truncate">
              Computer Based Practice · {activeExam.shortName || activeExam.name} · {difficulty}
            </div>
          </div>
        </div>

        {/* Center Status Chips */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            +2 Marks / Q · No Negative
          </span>
          {Boolean(selectionInfo && selectionInfo.unseenCount > 0) && (
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-200 border border-sky-400/30">
              Fresh Questions
            </span>
          )}
        </div>

        {/* Timer + Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-2.5 px-3 py-1 rounded-xl border border-slate-700 bg-slate-900 text-slate-100">
            <div className="hidden sm:block text-right">
              <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                Time Elapsed
              </div>
              <div className="text-[11px] text-slate-300 font-mono">
                {totalAttemptedInSession}/{questions.length} Ans
              </div>
            </div>
            <div className="font-mono text-lg sm:text-xl font-black tabular-nums tracking-tight">
              {formatTime(secondsElapsed)}
            </div>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="hidden sm:grid size-8 place-items-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Toggle Fullscreen (F)"
          >
            {isFullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
          </button>
          <button
            type="button"
            onClick={() => setExamTheme(themeDark ? 'light' : 'dark')}
            className="grid size-8 place-items-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Toggle Exam Theme"
          >
            {themeDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button
            type="button"
            onClick={() => setShowShortcutsModal(true)}
            className="hidden sm:grid size-8 place-items-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Keyboard Shortcuts (?)"
          >
            <Keyboard className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setShowLeaveModal(true)}
            className="px-2.5 py-1 text-xs font-semibold rounded-lg border border-rose-500/40 text-rose-300 hover:bg-rose-950/50 transition-colors cursor-pointer"
          >
            Leave
          </button>
        </div>
      </header>

      {/* 2. Sub-Bar: Active Topic Pill + Language Selector (42px) */}
      <nav className="h-[42px] px-3 sm:px-6 bg-white dark:bg-slate-900 border-b border-[var(--border)] flex items-center justify-between shrink-0 gap-3 overflow-x-auto">
        <div className="flex items-center gap-2 shrink-0">
          <span className="px-2.5 py-1 rounded-lg bg-[var(--brand)] text-white text-xs font-bold flex items-center gap-1.5 whitespace-nowrap">
            <span>Q{currentIndex + 1} of {questions.length}</span>
          </span>
          {(setNumber ?? selectionInfo?.setNumber) && (
            <span className="px-2.5 py-1 rounded-lg bg-violet-100 dark:bg-violet-950/60 text-[var(--brand)] border border-violet-200 dark:border-violet-800 text-xs font-bold whitespace-nowrap tabular-nums">
              Set {setNumber ?? selectionInfo?.setNumber}
              {selectionInfo?.totalSets ? ` / ${selectionInfo.totalSets}` : ''}
            </span>
          )}
          <span className="hidden sm:inline text-xs font-semibold text-[var(--text-2)] truncate max-w-[260px] sm:max-w-md">
            {topicName}
          </span>
        </div>

        {/* Language Segmented Controller */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-semibold text-[var(--text-3)] hidden sm:inline">
            View in:
          </span>
          <div className="flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-0.5 rounded-md font-semibold transition-colors cursor-pointer ${
                language === 'en'
                  ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs'
                  : 'text-[var(--text-3)]'
              }`}
            >
              <span className="sm:hidden" aria-hidden="true">EN</span>
              <span className="sr-only sm:not-sr-only">English</span>
            </button>
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              className={`px-2.5 py-0.5 rounded-md font-semibold transition-colors cursor-pointer ${
                language === 'hi'
                  ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs'
                  : 'text-[var(--text-3)]'
              }`}
            >
              हिन्दी
            </button>
            <button
              type="button"
              onClick={() => setLanguage('both')}
              className={`px-2.5 py-0.5 rounded-md font-semibold transition-colors cursor-pointer ${
                language === 'both'
                  ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs'
                  : 'text-[var(--text-3)]'
              }`}
            >
              Both
            </button>
          </div>
        </div>
      </nav>

      {/* 3. Main Split Exam Body */}
      <div className="grow grid grid-cols-1 lg:grid-cols-12 min-h-0 overflow-hidden">
        {/* Left Column: Question Meta + Scroll-safe Single Screen Question & Options + Bottom Bar */}
        <section className="lg:col-span-8 xl:col-span-9 flex flex-col justify-between min-h-0 bg-white dark:bg-slate-900 border-r border-[var(--border)] overflow-hidden">
          {/* Question Meta Bar */}
          <div className="h-10 px-4 sm:px-6 border-b border-[var(--border)] bg-[var(--surface-2)]/40 flex items-center justify-between text-xs font-semibold text-[var(--text-2)] shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-mono text-sm font-bold text-[var(--brand)] shrink-0">
                Question {currentIndex + 1}
              </span>
              <Badge variant="neutral" className="text-[11px]">
                {currentQ.difficulty || difficulty}
              </Badge>
              <Badge variant="success" className="text-[11px] font-mono">
                +2.00
              </Badge>
              {currentQ.chapter && (
                <span className="hidden sm:inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-2)] truncate max-w-[220px]">
                  {currentQ.chapter}
                </span>
              )}
              {currentChecked && (
                <button
                  type="button"
                  onClick={() => setShowExplanationModal(true)}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--brand)]/40 bg-[var(--brand-50)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--brand)] hover:opacity-90 cursor-pointer"
                >
                  <Lightbulb className="size-3" />
                  <span>Solution</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <PyqSourceBadge
                pyqExam={currentQ.pyqExam}
                pyqPaper={currentQ.pyqPaper}
                pyqYear={currentQ.pyqYear}
                pyqVerified={currentQ.pyqVerified}
              />
              <button
                type="button"
                onClick={handleToggleBookmark}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  isCurrentRevisionMarked
                    ? 'bg-[var(--brand-50)] text-[var(--brand)]'
                    : 'text-[var(--text-2)] hover:bg-[var(--surface-2)]'
                }`}
                title="Bookmark for spaced revision (B)"
              >
                <Bookmark
                  className={`size-3.5 ${isCurrentRevisionMarked ? 'fill-[var(--brand)] text-[var(--brand)]' : ''}`}
                />
                <span className="hidden sm:inline">
                  {isCurrentRevisionMarked ? 'Bookmarked' : 'Bookmark'}
                </span>
                <span className="px-1 py-0.2 rounded text-[10px] bg-[var(--surface-3)] text-[var(--text-3)] font-mono">
                  B
                </span>
              </button>
            </div>
          </div>

          {/* Question Prompt & Options (compact vertical rhythm so all fit on 1 screen) */}
          <div key={currentQ?._id} className="grow overflow-y-auto px-4 py-3.5 sm:px-7 sm:py-4">
            <div className="max-w-4xl space-y-3">
              <PassageBox passageText={currentQ.passageText} />

              <div className="space-y-2">
                {(!isHindi || isBoth) && (
                  <div className="font-display text-[15px] sm:text-[17px] font-semibold text-[var(--text)] leading-snug">
                    <RichText text={currentQ.questionText || (currentQ as any).textEn || ''} />
                  </div>
                )}
                {(isHindi || isBoth) &&
                  (currentQ.questionText_hi || (currentQ as any).textHi) && (
                    <div className="text-sm sm:text-[15px] text-[var(--text-2)] leading-snug font-hindi pt-1.5 border-t border-[var(--border)]/60">
                      <RichText text={currentQ.questionText_hi || (currentQ as any).textHi || ''} />
                    </div>
                  )}
              </div>

              {/* Compact Exam Radio Option Cards */}
              <div className="space-y-2 pt-1">
                {(['A', 'B', 'C', 'D'] as OptionChoice[]).map((optKey, idx) => {
                  const optTextEn =
                    (currentQ as any)[`option${optKey}`] ??
                    (currentQ as any).options?.[optKey] ??
                    '';
                  const optTextHi =
                    (currentQ as any)[`option${optKey}_hi`] ??
                    (currentQ as any).optionsHi?.[optKey] ??
                    '';

                  const isPicked = selectedOption === optKey;
                  const isChecked = Boolean(currentChecked);
                  const isCorrectOpt = currentChecked?.correctAnswer === optKey;

                  let cardClass =
                    'border-[var(--border)] bg-white dark:bg-slate-900 hover:border-[var(--brand-200)] hover:bg-[var(--surface-2)]/50';
                  let circleClass =
                    'border-slate-300 dark:border-slate-700 bg-[var(--surface-2)] text-[var(--text)]';
                  let badgeEl: React.ReactNode = null;

                  if (isChecked) {
                    if (isCorrectOpt) {
                      cardClass =
                        'border-emerald-500 bg-emerald-50/75 dark:bg-emerald-950/35 ring-2 ring-emerald-500/20';
                      circleClass = 'border-emerald-600 bg-emerald-600 text-white';
                      badgeEl = (
                        <Badge variant="success" className="text-[11px] gap-1 shrink-0">
                          <Check className="size-3" /> Correct
                        </Badge>
                      );
                    } else if (isPicked && !isCorrectOpt) {
                      cardClass =
                        'border-rose-500 bg-rose-50/75 dark:bg-rose-950/35 ring-2 ring-rose-500/20';
                      circleClass = 'border-rose-600 bg-rose-600 text-white';
                      badgeEl = (
                        <Badge variant="danger" className="text-[11px] gap-1 shrink-0">
                          <X className="size-3" /> Your Pick
                        </Badge>
                      );
                    } else {
                      cardClass = 'border-[var(--border)] bg-[var(--surface)] opacity-55';
                    }
                  } else if (isPicked) {
                    cardClass =
                      'border-[var(--brand)] bg-[var(--brand-50)]/75 dark:bg-[var(--brand-50)]/10 ring-2 ring-[var(--brand)]/20 shadow-xs';
                    circleClass = 'border-[var(--brand)] bg-[var(--brand)] text-white';
                  }

                  return (
                    <button
                      key={optKey}
                      type="button"
                      disabled={isChecked}
                      onClick={() => handleSelectOption(optKey)}
                      className={`w-full flex items-center gap-3 rounded-xl border px-3.5 py-2.5 sm:px-4 sm:py-2.5 text-left transition-all cursor-pointer disabled:cursor-default ${cardClass}`}
                    >
                      <span
                        className={`grid size-7 shrink-0 place-items-center rounded-full font-mono text-xs font-bold border transition-colors ${circleClass}`}
                      >
                        {optKey}
                      </span>

                      <div className="grow min-w-0 space-y-0.5">
                        {(!isHindi || isBoth) && (
                          <div className="text-sm font-medium text-[var(--text)] leading-snug">
                            <RichText text={optTextEn} />
                          </div>
                        )}
                        {(isBoth ? optTextHi && optTextHi !== optTextEn : isHindi && optTextHi) && (
                          <div className="text-xs text-[var(--text-2)] font-hindi leading-snug">
                            <RichText text={optTextHi} />
                          </div>
                        )}
                      </div>

                      {badgeEl ?? (
                        <span className="shrink-0 text-[11px] px-1.5 py-0.5 rounded bg-[var(--surface-2)] text-[var(--text-3)] font-mono">
                          {idx + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Fixed Bottom Exam Action Bar */}
          <div className="h-[56px] px-3 sm:px-6 bg-[var(--surface)] border-t border-[var(--border)] flex items-center justify-between shrink-0 gap-2">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleMarkForReviewAndNext}
                className="text-xs text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800 hover:bg-purple-50 gap-1"
              >
                <BookmarkCheck className="size-3.5" />
                <span className="hidden sm:inline">Mark for Review &amp; Next</span>
                <span className="sr-only sm:hidden">Mark for review</span>
                <span className="text-[11px] text-slate-400 font-mono hidden md:inline">M</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                disabled={!selectedOption || Boolean(currentChecked)}
                onClick={handleClearResponse}
                className="text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 gap-1"
              >
                <Eraser className="size-3.5" />
                <span className="hidden sm:inline">Clear</span>
                <span className="text-[11px] text-slate-400 font-mono hidden md:inline">C</span>
              </Button>

              <Button
                variant="outline-brand"
                size="sm"
                disabled={!selectedOption && !currentChecked}
                onClick={handleCheckAndExplain}
                className="text-xs gap-1"
                title="Check answer & view explanation (E)"
              >
                <Lightbulb className="size-3.5" />
                <span className="hidden md:inline">
                  {checkingAnswer ? 'Checking…' : currentChecked ? 'Explanation' : 'Check & Explain'}
                </span>
                <span className="hidden min-[420px]:inline md:hidden">{currentChecked ? 'Explain' : 'Check'}</span>
                <span className="sr-only min-[420px]:hidden">{currentChecked ? 'Explanation' : 'Check answer'}</span>
                <span className="text-[11px] font-mono opacity-70 hidden lg:inline">E</span>
              </Button>
            </div>

            {/* Mobile Palette Trigger */}
            <div className="lg:hidden">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowMobilePalette(true)}
                className="text-xs"
              >
                <span className="sr-only sm:not-sr-only">Palette</span> {totalAttemptedInSession}/{questions.length}
              </Button>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={currentIndex === 0}
                onClick={handlePrevious}
                className="text-xs gap-1"
              >
                <ChevronLeft className="size-4" />
                <span className="hidden sm:inline">Previous</span>
              </Button>

              <Button
                size="sm"
                onClick={handleSaveAndNext}
                className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1 shadow-sm"
              >
                <span>
                  {currentIndex < questions.length - 1 ? 'Save & Next' : 'Save & Submit'}
                </span>
                <ChevronRight className="size-4" />
                <span className="text-[11px] text-emerald-200 font-mono hidden md:inline">
                  Enter
                </span>
              </Button>
            </div>
          </div>
        </section>

        {/* Right Side Panel (Desktop): Candidate, Status Legend, Palette, Submit */}
        <aside className="hidden lg:flex lg:col-span-4 xl:col-span-3 flex-col justify-between min-h-0 bg-[#f8fafc] dark:bg-slate-950 border-l border-[var(--border)] overflow-hidden">
          {/* Candidate & Topic Info */}
          <div className="p-3.5 border-b border-[var(--border)] bg-[var(--surface)] flex items-center gap-3 shrink-0">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <UserRound className="size-5" />
            </div>
            <div className="grow min-w-0">
              <div className="text-[11px] font-semibold text-[var(--text-3)] uppercase tracking-wider">
                Candidate · Practice CBT
              </div>
              <div className="font-display text-sm font-bold text-[var(--text)] truncate">
                {topicName}
              </div>
              <div className="text-xs text-[var(--text-3)] truncate">
                {activeExam.name} · {questions.length} Qs
              </div>
            </div>
          </div>

          {/* Status Legend */}
          <div className="p-3.5 border-b border-[var(--border)] bg-[var(--surface-2)]/50 space-y-1.5 text-xs shrink-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-3)]">
              Question Status
            </div>
            {renderLegend()}
          </div>

          {/* Question Palette Grid */}
          <div className="grow overflow-y-auto p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs font-bold text-[var(--text)]">
              <span>Question Palette</span>
              <span className="text-[var(--text-3)] font-normal tabular-nums">
                {totalAttemptedInSession} / {questions.length} answered
              </span>
            </div>

            <div
              ref={paletteRef}
              className="grid grid-cols-5 gap-2 pt-0.5"
              aria-label="Question palette (press P to focus)"
            >
              {questions.map((q, idx) => {
                const qKey = getQuestionKey(q);
                const st = getQuestionStatus(qKey, Boolean(visitedIds[qKey]), answers[qKey]);
                return (
                  <PaletteButton
                    key={qKey || idx}
                    number={idx + 1}
                    status={st}
                    isCurrent={idx === currentIndex}
                    onClick={() => goToQuestion(idx)}
                  />
                );
              })}
            </div>
          </div>

          {/* Footer Submit Control */}
          <div className="p-3.5 border-t border-[var(--border)] bg-[var(--surface)] space-y-2 shrink-0">
            <Button
              onClick={() => setShowSubmitModal(true)}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1.5 shadow-sm"
            >
              <Send className="size-4" />
              Submit Test
            </Button>
          </div>
        </aside>
      </div>

      {/* 4. Compact Exam Footer (30px) */}
      <footer className="h-[30px] px-4 sm:px-6 bg-[#0b1329] text-slate-400 text-[11px] flex items-center justify-between border-t border-slate-800 shrink-0">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="size-3.5 text-emerald-400" />
          <span>Responses auto-saved locally · Single-screen CBT Practice</span>
        </div>
        <div className="hidden sm:block text-slate-400 font-mono">
          1-4 Select · Enter Save &amp; Next · M Review · E Explain · ? Keys
        </div>
      </footer>

      {/* MODAL 1: Explanation Popup (zero inline page scroll) */}
      {showExplanationModal && currentChecked && (
        <div className="fixed inset-0 z-50 grid grid-cols-[minmax(0,1fr)] place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-[var(--brand-50)] text-[var(--brand)]">
                  <Lightbulb className="size-4" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--text)]">
                    Q{currentIndex + 1} · {currentChecked.isCorrect ? 'Correct Answer' : 'Incorrect Answer'}
                  </h3>
                  <p className="text-xs text-[var(--text-3)]">
                    Correct Option: <strong className="text-emerald-600">{currentChecked.correctAnswer}</strong>
                    {selectedOption ? ` · Your Selection: ${selectedOption}` : ''}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowExplanationModal(false)}
                className="grid size-8 place-items-center rounded-lg hover:bg-[var(--surface-2)] text-[var(--text-2)] cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto space-y-3 text-sm leading-relaxed text-[var(--text)]">
              {(currentChecked.explanation || (currentChecked as any).explanationEn) && (
                <div>
                  <RichText
                    text={currentChecked.explanation || (currentChecked as any).explanationEn}
                  />
                </div>
              )}
              {(currentChecked.explanation_hi || (currentChecked as any).explanationHi) && (
                <div className="pt-2 border-t border-[var(--border)] text-[var(--text-2)] font-hindi">
                  <RichText
                    text={
                      currentChecked.explanation_hi || (currentChecked as any).explanationHi
                    }
                  />
                </div>
              )}
              {!currentChecked.explanation &&
                !(currentChecked as any).explanationEn &&
                !currentChecked.explanation_hi && (
                  <p className="text-[var(--text-3)]">
                    Correct option is {currentChecked.correctAnswer}.
                  </p>
                )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--border)]">
              <Button variant="outline" size="sm" onClick={() => setShowExplanationModal(false)}>
                Close
              </Button>
              <Button
                size="sm"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1"
                onClick={() => {
                  setShowExplanationModal(false);
                  handleSaveAndNext();
                }}
              >
                <span>
                  {currentIndex < questions.length - 1 ? 'Save & Next' : 'Finish & Submit'}
                </span>
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Final Submit Confirmation */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 grid grid-cols-[minmax(0,1fr)] place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4">
            <h3 className="font-display text-lg font-bold text-[var(--text)]">
              Submit Practice Test?
            </h3>
            <p className="text-sm text-[var(--text-2)] leading-relaxed">
              Review your attempt summary before submitting for final marks and spaced revision updates.
            </p>

            <div className="rounded-xl border border-[var(--border)] overflow-hidden">
              <table className="w-full text-left text-xs font-medium">
                <thead>
                  <tr className="bg-[var(--surface-2)] text-[var(--text-3)] font-semibold uppercase">
                    <th className="py-2.5 px-3">Total Qs</th>
                    <th className="py-2.5 px-3 text-center text-emerald-600">Answered</th>
                    <th className="py-2.5 px-3 text-center text-rose-600">Not Answered</th>
                    <th className="py-2.5 px-3 text-center text-purple-600">Marked</th>
                    <th className="py-2.5 px-3 text-center text-slate-500">Not Visited</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-3 px-3 font-bold text-[var(--text)]">{questions.length}</td>
                    <td className="py-3 px-3 text-center font-bold text-emerald-600">
                      {counts.answered}
                    </td>
                    <td className="py-3 px-3 text-center font-bold text-rose-600">
                      {counts.notAnswered}
                    </td>
                    <td className="py-3 px-3 text-center font-bold text-purple-600">
                      {counts.marked + counts.answeredMarked}
                    </td>
                    <td className="py-3 px-3 text-center font-bold text-slate-500">
                      {counts.notVisited}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setShowSubmitModal(false)}>
                Return to Test
              </Button>
              <Button
                disabled={submittingTest}
                onClick={handleFinalSubmit}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1.5"
              >
                <Send className="size-4" />
                {submittingTest ? 'Submitting…' : 'Confirm Submit'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: Leave Practice Session */}
      {showLeaveModal && (
        <div className="fixed inset-0 z-50 grid grid-cols-[minmax(0,1fr)] place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4">
            <h3 className="font-display text-lg font-bold text-[var(--text)]">
              Exit Practice Session?
            </h3>
            <p className="text-sm text-[var(--text-2)] leading-relaxed">
              Your unsubmitted answers in this practice test will be discarded. You can also submit now to record your score.
            </p>
            <div className="flex items-center justify-end gap-2 pt-1">
              <Button variant="outline" onClick={() => setShowLeaveModal(false)}>
                Continue Test
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  window.location.href = backToSyllabusUrl;
                }}
              >
                Leave Test
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: Keyboard Shortcuts */}
      {showShortcutsModal && (
        <div className="fixed inset-0 z-50 grid grid-cols-[minmax(0,1fr)] place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-2.5">
              <h3 className="font-display text-base font-bold text-[var(--text)]">
                Keyboard Shortcuts
              </h3>
              <button
                type="button"
                onClick={() => setShowShortcutsModal(false)}
                className="grid size-7 place-items-center rounded-lg hover:bg-[var(--surface-2)] cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="space-y-2 text-xs">
              {[
                ['Select Option A–D', '1 – 4'],
                ['Save & Next', 'Enter / →'],
                ['Previous Question', '←'],
                ['Mark for Review & Next', 'M'],
                ['Clear Response', 'C'],
                ['Check Answer & Explanation', 'E'],
                ['Bookmark for Revision', 'B'],
                ['Switch Language (EN/HI/Both)', 'L'],
                ['Focus Question Palette', 'P'],
                ['Fullscreen', 'F'],
              ].map(([label, shortcut]) => (
                <div key={label} className="flex items-center justify-between text-[var(--text-2)]">
                  <span>{label}</span>
                  <kbd className="rounded bg-[var(--surface-2)] border border-[var(--border)] px-2 py-0.5 font-mono text-[11px] text-[var(--text)]">
                    {shortcut}
                  </kbd>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MOBILE DRAWER: Question Palette */}
      {showMobilePalette && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end bg-black/60 backdrop-blur-xs">
          <div className="w-80 max-w-[90vw] h-full bg-[var(--surface)] flex flex-col justify-between shadow-2xl">
            <div className="p-4 border-b border-[var(--border)] flex items-center justify-between">
              <span className="font-display text-sm font-bold text-[var(--text)]">
                Question Palette ({totalAttemptedInSession}/{questions.length})
              </span>
              <button
                type="button"
                onClick={() => setShowMobilePalette(false)}
                className="grid size-8 place-items-center rounded-lg hover:bg-[var(--surface-2)] cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="p-4 border-b border-[var(--border)] bg-[var(--surface-2)]/50">
              {renderLegend()}
            </div>
            <div className="grow overflow-y-auto p-4 grid grid-cols-5 gap-2 content-start">
              {questions.map((q, idx) => {
                const qKey = getQuestionKey(q);
                const st = getQuestionStatus(qKey, Boolean(visitedIds[qKey]), answers[qKey]);
                return (
                  <PaletteButton
                    key={qKey || idx}
                    number={idx + 1}
                    status={st}
                    isCurrent={idx === currentIndex}
                    onClick={() => goToQuestion(idx)}
                  />
                );
              })}
            </div>
            <div className="p-4 border-t border-[var(--border)]">
              <Button
                onClick={() => {
                  setShowMobilePalette(false);
                  setShowSubmitModal(true);
                }}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1.5"
              >
                <Send className="size-4" />
                Submit Test
              </Button>
            </div>
          </div>
        </div>
      )}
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
