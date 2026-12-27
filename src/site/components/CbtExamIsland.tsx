import * as React from 'react';
import { routes } from '../lib/routes';
import { SiteProviders } from '../providers/SiteProviders';
import { useExam } from '../../mobile/context/ExamContext';
import { useLanguage } from '../../mobile/context/LanguageContext';
import { mockTestApi } from '../../mobile/services/api/mockTestApi';
import { getStartResponse } from '../../engine/mock';
import { getMockSessions } from '../../engine/storage';
import { isDemoSession, isFullMockSession, isSectionalSession } from '../../engine/blueprintVariants';
import { getTopicBySlug } from '../../engine/data';
import { useSitePrefs } from '../providers/PrefsProvider';
import { getPaperConfig } from '../lib/paperConfig';

/** Dev-only: shorten every SSC section to N seconds (`localStorage.debug_mock_section_sec`), ported from phase 1. */
function getDebugSectionMs(): number {
  if (!import.meta.env.DEV || typeof window === 'undefined') return 0;
  try {
    const raw = Number(window.localStorage.getItem('debug_mock_section_sec') || '0');
    return Number.isFinite(raw) && raw > 0 ? raw * 1000 : 0;
  } catch {
    return 0;
  }
}

/** 0.5 → "0.50", 2 → "2.00", 0.25 → "0.25" */
function fmtMarks(n: number): string {
  return Number(n || 0).toFixed(2);
}
import { PaletteButton } from './PaletteButton';
import { PyqSourceBadge } from './PyqSourceBadge';
import { LogoMark } from './LogoMark';
import { getQuestionStatus } from './examStatus';
import { RichText } from './RichText';
import { PassageBox } from './PassageBox';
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

  // Mock number (completed attempts of this paper + 1, or fixed set number), multi-tab lock, JPSC palette filter
  const [mockNumber, setMockNumber] = React.useState(1);
  const [fixedSetNumber, setFixedSetNumber] = React.useState<number | undefined>(undefined);
  const [testKind, setTestKind] = React.useState<'full' | 'sectional' | 'demo'>('full');
  const mockLabel =
    testKind === 'demo'
      ? 'Demo'
      : testKind === 'sectional'
        ? fixedSetNumber !== undefined
          ? `Sectional Test ${fixedSetNumber}`
          : 'Sectional test'
        : fixedSetNumber !== undefined
          ? `Mock ${fixedSetNumber}`
          : `Mock #${mockNumber}`;
  const [readOnly, setReadOnly] = React.useState(false);
  const [paletteFilter, setPaletteFilter] = React.useState<'subject' | 'all'>('subject');
  const [timerAnnouncement, setTimerAnnouncement] = React.useState('');
  const { prefs } = useSitePrefs();
  const paletteRef = React.useRef<HTMLDivElement | null>(null);
  const sectionTabsRef = React.useRef<HTMLDivElement | null>(null);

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
          window.location.replace(routes.app.mockResult(sessionId));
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

        // Restore cursor (only if it points into the section that is open now)
        const allQs = res.startData.questions;
        const curSec = res.session.currentSectionIndex ?? 0;
        const inOpenPart = (idx: number) =>
          res.session.isContinuous || allQs[idx]?.sectionIndex === curSec;
        let cursorIdx = Math.max(
          0,
          res.session.isContinuous ? 0 : allQs.findIndex((q) => q.sectionIndex === curSec)
        );
        try {
          const savedCursor = localStorage.getItem(`mock:cursor:${sessionId}`);
          if (savedCursor) {
            const parsed = parseInt(savedCursor, 10);
            if (!isNaN(parsed) && parsed >= 0 && parsed < allQs.length && inOpenPart(parsed)) {
              cursorIdx = parsed;
            }
          }
        } catch {}

        // The question on screen is always visited
        const shownId = allQs[cursorIdx]?._id;
        if (shownId) visited[shownId] = true;
        setVisitedIds(visited);
        try {
          localStorage.setItem(`mock:visited:${sessionId}`, JSON.stringify(visited));
        } catch {}

        setFixedSetNumber(res.session.setNumber);
        // Mock number = completed attempts of this paper + 1
        try {
          const all = await getMockSessions();
          const done = Object.values(all).filter(
            (s) =>
              s.examSlug === res.session.examSlug &&
              s.paperSlug === res.session.paperSlug &&
              s.status === 'COMPLETED' &&
              isFullMockSession(s)
          ).length;
          setMockNumber(done + 1);
          setTestKind(isDemoSession(res.session) ? 'demo' : isSectionalSession(res.session) ? 'sectional' : 'full');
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
      if (guardActiveRef.current) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);

    // Popstate back-button guard: push one state on mount, re-push when the user stays
    window.history.pushState({ cbtGuard: true }, '', window.location.href);
    const handlePopState = () => {
      if (!guardActiveRef.current) return;
      window.history.pushState({ cbtGuard: true }, '', window.location.href);
      setShowLeaveModal(true);
    };
    window.addEventListener('popstate', handlePopState);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Guards are active only while the session is in progress (turned off on submit / leave)
  const guardActiveRef = React.useRef(false);
  React.useEffect(() => {
    guardActiveRef.current = session?.status === 'IN_PROGRESS';
  }, [session]);

  // Multiple tabs (W4 §11): the tab that opens (or clicks "Use here") last owns the session
  React.useEffect(() => {
    if (!sessionId || typeof BroadcastChannel === 'undefined') return;
    const tabId = Math.random().toString(36).slice(2);
    const ch = new BroadcastChannel(`cbt:${sessionId}`);
    ch.onmessage = (ev) => {
      if (ev.data?.type === 'claim' && ev.data.tabId !== tabId) setReadOnly(true);
    };
    ch.postMessage({ type: 'claim', tabId });
    claimRef.current = () => {
      ch.postMessage({ type: 'claim', tabId });
      setReadOnly(false);
      // Another tab may have saved answers meanwhile: reload to pick them up
      guardActiveRef.current = false;
      window.location.reload();
    };
    return () => ch.close();
  }, [sessionId]);
  const claimRef = React.useRef<() => void>(() => {});

  /** Navigate away without triggering the leave guard. */
  const leaveTo = (url: string, replace = false) => {
    guardActiveRef.current = false;
    if (replace) window.location.replace(url);
    else window.location.href = url;
  };

  const questions = startData?.questions || [];
  const currentQ = questions[currentQuestionIndex];
  const currentSecIndex = session?.currentSectionIndex ?? 0;
  const currentSection = session?.sections[currentSecIndex];
  const isContinuous = session?.isContinuous ?? false;

  // Phones show about one section tab at a time: bring the open one into view
  const openTab = isContinuous ? currentQ?.sectionIndex : currentSecIndex;
  React.useEffect(() => {
    const box = sectionTabsRef.current;
    const tab = box?.children[openTab ?? 0] as HTMLElement | undefined;
    if (box && tab) box.scrollLeft = tab.offsetLeft - box.offsetLeft;
  }, [openTab, loading]);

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
    let expiresMs = expiresAtStr ? new Date(expiresAtStr).getTime() : nowMs + 60000;
    const debugMs = isContinuous ? 0 : getDebugSectionMs();
    if (debugMs && currentSection.startedAt) {
      expiresMs = Math.min(expiresMs, new Date(currentSection.startedAt).getTime() + debugMs);
    }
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

  // Timer warnings at 5:00 and 1:00 (toast if the pref is on; aria-live only at thresholds)
  const warnedRef = React.useRef<Record<string, boolean>>({});
  React.useEffect(() => {
    if (loading || !session || session.status !== 'IN_PROGRESS') return;
    const scope = isContinuous ? 'paper' : `sec${currentSecIndex}`;
    const where = isContinuous ? 'the test' : 'this section';
    for (const [limit, label] of [
      [300, '5 minutes'],
      [60, '1 minute'],
    ] as const) {
      const key = `${scope}:${limit}`;
      // Only fire when crossing the threshold (not when resuming far below it)
      if (remainingSeconds > 0 && remainingSeconds <= limit && remainingSeconds > limit - 15 && !warnedRef.current[key]) {
        warnedRef.current[key] = true;
        const msg = `${label} left in ${where}`;
        setTimerAnnouncement(msg);
        if (prefs.examTimerWarnings) toast.warning(msg);
      }
    }
  }, [remainingSeconds, loading, session, isContinuous, currentSecIndex, prefs.examTimerWarnings]);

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
        leaveTo(routes.app.mockResult(session.sessionId), true);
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
    if (readOnly) return;
    setDraftOption(choice);

    if (saveMode === 'auto' && currentQ) {
      // Auto-save immediately
      const isMarked = answers[currentQ._id]?.isMarkedForReview ?? false;
      saveAnswerInternal(currentQ._id, choice, isMarked);
    }
  };

  /** Writes an answer to the engine. Returns false (and keeps the draft) if the write fails. */
  const saveAnswerInternal = async (
    qId: string,
    choice: string | null,
    isMarked: boolean
  ): Promise<boolean> => {
    if (readOnly) return false;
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
      return true;
    } catch (err: any) {
      toast.error('Could not save — try again');
      return false;
    }
  };

  // Actions (W4 §8)
  const handleSaveAndNext = async () => {
    if (!currentQ || readOnly) return;
    const saved = answers[currentQ._id];
    if (saveMode === 'strict') {
      if (draftOption !== null) {
        if (!(await saveAnswerInternal(currentQ._id, draftOption, false))) return;
      } else if (saved?.selectedAnswer != null || saved?.isMarkedForReview) {
        // No selection now: record "not answered" and drop the review flag
        if (!(await saveAnswerInternal(currentQ._id, saved?.selectedAnswer ?? null, false))) return;
      }
      // Nothing selected and nothing saved → no write; the question becomes "not answered"
    }
    // Auto-save mode: the answer is already saved on click, Save & Next only moves
    moveToNextInSection();
  };

  const handleMarkForReviewAndNext = async () => {
    if (!currentQ || readOnly) return;
    const finalAnswer = draftOption ?? answers[currentQ._id]?.selectedAnswer ?? null;
    if (!(await saveAnswerInternal(currentQ._id, finalAnswer, true))) return;
    moveToNextInSection();
  };

  const handleClearResponse = async () => {
    if (!currentQ || readOnly) return;
    setDraftOption(null);
    const saved = answers[currentQ._id];
    if (saved?.selectedAnswer != null) {
      await saveAnswerInternal(currentQ._id, null, saved.isMarkedForReview ?? false);
    }
  };

  /** Question indexes the user may move through: the open section (SSC) or the whole paper (JPSC). */
  const navigableIndices = () =>
    questions
      .map((q, idx) => ({ q, idx }))
      .filter((item) => isContinuous || item.q.sectionIndex === currentSecIndex)
      .map((item) => item.idx);

  const moveToNextInSection = () => {
    const list = navigableIndices();
    if (list.length === 0) return;
    const pos = list.indexOf(currentQuestionIndex);
    // After the last question, wrap to the first (SSC: of the same section; JPSC: Q1)
    goToQuestion(pos !== -1 && pos < list.length - 1 ? list[pos + 1] : list[0]);
  };

  const moveToPrevInSection = () => {
    const list = navigableIndices();
    if (list.length === 0) return;
    const pos = list.indexOf(currentQuestionIndex);
    goToQuestion(pos > 0 ? list[pos - 1] : list[list.length - 1]);
  };

  const focusPalette = () => {
    const el = paletteRef.current?.querySelector<HTMLButtonElement>('button[data-current="true"]') ||
      paletteRef.current?.querySelector<HTMLButtonElement>('button');
    el?.focus();
  };

  // Keyboard Shortcuts (W4 §9). Options use 1–4 only, so C stays "Clear Response".
  const anyDialogOpen =
    showSubmitModal ||
    showSectionSubmitModal ||
    showInstructionsModal ||
    showShortcutsModal ||
    showQuestionPaperModal ||
    showLeaveModal ||
    showTimeOverModal ||
    showMobilePalette ||
    reportModalQ !== null ||
    readOnly;

  const keyHandlerRef = React.useRef<(e: KeyboardEvent) => void>(() => {});
  keyHandlerRef.current = (e: KeyboardEvent) => {
    if (anyDialogOpen) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return;

    const inPalette = Boolean(target && paletteRef.current?.contains(target));
    const key = e.key.toUpperCase();

    if (inPalette && e.key.startsWith('Arrow')) {
      // Arrow keys move between palette buttons (5 columns)
      const btns = Array.from(paletteRef.current!.querySelectorAll<HTMLButtonElement>('button'));
      const i = btns.indexOf(target as HTMLButtonElement);
      const step = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' ? -5 : 5;
      const next = btns[Math.min(btns.length - 1, Math.max(0, i + step))];
      if (next) {
        e.preventDefault();
        next.focus();
      }
      return;
    }
    if (inPalette && e.key === 'Enter') return; // native button click opens the question

    if (key >= '1' && key <= '4' && key.length === 1) {
      e.preventDefault();
      handleSelectOption(['A', 'B', 'C', 'D'][Number(key) - 1]);
    } else if (e.key === 'Enter') {
      if (target && target.tagName === 'BUTTON') return; // let focused buttons work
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
    } else if (key === 'P') {
      e.preventDefault();
      focusPalette();
    } else if (e.key === '?') {
      e.preventDefault();
      setShowShortcutsModal(true);
    }
  };

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => keyHandlerRef.current(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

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

      leaveTo(routes.app.mockResult(session.sessionId), true);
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
          <p className="text-sm text-slate-500">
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

  const totalPaperCounts = countStatsForQuestions(questions);
  // Legend counts: current section (SSC) or the whole paper (JPSC)
  const currentSectionCounts = isContinuous ? totalPaperCounts : countStatsForQuestions(sectionQuestions);
  // JPSC: the subject of the question on screen is the active tab
  const activeTabIndex = isContinuous ? currentQ.sectionIndex : currentSecIndex;
  const activeTab = session.sections.find((s) => s.sectionIndex === activeTabIndex) || currentSection;
  const subjectQuestions = isContinuous
    ? questions.filter((q) => q.sectionIndex === activeTabIndex)
    : sectionQuestions;
  const paletteQuestions = isContinuous && paletteFilter === 'all' ? questions : subjectQuestions;
  const topicName = currentQ.topicId ? getTopicBySlug(currentQ.topicId)?.name : undefined;

  const formatTimer = (secs: number) => {
    if (isContinuous) {
      // JPSC: h:mm:ss
      const h = Math.floor(secs / 3600);
      const mm = Math.floor((secs % 3600) / 60);
      return `${h}:${String(mm).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
    }
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const isStrictUnsaved =
    saveMode === 'strict' &&
    draftOption !== null &&
    draftOption !== (answers[currentQ._id]?.selectedAnswer ?? null);

  const paperConfig = getPaperConfig(session.examSlug, session.paperSlug);
  const scoringConfig = session.scoringConfig || {
    correctMarks: 2,
    wrongMarks: 0.5,
    unansweredMarks: 0,
  };

  return (
    <div className={`h-dvh overflow-hidden flex flex-col select-none ${themeDark ? 'dark bg-slate-950 text-slate-100' : 'bg-[#f3f5f9] text-slate-900'}`}>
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
      <header className="h-[60px] px-3 sm:px-6 bg-[#0b1329] text-white flex items-center justify-between shrink-0 shadow-md gap-2 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <LogoMark size={34} />
          <div className="min-w-0">
            <div className="font-display text-sm font-bold tracking-tight text-white line-clamp-1">
              {session.examTitle || 'SSC CGL Tier-I Simulation'}
            </div>
            <div className="text-xs text-slate-400 truncate">
              Computer Based Test · {mockLabel}
            </div>
          </div>
        </div>

        {/* Negative marking pill */}
        <div className="hidden md:flex items-center shrink-0">
          {scoringConfig.wrongMarks > 0 ? (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30">
              −{fmtMarks(scoringConfig.wrongMarks)} negative marking
            </span>
          ) : (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              No negative marking
            </span>
          )}
        </div>

        {/* Timer Box */}
        <div
          className={`flex items-center gap-3 px-2.5 sm:px-3.5 py-1.5 rounded-xl border transition-colors shrink-0 ${
            isCritical
              ? 'bg-rose-950/80 border-rose-600 text-rose-200 animate-pulse'
              : isWarning
              ? 'bg-amber-950/80 border-amber-500 text-amber-200'
              : 'bg-slate-900 border-slate-700 text-slate-100'
          }`}
        >
          <div className="hidden sm:block text-right">
            <div className="text-xs uppercase font-bold tracking-wider text-slate-400">
              {isContinuous ? 'Time left' : `Section ${currentSecIndex + 1} time left`}
            </div>
            <div className="text-xs text-slate-400 font-mono">
              Total: {totalElapsedStr} / {session.totalDurationMinutes || (isContinuous ? 120 : 60)}:00
            </div>
          </div>
          <div className="font-mono text-xl sm:text-2xl font-black tabular-nums tracking-tight">
            {formatTimer(remainingSeconds)}
          </div>
          <span className="sr-only" aria-live="polite">{timerAnnouncement}</span>
        </div>

        {/* Right utility buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleFullscreen}
            className="hidden sm:grid size-8 place-items-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            title="Toggle Fullscreen (F)"
          >
            {isFullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
          </button>
          <button
            type="button"
            onClick={() => setExamTheme(themeDark ? 'light' : 'dark')}
            className="grid size-8 place-items-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            title="Toggle Exam Theme"
          >
            {themeDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button
            type="button"
            onClick={() => setShowShortcutsModal(true)}
            className="hidden sm:grid size-8 place-items-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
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
      <nav className="h-[46px] px-3 sm:px-6 bg-white dark:bg-slate-900 border-b border-[var(--border)] flex items-center justify-between shrink-0 gap-3 sm:gap-4">
        <div ref={sectionTabsRef} className="flex items-center gap-2 min-w-0 overflow-x-auto">
          {session.sections.map((sec, idx) => {
            const isCurrent = sec.sectionIndex === activeTabIndex;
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
                title={isFuture || isSubmitted ? 'This section is locked' : undefined}
              >
                {isSubmitted && <Lock className="size-3.5 text-slate-400" />}
                {isCurrent && <CircleDot className="size-3.5" />}
                {isFuture && <Lock className="size-3.5 text-slate-400" />}
                <span>{sec.name}</span>
                {isSubmitted && <span className="text-xs font-normal opacity-80">(Submitted)</span>}
                {isCurrent && (
                  <span className="text-xs px-1.5 py-0.5 rounded-full bg-white/20 font-mono">
                    Q{questions.findIndex((q) => q.sectionIndex === sec.sectionIndex) + 1}–{questions.findIndex((q) => q.sectionIndex === sec.sectionIndex) + questions.filter((q) => q.sectionIndex === sec.sectionIndex).length}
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
              <span className="sm:hidden" aria-hidden="true">EN</span>
              <span className="sr-only sm:not-sr-only">English</span>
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
      <div className="grow grid grid-cols-1 grid-rows-[minmax(0,1fr)] lg:grid-cols-12 min-h-0">
        {/* Left Column (8 or 9 cols): Question & Actions Pane */}
        <section className="lg:col-span-8 xl:col-span-9 flex flex-col justify-between min-h-0 bg-white dark:bg-slate-900 border-r border-[var(--border)] overflow-hidden">
          {/* Question Meta Bar */}
          <div className="h-12 px-4 sm:px-6 border-b border-[var(--border)] bg-[var(--surface-2)]/40 flex items-center justify-between text-xs font-semibold text-[var(--text-2)] shrink-0 gap-2">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="font-mono text-sm font-bold text-[var(--brand)] whitespace-nowrap">
                Question {currentQuestionIndex + 1}
              </span>
              <span className="hidden sm:inline whitespace-nowrap text-[var(--text-3)]">
                · {subjectQuestions.findIndex((q) => q._id === currentQ._id) + 1} of {subjectQuestions.length} in {isContinuous ? 'subject' : 'section'}
              </span>
              {topicName && (
                <span className="hidden md:inline max-w-[260px] truncate text-[var(--text-2)]" title={topicName}>
                  {topicName}
                </span>
              )}
              <Badge variant="neutral" className="text-xs">
                {currentQ.difficulty}
              </Badge>
            </div>

            <div className="flex items-center gap-2">
              <PyqSourceBadge
                pyqExam={currentQ.pyqExam}
                pyqPaper={currentQ.pyqPaper}
                pyqYear={currentQ.pyqYear}
                pyqVerified={currentQ.pyqVerified}
              />
              <Badge variant="success" className="text-xs font-mono">
                +{fmtMarks(scoringConfig.correctMarks)}
              </Badge>
              {scoringConfig.wrongMarks > 0 && (
                <Badge variant="danger" className="text-xs font-mono">
                  −{fmtMarks(scoringConfig.wrongMarks)}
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
          <div key={currentQ._id} className="grow overflow-y-auto p-4 sm:p-10 space-y-5 sm:space-y-6 max-w-4xl">
            <PassageBox passageText={currentQ.passageText} />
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
                      {(isBoth ? optTextHi && optTextHi !== optTextEn : isHindi && optTextHi) && (
                        <div className="text-xs text-[var(--text-2)] font-hindi">
                          <RichText text={optTextHi} />
                        </div>
                      )}
                    </div>

                    <span className="shrink-0 text-xs px-1.5 py-0.5 rounded bg-[var(--surface-2)] text-[var(--text-3)] font-mono">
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
                <span>Selection not recorded yet — click <b>Save & Next</b> or press <kbd className="px-1 py-0.5 rounded bg-white dark:bg-slate-800 border text-xs font-mono">Enter</kbd> to save.</span>
              </div>
            )}
          </div>

          {/* Action Bar (Fixed bottom of Question Pane) */}
          <div className="h-16 px-3 sm:px-6 bg-[var(--surface)] border-t border-[var(--border)] flex items-center justify-between shrink-0 gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Button
                variant="outline"
                onClick={handleMarkForReviewAndNext}
                className="text-xs text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800 hover:bg-purple-50 gap-1.5"
              >
                <BookmarkCheck className="size-4" />
                <span className="sr-only md:not-sr-only">Mark for Review & Next</span>
                <span className="text-xs text-slate-400 font-mono hidden lg:inline">M</span>
              </Button>

              <Button
                variant="outline"
                onClick={handleClearResponse}
                className="text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-100 gap-1.5"
              >
                <Eraser className="size-4" />
                <span className="sr-only md:not-sr-only">Clear Response</span>
                <span className="text-xs text-slate-400 font-mono hidden lg:inline">C</span>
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
                <span className="sr-only sm:not-sr-only">Palette</span> {currentSectionCounts.answered}/{sectionQuestions.length}
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                onClick={moveToPrevInSection}
                className="text-xs gap-1"
              >
                <ChevronLeft className="size-4" />
                <span className="sr-only md:not-sr-only">Previous</span>
              </Button>

              <Button
                onClick={handleSaveAndNext}
                className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1.5 shadow-sm"
              >
                <span>Save & Next</span>
                <ChevronRight className="size-4" />
                <span className="text-xs text-emerald-200 font-mono hidden lg:inline">Enter</span>
              </Button>
            </div>
          </div>
        </section>

        {/* Right Column (3 or 4 cols): Side Panel (Candidate, Legend, Palette, Action buttons) */}
        <aside className="hidden lg:flex lg:col-span-4 xl:col-span-3 flex-col justify-between min-h-0 bg-[#f8fafc] dark:bg-slate-950 border-l border-[var(--border)] overflow-hidden">
          {/* Candidate Profile */}
          <div className="p-4 border-b border-[var(--border)] bg-[var(--surface)] flex items-center gap-3">
            <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <UserRound className="size-6" />
            </div>
            <div className="grow min-w-0">
              <div className="text-xs font-semibold text-[var(--text-3)] uppercase tracking-wider">Candidate</div>
              <div className="font-display text-sm font-bold text-[var(--text)] truncate">Aspirant</div>
              <div className="text-xs text-[var(--text-3)] truncate">
                Local profile · {mockLabel}
              </div>
            </div>
          </div>

          {/* Status Legend */}
          <div className="p-4 border-b border-[var(--border)] bg-[var(--surface-2)]/50 space-y-2 text-xs">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-3)]">
              {isContinuous ? 'Paper Status' : 'Section Status'}
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-[var(--text-2)]">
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
            <div className="flex items-center justify-between gap-2 text-xs font-bold text-[var(--text)]">
              <span className="truncate">
                {isContinuous && paletteFilter === 'all' ? 'All questions' : activeTab?.name || 'Question Palette'}
              </span>
              <span className="shrink-0 text-[var(--text-3)] font-normal">
                {isContinuous
                  ? `${paletteQuestions.length} questions`
                  : `Section ${currentSecIndex + 1} of ${session.sections.length}`}
              </span>
            </div>

            {isContinuous && (
              <div className="flex rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-0.5 text-xs font-semibold">
                {(['subject', 'all'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setPaletteFilter(f)}
                    className={`flex-1 rounded-md px-2 py-1 transition-colors ${
                      paletteFilter === f ? 'bg-[var(--surface)] text-[var(--text)] shadow-xs' : 'text-[var(--text-3)]'
                    }`}
                  >
                    {f === 'subject' ? 'This subject' : 'All questions'}
                  </button>
                ))}
              </div>
            )}

            <div ref={paletteRef} className="grid grid-cols-5 gap-2.5 pt-1" aria-label="Question palette (press P to focus)">
              {paletteQuestions.map((q) => {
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
      <footer className="h-[34px] px-3 sm:px-6 bg-[#0b1329] text-slate-400 text-xs flex items-center justify-between border-t border-slate-800 shrink-0">
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-3.5 text-emerald-400" />
          <span>Responses auto-saved locally on this device</span>
        </div>
        <div className="hidden lg:block">
          Accidental reload or navigation is strictly guarded
        </div>
        <div className="hidden md:block text-xs text-slate-500">
          Practice simulation — not affiliated with SSC or JPSC
        </div>
      </footer>

      {/* MODAL 1: Section Submit Confirmation Modal (SSC sections 1-3) */}
      {showSectionSubmitModal && (
        <div className="fixed inset-0 z-50 grid grid-cols-[minmax(0,1fr)] place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6 max-h-[calc(100dvh-2rem)] overflow-y-auto shadow-2xl space-y-4">
            <h3 className="font-display text-lg font-bold text-[var(--text)]">
              Submit {currentSection?.name}?
            </h3>
            <p className="text-sm sm:text-sm text-[var(--text-2)] leading-relaxed">
              After submitting, you cannot return to this section. The next section opens immediately with a fresh 15-minute countdown timer.
            </p>

            <div className="rounded-xl border border-[var(--border)] overflow-hidden">
              <table className="w-full text-left text-[11px] sm:text-xs font-medium">
                <thead>
                  <tr className="bg-[var(--surface-2)] text-[var(--text-3)] font-semibold uppercase max-sm:normal-case text-[10px] sm:text-xs">
                    <th className="py-2.5 px-1 sm:px-3">Section</th>
                    <th className="py-2.5 px-1 sm:px-3 text-center text-emerald-600">Answered</th>
                    <th className="py-2.5 px-1 sm:px-3 text-center text-rose-600">Not Answered</th>
                    <th className="py-2.5 px-1 sm:px-3 text-center text-purple-600">Marked</th>
                    <th className="py-2.5 px-1 sm:px-3 text-center text-slate-500">Not Visited</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-3 px-1 sm:px-3 font-bold text-[var(--text)]">{currentSection?.name}</td>
                    <td className="py-3 px-1 sm:px-3 text-center font-bold text-emerald-600">{currentSectionCounts.answered}</td>
                    <td className="py-3 px-1 sm:px-3 text-center font-bold text-rose-600">{currentSectionCounts.notAnswered}</td>
                    <td className="py-3 px-1 sm:px-3 text-center font-bold text-purple-600">{currentSectionCounts.marked + currentSectionCounts.answeredMarked}</td>
                    <td className="py-3 px-1 sm:px-3 text-center font-bold text-slate-500">{currentSectionCounts.notVisited}</td>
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
        <div className="fixed inset-0 z-50 grid grid-cols-[minmax(0,1fr)] place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6 max-h-[calc(100dvh-2rem)] overflow-y-auto shadow-2xl space-y-4">
            <h3 className="font-display text-lg font-bold text-[var(--text)]">
              Submit Examination?
            </h3>
            <p className="text-sm sm:text-sm text-[var(--text-2)] leading-relaxed">
              Are you sure you want to finish this mock test? Once submitted, you cannot change your answers. Detailed scorecard and bilingual solutions will be presented immediately.
            </p>

            <div className="rounded-xl border border-[var(--border)] overflow-hidden">
              <table className="w-full text-left text-[11px] sm:text-xs font-medium">
                <thead>
                  <tr className="bg-[var(--surface-2)] text-[var(--text-3)] font-semibold uppercase max-sm:normal-case text-[10px] sm:text-xs">
                    <th className="py-2.5 px-1 sm:px-3">Section</th>
                    <th className="py-2.5 px-1 sm:px-3 text-center text-emerald-600">Answered</th>
                    <th className="py-2.5 px-1 sm:px-3 text-center text-rose-600">Not Answered</th>
                    <th className="py-2.5 px-1 sm:px-3 text-center text-purple-600">Marked</th>
                    <th className="py-2.5 px-1 sm:px-3 text-center text-slate-500">Not Visited</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {session.sections.map((sec) => {
                    const secQs = questions.filter((q) => q.sectionIndex === sec.sectionIndex);
                    const counts = countStatsForQuestions(secQs);

                    return (
                      <tr key={sec.sectionIndex}>
                        <td className="py-2.5 px-1 sm:px-3 font-semibold text-[var(--text)]">{sec.name}</td>
                        <td className="py-2.5 px-1 sm:px-3 text-center font-bold text-emerald-600">{counts.answered}</td>
                        <td className="py-2.5 px-1 sm:px-3 text-center font-bold text-rose-600">{counts.notAnswered}</td>
                        <td className="py-2.5 px-1 sm:px-3 text-center font-bold text-purple-600">{counts.marked + counts.answeredMarked}</td>
                        <td className="py-2.5 px-1 sm:px-3 text-center font-bold text-slate-500">{counts.notVisited}</td>
                      </tr>
                    );
                  })}
                  <tr className="bg-[var(--surface-2)] font-bold">
                    <td className="py-2.5 px-1 sm:px-3 text-[var(--text)]">Total Paper</td>
                    <td className="py-2.5 px-1 sm:px-3 text-center text-emerald-600">{totalPaperCounts.answered}</td>
                    <td className="py-2.5 px-1 sm:px-3 text-center text-rose-600">{totalPaperCounts.notAnswered}</td>
                    <td className="py-2.5 px-1 sm:px-3 text-center text-purple-600">{totalPaperCounts.marked + totalPaperCounts.answeredMarked}</td>
                    <td className="py-2.5 px-1 sm:px-3 text-center text-slate-500">{totalPaperCounts.notVisited}</td>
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
        <div className="fixed inset-0 z-50 grid grid-cols-[minmax(0,1fr)] place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-2xl max-h-[80vh] flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-[var(--border)] flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[var(--text)]">
                Question Paper — {activeTab?.name}
              </h3>
              <button onClick={() => setShowQuestionPaperModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="size-5" />
              </button>
            </div>

            <div className="grow overflow-y-auto p-4 space-y-3">
              {subjectQuestions.map((q) => {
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
                        <div className="text-xs text-[var(--text-3)] line-clamp-1 font-hindi mt-0.5">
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
        <div className="fixed inset-0 z-50 grid grid-cols-[minmax(0,1fr)] place-items-center bg-black/60 backdrop-blur-xs p-4">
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
                <span className="font-mono font-bold text-[var(--text)]">1–4</span>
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
              <div className="flex items-center justify-between p-2 rounded-lg bg-[var(--surface-2)]">
                <span>Focus palette (arrows move, Enter opens)</span>
                <span className="font-mono font-bold text-[var(--text)]">P</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-[var(--surface-2)]">
                <span>This help</span>
                <span className="font-mono font-bold text-[var(--text)]">?</span>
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
        <div className="fixed inset-0 z-50 grid grid-cols-[minmax(0,1fr)] place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4">
            <h3 className="font-display text-lg font-bold text-[var(--text)]">
              Leave Examination?
            </h3>
            <p className="text-sm sm:text-sm text-[var(--text-2)] leading-relaxed">
              Your saved answers are preserved on this device and the timer will continue running in the background. You can resume this attempt from the Mock Tests catalog.
            </p>
            <div className="flex items-center justify-end gap-3 pt-3">
              <Button variant="outline" onClick={() => setShowLeaveModal(false)}>
                Stay in Test
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  leaveTo(routes.app.mocks());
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
        <div className="fixed inset-0 z-50 grid grid-cols-[minmax(0,1fr)] place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4">
            <h3 className="font-display text-base font-bold text-[var(--text)]">Report Question</h3>
            <p className="text-sm text-[var(--text-2)]">
              Question ID: <code className="px-1.5 py-0.5 rounded bg-[var(--surface-2)] font-mono">{reportModalQ._id}</code>
            </p>
            <p className="text-sm text-[var(--text-3)] leading-relaxed">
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

      {/* MODAL 7: Instructions (Step 2 content, read-only) */}
      {showInstructionsModal && (
        <div className="fixed inset-0 z-50 grid grid-cols-[minmax(0,1fr)] place-items-center bg-black/60 backdrop-blur-xs p-4" role="dialog" aria-modal="true" aria-labelledby="cbt-instr-title">
          <div className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-[var(--border)] flex items-center justify-between">
              <h3 id="cbt-instr-title" className="font-display text-base font-bold text-[var(--text)]">
                Instructions — {paperConfig.title}
              </h3>
              <button onClick={() => setShowInstructionsModal(false)} className="text-slate-400 hover:text-slate-600" aria-label="Close">
                <X className="size-5" />
              </button>
            </div>
            <div className="grow overflow-y-auto p-5 space-y-5 text-sm text-[var(--text-2)]">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                {[
                  ['Questions', String(paperConfig.totalQuestions)],
                  ['Duration', paperConfig.durationText],
                  ['Correct', `+${fmtMarks(scoringConfig.correctMarks)}`],
                  ['Wrong', scoringConfig.wrongMarks > 0 ? `−${fmtMarks(scoringConfig.wrongMarks)}` : 'No negative'],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-2.5">
                    <div className="text-xs uppercase tracking-wider text-[var(--text-3)] font-semibold">{k}</div>
                    <div className="mt-0.5 text-sm font-bold text-[var(--text)]">{v}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-[var(--border)] overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-[var(--surface-2)] text-[var(--text-3)] uppercase">
                      <th className="py-2 px-3">{isContinuous ? 'Subject' : 'Section'}</th>
                      <th className="py-2 px-3 text-center">Qs</th>
                      <th className="py-2 px-3 text-center">Marks</th>
                      <th className="py-2 px-3 text-center">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {session.sections.map((s) => {
                      const n = questions.filter((q) => q.sectionIndex === s.sectionIndex).length;
                      return (
                        <tr key={s.sectionIndex}>
                          <td className="py-2 px-3 font-semibold text-[var(--text)]">{s.name}</td>
                          <td className="py-2 px-3 text-center">{n}</td>
                          <td className="py-2 px-3 text-center">{n * scoringConfig.correctMarks}</td>
                          <td className="py-2 px-3 text-center">{isContinuous ? 'Continuous' : `${s.durationMinutes} min`}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
                {paperConfig.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
                <li>
                  Answer saving mode for this attempt:{' '}
                  <b className="text-[var(--text)]">{saveMode === 'strict' ? 'Real exam (press Save & Next to record)' : 'Auto-save'}</b>.
                </li>
              </ul>
            </div>
            <div className="p-3 border-t border-[var(--border)] flex justify-end">
              <Button size="sm" onClick={() => setShowInstructionsModal(false)}>
                Back to test
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 8: Time over (non-dismissable) */}
      {showTimeOverModal && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-black/70 backdrop-blur-xs p-4" role="alertdialog" aria-modal="true">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4 text-center">
            <Clock className="size-10 mx-auto text-rose-600" />
            {!isContinuous && currentSecIndex < session.sections.length - 1 ? (
              <>
                <h3 className="font-display text-lg font-bold text-[var(--text)]">
                  Time is up for {currentSection?.name}
                </h3>
                <p className="text-sm text-[var(--text-2)]">
                  Moving to {session.sections[currentSecIndex + 1]?.name}…
                  {saveMode === 'strict' && ' Unsaved selections were not recorded.'}
                </p>
              </>
            ) : (
              <>
                <h3 className="font-display text-lg font-bold text-[var(--text)]">Time is up</h3>
                <p className="text-sm text-[var(--text-2)]">Submitting your test…</p>
              </>
            )}
            <div className="h-1.5 rounded-full bg-[var(--surface-3)] overflow-hidden">
              <div className="h-full w-1/2 rounded-full bg-[var(--brand)] animate-pulse" />
            </div>
          </div>
        </div>
      )}

      {/* Multiple tabs: this tab is read-only until "Use here" */}
      {readOnly && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/60 backdrop-blur-xs p-4" role="alertdialog" aria-modal="true">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4">
            <h3 className="font-display text-lg font-bold text-[var(--text)]">This test is open in another tab</h3>
            <p className="text-sm text-[var(--text-2)]">
              To keep your answers consistent, only one tab can run the test. This tab is read-only now.
            </p>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => leaveTo(routes.app.mocks())}>
                Back to Mock Tests
              </Button>
              <Button onClick={() => claimRef.current()}>Use here</Button>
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
              <button onClick={() => setShowMobilePalette(false)} aria-label="Close palette" className="text-slate-400">
                <X className="size-5" />
              </button>
            </div>

            <div className="grow overflow-y-auto grid grid-cols-5 gap-3 p-1">
              {paletteQuestions.map((q) => {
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

            {/* The side panel is hidden on phones, so its buttons are repeated here. */}
            <div className="shrink-0 space-y-2 border-t border-[var(--border)] pt-4">
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setShowMobilePalette(false);
                    setShowQuestionPaperModal(true);
                  }}
                  className="gap-1 text-xs"
                >
                  <FileText className="size-3.5" />
                  Question Paper
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setShowMobilePalette(false);
                    setShowInstructionsModal(true);
                  }}
                  className="gap-1 text-xs"
                >
                  <HelpCircle className="size-3.5" />
                  Instructions
                </Button>
              </div>
              <Button
                onClick={() => {
                  setShowMobilePalette(false);
                  if (!isContinuous && currentSecIndex < session.sections.length - 1) setShowSectionSubmitModal(true);
                  else setShowSubmitModal(true);
                }}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1.5 shadow-sm"
              >
                <Send className="size-4" />
                {!isContinuous && currentSecIndex < session.sections.length - 1
                  ? `Submit Section ${currentSecIndex + 1}`
                  : 'Submit Test'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
