import * as React from 'react';
import { SiteProviders } from '../providers/SiteProviders';
import { useExam } from '../../mobile/context/ExamContext';
import { AVAILABLE_EXAMS } from '../../mobile/types/exam';
import { loadHierarchy, getSubjectBySlug } from '../../engine/data';
import { toast } from 'sonner';
import { subjectApi } from '../../mobile/services/api/subjectApi';
import { performanceApi } from '../../mobile/services/api/performanceApi';
import { SUBJECT_METAS } from '../lib/subjectMeta';
import { PracticeSetupPanel } from './PracticeSetupPanel';
import { Breadcrumb } from './Breadcrumb';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Subject } from '../../mobile/types/subject';
import type { Topic } from '../../mobile/types/topic';
import type { UserPerformanceSummary, TopicPerformanceMetric } from '../../mobile/types/performance';
import { Check, ChevronRight, HelpCircle } from 'lucide-react';

function SubjectInner() {
  const { activeExam, setActiveExam } = useExam();

  const [subject, setSubject] = React.useState<Subject | null>(null);
  const [topics, setTopics] = React.useState<Topic[]>([]);
  const [selectedTopic, setSelectedTopic] = React.useState<Topic | null>(null);
  const [perf, setPerf] = React.useState<UserPerformanceSummary | null>(null);
  const [filter, setFilter] = React.useState<'all' | 'weak' | 'not-started'>('all');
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
    ]).then(([subs, topList, perfSummary]) => {
      const foundSub = subs.find((s) => s.slug === subId) || subs[0] || null;
      setSubject(foundSub);
      setTopics(topList);
      setPerf(perfSummary);

      if (targetTopicId) {
        const foundTopic = topList.find((t) => (t._id || t.slug) === targetTopicId);
        if (foundTopic) {
          setSelectedTopic(foundTopic);
        } else if (topList.length > 0) {
          setSelectedTopic(topList[0]);
        }
      } else if (topList.length > 0) {
        setSelectedTopic(topList[0]);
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

  const selectedMetric = selectedTopic
    ? perf?.topics?.find((m) => m.topicId === (selectedTopic._id || selectedTopic.slug)) || null
    : null;

  return (
    <div className="space-y-8">
      {/* 1. Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'Exams', href: '/exams' },
          { label: activeExam.name, href: `/exam/${activeExam.slug}/` },
          { label: subject?.name || 'Subject' },
        ]}
      />

      {/* 2. Subject Banner */}
      <div className="rounded-[24px] border border-[var(--border)] bg-gradient-to-r from-blue-100 via-blue-50 to-[var(--surface)] dark:from-blue-950/40 dark:via-[var(--surface)] dark:from-[#0f172a] p-6 shadow-[var(--sh-card)] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <span
            className="grid size-16 shrink-0 place-items-center rounded-2xl text-3xl shadow-xs"
            style={{ background: meta?.bgLight || '#eff6ff' }}
          >
            {meta?.icon || '📚'}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <Badge variant="brand" className="text-xs">
                {meta?.badge || 'Official Module'}
              </Badge>
              <Badge variant="neutral" className="text-xs">
                {activeExam.name}
              </Badge>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text)]">
              {subject?.name || 'Subject Topics'}
            </h1>
            <p className="mt-1 text-sm sm:text-sm text-[var(--text-2)] font-medium">
              {meta?.tagline || subject?.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 divide-x divide-[var(--border)] border-t md:border-t-0 border-[var(--border)] pt-4 md:pt-0">
          <div className="text-center md:text-left">
            <span className="text-xs uppercase tracking-wider text-[var(--text-3)] block font-semibold">
              Questions
            </span>
            <b className="font-display text-2xl font-extrabold text-[var(--text)]">
              {subjectTotalQuestions.toLocaleString('en-IN')}
            </b>
          </div>
          <div className="pl-6 text-center md:text-left">
            <span className="text-xs uppercase tracking-wider text-[var(--text-3)] block font-semibold">
              Attempted
            </span>
            <b className="font-display text-2xl font-extrabold text-[var(--text)]">
              {subjectAttempted.toLocaleString('en-IN')}
            </b>
          </div>
          <div className="pl-6 text-center md:text-left">
            <span className="text-xs uppercase tracking-wider text-[var(--text-3)] block font-semibold">
              Accuracy
            </span>
            <b className="font-display text-2xl font-extrabold text-emerald-600">
              {subjectAccuracy !== null ? `${subjectAccuracy}%` : '—'}
            </b>
          </div>
        </div>
      </div>

      {/* 3. Main 2-column layout: Topics Table + Practice Setup Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left (8 cols): Topics Table */}
        <div className="lg:col-span-8 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--sh-card)] overflow-hidden">
          <div className="p-5 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[var(--text)]">
                Select topic
              </h2>
              <p className="text-sm text-[var(--text-3)]">
                {topics.length} topics available in this syllabus module
              </p>
            </div>

            {/* Filter Chips */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  filter === 'all'
                    ? 'bg-[var(--brand)] text-white shadow-xs'
                    : 'bg-[var(--surface-2)] text-[var(--text-2)] hover:bg-[var(--surface-3)]'
                }`}
              >
                All ({topics.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter('weak')}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  filter === 'weak'
                    ? 'bg-[var(--brand)] text-white shadow-xs'
                    : 'bg-[var(--surface-2)] text-[var(--text-2)] hover:bg-[var(--surface-3)]'
                }`}
              >
                Weak
              </button>
              <button
                type="button"
                onClick={() => setFilter('not-started')}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  filter === 'not-started'
                    ? 'bg-[var(--brand)] text-white shadow-xs'
                    : 'bg-[var(--surface-2)] text-[var(--text-2)] hover:bg-[var(--surface-3)]'
                }`}
              >
                Not started
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]/60 text-xs font-semibold uppercase tracking-wider text-[var(--text-3)]">
                  <th className="py-3 px-4 w-12 text-center">#</th>
                  <th className="py-3 px-4">Topic</th>
                  <th className="py-3 px-4">Questions</th>
                  <th className="py-3 px-4">Accuracy</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {filteredTopics.map((t, idx) => {
                  const topicId = t._id || t.slug;
                  const isSelected = (selectedTopic?._id || selectedTopic?.slug) === topicId;
                  const tMetric = perf?.topics?.find((m) => m.topicId === topicId);
                  const accuracy = tMetric?.attempted ? Math.round(tMetric.accuracy) : null;
                  const isCritical = tMetric?.status === 'CRITICAL';
                  const isWeak = tMetric?.status === 'NEEDS_PRACTICE';
                  const isStrong = tMetric?.status === 'STRONG';
                  const hasQuestions = (t.totalQuestions || 0) > 0;

                  return (
                    <tr
                      key={topicId}
                      onClick={() => setSelectedTopic(t)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[var(--brand-50)]/70 font-medium'
                          : 'hover:bg-[var(--surface-2)]/50'
                      }`}
                    >
                      <td className="py-3.5 px-4 text-center text-xs text-[var(--text-3)] font-mono">
                        {String(idx + 1).padStart(2, '0')}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-[var(--text)]">{t.name}</div>
                        <span className="text-xs text-[var(--text-3)]">
                          Target {t.targetQuestions || 2} Qs · {(t.targetQuestions || 2) * 2} marks
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-medium text-[var(--text)]">
                        {t.totalQuestions || 0}
                      </td>
                      <td className="py-3.5 px-4">
                        {accuracy !== null ? (
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[var(--surface-3)]">
                              <div
                                className={`h-full rounded-full ${
                                  accuracy >= 75
                                    ? 'bg-emerald-500'
                                    : accuracy >= 50
                                      ? 'bg-amber-500'
                                      : 'bg-rose-500'
                                }`}
                                style={{ width: `${accuracy}%` }}
                              />
                            </div>
                            <span className="font-mono text-xs font-bold text-[var(--text)]">
                              {accuracy}%
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs text-[var(--text-3)]">—</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        {!hasQuestions ? (
                          <Badge variant="neutral" className="text-xs">No questions</Badge>
                        ) : isCritical ? (
                          <Badge variant="danger" className="text-xs">Critical</Badge>
                        ) : isWeak ? (
                          <Badge variant="warning" className="text-xs">Practice</Badge>
                        ) : isStrong ? (
                          <Badge variant="success" className="text-xs">Strong</Badge>
                        ) : accuracy !== null ? (
                          <Badge variant="success" className="text-xs">Good</Badge>
                        ) : (
                          <Badge variant="neutral" className="text-xs">Not started</Badge>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        {isSelected ? (
                          <Button size="sm" variant="default" className="text-xs gap-1 shadow-xs">
                            <Check className="size-3.5" />
                            Selected
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={!hasQuestions}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedTopic(t);
                            }}
                            className="text-xs"
                          >
                            Select
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right (4 cols): Practice Setup Panel */}
        <div className="lg:col-span-4">
          <PracticeSetupPanel
            topic={selectedTopic}
            subjectName={subject?.name}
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

