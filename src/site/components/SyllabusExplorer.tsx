import * as React from 'react';
import {
  ArrowUpDown,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Layers,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import {
  formatSyllabusMarksLabel,
  formatSyllabusQuestionsLabel,
  type ExamSyllabusBundle,
  type SyllabusAccent,
  type SyllabusPriority,
  type SyllabusSection,
  type SyllabusUnit,
} from '../../data/syllabusTypes';
import { loadSubjectQuestions } from '../../engine/data';
import {
  buildPracticeSetsFromPool,
  computePracticeSetInfos,
  getPracticeSetRecordsForScope,
} from '../../engine/practiceSets';
import type { PracticeSetRecord, WebQuestion } from '../../engine/types';
import { PracticeSetGrid } from './PracticeSetGrid';
import { routes } from '../lib/routes';

export interface PracticeSelectionPayload {
  paperId: string;
  paperSlug: string;
  sectionCode: string;
  unitSlug: string;
  subjectSlug: string;
  topicSlug: string;
  unitTitle: string;
  questions: number;
  targetPath: string;
}

export interface SyllabusExplorerProps {
  bundle: ExamSyllabusBundle;
  initialPaper?: string;
  /** Optional map of hierarchy topicSlug -> available question count on this site */
  topicQuestionCounts?: Record<string, number>;
  /** Optional map of hierarchy subjectSlug -> available question count on this site */
  subjectQuestionCounts?: Record<string, number>;
  /** Custom click handler for integration with external test engines */
  onPracticeClick?: (payload: PracticeSelectionPayload) => void;
  className?: string;
}

type MetricMode = 'marks' | 'questions';
type SortMode = 'official' | 'weightage';

const PRIORITY_STYLES: Record<
  SyllabusPriority,
  {
    bar: string;
    pill: string;
    dot: string;
    label: string;
  }
> = {
  High: {
    bar: 'bg-gradient-to-r from-[#5b21b6] to-[#059669]',
    pill: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300',
    dot: 'bg-emerald-600',
    label: 'High Priority',
  },
  Medium: {
    bar: 'bg-gradient-to-r from-[#0284c7] to-[#0d9488]',
    pill: 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900/60 dark:bg-sky-950/40 dark:text-sky-300',
    dot: 'bg-sky-600',
    label: 'Medium Priority',
  },
  Low: {
    bar: 'bg-slate-400 dark:bg-slate-600',
    pill: 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300',
    dot: 'bg-slate-400',
    label: 'Low Priority',
  },
};

const SECTION_ACCENTS: Record<SyllabusAccent, { border: string; iconBg: string }> = {
  violet: {
    border: 'border-violet-200/80 dark:border-violet-900/50',
    iconBg: 'bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300',
  },
  blue: {
    border: 'border-blue-200/80 dark:border-blue-900/50',
    iconBg: 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300',
  },
  emerald: {
    border: 'border-emerald-200/80 dark:border-emerald-900/50',
    iconBg: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
  },
  amber: {
    border: 'border-amber-200/80 dark:border-amber-900/50',
    iconBg: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
  },
  rose: {
    border: 'border-rose-200/80 dark:border-rose-900/50',
    iconBg: 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300',
  },
  teal: {
    border: 'border-teal-200/80 dark:border-teal-900/50',
    iconBg: 'bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300',
  },
  indigo: {
    border: 'border-indigo-200/80 dark:border-indigo-900/50',
    iconBg: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300',
  },
};

function highlightMatch(text: string, rawQuery: string): React.ReactNode {
  const q = rawQuery.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  if (parts.length === 1) return text;
  const qLower = q.toLowerCase();
  return parts.map((part, idx) =>
    part.toLowerCase() === qLower ? (
      <mark
        key={idx}
        className="rounded px-0.5 bg-amber-200/80 text-[var(--text)] dark:bg-amber-500/30 dark:text-amber-100"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    ),
  );
}

function sectionMatchesQuery(section: SyllabusSection, queryLower: string): boolean {
  if (!queryLower) return true;
  if (section.title.toLowerCase().includes(queryLower)) return true;
  if (section.sectionCode.toLowerCase() === queryLower) return true;
  if (section.titleHi?.toLowerCase().includes(queryLower)) return true;
  return section.units.some(
    (u) =>
      u.title.toLowerCase().includes(queryLower) ||
      (u.titleHi?.toLowerCase().includes(queryLower) ?? false) ||
      u.chapters.some((c) => c.toLowerCase().includes(queryLower)),
  );
}

export function SyllabusExplorer({
  bundle,
  initialPaper,
  topicQuestionCounts = {},
  subjectQuestionCounts = {},
  onPracticeClick,
  className = '',
}: SyllabusExplorerProps) {
  const [activePaperId, setActivePaperId] = React.useState<string>(
    initialPaper && bundle.papers[initialPaper] ? initialPaper : bundle.defaultPaperId,
  );
  const [metric, setMetric] = React.useState<MetricMode>('marks');
  const [sortBy, setSortBy] = React.useState<SortMode>('official');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCodeByPaper, setSelectedCodeByPaper] = React.useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const pid of bundle.papersOrder) {
      init[pid] = bundle.papers[pid].defaultSectionCode;
    }
    return init;
  });
  const [hoveredSection, setHoveredSection] = React.useState<SyllabusSection | null>(null);
  const [expandedUnitIds, setExpandedUnitIds] = React.useState<Record<string, boolean>>({});
  const [selectedUnitBySection, setSelectedUnitBySection] = React.useState<Record<string, string | null>>({});
  const [selectedChapterByUnit, setSelectedChapterByUnit] = React.useState<Record<string, string | null>>({});
  const [selectedSetNumber, setSelectedSetNumber] = React.useState<number>(1);
  const [setRecordsBySet, setSetRecordsBySet] = React.useState<Record<number, PracticeSetRecord>>({});
  const [subjectPoolQuestions, setSubjectPoolQuestions] = React.useState<Record<string, WebQuestion[]>>({});

  const detailRef = React.useRef<HTMLDivElement | null>(null);
  const optionRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});

  const paper = bundle.papers[activePaperId] ?? bundle.papers[bundle.defaultPaperId];
  const queryLower = searchQuery.trim().toLowerCase();

  const visibleSections = React.useMemo(() => {
    const filtered = paper.sections.filter((s) => sectionMatchesQuery(s, queryLower));
    if (sortBy === 'weightage') {
      return [...filtered].sort(
        (a, b) => b[metric] - a[metric] || a.sectionCode.localeCompare(b.sectionCode),
      );
    }
    return filtered;
  }, [paper, queryLower, sortBy, metric]);

  const currentSelectedCode = selectedCodeByPaper[paper.id];
  const selectedSection = React.useMemo(() => {
    return (
      visibleSections.find((s) => s.sectionCode === currentSelectedCode) ??
      visibleSections[0] ??
      null
    );
  }, [visibleSections, currentSelectedCode]);

  const maxBarValue = React.useMemo(() => {
    const vals = visibleSections.map((s) => (metric === 'marks' ? s.marks : s.questions));
    return Math.max(1, ...vals);
  }, [visibleSections, metric]);

  const handleSelectSection = (code: string, scrollOnMobile = true) => {
    setSelectedCodeByPaper((prev) => ({ ...prev, [paper.id]: code }));
    if (
      scrollOnMobile &&
      typeof window !== 'undefined' &&
      window.innerWidth < 1024 &&
      detailRef.current
    ) {
      detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleBarKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (visibleSections.length === 0) return;
    let nextIdx = -1;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') nextIdx = (idx + 1) % visibleSections.length;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + visibleSections.length) % visibleSections.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = visibleSections.length - 1;

    if (nextIdx >= 0) {
      e.preventDefault();
      const target = visibleSections[nextIdx];
      handleSelectSection(target.sectionCode, false);
      optionRefs.current[target.sectionCode]?.focus();
    }
  };

  const getSectionBankSubject = (section: SyllabusSection) => {
    const direct = subjectQuestionCounts[section.subjectSlug] ?? 0;
    if (direct > 0) return { slug: section.subjectSlug, count: direct };
    if (section.fallbackSubjectSlug) {
      const fb = subjectQuestionCounts[section.fallbackSubjectSlug] ?? 0;
      if (fb > 0) return { slug: section.fallbackSubjectSlug, count: fb };
    }
    return { slug: section.subjectSlug, count: direct };
  };

  const navigateToPractice = (
    section: SyllabusSection,
    unit?: SyllabusUnit,
    opts?: {
      chapter?: string | null;
      count?: number;
      setNum?: number;
    },
  ) => {
    const unitSlug = unit ? unit.unitSlug : 'all-units';
    const topicSlug = unit ? unit.topicSlug : section.units[0]?.topicSlug ?? '';
    const unitTitle = unit ? unit.title : section.title;
    const questions = opts?.count ?? (unit ? unit.questions : section.questions);
    const targetPath = `/practice/${paper.paperSlug}/${section.sectionCode}/${unitSlug}`;

    if (onPracticeClick) {
      onPracticeClick({
        paperId: paper.id,
        paperSlug: paper.paperSlug,
        sectionCode: section.sectionCode,
        unitSlug,
        subjectSlug: section.subjectSlug,
        topicSlug,
        unitTitle,
        questions,
        targetPath,
      });
      return;
    }

    if (typeof window === 'undefined') return;
    const topicCount = unit && topicSlug ? (topicQuestionCounts[topicSlug] ?? 0) : 0;
    const bankSub = getSectionBankSubject(section);
    const chosenSet = opts?.setNum ?? selectedSetNumber ?? 1;

    if (unit && topicCount > 0) {
      window.location.href = routes.app.practice({
        examSlug: bundle.examSlug,
        subjectId: bankSub.slug,
        topicId: topicSlug,
        setNum: chosenSet,
        count: opts?.count ?? Math.min(25, topicCount),
        difficulty: 'Medium',
        ...(opts?.chapter ? { chapter: opts.chapter } : {}),
      });
    } else if (bankSub.count > 0) {
      window.location.href = routes.app.practice({
        examSlug: bundle.examSlug,
        subjectId: bankSub.slug,
        topicId: 'mixed',
        setNum: chosenSet,
        count: opts?.count ?? Math.min(25, bankSub.count),
        difficulty: 'Medium',
      });
    } else {
      window.location.href = routes.app.mockInstructions({
        examSlug: bundle.examSlug,
        paperSlug: paper.paperSlug,
      });
    }
  };

  const sectionSelectionKey = selectedSection
    ? `${paper.id}-${selectedSection.sectionCode}`
    : '';
  const activeUnitId = sectionSelectionKey ? (selectedUnitBySection[sectionSelectionKey] ?? null) : null;
  const activeUnit =
    selectedSection && activeUnitId
      ? selectedSection.units.find((u) => u.id === activeUnitId) ?? null
      : null;
  const activeChapter = activeUnit ? (selectedChapterByUnit[activeUnit.id] ?? null) : null;

  const activeBankSubject = selectedSection ? getSectionBankSubject(selectedSection) : null;
  const activeBankSubSlug = activeBankSubject?.slug || '';
  const activeBankSubCount = activeBankSubject?.count || 0;
  const activeTopicBankCount = activeUnit
    ? (topicQuestionCounts[activeUnit.topicSlug] ?? 0)
    : activeBankSubCount;
  const activeFallbackToMixed = Boolean(
    activeUnit && activeTopicBankCount === 0 && activeBankSubCount > 0,
  );
  const activeScopeTopicId =
    activeUnit && !activeFallbackToMixed ? activeUnit.topicSlug : 'mixed';
  const activeLaunchPoolCount = activeFallbackToMixed ? activeBankSubCount : activeTopicBankCount;

  const activeScopeSets = React.useMemo(() => {
    const scopeContext = {
      topicTitle: activeUnit ? activeUnit.title : selectedSection?.title,
      fallbackChapters: activeUnit
        ? activeUnit.chapters
        : selectedSection
          ? selectedSection.units.flatMap((u) => [u.title, ...u.chapters])
          : [],
    };
    const rawPool = activeBankSubSlug ? subjectPoolQuestions[activeBankSubSlug] : undefined;
    if (rawPool && rawPool.length > 0) {
      const scopedPool =
        activeScopeTopicId === 'mixed'
          ? rawPool
          : rawPool.filter((q) => q.topicId === activeScopeTopicId);
      if (scopedPool.length > 0) {
        return buildPracticeSetsFromPool(scopedPool, scopeContext);
      }
    }
    return computePracticeSetInfos(activeLaunchPoolCount, scopeContext);
  }, [activeBankSubSlug, subjectPoolQuestions, activeScopeTopicId, activeLaunchPoolCount, activeUnit, selectedSection]);

  React.useEffect(() => {
    if (!activeBankSubSlug || activeBankSubCount <= 0) {
      setSetRecordsBySet({});
      return;
    }
    let cancelled = false;
    if (!subjectPoolQuestions[activeBankSubSlug]) {
      loadSubjectQuestions(activeBankSubSlug)
        .then((qs) => {
          if (!cancelled) {
            setSubjectPoolQuestions((prev) => ({ ...prev, [activeBankSubSlug]: qs }));
          }
        })
        .catch(() => {});
    }
    getPracticeSetRecordsForScope(bundle.examSlug, activeBankSubSlug, activeScopeTopicId)
      .then((recs) => {
        if (!cancelled) {
          setSetRecordsBySet(recs);
          const unattempted = activeScopeSets.find((s) => !recs[s.setNumber]);
          setSelectedSetNumber(unattempted?.setNumber ?? activeScopeSets[0]?.setNumber ?? 1);
        }
      })
      .catch(() => {
        if (!cancelled) setSetRecordsBySet({});
      });
    return () => {
      cancelled = true;
    };
  }, [bundle.examSlug, activeBankSubSlug, activeBankSubCount, activeScopeTopicId]);

  React.useEffect(() => {
    if (activeScopeSets.length === 0) return;
    if (activeChapter) {
      const chLow = activeChapter.toLowerCase();
      const matched = activeScopeSets.filter(
        (s) =>
          (s.setTitle &&
            (s.setTitle.toLowerCase().includes(chLow) ||
              chLow.includes(s.setTitle.toLowerCase()))) ||
          [...s.chapters, ...(s.subtopics || [])].some(
            (c) => c.toLowerCase().includes(chLow) || chLow.includes(c.toLowerCase()),
          ),
      );
      if (matched.length > 0) {
        const nextUnattempted = matched.find((s) => !setRecordsBySet[s.setNumber]);
        setSelectedSetNumber(nextUnattempted?.setNumber ?? matched[0].setNumber);
        return;
      }
    }
    const stillValid = activeScopeSets.some((s) => s.setNumber === selectedSetNumber);
    if (!stillValid) {
      const nextUnattempted = activeScopeSets.find((s) => !setRecordsBySet[s.setNumber]);
      setSelectedSetNumber(nextUnattempted?.setNumber ?? activeScopeSets[0].setNumber);
    }
  }, [activeScopeSets, activeChapter]);

  const selectSectionScope = () => {
    if (!sectionSelectionKey) return;
    setSelectedUnitBySection((prev) => ({ ...prev, [sectionSelectionKey]: null }));
  };

  const selectUnitTopic = (unitId: string) => {
    if (!sectionSelectionKey) return;
    setSelectedUnitBySection((prev) => ({ ...prev, [sectionSelectionKey]: unitId }));
    setExpandedUnitIds((prev) => ({ ...prev, [unitId]: true }));
  };

  const toggleChapterChip = (unitId: string, chapter: string) => {
    selectUnitTopic(unitId);
    setSelectedChapterByUnit((prev) => ({
      ...prev,
      [unitId]: prev[unitId] === chapter ? null : chapter,
    }));
  };

  const toggleUnitChapters = (unitId: string) => {
    setExpandedUnitIds((prev) => ({
      ...prev,
      [unitId]: !(prev[unitId] ?? true),
    }));
  };

  const resetSearch = () => setSearchQuery('');
  const headingId = `${bundle.examSlug}-explorer-heading`;
  const searchInputId = `${bundle.examSlug}-syllabus-search`;

  return (
    <section aria-labelledby={headingId} className={`space-y-6 ${className}`}>
      {/* 1. Header Block */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--brand-100)] text-[var(--brand)] shadow-xs">
            <BarChart3 className="size-6" />
          </span>
          <div>
            <h2
              id={headingId}
              className="relative inline-block font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text)]"
            >
              {bundle.heading || 'Interactive'}{' '}
              <span className="text-[var(--brand)]">
                {bundle.headingHighlight || 'Weightage & Syllabus'}
              </span>{' '}
              {bundle.headingSuffix || 'Explorer'}
              <svg
                className="hidden sm:block absolute -top-2.5 -right-7 size-6 text-[var(--brand)] pointer-events-none"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 14L9 9M11 6L12 2M14 13L20 11"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </h2>
            <p className="mt-1.5 text-sm sm:text-[15px] text-[var(--text-2)] max-w-3xl leading-relaxed">
              {bundle.subtitle}
            </p>
          </div>
        </div>

        <div className="shrink-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-200)] bg-[var(--brand-50)] px-3.5 py-2 text-xs font-semibold text-[var(--brand)] shadow-xs">
            <Clock className="size-3.5 shrink-0" />
            <span>{bundle.headerBadgeText}</span>
          </span>
        </div>
      </div>

      {/* 2. Top Controls Bar (sticky on desktop scroll) */}
      <div className="lg:sticky lg:top-[76px] z-20 rounded-[20px] border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md p-3.5 sm:p-4 shadow-[var(--sh-card)] space-y-3">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          {/* Paper / Stage Toggle Pills */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Select exam paper">
            {bundle.papersOrder.map((pid) => {
              const p = bundle.papers[pid];
              const isActive = paper.id === pid;
              return (
                <button
                  key={pid}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActivePaperId(pid)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[image:var(--grad-brand)] text-white shadow-[0_8px_18px_-8px_rgba(109,40,217,0.55)]'
                      : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:border-[var(--brand-200)] hover:bg-[var(--brand-50)] hover:text-[var(--brand)]'
                  }`}
                >
                  <BookOpen className="size-4" />
                  <span>{p.tabLabel}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[var(--surface-2)] text-[var(--text-3)]'
                    }`}
                  >
                    {p.totalSections}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: Metric, Sort, Search */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Metric Toggle */}
            <div
              className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface-2)] p-0.5"
              role="group"
              aria-label="Chart metric"
            >
              <button
                type="button"
                onClick={() => setMetric('marks')}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  metric === 'marks'
                    ? 'bg-[var(--surface)] text-[var(--brand)] shadow-xs'
                    : 'text-[var(--text-3)] hover:text-[var(--text)]'
                }`}
              >
                Marks ({paper.totalMarks})
              </button>
              <button
                type="button"
                onClick={() => setMetric('questions')}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  metric === 'questions'
                    ? 'bg-[var(--surface)] text-[var(--brand)] shadow-xs'
                    : 'text-[var(--text-3)] hover:text-[var(--text)]'
                }`}
              >
                Questions ({paper.totalQuestions})
              </button>
            </div>

            {/* Sort Toggle */}
            <button
              type="button"
              onClick={() => setSortBy((s) => (s === 'official' ? 'weightage' : 'official'))}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-2)] hover:border-[var(--brand-200)] hover:bg-[var(--brand-50)] hover:text-[var(--brand)] transition-colors cursor-pointer"
            >
              <ArrowUpDown className="size-3.5" />
              <span>
                {sortBy === 'official' ? 'Official Order (A–Z)' : 'Weightage (High to Low)'}
              </span>
            </button>

            {/* Live Search Input */}
            <div className="relative grow sm:grow-0 sm:w-72">
              <Search className="size-4 text-[var(--text-3)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              {!searchQuery && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-9 right-8 top-1/2 -translate-y-1/2 truncate text-xs sm:text-sm text-[var(--text-3)]"
                >
                  {bundle.searchPlaceholder}
                </span>
              )}
              <input
                id={searchInputId}
                name={searchInputId}
                type="text"
                role="searchbox"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={bundle.searchPlaceholder}
                className="w-full rounded-full border border-[var(--border)] bg-[var(--surface-2)]/60 pl-9 pr-8 py-2 text-xs sm:text-sm text-[var(--text)] focus:outline-none focus:border-[var(--brand)] focus:bg-[var(--surface)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={resetSearch}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[var(--text-3)] hover:text-[var(--text)] cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Summary KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-[20px] border border-[var(--brand-200)] bg-[var(--surface)] p-4 shadow-[var(--sh-card)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-3)]">Total Sections</span>
            <span className="grid size-8 place-items-center rounded-xl bg-[var(--brand-50)] text-[var(--brand)]">
              <Layers className="size-4" />
            </span>
          </div>
          <p className="mt-2 font-display text-2xl font-extrabold text-[var(--text)] tabular-nums">
            {paper.totalSections}
          </p>
          <p className="text-xs text-[var(--text-3)] mt-0.5">{paper.shortName} official split</p>
        </div>

        <div className="rounded-[20px] border border-blue-200/80 dark:border-blue-900/50 bg-[var(--surface)] p-4 shadow-[var(--sh-card)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-3)]">Total Questions</span>
            <span className="grid size-8 place-items-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-300">
              <CheckCircle2 className="size-4" />
            </span>
          </div>
          <p className="mt-2 font-display text-2xl font-extrabold text-[var(--text)] tabular-nums">
            {paper.totalQuestions}
          </p>
          <p className="text-xs text-[var(--text-3)] mt-0.5">
            {paper.timerModeLabel || 'Objective MCQs'}
          </p>
        </div>

        <div className="rounded-[20px] border border-emerald-200/80 dark:border-emerald-900/50 bg-[var(--surface)] p-4 shadow-[var(--sh-card)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-3)]">Total Marks</span>
            <span className="grid size-8 place-items-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">
              <Target className="size-4" />
            </span>
          </div>
          <p className="mt-2 font-display text-2xl font-extrabold text-[var(--text)] tabular-nums">
            {paper.totalMarks}
          </p>
          <p className="text-xs text-[var(--text-3)] mt-0.5">
            {paper.negativeMarkingLabel || '+2 marks each · 0 negative'}
          </p>
        </div>

        <div className="rounded-[20px] border border-amber-200/80 dark:border-amber-900/50 bg-[#fffdf7] dark:bg-[var(--surface)] p-4 shadow-[var(--sh-card)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-3)]">Highest Weightage</span>
            <span className="grid size-8 place-items-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300">
              <Sparkles className="size-4" />
            </span>
          </div>
          <p className="mt-2 font-display text-sm sm:text-base font-bold text-[var(--text)] leading-snug">
            {paper.highestWeightageLabel}
          </p>
        </div>
      </div>

      {/* 4. Main Explorer Split View (58% Chart / 42% Detail Inspector) */}
      {visibleSections.length === 0 ? (
        <div className="rounded-[20px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-3">
          <p className="text-base font-bold text-[var(--text)]">
            No syllabus topic matched &ldquo;{searchQuery.trim()}&rdquo;
          </p>
          <p className="text-sm text-[var(--text-2)]">
            Switch papers or reset search filters to see all sections.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={resetSearch}
              className="inline-flex items-center gap-1.5 rounded-full bg-[image:var(--grad-brand)] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              <RotateCcw className="size-3.5" />
              <span>Reset search</span>
            </button>
            {bundle.papersOrder
              .filter((pid) => pid !== paper.id)
              .slice(0, 1)
              .map((otherId) => (
                <button
                  key={otherId}
                  type="button"
                  onClick={() => setActivePaperId(otherId)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)] cursor-pointer"
                >
                  <span>Check {bundle.papers[otherId].shortName}</span>
                </button>
              ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Panel (58% -> 7 cols): Interactive Weightage Bar Chart */}
          <div className="lg:col-span-7 rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 shadow-[var(--sh-card)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text)]">
                  {paper.shortName} Section Weightage
                </h3>
                <p className="text-xs text-[var(--text-3)]">
                  Click any bar to preview · Click &ldquo;View Details&rdquo; to open Subject Topics &amp; Practice
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-2)]">
                {(['High', 'Medium', 'Low'] as SyllabusPriority[]).map((p) => (
                  <span key={p} className="inline-flex items-center gap-1.5">
                    <span className={`size-2.5 rounded-full ${PRIORITY_STYLES[p].dot}`} />
                    <span>{p}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Hover Tooltip Banner */}
            <div
              className="min-h-[34px] rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/70 px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-2)]"
              aria-live="polite"
            >
              {hoveredSection || selectedSection ? (
                (() => {
                  const preview = hoveredSection ?? selectedSection!;
                  return (
                    <>
                      <span className="font-semibold text-[var(--text)]">
                        Section {preview.sectionCode}: {preview.title}
                      </span>
                      <span className="tabular-nums text-[var(--text-3)]">
                        {preview.questions} Qs · {preview.marks} Marks ({preview.percentShare}%)
                        {preview.lockedMinutes ? ` · ${preview.lockedMinutes}m locked` : ''} · {preview.units.length}{' '}
                        {preview.units.length === 1 ? 'unit' : 'units'}
                      </span>
                    </>
                  );
                })()
              ) : (
                <span>Hover a bar for quick stats</span>
              )}
            </div>

            {/* Interactive Subject Links & Bar Chart */}
            <div aria-label={`${paper.title} sections`} className="space-y-2.5">
              {visibleSections.map((sec, idx) => {
                const isSelected = selectedSection?.sectionCode === sec.sectionCode;
                const val = metric === 'marks' ? sec.marks : sec.questions;
                const widthPct = Math.max(12, Math.round((val / maxBarValue) * 100));
                const accent = SECTION_ACCENTS[sec.accent] ?? SECTION_ACCENTS.violet;
                const prio = PRIORITY_STYLES[sec.priority];
                const labelText =
                  metric === 'marks'
                    ? `${sec.marks} Marks (${sec.percentShare}%)`
                    : `${sec.questions} Qs (${sec.percentShare}%)`;
                const bankSub = getSectionBankSubject(sec);
                const subjectTopicsUrl = routes.app.topics({
                  examSlug: bundle.examSlug,
                  subjectId: bankSub.slug,
                  subjectName: sec.title,
                });

                return (
                  <div
                    key={sec.sectionCode}
                    className={`rounded-[16px] border p-3 transition-all duration-200 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 group ${
                      isSelected
                        ? 'border-[var(--brand)] ring-2 ring-[var(--brand)]/20 bg-[var(--brand-50)]/60 dark:bg-[var(--brand-950)]/20 shadow-xs'
                        : `${accent.border} bg-[var(--surface)] hover:-translate-y-0.5 hover:shadow-[var(--sh-sm)]`
                    }`}
                  >
                    <button
                      ref={(el) => {
                        optionRefs.current[sec.sectionCode] = el;
                      }}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectSection(sec.sectionCode, true)}
                      onMouseEnter={() => setHoveredSection(sec)}
                      onMouseLeave={() => setHoveredSection(null)}
                      onFocus={() => setHoveredSection(sec)}
                      onBlur={() => setHoveredSection(null)}
                      onKeyDown={(e) => handleBarKeyDown(e, idx)}
                      className="flex-1 min-w-0 w-full text-left cursor-pointer space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`grid size-8 shrink-0 place-items-center rounded-xl text-sm font-bold ${accent.iconBg}`}
                          >
                            {sec.icon}
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="inline-flex items-center justify-center rounded-md bg-[var(--surface-2)] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[var(--text-2)]">
                                {sec.sectionCode}
                              </span>
                              <span className="font-display text-sm font-bold text-[var(--text)] truncate">
                                {highlightMatch(sec.title, searchQuery)}
                              </span>
                              {sec.lockedMinutes && (
                                <span className="inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                                  {sec.lockedMinutes}m
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <span className="shrink-0 text-xs font-bold text-[var(--text)] tabular-nums">
                          {labelText}
                        </span>
                      </div>

                      <div className="h-2.5 w-full rounded-full bg-[var(--surface-2)] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ease-out ${prio.bar}`}
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </button>

                    <a
                      href={subjectTopicsUrl}
                      title={`Open ${sec.title} topics & practice`}
                      aria-label={`View Details for ${sec.title}`}
                      onClick={(e) => {
                        if (onPracticeClick) {
                          e.preventDefault();
                          navigateToPractice(sec);
                        }
                      }}
                      className={`self-end sm:self-center shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors shadow-xs ${
                        isSelected
                          ? 'border-[var(--brand)] bg-[var(--brand)] text-white hover:opacity-90'
                          : 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white'
                      }`}
                    >
                      <span>View Details</span>
                      <ChevronRight className="size-3.5 shrink-0" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Panel (42% -> 5 cols): Interactive Subject Practice & Topic Selector */}
          <div
            ref={detailRef}
            className="lg:col-span-5 lg:sticky lg:top-[168px] rounded-[20px] border border-[var(--brand-200)] bg-[var(--surface)] p-4 sm:p-5 shadow-[var(--sh-card)] space-y-4"
          >
            {selectedSection && (() => {
              const bankSub = getSectionBankSubject(selectedSection);
              const subjectBankCount = bankSub.count;
              const activeUnitBankCount = activeUnit
                ? (topicQuestionCounts[activeUnit.topicSlug] ?? 0)
                : subjectBankCount;
              const targetBankCount = activeUnit ? activeUnitBankCount : subjectBankCount;
              const fallbackToSubjectMix = Boolean(
                activeUnit && activeUnitBankCount === 0 && subjectBankCount > 0,
              );
              const launchPoolCount = fallbackToSubjectMix ? subjectBankCount : targetBankCount;
              const activeSet =
                activeScopeSets.find((s) => s.setNumber === selectedSetNumber) ??
                activeScopeSets[0] ??
                null;
              const activeSetRecord = activeSet ? setRecordsBySet[activeSet.setNumber] : undefined;
              const resolvedLaunchCount =
                activeSet?.questionCount ??
                (launchPoolCount > 0 ? Math.min(25, launchPoolCount) : selectedSection.questions);
              const fullTopicPageHref = routes.app.topics({
                examSlug: bundle.examSlug,
                subjectId: bankSub.slug,
                subjectName: selectedSection.title,
                ...(activeUnit && activeUnitBankCount > 0 ? { topicId: activeUnit.topicSlug } : {}),
              });

              return (
                <>
                  <div className="space-y-2 pb-3 border-b border-[var(--border)]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--brand-200)] bg-[var(--brand-50)] px-2.5 py-1 text-xs font-bold text-[var(--brand)]">
                        <span>{selectedSection.icon}</span>
                        <span>Subject Practice · Section {selectedSection.sectionCode}</span>
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${PRIORITY_STYLES[selectedSection.priority].pill}`}
                      >
                        <span
                          className={`size-1.5 rounded-full ${PRIORITY_STYLES[selectedSection.priority].dot}`}
                        />
                        <span>{PRIORITY_STYLES[selectedSection.priority].label}</span>
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-[var(--text)] leading-snug">
                      {highlightMatch(selectedSection.title, searchQuery)}
                    </h3>
                    {selectedSection.titleHi && (
                      <p lang="hi" className="text-xs text-[var(--text-3)]">
                        {selectedSection.titleHi}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-semibold tabular-nums">
                      <span className="rounded-lg bg-[var(--surface-2)] px-2.5 py-1 text-[var(--text)]">
                        {selectedSection.questions} Questions
                      </span>
                      <span className="rounded-lg bg-[var(--surface-2)] px-2.5 py-1 text-[var(--text)]">
                        {selectedSection.marks} Marks
                      </span>
                      <span className="rounded-lg bg-[var(--surface-2)] px-2.5 py-1 text-[var(--text-2)]">
                        {selectedSection.percentShare}% of {paper.shortName}
                      </span>
                      {selectedSection.markingRule && (
                        <span className="rounded-lg bg-violet-50 dark:bg-violet-950/40 px-2.5 py-1 text-violet-800 dark:text-violet-200">
                          {selectedSection.markingRule}
                        </span>
                      )}
                      {subjectBankCount > 0 && (
                        <span className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 text-emerald-700 dark:text-emerald-300">
                          {subjectBankCount} bank Qs
                        </span>
                      )}
                    </div>
                  </div>

                  {selectedSection.sharedPoolNote && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 dark:border-amber-900/50 dark:bg-amber-950/30 p-3 text-xs text-[var(--text-2)] leading-relaxed">
                      <strong className="text-[var(--text)]">Pattern Note:</strong>{' '}
                      {selectedSection.sharedPoolNote}
                    </div>
                  )}

                  {/* Full Subject Scope Selector + Official Units & Chapters */}
                  <div className="space-y-3.5 py-0.5 max-h-[460px] overflow-y-auto pr-1">
                    <button
                      type="button"
                      onClick={selectSectionScope}
                      className={`w-full text-left rounded-2xl border p-3 transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        !activeUnit
                          ? 'border-[var(--brand)] ring-2 ring-[var(--brand)]/20 bg-[var(--brand-50)]/60 dark:bg-[var(--brand-950)]/20'
                          : 'border-[var(--border)] bg-[var(--surface-2)]/40 hover:border-[var(--brand-200)]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-[var(--text)]">
                          Full Subject (All {selectedSection.units.length}{' '}
                          {selectedSection.units.length === 1 ? 'Topic' : 'Topics'})
                        </p>
                        <p className="text-[11px] text-[var(--text-3)]">
                          {subjectBankCount > 0
                            ? `${subjectBankCount} bank questions across this entire subject`
                            : `Combined ${paper.shortName} mock`}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                          !activeUnit
                            ? 'bg-[var(--brand)] text-white'
                            : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)]'
                        }`}
                      >
                        {!activeUnit && <Check className="size-3" />}
                        <span>{!activeUnit ? 'Selected' : 'Select All'}</span>
                      </span>
                    </button>

                    {selectedSection.units.map((unit, uIdx) => {
                      const isShared = unit.poolType === 'Shared Pool';
                      const unitHasMatch =
                        queryLower.length > 0 &&
                        (unit.title.toLowerCase().includes(queryLower) ||
                          unit.chapters.some((c) => c.toLowerCase().includes(queryLower)));
                      const isExpanded = unitHasMatch || (expandedUnitIds[unit.id] ?? true);
                      const isUnitSelected = activeUnit?.id === unit.id;
                      const chosenChapter = isUnitSelected ? activeChapter : null;
                      const bankCount = topicQuestionCounts[unit.topicSlug] ?? 0;

                      return (
                        <div
                          key={unit.id}
                          className={`rounded-2xl border p-3.5 space-y-2.5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(79,70,229,0.22)] ${
                            isUnitSelected
                              ? 'border-[var(--brand)] ring-2 ring-[var(--brand)]/20 bg-[var(--brand-50)]/50 dark:bg-[var(--brand-950)]/20 shadow-[0_8px_20px_-8px_rgba(79,70,229,0.25)]'
                              : unitHasMatch
                                ? 'border-[var(--brand)] bg-[var(--brand-50)]/30 shadow-sm'
                                : 'border-[var(--border)] bg-[var(--surface-2)]/40 hover:border-[var(--brand-200)] shadow-[0_4px_12px_-4px_rgba(15,23,42,0.08)]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => selectUnitTopic(unit.id)}
                              className="text-left space-y-1 min-w-0 flex-1 cursor-pointer group"
                            >
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs font-bold text-[var(--text-3)] tabular-nums">
                                  {uIdx + 1}.
                                </span>
                                <h4 className="text-sm font-bold text-[var(--text)] group-hover:text-[var(--brand)] leading-snug">
                                  {highlightMatch(unit.title, searchQuery)}
                                </h4>
                                {isUnitSelected && (
                                  <span className="inline-flex items-center gap-0.5 rounded-full bg-[var(--brand)] px-2 py-0.5 text-[10px] font-bold text-white">
                                    <Check className="size-2.5" /> Selected
                                  </span>
                                )}
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5 text-[11px] tabular-nums">
                                <span
                                  className={`rounded-full border px-2.5 py-[2px] leading-4 font-semibold whitespace-nowrap ${
                                    isShared
                                      ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300'
                                      : 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300'
                                  }`}
                                >
                                  {isShared ? 'Shared Pool' : 'Fixed'} · {formatSyllabusQuestionsLabel(unit)} · {formatSyllabusMarksLabel(unit)}
                                </span>
                                {bankCount > 0 && (
                                  <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 font-semibold text-emerald-700 dark:text-emerald-300">
                                    {bankCount} bank Qs
                                  </span>
                                )}
                              </div>
                            </button>

                            <button
                              type="button"
                              onClick={() => navigateToPractice(selectedSection, unit)}
                              className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[var(--brand)] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 transition-opacity cursor-pointer"
                            >
                              <span>Practice MCQs</span>
                              <span aria-hidden="true">-&gt;</span>
                            </button>
                          </div>

                          {unit.chapters.length > 0 && (
                            <div className="pt-1">
                              <button
                                type="button"
                                onClick={() => toggleUnitChapters(unit.id)}
                                className="text-[11px] font-semibold text-[var(--text-3)] hover:text-[var(--brand)] mb-1.5 cursor-pointer"
                              >
                                {isExpanded
                                  ? `Hide chapters (${unit.chapters.length})`
                                  : `Show chapters (${unit.chapters.length})`}
                              </button>
                              {isExpanded && (
                                <div className="mt-1 flex flex-wrap gap-x-2 gap-y-2">
                                  {unit.chapters.map((chapter) => {
                                    const isChapterSelected = chosenChapter === chapter;
                                    return (
                                      <button
                                        key={chapter}
                                        type="button"
                                        onClick={() => toggleChapterChip(unit.id, chapter)}
                                        aria-pressed={isChapterSelected}
                                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-[2px] text-xs leading-4 font-semibold transition-all duration-200 ease-out cursor-pointer hover:-translate-y-0.5 hover:scale-[1.03] active:translate-y-0 ${
                                          isChapterSelected
                                            ? 'border-[var(--brand)] bg-[var(--brand)] text-white shadow-[0_6px_14px_-3px_rgba(109,40,217,0.45)]'
                                            : 'border-slate-300 bg-slate-200/85 text-slate-950 shadow-[0_2px_6px_-2px_rgba(15,23,42,0.16)] hover:border-[var(--brand)] hover:shadow-[0_6px_12px_-3px_rgba(79,70,229,0.25)] dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
                                        }`}
                                      >
                                        {isChapterSelected && <Check className="size-2.5 shrink-0" />}
                                        <span>{highlightMatch(chapter, searchQuery)}</span>
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Interactive Practice Setup Footer */}
                  <div className="pt-3 border-t border-[var(--border)] space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--brand)]">
                          <SlidersHorizontal className="size-3.5" />
                          <span>Practice Setup</span>
                        </p>
                        <p className="text-xs font-semibold text-[var(--text)] mt-0.5 truncate">
                          {activeUnit
                            ? `${activeUnit.title}${activeChapter ? ` · ${activeChapter}` : ''}`
                            : `Full Subject: ${selectedSection.title}`}
                        </p>
                        {fallbackToSubjectMix && (
                          <p className="text-[11px] text-amber-700 dark:text-amber-300 mt-0.5">
                            No tagged Qs in this sub-unit yet — launches full subject mix ({subjectBankCount} Qs)
                          </p>
                        )}
                      </div>
                      <span className="shrink-0 rounded-md bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-2)] tabular-nums">
                        {launchPoolCount > 0
                          ? `${activeScopeSets.length} ${activeScopeSets.length === 1 ? 'Set' : 'Sets'} · ${launchPoolCount} Qs`
                          : 'Mock ready'}
                      </span>
                    </div>

                    {launchPoolCount > 0 && activeScopeSets.length > 0 && (
                      <PracticeSetGrid
                        variant="compact"
                        sets={activeScopeSets}
                        recordsBySet={setRecordsBySet}
                        selectedSetNumber={activeSet?.setNumber ?? 1}
                        onSelectSet={setSelectedSetNumber}
                        filterChapter={fallbackToSubjectMix ? null : activeChapter}
                        onClearChapterFilter={
                          activeUnit
                            ? () =>
                                setSelectedChapterByUnit((prev) => ({
                                  ...prev,
                                  [activeUnit.id]: null,
                                }))
                            : undefined
                        }
                      />
                    )}

                    {activeSetRecord && (
                      <p className="text-[11px] text-[var(--text-2)] bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-900/50 rounded-lg px-2.5 py-1.5 tabular-nums">
                        Last score on Set {activeSet?.setNumber}:{' '}
                        <strong className="text-[var(--text)]">
                          {activeSetRecord.marks}/{activeSetRecord.maxMarks} Marks (
                          {activeSetRecord.accuracy}%)
                        </strong>
                        {activeSetRecord.attemptsCount > 1 && (
                          <span className="ml-1.5 text-[var(--text-3)]">
                            · Best {activeSetRecord.bestMarks}/{activeSetRecord.maxMarks}
                          </span>
                        )}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <a
                        href={fullTopicPageHref}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-2)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
                      >
                        <span>All Sets &amp; Scores</span>
                        <ChevronRight className="size-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          navigateToPractice(
                            selectedSection,
                            fallbackToSubjectMix ? undefined : (activeUnit ?? undefined),
                            {
                              chapter: fallbackToSubjectMix ? null : activeChapter,
                              count: resolvedLaunchCount,
                              setNum: activeSet?.setNumber ?? 1,
                            },
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-full bg-[image:var(--grad-brand)] px-4 py-2 text-xs font-bold text-white shadow-xs hover:opacity-95 transition-opacity cursor-pointer"
                      >
                        <span>
                          {launchPoolCount > 0 && activeSet
                            ? activeSetRecord
                              ? `Re-attempt Set ${activeSet.setNumber} (${resolvedLaunchCount} Qs)`
                              : `Start Set ${activeSet.setNumber} (${resolvedLaunchCount} Qs)`
                            : `Practise ${paper.shortName} Mock`}
                        </span>
                        <ChevronRight className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* 5. Bottom Insight Banner */}
      <div className="rounded-[20px] border border-emerald-200 dark:border-emerald-900/50 bg-gradient-to-r from-emerald-50/80 via-[var(--surface)] to-violet-50/70 dark:from-emerald-950/30 dark:via-[var(--surface)] dark:to-violet-950/20 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-sm font-bold text-[var(--text)]">{bundle.insightBanner.title}</p>
          <p className="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed">
            {bundle.insightBanner.body}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setActivePaperId(bundle.insightBanner.targetPaperId)}
          className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-emerald-300 dark:border-emerald-800 bg-[var(--surface)] px-4 py-2 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 transition-colors cursor-pointer"
        >
          <span>{bundle.insightBanner.ctaLabel}</span>
          <ChevronRight className="size-3.5" />
        </button>
      </div>
    </section>
  );
}
