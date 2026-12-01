import * as React from 'react';
import { routes } from '../lib/routes';
import { SiteProviders } from '../providers/SiteProviders';
import { useExam } from '../../mobile/context/ExamContext';
import { getMockSessions, setMockSessions } from '../../engine/storage';
import { isDemoSession, isFullMockSession, isSectionalSession } from '../../engine/blueprintVariants';
import { Breadcrumb } from './Breadcrumb';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { MockSession } from '../../engine/types';
import {
  Award,
  Clock,
  FileText,
  Hourglass,
  Languages,
  Sparkles,
  Timer,
  Trash2,
  Trophy,
  ArrowRight,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

export function MockTestsIsland() {
  return (
    <SiteProviders>
      <MockTestsInner />
    </SiteProviders>
  );
}

function MockTestsInner() {
  const { activeExam, setActiveExam } = useExam();
  const [sessions, setSessions] = React.useState<MockSession[]>([]);
  const [activeSession, setActiveSession] = React.useState<MockSession | null>(null);
  const [filterExam, setFilterExam] = React.useState<string>('all');
  const [activeTab, setActiveTab] = React.useState<'catalog' | 'attempts'>('catalog');
  const [loading, setLoading] = React.useState(true);
  const [confirmExamSwitch, setConfirmExamSwitch] = React.useState<{ examSlug: string; paperSlug: string } | null>(null);

  const loadData = React.useCallback(async () => {
    const all = await getMockSessions();
    // The CBT demo never appears in history
    const list = Object.values(all).filter((s) => !isDemoSession(s)).sort(
      (a, b) => new Date(b.startedAt || 0).getTime() - new Date(a.startedAt || 0).getTime()
    );
    setSessions(list);

    // Check for unfinished session
    const unfinished = list.find((s) => s.status === 'IN_PROGRESS');
    setActiveSession(unfinished || null);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDiscardUnfinished = async (sessionId: string) => {
    if (!window.confirm('Are you sure you want to discard this unfinished mock test?')) return;
    const all = await getMockSessions();
    delete all[sessionId];
    await setMockSessions(all);
    await loadData();
  };

  // Attempts list shows full mocks + sectional tests; scores/best/last-attempt use full mocks only
  const attemptSessions = sessions.filter((s) => s.status === 'COMPLETED' && s.scoreSummary);
  const completedSessions = attemptSessions.filter((s) => isFullMockSession(s));
  const scores = completedSessions.map((s) => s.scoreSummary?.totalScore ?? 0);
  const bestScore = scores.length > 0 ? Math.max(...scores) : null;
  const avgScore = scores.length > 0 ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : null;
  const lastScore = scores.length > 0 ? scores[0] : null;

  const testRows = [
    {
      id: 'ssc-tier-1',
      examSlug: 'ssc-cgl',
      paperSlug: 'tier-1',
      title: 'SSC CGL Tier-I Full Mock Test',
      examName: 'SSC CGL',
      icon: '🏆',
      bg: '#eff6ff',
      isCurrentExam: activeExam.slug === 'ssc-cgl',
      negative: '−0.50 negative',
      negativeType: 'danger' as const,
      questions: 100,
      marks: 200,
      duration: '60 Minutes (4 × 15 min)',
      languages: 'English, Hindi',
      sectionsSubtitle: 'Sections: Reasoning · General Awareness · Quantitative Aptitude · English',
    },
    {
      id: 'jpsc-paper-1',
      examSlug: 'jpsc',
      paperSlug: 'paper-1',
      title: 'JPSC Prelims Paper I — General Studies',
      examName: 'JPSC',
      icon: '🏛️',
      bg: '#ecfdf5',
      isCurrentExam: activeExam.slug === 'jpsc',
      negative: 'No negative',
      negativeType: 'success' as const,
      questions: 100,
      marks: 200,
      duration: '120 Minutes',
      languages: 'English, Hindi',
      sectionsSubtitle: '8 GS subjects with official quotas · continuous timer',
    },
    {
      id: 'jpsc-paper-2',
      examSlug: 'jpsc',
      paperSlug: 'paper-2',
      title: 'JPSC Prelims Paper II — Jharkhand Special',
      examName: 'JPSC',
      icon: '🌳',
      bg: '#f5f3ff',
      isCurrentExam: activeExam.slug === 'jpsc',
      negative: 'No negative',
      negativeType: 'success' as const,
      questions: 100,
      marks: 200,
      duration: '120 Minutes',
      languages: 'English, Hindi',
      sectionsSubtitle: 'Comprehensive Jharkhand statehood, land laws and history',
    },
  ];

  const filteredTests = testRows.filter((t) => {
    if (filterExam === 'all') return true;
    return t.examSlug === filterExam;
  });

  const handleStartTest = (examSlug: string, paperSlug: string) => {
    if (examSlug !== activeExam.slug) {
      setConfirmExamSwitch({ examSlug, paperSlug });
      return;
    }
    window.location.href = routes.app.mockInstructions({ examSlug, paperSlug });
  };

  const handleConfirmSwitch = () => {
    if (!confirmExamSwitch) return;
    setActiveExam(confirmExamSwitch.examSlug);
    window.location.href = routes.app.mockInstructions({
      examSlug: confirmExamSwitch.examSlug,
      paperSlug: confirmExamSwitch.paperSlug,
    });
  };

  return (
    <div className="min-h-screen">
      {/* 1. Header Banner */}
      <section className="border-b border-[var(--border)] bg-gradient-to-r from-violet-100 via-blue-50 to-cyan-50 dark:from-violet-950/50 dark:via-[var(--surface)] dark:to-[var(--surface)] dark:from-blue-950/20 dark:via-cyan-950/10 dark:to-transparent py-8">
        <div className="container space-y-4">
          <Breadcrumb
            items={[
              { label: activeExam.name, href: `/exam/${activeExam.slug}/` },
              { label: 'Mock tests' },
            ]}
          />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-2">
            <div className="max-w-xl">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text)]">
                Full-Length Mock Tests
              </h1>
              <p className="mt-2 text-sm text-[var(--text-2)] leading-relaxed">
                Full-length papers in a real computer-based test interface with sectional timers, colour-coded question palette, and instant scorecard with bilingual solutions.
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-4">
                <Badge variant="brand" className="text-xs">All tests 100% Free</Badge>
                <Badge variant="neutral" className="text-xs">Bilingual: English & Hindi</Badge>
                <Badge variant="neutral" className="text-xs">{completedSessions.length} attempts completed</Badge>
              </div>
            </div>

            {/* Score stat cards */}
            <div className="grid grid-cols-3 gap-3 w-full md:w-auto md:min-w-[360px]">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 text-center shadow-xs">
                <div className="text-xs font-medium text-[var(--text-3)] uppercase tracking-wider">Best Score</div>
                <div className="font-display text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                  {bestScore !== null ? bestScore : '—'}
                </div>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 text-center shadow-xs">
                <div className="text-xs font-medium text-[var(--text-3)] uppercase tracking-wider">Average</div>
                <div className="font-display text-xl font-bold text-[var(--text)] mt-0.5">
                  {avgScore !== null ? avgScore : '—'}
                </div>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 text-center shadow-xs">
                <div className="text-xs font-medium text-[var(--text-3)] uppercase tracking-wider">Last Score</div>
                <div className="font-display text-xl font-bold text-[var(--brand)] mt-0.5">
                  {lastScore !== null ? lastScore : '—'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="container py-8 space-y-8">
        {/* 2. Unfinished Attempt Resume Banner */}
        {activeSession && (
        <div className="rounded-2xl border-2 border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm animate-pulse">
          <div className="flex items-center gap-3">
            <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300">
              <Hourglass className="size-6" />
            </div>
            <div>
              <div className="font-bold text-amber-950 dark:text-amber-100 text-sm sm:text-base">
                You have an unfinished mock test in progress!
              </div>
              <div className="text-xs text-amber-800 dark:text-amber-300/80 mt-0.5">
                {activeSession.examTitle || 'Mock Exam'} · Section {activeSession.currentSectionIndex + 1} of {activeSession.sections?.length || 4} · Started{' '}
                {new Date(activeSession.startedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDiscardUnfinished(activeSession.sessionId)}
              className="text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50"
            >
              <Trash2 className="size-3.5 mr-1" />
              Discard
            </Button>
            <Button
              size="sm"
              onClick={() => (window.location.href = routes.app.mockTest({ session: activeSession.sessionId }))}
              className="text-xs bg-amber-600 hover:bg-amber-700 text-white shadow-xs"
            >
              Resume test
              <ArrowRight className="size-3.5 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {/* 3. Filter Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 border-b border-[var(--border)] sm:border-0 pb-2 sm:pb-0">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`px-4 py-2 text-sm font-bold rounded-xl transition-colors ${
              activeTab === 'catalog'
                ? 'bg-[var(--brand)] text-white'
                : 'text-[var(--text-2)] hover:bg-[var(--surface-2)]'
            }`}
          >
            Full mock tests <span className="ml-1 text-xs px-1.5 py-0.5 rounded-full bg-white/20">3</span>
          </button>
          <button
            onClick={() => setActiveTab('attempts')}
            className={`px-4 py-2 text-sm font-bold rounded-xl transition-colors ${
              activeTab === 'attempts'
                ? 'bg-[var(--brand)] text-white'
                : 'text-[var(--text-2)] hover:bg-[var(--surface-2)]'
            }`}
          >
            My attempts <span className="ml-1 text-xs px-1.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-[var(--text)]">{attemptSessions.length}</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setFilterExam('all')}
            className={`px-3 py-1 text-xs font-semibold rounded-full border transition-colors ${
              filterExam === 'all'
                ? 'border-[var(--brand)] bg-[var(--brand-50)] text-[var(--brand)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:bg-[var(--surface-2)]'
            }`}
          >
            All exams
          </button>
          <button
            onClick={() => setFilterExam('ssc-cgl')}
            className={`px-3 py-1 text-xs font-semibold rounded-full border transition-colors ${
              filterExam === 'ssc-cgl'
                ? 'border-[var(--brand)] bg-[var(--brand-50)] text-[var(--brand)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:bg-[var(--surface-2)]'
            }`}
          >
            SSC CGL
          </button>
          <button
            onClick={() => setFilterExam('jpsc')}
            className={`px-3 py-1 text-xs font-semibold rounded-full border transition-colors ${
              filterExam === 'jpsc'
                ? 'border-[var(--brand)] bg-[var(--brand-50)] text-[var(--brand)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:bg-[var(--surface-2)]'
            }`}
          >
            JPSC
          </button>
        </div>
      </div>

      {/* 4. Main Grid: Test Rows vs Sticky Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (8 cols): Catalog or Attempts */}
        <div className="lg:col-span-8 space-y-4">
          {activeTab === 'catalog' && (
            <div className="space-y-4">
              {filteredTests.map((test, testIdx) => {
                const lastAttempt = completedSessions.find(
                  (s) => s.paperSlug === test.paperSlug || (test.paperSlug === 'tier-1' && s.testType === 'TIER_1')
                );

                return (
                  <div
                    key={test.id}
                    data-accent={(['blue', 'green', 'violet'] as const)[testIdx % 3]}
                    className={`test-row rounded-[22px] border bg-[var(--surface)] p-5 sm:p-6 shadow-[var(--sh-card)] transition-all hover:border-[var(--brand-200)] flex flex-col sm:flex-row sm:items-center justify-between gap-5 ${
                      test.isCurrentExam ? 'border-[var(--brand-200)] ring-1 ring-[var(--brand-100)]' : 'border-[var(--border)]'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="grid size-12 shrink-0 place-items-center rounded-2xl text-2xl shadow-xs"
                        style={{ backgroundColor: test.bg }}
                      >
                        {test.icon}
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="brand" className="text-xs">FREE</Badge>
                          {test.isCurrentExam && (
                            <Badge variant="brand" className="text-xs">Your current exam</Badge>
                          )}
                          <Badge variant={test.negativeType} className="text-xs">{test.negative}</Badge>
                        </div>

                        <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text)]">
                          {test.title}
                        </h3>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--text-3)] font-medium">
                          <span className="flex items-center gap-1">
                            <FileText className="size-3.5" /> {test.questions} Questions
                          </span>
                          <span className="flex items-center gap-1">
                            <Award className="size-3.5" /> {test.marks} Marks
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="size-3.5" /> {test.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <Languages className="size-3.5" /> {test.languages}
                          </span>
                        </div>

                        <p className="text-sm text-[var(--text-2)] pt-0.5">
                          {test.sectionsSubtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-0 border-[var(--border)]">
                      <Button
                        onClick={() => handleStartTest(test.examSlug, test.paperSlug)}
                        className="w-full sm:w-auto shadow-xs gap-1.5"
                      >
                        Start now
                        <ArrowRight className="size-4" />
                      </Button>

                      {lastAttempt && lastAttempt.scoreSummary && (
                        <a
                          href={routes.app.mockResult(lastAttempt.sessionId)}
                          className="text-xs text-[var(--brand)] hover:underline font-semibold text-center sm:text-right"
                        >
                          Last: {lastAttempt.scoreSummary.totalScore}/{lastAttempt.scoreSummary.maxMarks} · Analysis
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Attempts View */}
          {activeTab === 'attempts' && (
            <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--sh-card)] overflow-hidden">
              {attemptSessions.length === 0 ? (
                <div className="p-12 text-center text-sm text-[var(--text-3)]">
                  <Trophy className="size-10 text-[var(--text-3)] mx-auto mb-2 opacity-50" />
                  No mock test attempts recorded yet. Start your first mock test from the catalog above!
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]/60 text-xs text-[var(--text-3)] uppercase font-semibold">
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Exam Paper</th>
                        <th className="py-3 px-4">Score</th>
                        <th className="py-3 px-4">Accuracy</th>
                        <th className="py-3 px-4">C / W / S</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                      {attemptSessions.map((s, idx) => {
                        const sum = s.scoreSummary!;
                        const isBest = isFullMockSession(s) && sum.totalScore === bestScore;
                        const dateStr = new Date(s.startedAt).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        });

                        return (
                          <tr key={s.sessionId} className="hover:bg-[var(--surface-2)]/40 transition-colors">
                            <td className="py-3.5 px-4">
                              <div className="font-semibold text-[var(--text)]">{dateStr}</div>
                              <div className="text-xs text-[var(--text-3)]">{s.totalDurationMinutes} min</div>
                            </td>
                            <td className="py-3.5 px-4 font-bold text-[var(--text)]">
                              {s.examTitle || 'Full Mock Test'}
                              {isSectionalSession(s) && (<Badge variant="neutral" className="ml-2 text-xs">Sectional</Badge>)}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="font-bold text-[var(--text)] text-base">{sum.totalScore}</span>
                              <span className="text-xs text-[var(--text-3)]">/{sum.maxMarks}</span>
                              {isBest && (
                                <Badge variant="success" className="ml-2 text-xs">Best</Badge>
                              )}
                            </td>
                            <td className="py-3.5 px-4 font-semibold text-[var(--text)]">
                              {Math.round(sum.accuracy)}%
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs">
                              <span className="text-emerald-600 font-bold">{sum.totalCorrect}</span> /{' '}
                              <span className="text-rose-600 font-bold">{sum.totalWrong}</span> /{' '}
                              <span className="text-slate-400 font-bold">{sum.totalUnanswered}</span>
                            </td>
                            <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                              <a
                                href={routes.app.mockResult(s.sessionId)}
                                className="inline-block px-2.5 py-1 text-xs font-semibold rounded-lg bg-[var(--surface-2)] text-[var(--text)] hover:bg-[var(--surface-3)]"
                              >
                                Scorecard
                              </a>
                              <a
                                href={routes.app.mockReview(s.sessionId)}
                                className="inline-block px-2.5 py-1 text-xs font-semibold rounded-lg bg-[var(--brand-50)] text-[var(--brand)] hover:bg-[var(--brand-100)]"
                              >
                                Solutions
                              </a>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column (4 cols): Sticky Trend & Experience card */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-[88px]">
          {/* Trend Card */}
          <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-base font-bold text-[var(--text)]">Score Trend</h3>
              {scores.length > 1 && (
                <Badge variant="success" className="text-xs gap-1">
                  <TrendingUp className="size-3" />
                  {scores[0] - scores[scores.length - 1] >= 0 ? '+' : ''}
                  {scores[0] - scores[scores.length - 1]} pts
                </Badge>
              )}
            </div>

            {scores.length === 0 ? (
              <p className="text-sm text-[var(--text-3)] text-center py-8">
                Complete at least one mock test to see your score trajectory.
              </p>
            ) : (
              <div className="pt-2">
                <svg viewBox="0 0 300 140" className="w-full h-36">
                  <g stroke="var(--border)" strokeDasharray="4 4">
                    <line x1="0" x2="300" y1="20" y2="20" />
                    <line x1="0" x2="300" y1="65" y2="65" />
                    <line x1="0" x2="300" y1="110" y2="110" />
                  </g>
                  {/* Bars */}
                  {scores.slice(0, 5).reverse().map((sc, i, arr) => {
                    const width = 36;
                    const spacing = 300 / (arr.length + 1);
                    const x = spacing * (i + 1) - width / 2;
                    const maxPossible = 200;
                    const barHeight = Math.max(10, Math.min(100, (sc / maxPossible) * 100));
                    const y = 120 - barHeight;
                    const opacity = 0.4 + (i / Math.max(1, arr.length - 1)) * 0.6;

                    return (
                      <g key={i}>
                        <rect
                          x={x}
                          y={y}
                          width={width}
                          height={barHeight}
                          rx={6}
                          fill="var(--brand)"
                          opacity={opacity}
                        />
                        <text
                          x={x + width / 2}
                          y={y - 5}
                          fontSize="11"
                          fontWeight="700"
                          fill="var(--text)"
                          textAnchor="middle"
                        >
                          {sc}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            )}
          </div>

          {/* Real Exam Experience Feature Card */}
          <div className="rounded-[22px] border border-fuchsia-200 dark:border-fuchsia-900 bg-gradient-to-br from-fuchsia-100 via-fuchsia-50 to-[var(--surface)] dark:from-fuchsia-950/40 dark:via-[var(--surface)] dark:from-fuchsia-950/20 p-5 space-y-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-xl bg-fuchsia-100 dark:bg-fuchsia-900 text-fuchsia-600 dark:text-fuchsia-300">
                <Timer className="size-5" />
              </div>
              <h4 className="font-display text-sm font-bold text-[var(--text)]">Real Exam Experience</h4>
            </div>
            <p className="text-sm text-[var(--text-2)] leading-relaxed">
              Sectional timers, official colour-coded question shapes, Save & Next, and Mark for Review — engineered precisely like the SSC & JPSC computer-based test portal.
            </p>
          </div>
        </aside>
      </div>
      </div>

      {/* Cross Exam Switch Confirmation Modal */}
      {confirmExamSwitch && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl space-y-4">
            <h3 className="font-display text-lg font-bold text-[var(--text)]">Switch Target Exam?</h3>
            <p className="text-sm text-[var(--text-2)] leading-relaxed">
              This mock test is for <b className="text-[var(--text)]">{confirmExamSwitch.examSlug.toUpperCase()}</b>, while your active exam is set to <b>{activeExam.name}</b>.
              Would you like to switch your active exam to continue?
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <Button variant="ghost" onClick={() => setConfirmExamSwitch(null)}>
                Cancel
              </Button>
              <Button onClick={handleConfirmSwitch}>
                Switch & Start Test
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
