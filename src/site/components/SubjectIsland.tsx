import * as React from 'react';
import { SiteProviders } from '../providers/SiteProviders';
import { useExam } from '../../mobile/context/ExamContext';
import { AVAILABLE_EXAMS } from '../../mobile/types/exam';
import { loadHierarchy, getSubjectBySlug, loadSubjectQuestions } from '../../engine/data';
import {
  buildPracticeSetsFromPool,
  getPracticeSetRecordsForScope,
} from '../../engine/practiceSets';
import type { PracticeSetRecord, WebQuestion } from '../../engine/types';
import { toast } from 'sonner';
import { subjectApi } from '../../mobile/services/api/subjectApi';
import { performanceApi } from '../../mobile/services/api/performanceApi';
import { SUBJECT_METAS } from '../lib/subjectMeta';
import { routes } from '../lib/routes';
import {
  getExamSubjectSyllabus,
  getExamSyllabusBundle,
  getExamTopicSyllabus,
} from '../../data/examSyllabus';
import {
  formatSyllabusMarksLabel,
  formatSyllabusQuestionsLabel,
} from '../../data/syllabusTypes';
import { PracticeSetupPanel } from './PracticeSetupPanel';
import { Breadcrumb } from './Breadcrumb';
import { Button } from '@/components/ui/button';
import type { Subject } from '../../mobile/types/subject';
import type { Topic } from '../../mobile/types/topic';
import type { UserPerformanceSummary } from '../../mobile/types/performance';
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  Check,
  ChevronsUpDown,
  Compass,
  Cpu,
  FileText,
  Globe,
  Landmark,
  Layers,
  Scale,
  Shield,
} from 'lucide-react';

const TOPIC_THEMES = [
  {
    card: 'border-violet-300/90 dark:border-violet-800/60 bg-gradient-to-br from-violet-50/90 via-white/95 to-fuchsia-50/55 dark:from-violet-950/35 dark:via-[var(--surface)] dark:to-fuchsia-950/20 shadow-[0_12px_30px_-10px_rgba(109,40,217,0.28),0_4px_12px_-4px_rgba(15,23,42,0.09)]',
    selected: 'ring-2 ring-violet-400/45 border-violet-500 shadow-[0_18px_38px_-10px_rgba(109,40,217,0.42),0_6px_14px_-4px_rgba(15,23,42,0.12)]',
    orb: 'bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-[0_6px_16px_-4px_rgba(124,58,237,0.55)] ring-4 ring-violet-100/90 dark:ring-violet-900/50',
    num: 'text-violet-500/85 dark:text-violet-300',
    Icon: Landmark,
  },
  {
    card: 'border-sky-300/90 dark:border-sky-800/60 bg-gradient-to-br from-sky-50/85 via-white/95 to-cyan-50/50 dark:from-sky-950/35 dark:via-[var(--surface)] dark:to-cyan-950/20 shadow-[0_12px_30px_-10px_rgba(2,132,199,0.26),0_4px_12px_-4px_rgba(15,23,42,0.09)]',
    selected: 'ring-2 ring-sky-400/45 border-sky-500 shadow-[0_18px_38px_-10px_rgba(2,132,199,0.38),0_6px_14px_-4px_rgba(15,23,42,0.12)]',
    orb: 'bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-[0_6px_16px_-4px_rgba(14,165,233,0.52)] ring-4 ring-sky-100/90 dark:ring-sky-900/50',
    num: 'text-sky-600/80 dark:text-sky-300',
    Icon: Shield,
  },
  {
    card: 'border-amber-300/85 dark:border-amber-800/60 bg-gradient-to-br from-amber-50/85 via-white/95 to-orange-50/50 dark:from-amber-950/35 dark:via-[var(--surface)] dark:to-orange-950/20 shadow-[0_12px_30px_-10px_rgba(217,119,6,0.26),0_4px_12px_-4px_rgba(15,23,42,0.09)]',
    selected: 'ring-2 ring-amber-400/45 border-amber-500 shadow-[0_18px_38px_-10px_rgba(217,119,6,0.38),0_6px_14px_-4px_rgba(15,23,42,0.12)]',
    orb: 'bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-[0_6px_16px_-4px_rgba(245,158,11,0.5)] ring-4 ring-amber-100/90 dark:ring-amber-900/50',
    num: 'text-amber-600/80 dark:text-amber-300',
    Icon: BookMarked,
  },
  {
    card: 'border-emerald-300/85 dark:border-emerald-800/60 bg-gradient-to-br from-emerald-50/85 via-white/95 to-teal-50/50 dark:from-emerald-950/35 dark:via-[var(--surface)] dark:to-teal-950/20 shadow-[0_12px_30px_-10px_rgba(5,150,105,0.26),0_4px_12px_-4px_rgba(15,23,42,0.09)]',
    selected: 'ring-2 ring-emerald-400/45 border-emerald-500 shadow-[0_18px_38px_-10px_rgba(5,150,105,0.38),0_6px_14px_-4px_rgba(15,23,42,0.12)]',
    orb: 'bg-gradient-to-br from-emerald-400 to-teal-600 text-white shadow-[0_6px_16px_-4px_rgba(16,185,129,0.5)] ring-4 ring-emerald-100/90 dark:ring-emerald-900/50',
    num: 'text-emerald-600/80 dark:text-emerald-300',
    Icon: Compass,
  },
  {
    card: 'border-rose-300/85 dark:border-rose-800/60 bg-gradient-to-br from-rose-50/85 via-white/95 to-pink-50/50 dark:from-rose-950/35 dark:via-[var(--surface)] dark:to-pink-950/20 shadow-[0_12px_30px_-10px_rgba(225,29,72,0.24),0_4px_12px_-4px_rgba(15,23,42,0.09)]',
    selected: 'ring-2 ring-rose-400/45 border-rose-500 shadow-[0_18px_38px_-10px_rgba(225,29,72,0.36),0_6px_14px_-4px_rgba(15,23,42,0.12)]',
    orb: 'bg-gradient-to-br from-rose-400 to-pink-600 text-white shadow-[0_6px_16px_-4px_rgba(244,63,94,0.5)] ring-4 ring-rose-100/90 dark:ring-rose-900/50',
    num: 'text-rose-500/80 dark:text-rose-300',
    Icon: Scale,
  },
  {
    card: 'border-indigo-300/85 dark:border-indigo-800/60 bg-gradient-to-br from-indigo-50/85 via-white/95 to-violet-50/50 dark:from-indigo-950/35 dark:via-[var(--surface)] dark:to-violet-950/20 shadow-[0_12px_30px_-10px_rgba(79,70,229,0.26),0_4px_12px_-4px_rgba(15,23,42,0.09)]',
    selected: 'ring-2 ring-indigo-400/45 border-indigo-500 shadow-[0_18px_38px_-10px_rgba(79,70,229,0.38),0_6px_14px_-4px_rgba(15,23,42,0.12)]',
    orb: 'bg-gradient-to-br from-indigo-400 to-violet-600 text-white shadow-[0_6px_16px_-4px_rgba(99,102,241,0.5)] ring-4 ring-indigo-100/90 dark:ring-indigo-900/50',
    num: 'text-indigo-500/80 dark:text-indigo-300',
    Icon: Cpu,
  },
  {
    card: 'border-teal-300/85 dark:border-teal-800/60 bg-gradient-to-br from-teal-50/85 via-white/95 to-sky-50/50 dark:from-teal-950/35 dark:via-[var(--surface)] dark:to-sky-950/20 shadow-[0_12px_30px_-10px_rgba(13,148,136,0.26),0_4px_12px_-4px_rgba(15,23,42,0.09)]',
    selected: 'ring-2 ring-teal-400/45 border-teal-500 shadow-[0_18px_38px_-10px_rgba(13,148,136,0.38),0_6px_14px_-4px_rgba(15,23,42,0.12)]',
    orb: 'bg-gradient-to-br from-teal-400 to-cyan-600 text-white shadow-[0_6px_16px_-4px_rgba(20,184,166,0.5)] ring-4 ring-teal-100/90 dark:ring-teal-900/50',
    num: 'text-teal-600/80 dark:text-teal-300',
    Icon: Globe,
  },
] as const;

const CHAPTER_PASTELS = [
  'border-rose-300/90 bg-gradient-to-r from-rose-100 to-purple-100 text-slate-950 shadow-[0_3px_8px_-2px_rgba(15,23,42,0.14),0_1px_3px_0_rgba(15,23,42,0.08)] dark:border-rose-700/70 dark:from-rose-900/60 dark:to-purple-900/55 dark:text-white',
  'border-sky-300/90 bg-gradient-to-r from-sky-100 to-indigo-100 text-slate-950 shadow-[0_3px_8px_-2px_rgba(15,23,42,0.14),0_1px_3px_0_rgba(15,23,42,0.08)] dark:border-sky-700/70 dark:from-sky-900/60 dark:to-indigo-900/55 dark:text-white',
  'border-emerald-300/90 bg-gradient-to-r from-emerald-100 to-teal-100 text-slate-950 shadow-[0_3px_8px_-2px_rgba(15,23,42,0.14),0_1px_3px_0_rgba(15,23,42,0.08)] dark:border-emerald-700/70 dark:from-emerald-900/60 dark:to-teal-900/55 dark:text-white',
  'border-violet-300/90 bg-gradient-to-r from-violet-100 to-sky-100 text-slate-950 shadow-[0_3px_8px_-2px_rgba(15,23,42,0.14),0_1px_3px_0_rgba(15,23,42,0.08)] dark:border-violet-700/70 dark:from-violet-900/60 dark:to-sky-900/55 dark:text-white',
] as const;

function SubjectInner() {
  const { activeExam, setActiveExam } = useExam();

  const [subject, setSubject] = React.useState<Subject | null>(null);
  const [topics, setTopics] = React.useState<Topic[]>([]);
  const [selectedTopic, setSelectedTopic] = React.useState<Topic | null>(null);
  const [isSubjectMixed, setIsSubjectMixed] = React.useState(false);
  const [subjectQuestions, setSubjectQuestions] = React.useState<WebQuestion[]>([]);
  const [subjectMixedRecords, setSubjectMixedRecords] = React.useState<Record<number, PracticeSetRecord>>({});
  const [perf, setPerf] = React.useState<UserPerformanceSummary | null>(null);
  const [filter, setFilter] = React.useState<'all' | 'weak' | 'not-started'>('all');
  const [sortMode, setSortMode] = React.useState<'official' | 'accuracy-desc' | 'accuracy-asc' | 'status'>('official');
  const [selectedChapterByTopic, setSelectedChapterByTopic] = React.useState<Record<string, string | null>>({});
  const [loading, setLoading] = React.useState(true);

  const [studyPlanItemId, setStudyPlanItemId] = React.useState<string | null>(null);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const subId = params.get('subjectId') || 'quantitative-aptitude';
    const targetTopicId = params.get('topicId');
    const planItemId = params.get('studyPlanItemId');
    if (planItemId) setStudyPlanItemId(planItemId);

    let cancelled = false;
    loadHierarchy().then(async () => {
      // The subject's own exam wins (links from search/mega menu may omit examSlug).
      const raw = getSubjectBySlug(subId) as any;
      const subjectExam: string | undefined =
        typeof raw?.examId === 'string' ? raw.examId : raw?.examId?._id || raw?.examId?.slug;
      const examParam = subjectExam || params.get('examSlug') || activeExam.slug;
      if (examParam !== activeExam.slug && AVAILABLE_EXAMS.some((e) => e.slug === examParam)) {
        // Practice filters questions by the active exam, so switch first (W2 §6)
        await setActiveExam(examParam);
        const name = AVAILABLE_EXAMS.find((e) => e.slug === examParam)?.name ?? examParam;
        toast.success(`Switched to ${name}`);
        return; // the effect re-runs with the new active exam
      }
      if (cancelled) return;
      loadFor(examParam);
    });
    return () => {
      cancelled = true;
    };

    function loadFor(examParam: string) {
    Promise.all([
      subjectApi.getSubjects(examParam).catch(() => []),
      subjectApi.getTopics(subId, examParam).catch(() => []),
      performanceApi.getPerformanceSummary(examParam).catch(() => null),
      loadSubjectQuestions(subId).catch(() => []),
      getPracticeSetRecordsForScope(examParam, subId, 'mixed').catch(() => ({})),
    ]).then(([subs, topList, perfSummary, rawQuestions, mixedRecs]) => {
      const foundSub = subs.find((s) => s.slug === subId) || subs[0] || null;
      const sortedTopics = [...topList].sort((a, b) => {
        const orderA = getExamTopicSyllabus(examParam, a.slug)?.order ?? 999;
        const orderB = getExamTopicSyllabus(examParam, b.slug)?.order ?? 999;
        return orderA - orderB;
      });
      setSubject(foundSub);
      setTopics(sortedTopics);
      setPerf(perfSummary);
      setSubjectQuestions(rawQuestions);
      setSubjectMixedRecords(mixedRecs);

      if (targetTopicId === 'mixed') {
        setIsSubjectMixed(true);
        if (sortedTopics.length > 0) {
          setSelectedTopic(
            sortedTopics.find((t) => (t.totalQuestions || 0) > 0) ?? sortedTopics[0],
          );
        }
      } else if (targetTopicId) {
        setIsSubjectMixed(false);
        const foundTopic = sortedTopics.find((t) => (t._id || t.slug) === targetTopicId);
        if (foundTopic) {
          setSelectedTopic(foundTopic);
        } else if (sortedTopics.length > 0) {
          setSelectedTopic(
            sortedTopics.find((t) => (t.totalQuestions || 0) > 0) ?? sortedTopics[0],
          );
        }
      } else if (sortedTopics.length > 0) {
        setIsSubjectMixed(false);
        setSelectedTopic(
          sortedTopics.find((t) => (t.totalQuestions || 0) > 0) ?? sortedTopics[0],
        );
      }

      setLoading(false);
    });
    }
  }, [activeExam.slug]);

  const meta = subject ? SUBJECT_METAS[subject.slug] || {
    icon: '📚',
    badge: 'Subject Module',
    color: '#2563eb',
    bgLight: '#eff6ff',
    tagline: subject.description || '',
  } : null;

  const subjectPerf = perf?.subjects?.find((s) => s.subjectId === subject?.slug);
  const subjectAttempted = subjectPerf?.attempted || 0;
  const subjectAccuracy = subjectPerf?.attempted ? Math.round(subjectPerf.accuracy) : null;
  const subjectTotalQuestions = subject?.totalQuestions || 0;

  // Filter topics
  const filteredTopics = topics.filter((t) => {
    const tId = t._id || t.slug;
    const tMetric = perf?.topics?.find((m) => m.topicId === tId);
    if (filter === 'all') return true;
    if (filter === 'weak') {
      return tMetric?.status === 'CRITICAL' || tMetric?.status === 'NEEDS_PRACTICE';
    }
    if (filter === 'not-started') {
      return !tMetric || tMetric.attempted === 0;
    }
    return true;
  });

  const examSubjectMeta = subject ? getExamSubjectSyllabus(activeExam.slug, subject.slug) : null;
  const selectedTopicMeta = selectedTopic
    ? getExamTopicSyllabus(activeExam.slug, selectedTopic.slug)
    : null;
  const selectedMetric = selectedTopic
    ? perf?.topics?.find((m) => m.topicId === (selectedTopic._id || selectedTopic.slug)) || null
    : null;

  const weakCount = React.useMemo(
    () =>
      topics.filter((t) => {
        const tId = t._id || t.slug;
        const m = perf?.topics?.find((x) => x.topicId === tId);
        return m?.status === 'CRITICAL' || m?.status === 'NEEDS_PRACTICE';
      }).length,
    [topics, perf],
  );

  const notStartedCount = React.useMemo(
    () =>
      topics.filter((t) => {
        const tId = t._id || t.slug;
        const m = perf?.topics?.find((x) => x.topicId === tId);
        return !m || m.attempted === 0;
      }).length,
    [topics, perf],
  );

  const startedTopicsCount = Math.max(0, topics.length - notStartedCount);
  const progressPct = topics.length > 0 ? Math.round((startedTopicsCount / topics.length) * 100) : 0;

  const hasExamBundle = Boolean(getExamSyllabusBundle(activeExam.slug));
  const backHref = hasExamBundle
    ? routes.examPage(activeExam.slug, 'practice')
    : `/${activeExam.slug}/`;
  const displaySubjectTitle = examSubjectMeta?.section.title || subject?.name || 'Subject Topics';
  const subjectFallbackChapters = React.useMemo(() => {
    const unitChapters = topics.flatMap((t) => {
      const metaForTopic = getExamTopicSyllabus(activeExam.slug, t.slug);
      if (metaForTopic?.chapters?.length) return metaForTopic.chapters;
      return t.name ? [t.name] : [];
    });
    return Array.from(new Set(unitChapters));
  }, [topics, activeExam.slug]);
  const subjectSets = React.useMemo(
    () =>
      buildPracticeSetsFromPool(subjectQuestions, {
        topicTitle: displaySubjectTitle,
        fallbackChapters: subjectFallbackChapters,
      }),
    [subjectQuestions, displaySubjectTitle, subjectFallbackChapters],
  );
  const nextSubjectSet = React.useMemo(
    () =>
      subjectSets.find((s) => !subjectMixedRecords[s.setNumber]) ??
      subjectSets[0] ??
      null,
    [subjectSets, subjectMixedRecords],
  );
  const activeScopeSets = React.useMemo(() => {
    if (isSubjectMixed) return subjectSets;
    if (!selectedTopic) return [];
    const targetSlug = selectedTopic.slug || selectedTopic._id;
    const pool = subjectQuestions.filter((q) => q.topicId === targetSlug);
    const topicMeta = getExamTopicSyllabus(activeExam.slug, selectedTopic.slug);
    return buildPracticeSetsFromPool(pool, {
      topicTitle: topicMeta?.title || selectedTopic.name,
      fallbackChapters: topicMeta?.chapters ?? [],
    });
  }, [isSubjectMixed, subjectSets, selectedTopic, subjectQuestions, activeExam.slug]);

  const handleToggleChapter = (t: Topic, ch: string) => {
    setIsSubjectMixed(false);
    setSelectedTopic(t);
    setSelectedChapterByTopic((prev) => ({
      ...prev,
      [t.slug]: prev[t.slug] === ch ? null : ch,
    }));
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-12 rounded-2xl bg-[var(--surface-2)]" />
        <div className="h-28 rounded-[22px] bg-[var(--surface-2)]" />
        <div className="h-96 rounded-[24px] bg-[var(--surface-2)]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 1. Compact Back + Module Header + Overall Progress Strip */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <a
            href={backHref}
            aria-label="Back to subjects"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors shadow-xs"
          >
            <ArrowLeft className="size-4" />
          </a>

          <div className="min-w-0">
            <Breadcrumb
              items={[
                { label: 'Exams', href: '/exams' },
                {
                  label: hasExamBundle ? `${activeExam.name} Practice` : activeExam.name,
                  href: backHref,
                },
                { label: displaySubjectTitle },
              ]}
            />
            <div className="flex flex-wrap items-center gap-2 mt-1">
              <BookOpen className="size-5 text-[var(--brand)] shrink-0" />
              <h1 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--text)]">
                {displaySubjectTitle}
              </h1>
              <span className="text-[var(--text-3)] hidden sm:inline">—</span>
              <span className="inline-flex items-center rounded-full border border-[var(--brand-200)] bg-[var(--brand-50)] px-3 py-0.5 text-xs font-bold text-[var(--brand)]">
                {examSubjectMeta
                  ? `${examSubjectMeta.paper.shortName} · Section ${examSubjectMeta.section.sectionCode}`
                  : meta?.badge || 'Practice Module'}
              </span>
            </div>
            {examSubjectMeta && (
              <p className="text-xs text-[var(--text-3)] mt-0.5">
                {examSubjectMeta.section.titleHi && (
                  <span lang="hi" className="mr-2">
                    {examSubjectMeta.section.titleHi} ·
                  </span>
                )}
                <span>
                  {examSubjectMeta.section.questions} Exam Qs · {examSubjectMeta.section.marks} Marks (
                  {examSubjectMeta.section.percentShare}% of {examSubjectMeta.paper.shortName})
                  {examSubjectMeta.section.lockedMinutes
                    ? ` · ${examSubjectMeta.section.lockedMinutes} min locked`
                    : ''}
                </span>
                {subjectAccuracy !== null && <span> · {subjectAccuracy}% accuracy</span>}
              </p>
            )}
          </div>
        </div>

        {/* Overall Progress Card */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-xs min-w-[235px] shrink-0">
          <div className="flex items-center justify-between gap-4 text-xs font-bold mb-1.5">
            <span className="text-[var(--text-2)]">Overall Progress</span>
            <span className="tabular-nums text-[var(--text)]">
              {progressPct}%{' '}
              <span className="font-medium text-[var(--text-3)]">
                ({startedTopicsCount}/{topics.length} topics)
              </span>
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-[var(--brand-50)] dark:bg-[var(--surface-2)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[image:var(--grad-brand)] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* 2. Full Subject Mixed Practice Banner Card */}
      {subject && (
        <div className="rounded-[22px] border border-[var(--brand-200)]/70 bg-gradient-to-r from-amber-50/80 via-[var(--surface)] to-violet-50/80 dark:from-amber-950/20 dark:via-[var(--surface)] dark:to-violet-950/25 p-4 sm:p-5 shadow-[var(--sh-card)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <span
              className="grid size-14 sm:size-16 shrink-0 place-items-center rounded-2xl border border-amber-200/80 dark:border-amber-900/40 text-3xl shadow-xs"
              style={{ background: meta?.bgLight || '#fef3c7' }}
            >
              {examSubjectMeta?.section.icon || meta?.icon || '📚'}
            </span>
            <div className="min-w-0">
              <h2 className="font-display text-base sm:text-lg font-extrabold text-[var(--text)] leading-snug">
                Full Subject Mixed Practice
              </h2>
              <p className="text-xs sm:text-sm font-bold text-[var(--brand)]">
                {displaySubjectTitle}
                {subjectTotalQuestions > 0 && (
                  <span className="ml-2 text-xs font-semibold text-[var(--text-3)]">
                    · {subjectTotalQuestions.toLocaleString('en-IN')} bank Qs
                  </span>
                )}
              </p>
              <p className="text-xs text-[var(--text-3)] mt-0.5">
                Practice 25-question sets spanning all topics in this subject with score tracking.
              </p>
            </div>
          </div>

          {subjectSets.length > 0 && nextSubjectSet ? (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsSubjectMixed(true)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer tabular-nums ${
                  isSubjectMixed
                    ? 'border-[var(--brand)] bg-[var(--brand-50)] text-[var(--brand)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--brand)] hover:text-[var(--brand)] shadow-2xs'
                }`}
              >
                <FileText className="size-3.5 shrink-0" />
                <span>All {subjectSets.length} Sets</span>
              </button>
              <a
                href={routes.app.practice({
                  examSlug: activeExam.slug,
                  subjectId: subject.slug,
                  topicId: 'mixed',
                  setNum: nextSubjectSet.setNumber,
                  count: nextSubjectSet.questionCount,
                  difficulty: 'Medium',
                })}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[image:var(--grad-brand)] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-[0_8px_18px_-8px_rgba(109,40,217,0.55)] hover:opacity-95 tabular-nums"
              >
                <FileText className="size-3.5 shrink-0" />
                <span>
                  {subjectMixedRecords[nextSubjectSet.setNumber]
                    ? `Re-attempt Set ${nextSubjectSet.setNumber}`
                    : `Start Set ${nextSubjectSet.setNumber}`}{' '}
                  ({nextSubjectSet.questionCount} Qs)
                </span>
              </a>
            </div>
          ) : (
            examSubjectMeta && (
              <a
                href={routes.app.mockInstructions({
                  examSlug: activeExam.slug,
                  paperSlug: examSubjectMeta.paper.paperSlug,
                })}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-[image:var(--grad-brand)] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs hover:opacity-95"
              >
                <FileText className="size-3.5" />
                <span>Practise {examSubjectMeta.paper.shortName} Mock</span>
              </a>
            )
          )}
        </div>
      )}

      {/* 3. Main 2-column layout: Topic Cards Grid + Practice Setup Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left (8 cols on xl): Topic Selector */}
        <div className="xl:col-span-8 space-y-4">
          {/* Section Header + Filter Pills */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[var(--brand-200)] bg-[var(--brand-50)] text-[var(--brand)]">
                <Layers className="size-5" />
              </span>
              <div>
                <h2 className="font-display text-lg font-extrabold text-[var(--text)] leading-tight">
                  Select Topic
                </h2>
                <p className="text-xs text-[var(--text-3)]">
                  {topics.length} {topics.length === 1 ? 'topic' : 'topics'} available in this syllabus module
                </p>
              </div>
            </div>

            {/* Filter Chips with Counts */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer tabular-nums ${
                  filter === 'all'
                    ? 'bg-[image:var(--grad-brand)] text-white shadow-xs'
                    : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:border-[var(--brand)]'
                }`}
              >
                All ({topics.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter('weak')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer tabular-nums ${
                  filter === 'weak'
                    ? 'bg-[image:var(--grad-brand)] text-white shadow-xs'
                    : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:border-[var(--brand)]'
                }`}
              >
                Weak ({weakCount})
              </button>
              <button
                type="button"
                onClick={() => setFilter('not-started')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer tabular-nums ${
                  filter === 'not-started'
                    ? 'bg-[image:var(--grad-brand)] text-white shadow-xs'
                    : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:border-[var(--brand)]'
                }`}
              >
                Not Started ({notStartedCount})
              </button>
            </div>
          </div>

          {examSubjectMeta?.section.sharedPoolNote && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 dark:border-amber-900/50 dark:bg-amber-950/30 px-4 py-2.5 text-xs text-[var(--text-2)] leading-relaxed">
              <strong className="text-[var(--text)]">Pattern Note:</strong>{' '}
              {examSubjectMeta.section.sharedPoolNote}
            </div>
          )}

          {/* Column Header Strip (Desktop / Tablet) */}
          <div className="hidden md:grid md:grid-cols-[48px_minmax(0,1fr)_72px_92px_112px_104px] md:items-center md:gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/85 backdrop-blur-sm px-4 py-2 text-xs font-bold text-[var(--text-2)] shadow-2xs">
            <span className="text-center">#</span>
            <span>Topic &amp; Chapters</span>
            <span className="text-center">{examSubjectMeta ? 'Bank Qs' : 'Questions'}</span>
            <button
              type="button"
              onClick={() =>
                setSortMode((prev) =>
                  prev === 'accuracy-desc'
                    ? 'accuracy-asc'
                    : prev === 'accuracy-asc'
                      ? 'official'
                      : 'accuracy-desc',
                )
              }
              className="inline-flex items-center justify-center gap-1 hover:text-[var(--brand)] cursor-pointer transition-colors"
            >
              <span>Accuracy</span>
              <ChevronsUpDown className="size-3.5 text-[var(--text-3)]" />
            </button>
            <button
              type="button"
              onClick={() =>
                setSortMode((prev) => (prev === 'status' ? 'official' : 'status'))
              }
              className="inline-flex items-center justify-center gap-1 hover:text-[var(--brand)] cursor-pointer transition-colors"
            >
              <span>Status</span>
              <ChevronsUpDown className="size-3.5 text-[var(--text-3)]" />
            </button>
            <span className="text-right pr-1">Action</span>
          </div>

          {/* Card-Style Topic Rows */}
          {filteredTopics.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-2">
              <p className="text-sm font-bold text-[var(--text)]">No topics match this filter yet.</p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-1.5 text-xs font-semibold text-[var(--brand)] cursor-pointer"
              >
                Show all topics ({topics.length})
              </button>
            </div>
          ) : (
            <div className="space-y-4 py-1">
              {[...filteredTopics]
                .sort((a, b) => {
                  if (sortMode === 'official') return 0;
                  const mA = perf?.topics?.find((x) => x.topicId === (a._id || a.slug));
                  const mB = perf?.topics?.find((x) => x.topicId === (b._id || b.slug));
                  const accA = mA?.attempted ? mA.accuracy : -1;
                  const accB = mB?.attempted ? mB.accuracy : -1;
                  if (sortMode === 'accuracy-desc') return accB - accA;
                  if (sortMode === 'accuracy-asc') return accA - accB;
                  const rank = (m?: typeof mA, qCount = 0) =>
                    qCount === 0
                      ? 5
                      : m?.status === 'CRITICAL'
                        ? 0
                        : m?.status === 'NEEDS_PRACTICE'
                          ? 1
                          : m?.attempted
                            ? 2
                            : 3;
                  return rank(mA, a.totalQuestions || 0) - rank(mB, b.totalQuestions || 0);
                })
                .map((t, idx) => {
                const topicId = t._id || t.slug;
                const isSelected = !isSubjectMixed && (selectedTopic?._id || selectedTopic?.slug) === topicId;
                const uMeta = getExamTopicSyllabus(activeExam.slug, t.slug);
                const chosenChapter = isSelected ? (selectedChapterByTopic[t.slug] ?? null) : null;
                const tMetric = perf?.topics?.find((m) => m.topicId === topicId);
                const accuracy = tMetric?.attempted ? Math.round(tMetric.accuracy) : null;
                const isCritical = tMetric?.status === 'CRITICAL';
                const isWeak = tMetric?.status === 'NEEDS_PRACTICE';
                const isStrong = tMetric?.status === 'STRONG';
                const hasQuestions = (t.totalQuestions || 0) > 0;
                const theme = TOPIC_THEMES[idx % TOPIC_THEMES.length];
                const TileIcon = theme.Icon;
                const ringR = 22;
                const ringC = 2 * Math.PI * ringR;
                const ringOffset = accuracy !== null ? ringC * (1 - accuracy / 100) : ringC;
                const ringStroke =
                  accuracy === null
                    ? 'stroke-slate-300'
                    : accuracy >= 75
                      ? 'stroke-emerald-500'
                      : accuracy >= 50
                        ? 'stroke-amber-500'
                        : 'stroke-rose-500';

                const statusNode = !hasQuestions ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-100/85 px-3 py-1 text-xs font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 whitespace-nowrap">
                    <span className="size-1.5 rounded-full bg-slate-400" />
                    No questions
                  </span>
                ) : isCritical ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200/80 bg-rose-50/90 px-3 py-1 text-xs font-semibold text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300 whitespace-nowrap shadow-[0_2px_10px_-4px_rgba(244,63,94,0.3)]">
                    <span className="size-1.5 rounded-full bg-rose-500" />
                    Critical
                  </span>
                ) : isWeak ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/80 bg-amber-50/90 px-3 py-1 text-xs font-semibold text-amber-700 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300 whitespace-nowrap shadow-[0_2px_10px_-4px_rgba(245,158,11,0.3)]">
                    <span className="size-1.5 rounded-full bg-amber-500" />
                    Practice
                  </span>
                ) : isStrong || accuracy !== null ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/85 bg-emerald-50/90 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300 whitespace-nowrap shadow-[0_2px_10px_-3px_rgba(16,185,129,0.28)]">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    {isStrong ? 'Strong' : 'Good'}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-slate-100/80 px-3 py-1 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 whitespace-nowrap">
                    <span className="size-1.5 rounded-full bg-slate-400" />
                    Not started
                  </span>
                );

                return (
                  <div
                    key={topicId}
                    onClick={() => {
                      setIsSubjectMixed(false);
                      setSelectedTopic(t);
                    }}
                    className={`group rounded-[20px] border px-3.5 py-3 sm:px-4 sm:py-3 transition-all duration-200 ease-out cursor-pointer grid grid-cols-1 md:grid-cols-[48px_minmax(0,1fr)_72px_92px_112px_104px] md:items-center gap-2.5 sm:gap-3 hover:-translate-y-1 hover:shadow-[0_20px_40px_-12px_rgba(79,70,229,0.28),0_8px_18px_-6px_rgba(15,23,42,0.12)] ${theme.card} ${
                      isSelected ? theme.selected : ''
                    }`}
                  >
                    {/* # Index */}
                    <div
                      className={`hidden md:flex items-center justify-center font-display text-xl font-semibold tabular-nums ${theme.num}`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </div>

                    {/* Topic Icon Orb + Title + Badges + Pastel Chapter Pills */}
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className={`grid size-10 shrink-0 place-items-center rounded-full transition-transform duration-200 group-hover:scale-105 ${theme.orb}`}
                      >
                        <TileIcon className="size-4.5" />
                      </span>

                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-base sm:text-lg font-extrabold text-[var(--text)] leading-snug">
                          <span className={`md:hidden font-mono text-xs mr-1.5 ${theme.num}`}>
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          {uMeta?.title || t.name}
                        </h3>

                        <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          {uMeta?.titleHi && (
                            <span lang="hi" className="text-xs sm:text-[13px] font-medium text-slate-700 dark:text-slate-300">
                              {uMeta.titleHi}
                            </span>
                          )}

                          {uMeta ? (
                            <span
                              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-[2px] text-xs leading-4 font-bold whitespace-nowrap tabular-nums shadow-[0_2px_6px_-2px_rgba(15,23,42,0.14)] ${
                                uMeta.poolType === 'Shared Pool'
                                  ? 'border-amber-300 bg-amber-100 text-amber-950 dark:border-amber-700 dark:bg-amber-900/60 dark:text-amber-100'
                                  : 'border-emerald-300 bg-emerald-100 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-100'
                              }`}
                            >
                              {uMeta.poolType === 'Shared Pool' ? 'Shared Pool' : 'Fixed'} · {formatSyllabusQuestionsLabel(uMeta)} · {formatSyllabusMarksLabel(uMeta)}
                            </span>
                          ) : (
                            <span className="text-xs sm:text-[13px] text-[var(--text-3)]">
                              Target {t.targetQuestions || 2} Qs · {(t.targetQuestions || 2) * 2} marks
                            </span>
                          )}
                        </div>

                        {(uMeta?.chapters?.length ?? 0) > 0 && (
                          <div className="mt-2 flex flex-wrap gap-x-1.5 gap-y-2">
                            {uMeta!.chapters.map((ch, chIdx) => {
                              const activeCh = chosenChapter === ch;
                              const chipTone = CHAPTER_PASTELS[chIdx % CHAPTER_PASTELS.length];
                              return (
                                <button
                                  key={ch}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleToggleChapter(t, ch);
                                  }}
                                  aria-pressed={activeCh}
                                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-[2px] text-xs leading-4 font-semibold transition-all duration-200 ease-out cursor-pointer hover:-translate-y-0.5 hover:scale-[1.03] active:translate-y-0 active:scale-[0.98] ${
                                    activeCh
                                      ? 'border-transparent bg-[image:var(--grad-brand)] text-white shadow-[0_6px_14px_-3px_rgba(109,40,217,0.5)]'
                                      : `${chipTone} hover:border-[var(--brand)] hover:shadow-[0_8px_16px_-4px_rgba(79,70,229,0.28)]`
                                  }`}
                                >
                                  {activeCh && <Check className="size-3 shrink-0" />}
                                  <span>{ch}</span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bank Qs (Desktop) */}
                    <div className="hidden md:block text-center font-display text-base sm:text-lg font-extrabold text-[var(--text)] tabular-nums">
                      {t.totalQuestions || 0}
                    </div>

                    {/* Circular Accuracy Gauge (Desktop) */}
                    <div className="hidden md:flex justify-center">
                      {accuracy !== null ? (
                        <div className="relative inline-flex items-center justify-center size-14">
                          <svg viewBox="0 0 56 56" className="size-14 -rotate-90 drop-shadow-[0_2px_8px_rgba(244,63,94,0.22)]">
                            <circle
                              cx="28"
                              cy="28"
                              r={ringR}
                              fill="none"
                              strokeWidth="4.5"
                              className="stroke-slate-200/80 dark:stroke-slate-700"
                            />
                            <circle
                              cx="28"
                              cy="28"
                              r={ringR}
                              fill="none"
                              strokeWidth="4.5"
                              strokeLinecap="round"
                              strokeDasharray={ringC}
                              strokeDashoffset={ringOffset}
                              className={ringStroke}
                            />
                          </svg>
                          <span className="absolute font-mono text-xs sm:text-[13px] font-extrabold text-[var(--text)] tabular-nums">
                            {accuracy}%
                          </span>
                        </div>
                      ) : (
                        <span className="text-base font-medium text-[var(--text-3)]">—</span>
                      )}
                    </div>

                    {/* Status (Desktop) */}
                    <div className="hidden md:flex justify-center">{statusNode}</div>

                    {/* Action + Mobile Stats Footer */}
                    <div className="flex items-center justify-between md:justify-end gap-2 pt-2 border-t border-[var(--border)]/60 md:border-t-0 md:pt-0">
                      <div className="flex items-center gap-2 md:hidden text-xs">
                        <span className="font-mono font-bold text-sm text-[var(--text)]">
                          {t.totalQuestions || 0} Qs
                        </span>
                        {accuracy !== null && (
                          <span className="font-mono font-bold text-sm text-rose-600 dark:text-rose-400">
                            {accuracy}%
                          </span>
                        )}
                        {statusNode}
                      </div>

                      {isSelected ? (
                        <Button
                          size="sm"
                          variant="default"
                          className="rounded-full bg-[image:var(--grad-brand)] text-xs sm:text-[13px] font-bold gap-1 shadow-[0_6px_16px_-6px_rgba(109,40,217,0.65)] px-4"
                        >
                          <Check className="size-3.5" />
                          Selected
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsSubjectMixed(false);
                            setSelectedTopic(t);
                          }}
                          className="rounded-full border-[var(--border)] bg-[var(--surface)]/90 text-[var(--text)] hover:border-[var(--brand)] hover:text-[var(--brand)] text-xs sm:text-[13px] font-semibold px-5 shadow-2xs"
                        >
                          Select
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right (4 cols on xl): Practice Setup Panel */}
        <div className="xl:col-span-4">
          <PracticeSetupPanel
            examSlug={activeExam.slug}
            subjectId={subject?.slug || ''}
            topic={selectedTopic}
            isSubjectMixed={isSubjectMixed}
            subjectTotalQuestions={subjectTotalQuestions}
            subjectName={displaySubjectTitle}
            officialTitle={selectedTopicMeta?.title}
            officialQuestions={selectedTopicMeta?.questions ?? null}
            officialMarks={selectedTopicMeta?.marks ?? null}
            officialQuestionsRange={selectedTopicMeta?.questionsRange ?? null}
            officialMarksRange={selectedTopicMeta?.marksRange ?? null}
            poolType={selectedTopicMeta?.poolType}
            selectedChapter={selectedTopic ? (selectedChapterByTopic[selectedTopic.slug] ?? null) : null}
            onClearChapterFilter={() => {
              if (!selectedTopic) return;
              setSelectedChapterByTopic((prev) => ({
                ...prev,
                [selectedTopic.slug]: null,
              }));
            }}
            onSwitchToSubjectSets={() => setIsSubjectMixed(true)}
            sets={activeScopeSets}
            metric={selectedMetric}
            studyPlanItemId={studyPlanItemId}
          />
        </div>
      </div>
    </div>
  );
}

export function SubjectIsland() {
  return (
    <SiteProviders>
      <SubjectInner />
    </SiteProviders>
  );
}

