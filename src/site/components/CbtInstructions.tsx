import * as React from 'react';
import { routes } from '../lib/routes';
import { getPaperConfig } from '../lib/paperConfig';
import { SiteProviders } from '../providers/SiteProviders';
import { useExam } from '../../mobile/context/ExamContext';
import { useLanguage } from '../../mobile/context/LanguageContext';
import { mockTestApi } from '../../mobile/services/api/mockTestApi';
import { getMockSessions, setMockSessions } from '../../engine/storage';
import { PaletteButton } from './PaletteButton';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LogoMark } from './LogoMark';
import type { MockSession } from '../../engine/types';
import { loadHierarchy } from '../../engine/data';
import { resolveMockBlueprint, type MockBlueprint } from '../../engine/mockBlueprints';
import { isDemoSession, isFullMockSession, isSectionalSession } from '../../engine/blueprintVariants';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  HelpCircle,
  Keyboard,
  Maximize2,
  Settings2,
  ShieldCheck,
  UserRound,
} from 'lucide-react';

export function CbtInstructions() {
  return (
    <SiteProviders>
      <CbtInstructionsInner />
    </SiteProviders>
  );
}

function CbtInstructionsInner() {
  const { activeExam, setActiveExam } = useExam();
  const { language, setLanguage } = useLanguage();

  const [step, setStep] = React.useState<1 | 2>(1);
  const [examSlug, setExamSlug] = React.useState<string>('ssc-cgl');
  const [paperSlug, setPaperSlug] = React.useState<string>('tier-1');
  const [saveMode, setSaveMode] = React.useState<'strict' | 'auto'>('strict');
  const [agreed, setAgreed] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const [existingSession, setExistingSession] = React.useState<MockSession | null>(null);
  const [completedAttemptsCount, setCompletedAttemptsCount] = React.useState(0);
  // Variant from the landing pages: ?section=<subjectSlug>, ?set=<n> (fixed set), or ?demo=true (CBT demo)
  const [section, setSection] = React.useState<string | null>(null);
  const [setNumber, setSetNumber] = React.useState<number | undefined>(undefined);
  const [demo, setDemo] = React.useState(false);
  const [variantBlueprint, setVariantBlueprint] = React.useState<MockBlueprint | null>(null);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const e = params.get('examSlug') || activeExam.slug || 'ssc-cgl';
    const p = params.get('paperSlug') || (e === 'jpsc' ? 'paper-1' : 'tier-1');
    const sec = params.get('section') || null;
    const rawSet = Number(params.get('set'));
    const parsedSet = Number.isInteger(rawSet) && rawSet >= 1 ? rawSet : undefined;
    const isDemo = params.get('demo') === 'true' || params.get('demo') === '1';
    setExamSlug(e);
    setPaperSlug(p);
    setSection(sec);
    setSetNumber(isDemo ? undefined : parsedSet);
    setDemo(isDemo);

    if (sec || isDemo) {
      loadHierarchy()
        .then((h) => setVariantBlueprint(resolveMockBlueprint(h, { examId: e, paperId: p, section: sec || undefined, demo: isDemo })))
        .catch((err) => setError(err?.message || 'This test is not available.'));
    } else {
      setVariantBlueprint(null);
    }

    // Same kind of attempt as the one being started (full / fixed set / sectional / demo)
    const sameKind = (s: MockSession) => {
      if (isDemo) return isDemoSession(s);
      if ((s.setNumber ?? undefined) !== (isDemo ? undefined : parsedSet)) return false;
      if (sec) return isSectionalSession(s) && s.sections?.[0]?.subjectSlug === sec;
      return isFullMockSession(s);
    };

    if (e !== activeExam.slug) {
      setActiveExam(e);
    }

    // Read stored pref for saving mode
    try {
      const pref = localStorage.getItem('pref:examAnswerMode');
      if (pref === 'auto') setSaveMode('auto');
    } catch {}

    // Check for unfinished session and completed count
    getMockSessions().then((sessions) => {
      const list = Object.values(sessions);
      const unfinished = list.find(
        (s) => s.status === 'IN_PROGRESS' && s.examSlug === e && s.paperSlug === p && sameKind(s)
      );
      setExistingSession(unfinished || null);

      const count = list.filter(
        (s) => s.status === 'COMPLETED' && s.examSlug === e && s.paperSlug === p && sameKind(s)
      ).length;
      setCompletedAttemptsCount(count);
    });
  }, [activeExam.slug]);

  const isSsc = examSlug === 'ssc-cgl' || paperSlug === 'tier-1';
  const isJpsc2 = paperSlug === 'paper-2';

  const basePaperConfig = getPaperConfig(examSlug, paperSlug);
  // Sectional / demo: counts, time and sections come from the variant blueprint the engine will use.
  const paperConfig = React.useMemo(() => {
    if (!variantBlueprint) {
      return setNumber !== undefined
        ? { ...basePaperConfig, title: `${basePaperConfig.title} — Mock ${setNumber}` }
        : basePaperConfig;
    }
    const bp = variantBlueprint;
    const totalQuestions = bp.sections.reduce((n, s) => n + s.quota, 0);
    const minutes = bp.totalDurationMinutes;
    const marks = bp.scoringConfig.correctMarks;
    return {
      ...basePaperConfig,
      title: !demo && setNumber !== undefined ? `${bp.examTitle} (Test ${setNumber})` : bp.examTitle,
      subtitle: demo
        ? 'A short 12-question demo of the real computer-based test screen. Not counted in your history or stats.'
        : `One subject, ${totalQuestions} questions, ${minutes} minutes — same interface and marking as the full mock.`,
      totalQuestions,
      durationText: bp.isContinuous ? `${minutes} min` : `${minutes} min (${bp.sections.length} sections × ${bp.sections[0]?.durationMinutes} min)`,
      sections: bp.sections.map((s) => ({
        name: s.name,
        qs: s.quota,
        marks: s.quota * marks,
        time: bp.isContinuous ? `${minutes} min` : `${s.durationMinutes} min`,
      })),
      rules: demo
        ? [
            'This demo has 3 questions in each section and 3 minutes per section, so you can try section switching.',
            'Use Save & Next, Mark for Review and the question palette exactly as in the real exam.',
            'Demo attempts are not saved to your mock history, numbering or performance stats.',
          ]
        : [
            `${totalQuestions} questions from one subject with a single ${minutes}-minute timer.`,
            'Marking is the same as the full mock. The test submits automatically when the timer ends.',
            'Sectional attempts appear in your attempts list but are not counted as full mocks.',
          ],
    };
  }, [variantBlueprint, basePaperConfig, demo]);

  const handleStart = async () => {
    if (!agreed) return;
    setLoading(true);
    setError(null);

    try {
      // Save user answer saving mode preference
      try {
        localStorage.setItem('pref:examAnswerMode', saveMode);
      } catch {}

      const startRes = await mockTestApi.startMockTest({
        examId: examSlug,
        paperId: paperSlug,
        testType: isSsc ? 'TIER_1' : paperSlug === 'paper-2' ? 'JPSC_PAPER_2' : 'JPSC_PAPER_1',
        ...(section ? { section } : {}),
        ...(demo ? { demo: true } : {}),
        ...(setNumber !== undefined ? { set: setNumber } : {}),
      });

      // Save mode for this attempt
      try {
        localStorage.setItem(`mock:mode:${startRes.sessionId}`, saveMode);
      } catch {}

      // Attempt fullscreen if browser allows
      try {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
      } catch {}

      window.location.replace(
        routes.app.mockTest({ session: startRes.sessionId, ...(setNumber !== undefined ? { set: setNumber } : {}) })
      );
    } catch (err: any) {
      setError(err?.message || 'Failed to start mock test. Please try again.');
      setLoading(false);
    }
  };

  const handleDiscardAndStartNew = async () => {
    if (!existingSession) return;
    const all = await getMockSessions();
    delete all[existingSession.sessionId];
    await setMockSessions(all);
    setExistingSession(null);
  };

  return (
    <div className="min-h-screen bg-[#f3f5f9] dark:bg-slate-950 flex flex-col text-[var(--text)]">
      {/* 1. Exam Mode Header */}
      <header className="h-16 px-6 bg-[#0b1329] text-white flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3">
          <LogoMark size={34} />
          <div>
            <div className="font-display text-sm font-bold tracking-tight text-white">
              {paperConfig.title}
            </div>
            <div className="text-xs text-slate-400">
              CBT Mock Test Simulator · Please review instructions carefully
            </div>
          </div>
        </div>

        {/* Stepper */}
        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => setStep(1)}
            className={`px-3 py-1 rounded-full font-medium transition-colors ${
              step === 1 ? 'bg-white text-slate-950 font-bold' : 'bg-white/10 text-slate-300 hover:bg-white/20'
            }`}
          >
            1 General
          </button>
          <ChevronRight className="size-3.5 text-slate-500" />
          <button
            onClick={() => setStep(2)}
            className={`px-3 py-1 rounded-full font-medium transition-colors ${
              step === 2 ? 'bg-white text-slate-950 font-bold' : 'bg-white/10 text-slate-300 hover:bg-white/20'
            }`}
          >
            2 Paper & Declaration
          </button>
        </div>
      </header>

      {/* Unfinished Session Alert Modal */}
      {existingSession && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl space-y-4">
            <h3 className="font-display text-lg font-bold text-[var(--text)]">Unfinished Attempt Detected</h3>
            <p className="text-sm text-[var(--text-2)] leading-relaxed">
              You have an active in-progress attempt for this paper (Section {existingSession.currentSectionIndex + 1}). Would you like to resume where you left off or discard it and start fresh?
            </p>
            <div className="flex items-center justify-end gap-3 pt-3">
              <Button variant="outline" onClick={handleDiscardAndStartNew}>
                Start New Attempt
              </Button>
              <Button onClick={() => (window.location.href = routes.app.mockTest({ session: existingSession.sessionId }))}>
                Resume Attempt
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Main Two-Column Layout */}
      <div className="grow grid grid-cols-1 lg:grid-cols-12 min-h-0">
        {/* Left (8 cols): Instructions Content */}
        <main className="lg:col-span-8 p-6 sm:p-10 bg-white/60 dark:bg-slate-900 overflow-y-auto border-r border-[var(--border)] space-y-8">
          {error && (
            <div className="rounded-xl border border-rose-300 bg-rose-50 dark:bg-rose-950/40 p-4 text-sm text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          {/* STEP 1: General CBT Instructions */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--text)]">
                  General Instructions
                </h2>
                <Badge variant="brand" className="text-xs">Step 1 of 2</Badge>
              </div>

              <div className="space-y-4 text-sm text-[var(--text-2)] leading-relaxed">
                <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-100 via-violet-50 to-white dark:border-[var(--border)] dark:from-violet-950/40 dark:via-[var(--surface)] dark:to-[var(--surface)] p-4 space-y-2">
                  <div className="font-bold text-[var(--text)] flex items-center gap-2">
                    <Clock className="size-4 text-[var(--brand)]" />
                    1. Clock & Timer Mechanics
                  </div>
                  <p className="text-sm text-[var(--text-2)]">
                    The countdown timer in the top-right displays remaining time. In SSC CGL, sections are timed independently (15 minutes each). When the countdown reaches zero, the section locks and auto-advances. In JPSC, a single continuous 120-minute timer runs for the entire paper.
                  </p>
                </div>

                <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-100 via-blue-50 to-white dark:border-[var(--border)] dark:from-blue-950/40 dark:via-[var(--surface)] dark:to-[var(--surface)] p-4 space-y-3">
                  <div className="font-bold text-[var(--text)]">
                    2. Question Status Palette Shapes & Meanings
                  </div>
                  <p className="text-sm text-[var(--text-2)]">
                    The question palette on the right side indicates the live status of every question using distinct shapes and colours:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="flex items-center gap-3 text-xs">
                      <PaletteButton number={1} status="notVisited" size="sm" />
                      <span><b>Not Visited:</b> You have not yet viewed this question.</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <PaletteButton number={2} status="notAnswered" size="sm" />
                      <span><b>Not Answered:</b> Visited but no option selected.</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <PaletteButton number={3} status="answered" size="sm" />
                      <span><b>Answered:</b> Answer selected and saved.</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <PaletteButton number={4} status="marked" size="sm" />
                      <span><b>Marked for Review:</b> Flagged without an answer.</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs sm:col-span-2">
                      <PaletteButton number={5} status="answeredMarked" size="sm" />
                      <span><b>Answered & Marked for Review:</b> Option selected and flagged for review. <u>Will be evaluated</u> in final score.</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-100 via-emerald-50 to-white dark:border-[var(--border)] dark:from-emerald-950/40 dark:via-[var(--surface)] dark:to-[var(--surface)] p-4 space-y-2">
                  <div className="font-bold text-[var(--text)]">
                    3. How to Answer Questions
                  </div>
                  <ul className="list-disc list-inside space-y-1.5 text-xs text-[var(--text-2)]">
                    <li>Click on any option (A, B, C, D) to select it.</li>
                    <li>Click <b>Save & Next</b> to commit your answer and move to the next question.</li>
                    <li>Click <b>Mark for Review & Next</b> to flag the question and continue.</li>
                    <li>Click <b>Clear Response</b> to wipe out your chosen option for that question.</li>
                    <li>In strict Real Exam mode, jumping questions via the palette does not save uncommitted drafts.</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-100 via-amber-50 to-white dark:border-[var(--border)] dark:from-amber-950/40 dark:via-[var(--surface)] dark:to-[var(--surface)] p-4 space-y-2">
                  <div className="font-bold text-[var(--text)]">
                    4. Bilingual Display & Language Toggle
                  </div>
                  <p className="text-sm text-[var(--text-2)]">
                    You can switch your question viewing preference at any time between <b>English</b>, <b>हिन्दी</b>, or <b>Both</b> using the toggle at the top of the test window.
                  </p>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <Button onClick={() => setStep(2)} size="lg" className="gap-2 shadow-xs">
                  <span>Continue to Paper Instructions</span>
                  <ChevronRight className="size-4" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: Paper-Specific Instructions & Declaration */}
          {step === 2 && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--text)]">
                    Paper-Specific Instructions
                  </h2>
                  <p className="text-sm text-[var(--text-2)] mt-0.5">{paperConfig.subtitle}</p>
                </div>

                {/* Default Language Selector */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-[var(--text-3)]">Default language:</span>
                  <div className="flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-0.5 text-xs">
                    <button
                      onClick={() => setLanguage('en')}
                      className={`px-2.5 py-1 rounded-md font-semibold ${
                        language === 'en' ? 'bg-white dark:bg-slate-800 shadow-xs text-[var(--text)]' : 'text-[var(--text-3)]'
                      }`}
                    >
                      English
                    </button>
                    <button
                      onClick={() => setLanguage('hi')}
                      className={`px-2.5 py-1 rounded-md font-semibold ${
                        language === 'hi' ? 'bg-white dark:bg-slate-800 shadow-xs text-[var(--text)]' : 'text-[var(--text-3)]'
                      }`}
                    >
                      हिन्दी
                    </button>
                    <button
                      onClick={() => setLanguage('both')}
                      className={`px-2.5 py-1 rounded-md font-semibold ${
                        language === 'both' ? 'bg-white dark:bg-slate-800 shadow-xs text-[var(--text)]' : 'text-[var(--text-3)]'
                      }`}
                    >
                      Both
                    </button>
                  </div>
                </div>
              </div>

              {/* 4 Stat Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-100 via-violet-50 to-white dark:border-[var(--border)] dark:from-violet-950/40 dark:via-[var(--surface)] dark:to-[var(--surface)] p-4 text-center shadow-xs">
                  <div className="text-xs font-semibold text-[var(--text-3)] uppercase tracking-wider">Questions</div>
                  <div className="font-display text-2xl font-extrabold text-[var(--text)] mt-1">
                    {paperConfig.totalQuestions}
                  </div>
                </div>
                <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-100 via-blue-50 to-white dark:border-[var(--border)] dark:from-blue-950/40 dark:via-[var(--surface)] dark:to-[var(--surface)] p-4 text-center shadow-xs">
                  <div className="text-xs font-semibold text-[var(--text-3)] uppercase tracking-wider">Duration</div>
                  <div className="font-display text-2xl font-extrabold text-[var(--text)] mt-1">
                    {isSsc ? '60m' : '120m'}
                  </div>
                  <div className="text-xs text-[var(--text-3)] mt-0.5">{paperConfig.durationText}</div>
                </div>
                <div className="rounded-2xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-4 text-center shadow-xs">
                  <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">Correct</div>
                  <div className="font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                    +{paperConfig.correctMarks}.00
                  </div>
                </div>
                <div className={`rounded-2xl border p-4 text-center shadow-xs ${
                  paperConfig.hasNegative
                    ? 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40'
                    : 'border-[var(--border)] bg-[var(--surface-2)]'
                }`}>
                  <div className={`text-xs font-semibold uppercase tracking-wider ${
                    paperConfig.hasNegative ? 'text-rose-700 dark:text-rose-300' : 'text-[var(--text-3)]'
                  }`}>
                    Wrong
                  </div>
                  <div className={`font-display text-2xl font-extrabold mt-1 ${
                    paperConfig.hasNegative ? 'text-rose-600 dark:text-rose-400' : 'text-[var(--text)]'
                  }`}>
                    {paperConfig.hasNegative ? `−${paperConfig.wrongMarks}0` : '0.00'}
                  </div>
                  <div className="text-xs text-[var(--text-3)] mt-0.5">Unanswered 0.00</div>
                </div>
              </div>

              {/* Section Structure Table */}
              <div className="space-y-3">
                <h3 className="font-display text-base font-bold text-[var(--text)]">Section Structure</h3>
                <div className="rounded-2xl border border-[var(--border)] overflow-hidden shadow-xs">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[var(--border)] bg-[var(--surface-2)] text-xs text-[var(--text-3)] font-semibold uppercase">
                        <th className="py-2.5 px-4">#</th>
                        <th className="py-2.5 px-4">Section / Subject</th>
                        <th className="py-2.5 px-4 text-center">Questions</th>
                        <th className="py-2.5 px-4 text-center">Marks</th>
                        <th className="py-2.5 px-4 text-right">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                      {paperConfig.sections.map((sec, idx) => (
                        <tr key={idx} className="hover:bg-[var(--surface-2)]/50">
                          <td className="py-3 px-4 font-mono text-[var(--text-3)]">{idx + 1}</td>
                          <td className="py-3 px-4 font-bold text-[var(--text)]">{sec.name}</td>
                          <td className="py-3 px-4 text-center font-semibold text-[var(--text)]">{sec.qs}</td>
                          <td className="py-3 px-4 text-center font-semibold text-[var(--text)]">{sec.marks}</td>
                          <td className="py-3 px-4 text-right font-medium text-[var(--text-3)]">{sec.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Rules List */}
              <div className="space-y-2">
                <h3 className="font-display text-base font-bold text-[var(--text)]">Examination Rules</h3>
                <ol className="list-decimal list-inside space-y-2 text-sm sm:text-sm text-[var(--text-2)] leading-relaxed pl-1">
                  {paperConfig.rules.map((rule, idx) => (
                    <li key={idx}>{rule}</li>
                  ))}
                </ol>
              </div>

              {/* Answer Saving Mode Preference */}
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)]/60 p-5 space-y-3 shadow-xs">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-[var(--text)]">
                  <Settings2 className="size-4 text-[var(--brand)]" />
                  Answer Saving Mode
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    onClick={() => setSaveMode('strict')}
                    className={`cursor-pointer rounded-xl border p-3.5 transition-all flex items-start gap-3 ${
                      saveMode === 'strict'
                        ? 'border-[var(--brand)] bg-white dark:bg-slate-800 shadow-sm ring-1 ring-[var(--brand)]'
                        : 'border-[var(--border)] bg-white/60 dark:bg-slate-900/40 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`grid size-4 shrink-0 place-items-center rounded-full border mt-0.5 ${
                        saveMode === 'strict' ? 'border-[var(--brand)] bg-[var(--brand)]' : 'border-slate-400'
                      }`}
                    >
                      {saveMode === 'strict' && <span className="size-1.5 rounded-full bg-white" />}
                    </span>
                    <div>
                      <div className="font-bold text-xs text-[var(--text)]">Real Exam (Strict)</div>
                      <div className="text-xs text-[var(--text-3)] mt-0.5">
                        Answers recorded only upon clicking Save & Next or Mark for Review — identical to actual CBT.
                      </div>
                    </div>
                  </label>

                  <label
                    onClick={() => setSaveMode('auto')}
                    className={`cursor-pointer rounded-xl border p-3.5 transition-all flex items-start gap-3 ${
                      saveMode === 'auto'
                        ? 'border-[var(--brand)] bg-white dark:bg-slate-800 shadow-sm ring-1 ring-[var(--brand)]'
                        : 'border-[var(--border)] bg-white/60 dark:bg-slate-900/40 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`grid size-4 shrink-0 place-items-center rounded-full border mt-0.5 ${
                        saveMode === 'auto' ? 'border-[var(--brand)] bg-[var(--brand)]' : 'border-slate-400'
                      }`}
                    >
                      {saveMode === 'auto' && <span className="size-1.5 rounded-full bg-white" />}
                    </span>
                    <div>
                      <div className="font-bold text-xs text-[var(--text)]">Auto-Save Mode</div>
                      <div className="text-xs text-[var(--text-3)] mt-0.5">
                        Selecting any option saves your answer immediately (casual practice flow).
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Declaration Checkbox */}
              <label
                className={`cursor-pointer flex items-start gap-3.5 rounded-2xl border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--brand)] ${
                  agreed
                    ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30'
                    : 'border-[var(--border)] bg-[var(--surface-2)]/40 hover:bg-[var(--surface-2)]'
                }`}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                />
                <div
                  aria-hidden="true"
                  className={`grid size-5 shrink-0 place-items-center rounded-md border mt-0.5 transition-colors ${
                    agreed
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-400 bg-white dark:bg-slate-800'
                  }`}
                >
                  {agreed && <Check className="size-3.5 stroke-[3]" />}
                </div>
                <div className="text-sm sm:text-sm text-[var(--text-2)] leading-relaxed select-none">
                  I have read and understood the examination instructions. I acknowledge that this is an independent practice simulation and that all question responses are stored locally on my device.
                </div>
              </label>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-between gap-4">
                <Button variant="outline" onClick={() => setStep(1)} className="gap-1.5">
                  <ChevronLeft className="size-4" />
                  Previous
                </Button>
                <Button
                  size="lg"
                  disabled={!agreed || loading}
                  onClick={handleStart}
                  className="gap-2 shadow-[var(--sh-cta)] disabled:opacity-50"
                >
                  {loading ? 'Preparing Exam Arena…' : 'I am ready to begin'}
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>
          )}
        </main>

        {/* Right Sidebar (4 cols): Candidate profile & Tips */}
        <aside className="lg:col-span-4 p-6 bg-violet-100/50 dark:bg-slate-950 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            {/* Candidate Card */}
            <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-100 via-violet-50 to-white dark:border-[var(--border)] dark:from-violet-950/40 dark:via-[var(--surface)] dark:to-[var(--surface)] p-4 flex items-center gap-3.5 shadow-xs">
              <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <UserRound className="size-6" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[var(--text-3)] uppercase tracking-wider">Candidate Profile</div>
                <div className="font-display text-base font-bold text-[var(--text)]">Aspirant</div>
                <div className="text-xs text-[var(--text-3)]">
                  {demo
                    ? 'CBT Demo'
                    : section
                      ? `Sectional${setNumber !== undefined ? ` Test ${setNumber}` : ''} · attempt ${completedAttemptsCount + 1}`
                      : setNumber !== undefined
                        ? `Mock ${setNumber} · attempt ${completedAttemptsCount + 1}`
                        : `Mock #${completedAttemptsCount + 1}`} · {activeExam.name}
                </div>
              </div>
            </div>

            {/* Before You Begin Card */}
            <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-100 via-blue-50 to-white dark:border-[var(--border)] dark:from-blue-950/40 dark:via-[var(--surface)] dark:to-[var(--surface)] p-5 space-y-3.5 shadow-xs">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                Before You Begin
              </div>
              <ul className="space-y-3 text-xs text-[var(--text-2)]">
                <li className="flex items-start gap-2.5">
                  <Maximize2 className="size-4 text-[var(--brand)] shrink-0 mt-0.5" />
                  <span>Full-screen mode requests automatically upon launch.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Keyboard className="size-4 text-[var(--brand)] shrink-0 mt-0.5" />
                  <span>Keyboard shortcuts enabled: 1–4 to select, Enter to Save & Next, M to Mark, C to Clear.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="size-4 text-[var(--brand)] shrink-0 mt-0.5" />
                  <span>Timer continues running in background tabs.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="size-4 text-[var(--brand)] shrink-0 mt-0.5" />
                  <span>Accidental reload or navigation is strictly guarded.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer note */}
          <div className="text-xs text-[var(--text-3)] text-center pb-2">
            Practice simulation — not affiliated with SSC or JPSC commissions.
          </div>
        </aside>
      </div>
    </div>
  );
}
