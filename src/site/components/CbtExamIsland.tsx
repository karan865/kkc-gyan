import * as React from 'react';
import { SiteProviders } from '../providers/SiteProviders';
import { useExam } from '../../mobile/context/ExamContext';
import { useLanguage } from '../../mobile/context/LanguageContext';
import { mockTestApi } from '../../mobile/services/api/mockTestApi';
import { getStartResponse } from '../../engine/mock';
import { getMockSessions, setMockSessions } from '../../engine/storage';
import { PaletteButton } from './PaletteButton';
import { getQuestionStatus, type QuestionStatus } from './examStatus';
import { RichText } from './RichText';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type {
  MockQuestion,
  MockSaveAnswerParams,
  MockScoreSummary,
  MockStartResponse,
} from '../../mobile/types/mockTest';
import type { MockSession } from '../../engine/types';
import {
  AlertCircle,
  ArrowRight,
  BookmarkCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Clock,
  Eraser,
  FileText,
  Flag,
  HelpCircle,
  Info,
  Keyboard,
  Lock,
  Maximize2,
  Minimize2,
  Moon,
  Send,
  ShieldCheck,
  Sun,
  UserRound,
  X,
} from 'lucide-react';
import { toast } from 'sonner';

export function CbtExamIsland() {
  return (
    <SiteProviders>
      <CbtExamInner />
    </SiteProviders>
  );
}

function CbtExamInner() {
  const { activeExam } = useExam();
  const { language, setLanguage, isHindi, isBoth } = useLanguage();

  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [session, setSession] = React.useState<MockSession | null>(null);
  const [startData, setStartData] = React.useState<MockStartResponse | null>(null);

  // Current Question & Navigation
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [visitedIds, setVisitedIds] = React.useState<Record<string, boolean>>({});
  const [answers, setAnswers] = React.useState<Record<string, { selectedAnswer: string | null; isMarkedForReview: boolean }>>({});
  const [draftOption, setDraftOption] = React.useState<string | null>(null);
  const [saveMode, setSaveMode] = React.useState<'strict' | 'auto'>('strict');

  // Timers & State
  const [nowMs, setNowMs] = React.useState<number>(Date.now());
  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const [hasLeftFullscreen, setHasLeftFullscreen] = React.useState(false);
  const [themeDark, setThemeDark] = React.useState(false);

  // Dialogs
  const [showSubmitModal, setShowSubmitModal] = React.useState(false);
  const [showSectionSubmitModal, setShowSectionSubmitModal] = React.useState(false);
  const [showInstructionsModal, setShowInstructionsModal] = React.useState(false);
  const [showShortcutsModal, setShowShortcutsModal] = React.useState(false);
  const [showQuestionPaperModal, setShowQuestionPaperModal] = React.useState(false);
  const [showLeaveModal, setShowLeaveModal] = React.useState(false);
  const [showTimeOverModal, setShowTimeOverModal] = React.useState(false);
  const [reportModalQ, setReportModalQ] = React.useState<MockQuestion | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  // Mobile Bottom Sheet Palette
  const [showMobilePalette, setShowMobilePalette] = React.useState(false);

  const sessionId = React.useMemo(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('session') || '';
  }, []);

  // 1. Initial Load and Hydration
  React.useEffect(() => {
    if (!sessionId) {
      setError('No session ID provided. Please start a mock test from the catalog.');
      setLoading(false);
      return;
    }

    getStartResponse(sessionId)
      .then(async (res) => {
        if (!res) {
          setError('Mock test session not found or already completed.');
          setLoading(false);
          return;
        }

        if (res.session.status === 'COMPLETED') {
          window.location.replace(`/mock/result?session=${sessionId}`);
          return;
        }

        setSession(res.session);
        setStartData(res.startData);

        // Load saved answers
        const ansMap: Record<string, { selectedAnswer: string | null; isMarkedForReview: boolean }> = {};
        if (res.session.answers) {
          Object.entries(res.session.answers).forEach(([qId, a]) => {
            ansMap[qId] = {
              selectedAnswer: a.selectedAnswer ?? null,
              isMarkedForReview: Boolean(a.isMarkedForReview),
            };
          });
        }
        setAnswers(ansMap);

        // Restore visited set
        let visited: Record<string, boolean> = {};
        try {
          const raw = localStorage.getItem(`mock:visited:${sessionId}`);
          if (raw) visited = JSON.parse(raw);
        } catch {}

        // Restore save mode
        let mode: 'strict' | 'auto' = 'strict';
        try {
          const rawMode = localStorage.getItem(`mock:mode:${sessionId}`);
          if (rawMode === 'auto') mode = 'auto';
        } catch {}
        setSaveMode(mode);

        // Mark first question visited
        const firstQId = res.startData.questions[0]?._id;
        if (firstQId) visited[firstQId] = true;
        setVisitedIds(visited);

        // Restore cursor
        let cursorIdx = 0;
        try {
          const savedCursor = localStorage.getItem(`mock:cursor:${sessionId}`);
          if (savedCursor) {
            const parsed = parseInt(savedCursor, 10);
            if (!isNaN(parsed) && parsed >= 0 && parsed < res.startData.questions.length) {
              cursorIdx = parsed;
              const curQ = res.startData.questions[parsed];
              if (curQ) visited[curQ._id] = true;
            }
          }
        } catch {}

        setCurrentQuestionIndex(cursorIdx);
        const curQ = res.startData.questions[cursorIdx];
        if (curQ && ansMap[curQ._id]) {
          setDraftOption(ansMap[curQ._id].selectedAnswer);
        }

        setLoading(false);
      })
      .catch((err) => {
        setError(err?.message || 'Failed to load mock session.');
        setLoading(false);
      });
  }, [sessionId]);

  // 2. High-Frequency Clock for Countdown Timers & Visibility Change
  React.useEffect(() => {
    const interval = setInterval(() => {
      setNowMs(Date.now());
    }, 500);

    const handleVisibility = () => {
      setNowMs(Date.now());
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // 3. Fullscreen Detection & Leave Guard
  React.useEffect(() => {
    const handleFullscreenChange = () => {
      const isFs = Boolean(document.fullscreenElement);
      setIsFullscreen(isFs);
      if (!isFs) {
        setHasLeftFullscreen(true);
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (session && session.status === 'IN_PROGRESS') {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);

    // Popstate back-button guard
    window.history.pushState(null, '', window.location.href);
    const handlePopState = () => {
      window.history.pushState(null, '', window.location.href);
      setShowLeaveModal(true);
    };
    window.addEventListener('popstate', handlePopState);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [session]);

  const questions = startData?.questions || [];
  const currentQ = questions[currentQuestionIndex];
  const currentSecIndex = session?.currentSectionIndex ?? 0;
  const currentSection = session?.sections[currentSecIndex];
  const isContinuous = session?.isContinuous ?? false;

  // Calculate Section Questions
  const sectionQuestions = React.useMemo(() => {
    if (!startData) return [];
    if (isContinuous) return startData.questions;
    return startData.questions.filter((q) => q.sectionIndex === currentSecIndex);
  }, [startData, currentSecIndex, isContinuous]);

  // Calculate timer values
  const { remainingSeconds, isWarning, isCritical, totalElapsedStr } = React.useMemo(() => {
    if (!session || !currentSection) {
      return { remainingSeconds: 0, isWarning: false, isCritical: false, totalElapsedStr: '00:00' };
    }

    const expiresAtStr = isContinuous ? session.expiresAt : currentSection.expiresAt;
    const expiresMs = expiresAtStr ? new Date(expiresAtStr).getTime() : nowMs + 60000;
    const diffSec = Math.max(0, Math.floor((expiresMs - nowMs) / 1000));

    const startedMs = new Date(session.startedAt).getTime();
    const elapsedSec = Math.max(0, Math.floor((nowMs - startedMs) / 1000));
    const elM = Math.floor(elapsedSec / 60);
    const elS = elapsedSec % 60;
    const totalElapsedStr = `${String(elM).padStart(2, '0')}:${String(elS).padStart(2, '0')}`;

    return {
      remainingSeconds: diffSec,
      isWarning: diffSec <= 300 && diffSec > 60,
      isCritical: diffSec <= 60,
      totalElapsedStr,
    };
  }, [session, currentSection, isContinuous, nowMs]);

  // Handle Section Expiry (Auto-advance)
  React.useEffect(() => {
    if (!loading && session && session.status === 'IN_PROGRESS' && remainingSeconds === 0) {
      handleTimeExpired();
    }
  }, [remainingSeconds, loading, session]);

  const handleTimeExpired = async () => {
    if (!session || isSubmitting) return;
    setIsSubmitting(true);
    setShowTimeOverModal(true);

    try {
      if (isContinuous || currentSecIndex >= session.sections.length - 1) {
        // Final submit
        const summary = await mockTestApi.submitMockTest(session.sessionId);
        cleanupSessionStorage();
        window.location.replace(`/mock/result?session=${session.sessionId}`);
      } else {
        // Advance section
        const res = await mockTestApi.advanceSection(session.sessionId, currentSecIndex);
        const updated = await getStartResponse(session.sessionId);
        if (updated) {
          setSession(updated.session);
          setStartData(updated.startData);
          // Jump to first question of new section
          const nextQIdx = updated.startData.questions.findIndex(
            (q) => q.sectionIndex === res.currentSectionIndex
          );
          if (nextQIdx !== -1) {
            goToQuestion(nextQIdx);
          }
        }
        setShowTimeOverModal(false);
        setIsSubmitting(false);
      }
    } catch {
      setIsSubmitting(false);
    }
  };

  const cleanupSessionStorage = () => {
    try {
      localStorage.removeItem(`mock:visited:${sessionId}`);
      localStorage.removeItem(`mock:cursor:${sessionId}`);
      localStorage.removeItem(`mock:mode:${sessionId}`);
    } catch {}
  };

  const goToQuestion = (targetIndex: number) => {
    if (targetIndex < 0 || targetIndex >= questions.length) return;
    const targetQ = questions[targetIndex];
    if (!targetQ) return;

    // Strict mode: unsaved draft is discarded when moving!
    setCurrentQuestionIndex(targetIndex);
    const saved = answers[targetQ._id]?.selectedAnswer ?? null;
    setDraftOption(saved);

    // Mark visited
    setVisitedIds((prev) => {
      if (prev[targetQ._id]) return prev;
      const next = { ...prev, [targetQ._id]: true };
      try {
        localStorage.setItem(`mock:visited:${sessionId}`, JSON.stringify(next));
      } catch {}
      return next;
    });

    try {
      localStorage.setItem(`mock:cursor:${sessionId}`, targetIndex.toString());
    } catch {}
  };

  // Option Click Handler
  const handleSelectOption = (choice: string) => {
    setDraftOption(choice);

    if (saveMode === 'auto' && currentQ) {
      // Auto-save immediately
      const isMarked = answers[currentQ._id]?.isMarkedForReview ?? false;
      saveAnswerInternal(currentQ._id, choice, isMarked);
    }
  };

  const saveAnswerInternal = async (
    qId: string,
    choice: string | null,
    isMarked: boolean
  ) => {
    try {
      await mockTestApi.saveAnswer({
        sessionId,
        questionId: qId,
        selectedAnswer: choice as any,
        isMarkedForReview: isMarked,
      });

      setAnswers((prev) => ({
        ...prev,
        [qId]: { selectedAnswer: choice, isMarkedForReview: isMarked },
      }));
    } catch (err: any) {
      toast.error('Could not record answer — try again');
    }
  };

  // Actions
  const handleSaveAndNext = async () => {
    if (!currentQ) return;
    const finalAnswer = draftOption !== null ? draftOption : answers[currentQ._id]?.selectedAnswer ?? null;
    await saveAnswerInternal(currentQ._id, finalAnswer, false);

    // Advance to next question in section
    moveToNextInSection();
  };

  const handleMarkForReviewAndNext = async () => {
    if (!currentQ) return;
    const finalAnswer = draftOption !== null ? draftOption : answers[currentQ._id]?.selectedAnswer ?? null;
    await saveAnswerInternal(currentQ._id, finalAnswer, true);

    moveToNextInSection();
  };

  const handleClearResponse = async () => {
    if (!currentQ) return;
    setDraftOption(null);
    const wasMarked = answers[currentQ._id]?.isMarkedForReview ?? false;
    await saveAnswerInternal(currentQ._id, null, wasMarked);
  };

  const moveToNextInSection = () => {
    if (isContinuous) {
      goToQuestion((currentQuestionIndex + 1) % questions.length);
      return;
    }

    // In SSC: only loop within current section
    const secQIndices = questions
      .map((q, idx) => ({ q, idx }))
      .filter((item) => item.q.sectionIndex === currentSecIndex)
      .map((item) => item.idx);

    const currentPos = secQIndices.indexOf(currentQuestionIndex);
    if (currentPos !== -1 && currentPos < secQIndices.length - 1) {
      goToQuestion(secQIndices[currentPos + 1]);
    } else if (secQIndices.length > 0) {
      // Loop to first question of section
      goToQuestion(secQIndices[0]);
    }
  };

  const moveToPrevInSection = () => {
    if (isContinuous) {
      goToQuestion((currentQuestionIndex - 1 + questions.length) % questions.length);
      return;
    }

    const secQIndices = questions
      .map((q, idx) => ({ q, idx }))
      .filter((item) => item.q.sectionIndex === currentSecIndex)
      .map((item) => item.idx);

    const currentPos = secQIndices.indexOf(currentQuestionIndex);
    if (currentPos > 0) {
      goToQuestion(secQIndices[currentPos - 1]);
    } else if (secQIndices.length > 0) {
      goToQuestion(secQIndices[secQIndices.length - 1]);
    }
  };

  // Keyboard Shortcuts Handler (W4 §9)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Disable shortcuts while any modal is open
      if (
        showSubmitModal ||
        showSectionSubmitModal ||
        showInstructionsModal ||
        showShortcutsModal ||
        showQuestionPaperModal ||
        showLeaveModal ||
        showTimeOverModal
      ) {
        return;
      }

      // Ignore modifier keys
      if (e.ctrlKey || e.altKey || e.metaKey) return;

      const key = e.key.toUpperCase();
      if (key === '1' || key === 'A') {
        e.preventDefault();
        handleSelectOption('A');
      } else if (key === '2' || key === 'B') {
        e.preventDefault();
        handleSelectOption('B');
      } else if (key === '3' || key === 'C') {
        e.preventDefault();
        handleSelectOption('C');
      } else if (key === '4' || key === 'D') {
        e.preventDefault();
        handleSelectOption('D');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleSaveAndNext();
      } else if (key === 'M') {
        e.preventDefault();
        handleMarkForReviewAndNext();
      } else if (key === 'C') {
        e.preventDefault();
        handleClearResponse();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveToPrevInSection();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveToNextInSection();
      } else if (key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === '?') {
        e.preventDefault();
        setShowShortcutsModal(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    currentQ,
    draftOption,
    answers,
    currentQuestionIndex,
    showSubmitModal,
    showSectionSubmitModal,
    showInstructionsModal,
    showShortcutsModal,
    showQuestionPaperModal,
    showLeaveModal,
    showTimeOverModal,
  ]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
        setHasLeftFullscreen(false);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {}
  };

  // Section Submit (SSC Sections 1-3)
  const handleSectionSubmitConfirm = async () => {
    if (!session || isSubmitting) return;
    setIsSubmitting(true);

    try {
      const res = await mockTestApi.advanceSection(session.sessionId, currentSecIndex);
      const updated = await getStartResponse(session.sessionId);
      if (updated) {
        setSession(updated.session);
        setStartData(updated.startData);
        // Jump to first question of next section
        const nextQIdx = updated.startData.questions.findIndex(
          (q) => q.sectionIndex === res.currentSectionIndex
        );
        if (nextQIdx !== -1) {
          goToQuestion(nextQIdx);
        }
      }
      setShowSectionSubmitModal(false);
    } catch (err: any) {
      toast.error(err?.message || 'Failed to submit section');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Final Test Submit
  const handleFinalSubmitConfirm = async () => {
    if (!session || isSubmitting) return;
    setIsSubmitting(true);

    try {
      await mockTestApi.submitMockTest(session.sessionId);
      cleanupSessionStorage();

      if (document.fullscreenElement) {
        try {
          await document.exitFullscreen();
        } catch {}
      }

      window.location.replace(`/mock/result?session=${session.sessionId}`);
    } catch (err: any) {
      toast.error(err?.message || 'Failed to submit test');
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center bg-[#f3f5f9] text-center p-6">
        <div className="space-y-3">
          <div className="size-10 border-3 border-[var(--brand)] border-t-transparent rounded-full animate-spin mx-auto" />
          <h2 className="font-display text-base font-bold text-slate-800">
            Initializing CBT Exam Arena…
          </h2>
          <p className="text-xs text-slate-500">
            Configuring sectional countdown timers and bilingual question papers.
          </p>
        </div>
      </div>
    );
  }

  if (error || !currentQ || !session) {
    return (
      <div className="min-h-screen grid place-items-center bg-[#f3f5f9] text-center p-6">
        <div className="max-w-md rounded-2xl border border-rose-300 bg-white p-6 shadow-xl space-y-4">
          <AlertCircle className="size-10 text-rose-600 mx-auto" />
          <h2 className="font-display text-lg font-bold text-slate-900">Exam Session Notice</h2>
          <p className="text-sm text-slate-600 leading-relaxed">{error || 'Session unavailable'}</p>
          <Button onClick={() => (window.location.href = '/mock')} className="w-full">
            Return to Mock Tests Catalog
          </Button>
        </div>
      </div>
    );
  }

  // Calculate Status Counts for Status Legend & Summary
  const countStatsForQuestions = (targetQs: MockQuestion[]) => {
    let answered = 0;
    let notAnswered = 0;
    let notVisited = 0;
    let marked = 0;
    let answeredMarked = 0;

    targetQs.forEach((q) => {
      const isVisited = Boolean(visitedIds[q._id]);
      const st = getQuestionStatus(q._id, isVisited, answers[q._id]);
      if (st === 'answered') answered++;
      else if (st === 'notAnswered') notAnswered++;
      else if (st === 'notVisited') notVisited++;
      else if (st === 'marked') marked++;
      else if (st === 'answeredMarked') answeredMarked++;
    });

    return { answered, notAnswered, notVisited, marked, answeredMarked };
  };

  const currentSectionCounts = countStatsForQuestions(sectionQuestions);
  const totalPaperCounts = countStatsForQuestions(questions);

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const isStrictUnsaved =
    saveMode === 'strict' &&
    draftOption !== null &&
    draftOption !== (answers[currentQ._id]?.selectedAnswer ?? null);

  const scoringConfig = session.scoringConfig || {
    correctMarks: 2,
    wrongMarks: 0.5,
    unansweredMarks: 0,
  };

  return (
    <div className={`min-h-screen flex flex-col select-none ${themeDark ? 'dark bg-slate-950 text-slate-100' : 'bg-[#f3f5f9] text-slate-900'}`}>
      {/* Fullscreen reminder bar */}
      {hasLeftFullscreen && (
        <div className="bg-amber-500 text-slate-950 px-4 py-1.5 text-xs font-semibold flex items-center justify-between shadow-xs">
          <span>⚠️ You have exited full-screen mode. For the most realistic exam simulation, please remain in full screen.</span>
          <Button size="sm" variant="ghost" onClick={toggleFullscreen} className="h-6 text-xs bg-amber-600 text-white hover:bg-amber-700">
            Return to full screen (F)
          </Button>
        </div>
      )}

      {/* 1. Exam Top Bar (Navy, 60px) */}
      <header className="h-[60px] px-6 bg-[#0b1329] text-white flex items-center justify-between shrink-0 shadow-md">
        <div className="flex items-center gap-3">
          <div className="grid size-8.5 place-items-center rounded-lg bg-[var(--cta)] text-white font-extrabold text-sm shadow-xs">
            🎯
          </div>
          <div>
            <div className="font-display text-sm font-bold tracking-tight text-white line-clamp-1">
              {session.examTitle || 'SSC CGL Tier-I Simulation'}
            </div>
            <div className="text-[11px] text-slate-400">
              Computer Based Test · Session ID: {session.sessionId.slice(0, 8)}…
            </div>
          </div>
        </div>

        {/* Negative marking pill */}
        <div className="hidden md:flex items-center">
          {scoringConfig.wrongMarks > 0 ? (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30">
              −{scoringConfig.wrongMarks}0 negative marking
            </span>
          ) : (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              No negative marking
            </span>
          )}
        </div>

        {/* Timer Box */}
        <div
          className={`flex items-center gap-3 px-3.5 py-1.5 rounded-xl border transition-colors ${
            isCritical
              ? 'bg-rose-950/80 border-rose-600 text-rose-200 animate-pulse'
              : isWarning
              ? 'bg-amber-950/80 border-amber-500 text-amber-200'
              : 'bg-slate-900 border-slate-700 text-slate-100'
          }`}
        >
          <div className="text-right">
            <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
              {isContinuous ? 'Time Left' : `Sec ${currentSecIndex + 1} Time Left`}
            </div>
            <div className="text-[10px] text-slate-400 font-mono">
              Total: {totalElapsedStr} / {isContinuous ? '120m' : '60m'}
            </div>
          </div>
          <div className="font-mono text-xl sm:text-2xl font-black tabular-nums tracking-tight">
            {formatTimer(remainingSeconds)}
          </div>
        </div>

        {/* Right utility buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleFullscreen}
            className="grid size-8 place-items-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            title="Toggle Fullscreen (F)"
          >
            {isFullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
          </button>
          <button
            type="button"
            onClick={() => setThemeDark(!themeDark)}
            className="grid size-8 place-items-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            title="Toggle Exam Theme"
          >
            {themeDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button
            type="button"
            onClick={() => setShowShortcutsModal(true)}
            className="grid size-8 place-items-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            title="Keyboard Shortcuts (?)"
          >
            <Keyboard className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setShowLeaveModal(true)}
            className="px-2.5 py-1 text-xs font-semibold rounded-lg border border-rose-500/40 text-rose-300 hover:bg-rose-950/50 transition-colors"
          >
            Leave
          </button>
        </div>
      </header>

      {/* 2. Section Navigation Tabs (White, 46px) */}
      <nav className="h-[46px] px-6 bg-white dark:bg-slate-900 border-b border-[var(--border)] flex items-center justify-between shrink-0 overflow-x-auto gap-4">
        <div className="flex items-center gap-2">
          {session.sections.map((sec, idx) => {
            const isCurrent = sec.sectionIndex === currentSecIndex;
            const isSubmitted = sec.isLocked && idx < currentSecIndex;
            const isFuture = sec.isLocked && idx > currentSecIndex;

            if (isContinuous) {
              // Continuous (JPSC): all tabs clickable
              return (
                <button
                  key={sec.sectionIndex}
                  onClick={() => {
                    const firstIdx = questions.findIndex((q) => q.sectionIndex === sec.sectionIndex);
                    if (firstIdx !== -1) goToQuestion(firstIdx);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    isCurrent
                      ? 'bg-[var(--brand)] text-white shadow-xs'
                      : 'text-[var(--text-2)] hover:bg-[var(--surface-2)]'
                  }`}
                >
                  <CircleDot className="size-3.5" />
                  {sec.name}
                </button>
              );
            }

            // Sequential (SSC): only current is active, others locked
            return (
              <div
                key={sec.sectionIndex}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap ${
                  isCurrent
                    ? 'bg-[var(--brand)] text-white shadow-xs'
                    : isSubmitted
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                    : 'text-slate-400 cursor-not-allowed'
                }`}
                title={isFuture ? 'This section will open automatically next' : undefined}
              >
                {isSubmitted && <Lock className="size-3.5 text-slate-400" />}
                {isCurrent && <CircleDot className="size-3.5" />}
                {isFuture && <Lock className="size-3.5 text-slate-400" />}
                <span>{sec.name}</span>
                {isSubmitted && <span className="text-[10px] font-normal opacity-80">(Submitted)</span>}
                {isCurrent && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/20 font-mono">
                    Q{idx * 25 + 1}–{(idx + 1) * 25}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* View in Language Segmented Controller */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-semibold text-[var(--text-3)] hidden sm:inline">View in:</span>
          <div className="flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-0.5 text-xs">
            <button
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                language === 'en' ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs' : 'text-[var(--text-3)]'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage('hi')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                language === 'hi' ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs' : 'text-[var(--text-3)]'
              }`}
            >
              हिन्दी
            </button>
            <button
              onClick={() => setLanguage('both')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                language === 'both' ? 'bg-white dark:bg-slate-800 text-[var(--text)] shadow-xs' : 'text-[var(--text-3)]'
              }`}
            >
              Both
            </button>
          </div>
        </div>
      </nav>

      {/* 3. Main Exam Body: Question Pane (Flex) + Side Panel (340px) */}
      <div className="grow grid grid-cols-1 lg:grid-cols-12 min-h-0">
        {/* Left Column (8 or 9 cols): Question & Actions Pane */}
        <section className="lg:col-span-8 xl:col-span-9 flex flex-col justify-between bg-white dark:bg-slate-900 border-r border-[var(--border)] overflow-hidden">
          {/* Question Meta Bar */}
          <div className="h-12 px-6 border-b border-[var(--border)] bg-[var(--surface-2)]/40 flex items-center justify-between text-xs font-semibold text-[var(--text-2)] shrink-0">
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-bold text-[var(--brand)]">
                Question {currentQuestionIndex + 1}
              </span>
              <span className="text-[var(--text-3)]">
                · {sectionQuestions.findIndex((q) => q._id === currentQ._id) + 1} of {sectionQuestions.length} in section
              </span>
              <Badge variant="neutral" className="text-[10px]">
                {currentQ.difficulty}
              </Badge>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="success" className="text-[10px] font-mono">
                +{scoringConfig.correctMarks}.00
              </Badge>
              {scoringConfig.wrongMarks > 0 && (
                <Badge variant="danger" className="text-[10px] font-mono">
                  −{scoringConfig.wrongMarks}0
                </Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setReportModalQ(currentQ)}
                className="h-7 text-xs text-[var(--text-3)] hover:text-rose-600 gap-1"
                title="Report issue with question"
              >
                <Flag className="size-3.5" />
                <span className="hidden sm:inline">Report</span>
              </Button>
            </div>
          </div>

          {/* Question Text & Options Scrollable View */}
          <div className="grow overflow-y-auto p-6 sm:p-10 space-y-6 max-w-4xl">
            {/* Question Text */}
            <div className="space-y-4">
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

            {/* Options Radio List */}
            <div className="space-y-3 pt-4">
              {(['A', 'B', 'C', 'D'] as const).map((optKey, idx) => {
                const optTextEn = (currentQ as any)[`option${optKey}`] || '';
                const optTextHi = (currentQ as any)[`option${optKey}_hi`] || '';
                const isSelected = draftOption === optKey;

                return (
                  <button
                    key={optKey}
                    type="button"
                    onClick={() => handleSelectOption(optKey)}
                    className={`w-full flex items-start gap-4 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[var(--brand)] bg-[var(--brand-50)]/70 dark:bg-[var(--brand-50)]/10 ring-2 ring-[var(--brand)]/20 shadow-xs'
                        : 'border-[var(--border)] bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-[var(--surface-2)]/40'
                    }`}
                  >
                    <span
                      className={`grid size-7 shrink-0 place-items-center rounded-full font-mono text-xs font-bold border transition-colors ${
                        isSelected
                          ? 'border-[var(--brand)] bg-[var(--brand)] text-white'
                          : 'border-slate-300 dark:border-slate-700 bg-[var(--surface-2)] text-[var(--text)]'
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
                        <div className="text-xs text-[var(--text-2)] font-hindi">
                          <RichText text={optTextHi} />
                        </div>
                      )}
                    </div>

                    <span className="shrink-0 text-[10.5px] px-1.5 py-0.5 rounded bg-[var(--surface-2)] text-[var(--text-3)] font-mono">
                      {idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Strict Mode Unsaved Hint Line */}
            {isStrictUnsaved && (
              <div className="flex items-center gap-2 text-xs text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-xl p-3 shadow-xs">
                <Info className="size-4 shrink-0" />
                <span>Selection not recorded yet — click <b>Save & Next</b> or press <kbd className="px-1 py-0.5 rounded bg-white dark:bg-slate-800 border text-[10px] font-mono">Enter</kbd> to save.</span>
              </div>
            )}
          </div>

          {/* Action Bar (Fixed bottom of Question Pane) */}
          <div className="h-16 px-6 bg-[var(--surface)] border-t border-[var(--border)] flex items-center justify-between shrink-0 gap-3">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={handleMarkForReviewAndNext}
                className="text-xs text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800 hover:bg-purple-50 gap-1.5"
              >
                <BookmarkCheck className="size-4" />
                <span>Mark for Review & Next</span>
                <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">M</span>
              </Button>

              <Button
                variant="outline"
                onClick={handleClearResponse}
                className="text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-100 gap-1.5"
              >
                <Eraser className="size-4" />
                <span>Clear Response</span>
                <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">C</span>
              </Button>
            </div>

            {/* Mobile Palette Toggle */}
            <div className="lg:hidden">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowMobilePalette(true)}
                className="text-xs gap-1"
              >
                Palette ({currentSectionCounts.answered}/{sectionQuestions.length})
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                onClick={moveToPrevInSection}
                className="text-xs gap-1"
              >
                <ChevronLeft className="size-4" />
                <span>Previous</span>
              </Button>

              <Button
                onClick={handleSaveAndNext}
                className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1.5 shadow-sm"
              >
                <span>Save & Next</span>
                <ChevronRight className="size-4" />
                <span className="text-[10px] text-emerald-200 font-mono hidden sm:inline">Enter</span>
              </Button>
            </div>
          </div>
        </section>

        {/* Right Column (3 or 4 cols): Side Panel (Candidate, Legend, Palette, Action buttons) */}
        <aside className="hidden lg:flex lg:col-span-4 xl:col-span-3 flex-col justify-between bg-[#f8fafc] dark:bg-slate-950 border-l border-[var(--border)] overflow-hidden">
          {/* Candidate Profile */}
          <div className="p-4 border-b border-[var(--border)] bg-[var(--surface)] flex items-center gap-3">
            <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <UserRound className="size-6" />
            </div>
            <div className="grow min-w-0">
              <div className="text-[10px] font-semibold text-[var(--text-3)] uppercase tracking-wider">Candidate</div>
              <div className="font-display text-sm font-bold text-[var(--text)] truncate">Aspirant</div>
              <div className="text-[11px] text-[var(--text-3)] truncate">
                Local profile · {session.examTitle || 'Exam Simulation'}
              </div>
            </div>
          </div>

          {/* Status Legend */}
          <div className="p-4 border-b border-[var(--border)] bg-[var(--surface-2)]/50 space-y-2 text-xs">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-3)]">
              {isContinuous ? 'Paper Status' : 'Section Status'}
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-[var(--text-2)]">
              <div className="flex items-center gap-2">
                <PaletteButton number={currentSectionCounts.answered} status="answered" size="sm" />
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <PaletteButton number={currentSectionCounts.notAnswered} status="notAnswered" size="sm" />
                <span>Not Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <PaletteButton number={currentSectionCounts.notVisited} status="notVisited" size="sm" />
                <span>Not Visited</span>
              </div>
              <div className="flex items-center gap-2">
                <PaletteButton number={currentSectionCounts.marked} status="marked" size="sm" />
                <span>Marked</span>
              </div>
              <div className="flex items-center gap-2 col-span-2">
                <PaletteButton number={currentSectionCounts.answeredMarked} status="answeredMarked" size="sm" />
                <span>Answered & Marked (evaluated)</span>
              </div>
            </div>
          </div>

          {/* Palette Grid (Scrollable) */}
          <div className="grow overflow-y-auto p-4 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-[var(--text)]">
              <span>{currentSection?.name || 'Question Palette'}</span>
              <span className="text-[var(--text-3)] font-normal">
                {isContinuous ? `${questions.length} Questions` : `Section ${currentSecIndex + 1} of 4`}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2.5 pt-1">
              {sectionQuestions.map((q) => {
                const globalIndex = questions.findIndex((item) => item._id === q._id);
                const isVisited = Boolean(visitedIds[q._id]);
                const st = getQuestionStatus(q._id, isVisited, answers[q._id]);
                const isCur = globalIndex === currentQuestionIndex;

                return (
                  <PaletteButton
                    key={q._id}
                    number={globalIndex + 1}
                    status={st}
                    isCurrent={isCur}
                    onClick={() => goToQuestion(globalIndex)}
                  />
                );
              })}
            </div>

            {/* Other Sections Summary for SSC */}
            {!isContinuous && (
              <div className="pt-4 border-t border-[var(--border)] space-y-1.5 text-xs">
                {session.sections.map((s, idx) => {
                  if (idx === currentSecIndex) return null;
                  const secQs = questions.filter((q) => q.sectionIndex === idx);
                  const ansCount = secQs.filter((q) => !!answers[q._id]?.selectedAnswer).length;

                  return (
                    <div key={idx} className="flex items-center justify-between text-[var(--text-3)]">
                      <span className="truncate">{s.name}</span>
                      <span className="font-mono font-semibold">
                        {ansCount} / {secQs.length} answered
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer Submit Buttons */}
          <div className="p-4 border-t border-[var(--border)] bg-[var(--surface)] space-y-2 shrink-0">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowQuestionPaperModal(true)}
                className="gap-1 text-xs"
              >
                <FileText className="size-3.5" />
                Question Paper
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowInstructionsModal(true)}
                className="gap-1 text-xs"
              >
                <HelpCircle className="size-3.5" />
                Instructions
              </Button>
            </div>

            {/* Section Submit vs Final Test Submit */}
            {!isContinuous && currentSecIndex < session.sections.length - 1 ? (
              <Button
                onClick={() => setShowSectionSubmitModal(true)}
                className="w-full bg-[var(--brand)] hover:bg-[var(--brand-700)] text-white font-bold gap-1.5 shadow-sm"
              >
                <Send className="size-4" />
                Submit Section {currentSecIndex + 1}
              </Button>
            ) : (
              <Button
                onClick={() => setShowSubmitModal(true)}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1.5 shadow-sm"
              >
                <Send className="size-4" />
                Submit Test
              </Button>
            )}
          </div>
        </aside>
      </div>

      {/* 4. Exam Footer (Navy, 34px) */}
      <footer className="h-[34px] px-6 bg-[#0b1329] text-slate-400 text-xs flex items-center justify-between border-t border-slate-800 shrink-0">
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-3.5 text-emerald-400" />
          <span>Responses auto-saved locally on this device</span>
        </div>
        <div>
          Accidental reload or navigation is strictly guarded
        </div>
        <div className="text-[11px] text-slate-500">
          Practice simulation — not affiliated with SSC or JPSC
        </div>
      </footer>

      {/* MODAL 1: Section Submit Confirmation Modal (SSC sections 1-3) */}
      {showSectionSubmitModal && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4">
            <h3 className="font-display text-lg font-bold text-[var(--text)]">
              Submit {currentSection?.name}?
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed">
              After submitting, you cannot return to this section. The next section opens immediately with a fresh 15-minute countdown timer.
            </p>

            <div className="rounded-xl border border-[var(--border)] overflow-hidden">
              <table className="w-full text-left text-xs font-medium">
                <thead>
                  <tr className="bg-[var(--surface-2)] text-[var(--text-3)] font-semibold uppercase">
                    <th className="py-2.5 px-3">Section</th>
                    <th className="py-2.5 px-3 text-center text-emerald-600">Answered</th>
                    <th className="py-2.5 px-3 text-center text-rose-600">Not Answered</th>
                    <th className="py-2.5 px-3 text-center text-purple-600">Marked</th>
                    <th className="py-2.5 px-3 text-center text-slate-500">Not Visited</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-3 px-3 font-bold text-[var(--text)]">{currentSection?.name}</td>
                    <td className="py-3 px-3 text-center font-bold text-emerald-600">{currentSectionCounts.answered}</td>
                    <td className="py-3 px-3 text-center font-bold text-rose-600">{currentSectionCounts.notAnswered}</td>
                    <td className="py-3 px-3 text-center font-bold text-purple-600">{currentSectionCounts.marked + currentSectionCounts.answeredMarked}</td>
                    <td className="py-3 px-3 text-center font-bold text-slate-500">{currentSectionCounts.notVisited}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3">
              <Button variant="ghost" onClick={() => setShowSectionSubmitModal(false)}>
                Back to Test
              </Button>
              <Button
                disabled={isSubmitting}
                onClick={handleSectionSubmitConfirm}
                className="bg-[var(--brand)] text-white"
              >
                {isSubmitting ? 'Submitting Section…' : 'Yes, Submit Section'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Full Test Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4">
            <h3 className="font-display text-lg font-bold text-[var(--text)]">
              Submit Examination?
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed">
              Are you sure you want to finish this mock test? Once submitted, you cannot change your answers. Detailed scorecard and bilingual solutions will be presented immediately.
            </p>

            <div className="rounded-xl border border-[var(--border)] overflow-hidden">
              <table className="w-full text-left text-xs font-medium">
                <thead>
                  <tr className="bg-[var(--surface-2)] text-[var(--text-3)] font-semibold uppercase">
                    <th className="py-2.5 px-3">Section</th>
                    <th className="py-2.5 px-3 text-center text-emerald-600">Answered</th>
                    <th className="py-2.5 px-3 text-center text-rose-600">Not Answered</th>
                    <th className="py-2.5 px-3 text-center text-purple-600">Marked</th>
                    <th className="py-2.5 px-3 text-center text-slate-500">Not Visited</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {session.sections.map((sec) => {
                    const secQs = questions.filter((q) => q.sectionIndex === sec.sectionIndex);
                    const counts = countStatsForQuestions(secQs);

                    return (
                      <tr key={sec.sectionIndex}>
                        <td className="py-2.5 px-3 font-semibold text-[var(--text)]">{sec.name}</td>
                        <td className="py-2.5 px-3 text-center font-bold text-emerald-600">{counts.answered}</td>
                        <td className="py-2.5 px-3 text-center font-bold text-rose-600">{counts.notAnswered}</td>
                        <td className="py-2.5 px-3 text-center font-bold text-purple-600">{counts.marked + counts.answeredMarked}</td>
                        <td className="py-2.5 px-3 text-center font-bold text-slate-500">{counts.notVisited}</td>
                      </tr>
                    );
                  })}
                  <tr className="bg-[var(--surface-2)] font-bold">
                    <td className="py-2.5 px-3 text-[var(--text)]">Total Paper</td>
                    <td className="py-2.5 px-3 text-center text-emerald-600">{totalPaperCounts.answered}</td>
                    <td className="py-2.5 px-3 text-center text-rose-600">{totalPaperCounts.notAnswered}</td>
                    <td className="py-2.5 px-3 text-center text-purple-600">{totalPaperCounts.marked + totalPaperCounts.answeredMarked}</td>
                    <td className="py-2.5 px-3 text-center text-slate-500">{totalPaperCounts.notVisited}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3">
              <Button variant="ghost" onClick={() => setShowSubmitModal(false)}>
                Back to Test
              </Button>
              <Button
                disabled={isSubmitting}
                onClick={handleFinalSubmitConfirm}
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                {isSubmitting ? 'Submitting Exam…' : 'Yes, Submit Entire Test'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: Question Paper Modal (List of all questions in section) */}
      {showQuestionPaperModal && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-2xl max-h-[80vh] flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-[var(--border)] flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[var(--text)]">
                Question Paper — {currentSection?.name}
              </h3>
              <button onClick={() => setShowQuestionPaperModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="size-5" />
              </button>
            </div>

            <div className="grow overflow-y-auto p-4 space-y-3">
              {sectionQuestions.map((q) => {
                const globalIdx = questions.findIndex((item) => item._id === q._id);
                const isVisited = Boolean(visitedIds[q._id]);
                const st = getQuestionStatus(q._id, isVisited, answers[q._id]);

                return (
                  <div
                    key={q._id}
                    onClick={() => {
                      goToQuestion(globalIdx);
                      setShowQuestionPaperModal(false);
                    }}
                    className="cursor-pointer p-3 rounded-xl border border-[var(--border)] hover:bg-[var(--surface-2)] transition-colors flex items-start gap-3"
                  >
                    <PaletteButton number={globalIdx + 1} status={st} size="sm" />
                    <div className="grow min-w-0">
                      <div className="text-xs text-[var(--text)] line-clamp-2">
                        {q.questionText}
                      </div>
                      {q.questionText_hi && (
                        <div className="text-[11px] text-[var(--text-3)] line-clamp-1 font-hindi mt-0.5">
                          {q.questionText_hi}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-3 border-t border-[var(--border)] flex justify-end">
              <Button size="sm" variant="outline" onClick={() => setShowQuestionPaperModal(false)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: Keyboard Shortcuts Modal */}
      {showShortcutsModal && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[var(--text)]">
                Keyboard Shortcuts
              </h3>
              <button onClick={() => setShowShortcutsModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs text-[var(--text-2)]">
              <div className="flex items-center justify-between p-2 rounded-lg bg-[var(--surface-2)]">
                <span>Select option</span>
                <span className="font-mono font-bold text-[var(--text)]">1–4 or A–D</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-[var(--surface-2)]">
                <span>Save & Next</span>
                <span className="font-mono font-bold text-[var(--text)]">Enter</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-[var(--surface-2)]">
                <span>Mark for Review & Next</span>
                <span className="font-mono font-bold text-[var(--text)]">M</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-[var(--surface-2)]">
                <span>Clear Response</span>
                <span className="font-mono font-bold text-[var(--text)]">C</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-[var(--surface-2)]">
                <span>Previous / Next Question</span>
                <span className="font-mono font-bold text-[var(--text)]">← / →</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-[var(--surface-2)]">
                <span>Toggle Fullscreen</span>
                <span className="font-mono font-bold text-[var(--text)]">F</span>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <Button size="sm" onClick={() => setShowShortcutsModal(false)}>
                Got it
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: Leave Confirmation Modal */}
      {showLeaveModal && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4">
            <h3 className="font-display text-lg font-bold text-[var(--text)]">
              Leave Examination?
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed">
              Your saved answers are preserved on this device and the timer will continue running in the background. You can resume this attempt from the Mock Tests catalog.
            </p>
            <div className="flex items-center justify-end gap-3 pt-3">
              <Button variant="outline" onClick={() => setShowLeaveModal(false)}>
                Stay in Test
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  window.location.href = '/mock';
                }}
              >
                Leave Test
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 6: Report Question Modal */}
      {reportModalQ && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4">
            <h3 className="font-display text-base font-bold text-[var(--text)]">Report Question</h3>
            <p className="text-xs text-[var(--text-2)]">
              Question ID: <code className="px-1.5 py-0.5 rounded bg-[var(--surface-2)] font-mono">{reportModalQ._id}</code>
            </p>
            <p className="text-xs text-[var(--text-3)] leading-relaxed">
              Notice an inaccuracy, typo, or math rendering error? You can copy the question reference to your clipboard.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <Button variant="ghost" size="sm" onClick={() => setReportModalQ(null)}>
                Close
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  navigator.clipboard.writeText(`Question ID: ${reportModalQ._id}\nText: ${reportModalQ.questionText}`);
                  toast.success('Question reference copied to clipboard!');
                  setReportModalQ(null);
                }}
              >
                Copy Reference
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM SHEET PALETTE */}
      {showMobilePalette && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/60 lg:hidden">
          <div className="rounded-t-3xl bg-[var(--surface)] p-6 space-y-4 max-h-[70vh] flex flex-col shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[var(--text)]">Question Palette</h3>
              <button onClick={() => setShowMobilePalette(false)} className="text-slate-400">
                <X className="size-5" />
              </button>
            </div>

            <div className="grow overflow-y-auto grid grid-cols-5 gap-3 p-1">
              {sectionQuestions.map((q) => {
                const globalIdx = questions.findIndex((item) => item._id === q._id);
                const isVisited = Boolean(visitedIds[q._id]);
                const st = getQuestionStatus(q._id, isVisited, answers[q._id]);
                const isCur = globalIdx === currentQuestionIndex;

                return (
                  <PaletteButton
                    key={q._id}
                    number={globalIdx + 1}
                    status={st}
                    isCurrent={isCur}
                    onClick={() => {
                      goToQuestion(globalIdx);
                      setShowMobilePalette(false);
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
