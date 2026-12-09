import * as React from 'react';
import { routes } from '../lib/routes';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  formatSyllabusMarksLabel,
  formatSyllabusQuestionsLabel,
} from '../../data/syllabusTypes';
import {
  computePracticeSetInfos,
  getPracticeSetRecordsForScope,
  type PracticeSetInfo,
} from '../../engine/practiceSets';
import type { PracticeSetRecord } from '../../engine/types';
import type { Topic } from '../../mobile/types/topic';
import type { TopicPerformanceMetric } from '../../mobile/types/performance';
import { PracticeSetGrid } from './PracticeSetGrid';
import { Play, RotateCcw, SlidersHorizontal } from 'lucide-react';

interface PracticeSetupPanelProps {
  examSlug: string;
  subjectId: string;
  topic: Topic | null;
  isSubjectMixed?: boolean;
  subjectTotalQuestions?: number;
  subjectName?: string;
  officialTitle?: string;
  officialQuestions?: number | null;
  officialMarks?: number | null;
  officialQuestionsRange?: [number, number] | null;
  officialMarksRange?: [number, number] | null;
  poolType?: 'Fixed' | 'Shared Pool';
  selectedChapter?: string | null;
  onClearChapterFilter?: () => void;
  onSwitchToSubjectSets?: () => void;
  sets?: PracticeSetInfo[];
  metric?: TopicPerformanceMetric | null;
  studyPlanItemId?: string | null;
  fullPage?: boolean;
}

export function PracticeSetupPanel({
  examSlug,
  subjectId,
  topic,
  isSubjectMixed = false,
  subjectTotalQuestions = 0,
  subjectName,
  officialTitle,
  officialQuestions,
  officialMarks,
  officialQuestionsRange,
  officialMarksRange,
  poolType,
  selectedChapter,
  onClearChapterFilter,
  onSwitchToSubjectSets,
  sets,
  metric,
  studyPlanItemId,
  fullPage = false,
}: PracticeSetupPanelProps) {
  const activeTopicId = isSubjectMixed ? 'mixed' : topic ? topic._id || topic.slug : '';
  const totalQuestions = isSubjectMixed ? subjectTotalQuestions : topic?.totalQuestions || 0;

  const resolvedSets = React.useMemo(
    () =>
      sets && sets.length > 0
        ? sets
        : computePracticeSetInfos(totalQuestions, {
            topicTitle: isSubjectMixed ? subjectName : officialTitle || topic?.name,
          }),
    [sets, totalQuestions, isSubjectMixed, subjectName, officialTitle, topic?.name],
  );

  const [recordsBySet, setRecordsBySet] = React.useState<Record<number, PracticeSetRecord>>({});
  const [selectedSetNumber, setSelectedSetNumber] = React.useState<number>(1);

  React.useEffect(() => {
    if (!subjectId || !activeTopicId) {
      setRecordsBySet({});
      return;
    }
    let cancelled = false;
    getPracticeSetRecordsForScope(examSlug, subjectId, activeTopicId)
      .then((map) => {
        if (cancelled) return;
        setRecordsBySet(map);
        const chapterLow = (selectedChapter || '').trim().toLowerCase();
        const matchesSet = (s: PracticeSetInfo) =>
          Boolean(
            chapterLow &&
              ((s.setTitle &&
                (s.setTitle.toLowerCase().includes(chapterLow) ||
                  chapterLow.includes(s.setTitle.toLowerCase()))) ||
                [...s.chapters, ...(s.subtopics || [])].some(
                  (c) =>
                    c.toLowerCase().includes(chapterLow) ||
                    chapterLow.includes(c.toLowerCase()),
                )),
          );
        const chapterMatch = chapterLow
          ? resolvedSets.find((s) => !map[s.setNumber] && matchesSet(s)) ??
            resolvedSets.find((s) => matchesSet(s))
          : null;
        const firstUnattempted = resolvedSets.find((s) => !map[s.setNumber]);
        const nextDefault =
          chapterMatch?.setNumber ??
          firstUnattempted?.setNumber ??
          resolvedSets[0]?.setNumber ??
          1;
        setSelectedSetNumber(nextDefault);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [examSlug, subjectId, activeTopicId, selectedChapter, resolvedSets]);

  if (!topic && !isSubjectMixed) {
    return (
      <aside
        className={`rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--sh-card)] text-center ${
          fullPage ? 'max-w-md mx-auto my-12' : 'sticky top-[88px]'
        }`}
      >
        <div className="grid size-12 place-items-center rounded-2xl bg-[var(--surface-2)] text-[var(--brand)] mx-auto mb-3">
          <SlidersHorizontal className="size-6" />
        </div>
        <h3 className="font-display text-base font-bold text-[var(--text)]">Practice Sets</h3>
        <p className="mt-1 text-sm text-[var(--text-3)]">
          Select a topic or full subject to view 25-question practice sets and past scores.
        </p>
      </aside>
    );
  }

  const isCritical = metric?.status === 'CRITICAL';
  const accuracy = metric?.attempted ? Math.round(metric.accuracy) : null;
  const attempted = metric?.attempted || 0;

  const selectedSetInfo =
    resolvedSets.find((s) => s.setNumber === selectedSetNumber) ?? resolvedSets[0] ?? null;
  const selectedRec = selectedSetInfo ? recordsBySet[selectedSetInfo.setNumber] : undefined;
  const attemptedSetsCount = Object.keys(recordsBySet).length;

  const handleStart = () => {
    if (!selectedSetInfo || !subjectId || !activeTopicId) return;
    const chapterParam = selectedChapter || selectedSetInfo.chapterLabel || undefined;
    window.location.href = routes.app.practice({
      examSlug,
      subjectId,
      topicId: activeTopicId,
      setNum: selectedSetInfo.setNumber,
      ...(chapterParam ? { chapter: chapterParam } : {}),
      ...(studyPlanItemId ? { studyPlanItemId } : {}),
    });
  };

  return (
    <aside
      className={`rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--sh-card)] space-y-4 ${
        fullPage ? 'max-w-lg mx-auto my-8' : 'sticky top-[88px]'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="size-4 text-[var(--brand)]" />
          <h3 className="font-display text-base font-bold text-[var(--text)]">Practice sets</h3>
        </div>
        {isSubjectMixed ? (
          <Badge variant="brand" className="text-xs">
            Full Subject
          </Badge>
        ) : isCritical ? (
          <Badge variant="danger" className="text-xs">
            Critical topic
          </Badge>
        ) : (
          <Badge variant="brand" className="text-xs">
            25 Qs / Set
          </Badge>
        )}
      </div>

      {/* Topic / Subject Info */}
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-3)] block">
          {isSubjectMixed ? 'Selected subject' : 'Selected topic'}
        </span>
        <h4 className="mt-0.5 font-display text-base font-bold text-[var(--text)]">
          {isSubjectMixed
            ? `${subjectName || 'Subject'} (All Topics)`
            : officialTitle || topic?.name}
        </h4>
        {selectedChapter && (
          <span className="mt-1 inline-flex items-center rounded-full border border-[var(--brand-200)] bg-[var(--brand-50)] px-2.5 py-0.5 text-xs font-semibold text-[var(--brand)]">
            Chapter: {selectedChapter}
          </span>
        )}
        {!isSubjectMixed && officialQuestions != null && officialMarks != null && (
          <p className="mt-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            Official Exam:{' '}
            {formatSyllabusQuestionsLabel({
              questions: officialQuestions,
              questionsRange: officialQuestionsRange ?? undefined,
            })}{' '}
            ·{' '}
            {formatSyllabusMarksLabel({
              marks: officialMarks,
              marksRange: officialMarksRange ?? undefined,
            })}
            {poolType ? ` (${poolType})` : ''}
          </p>
        )}
        <p className="mt-0.5 text-xs text-[var(--text-3)] font-medium tabular-nums">
          {totalQuestions} bank questions
          {resolvedSets.length > 0 ? ` • ${resolvedSets.length} sets` : ''}
          {!isSubjectMixed && attempted > 0 ? ` • ${attempted} Qs (${accuracy}% acc.)` : ''}
        </p>
      </div>

      {/* Sets Selector Grid */}
      {resolvedSets.length > 0 ? (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[var(--text-3)]">
            <span>Select a Set (25 Qs each)</span>
            <span className="text-[var(--brand)] tabular-nums">
              {attemptedSetsCount}/{resolvedSets.length} Attempted
            </span>
          </div>

          <PracticeSetGrid
            sets={resolvedSets}
            recordsBySet={recordsBySet}
            selectedSetNumber={selectedSetNumber}
            onSelectSet={setSelectedSetNumber}
            filterChapter={isSubjectMixed ? null : selectedChapter}
            onClearChapterFilter={onClearChapterFilter}
            variant="panel"
          />
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface-2)]/50 p-4 text-center space-y-2">
          <p className="text-xs font-semibold text-[var(--text-2)]">
            No tagged questions in this sub-unit yet.
          </p>
          {!isSubjectMixed && subjectTotalQuestions > 0 && onSwitchToSubjectSets && (
            <Button
              size="sm"
              variant="outline-brand"
              onClick={onSwitchToSubjectSets}
              className="text-xs"
            >
              Practise Full Subject Sets ({Math.ceil(subjectTotalQuestions / 25)} Sets)
            </Button>
          )}
        </div>
      )}

      {/* Selected Set Summary + Launch CTA */}
      {selectedSetInfo && (
        <div className="pt-2 border-t border-[var(--border)] space-y-2.5">
          {selectedRec && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/75 dark:border-amber-900/50 dark:bg-amber-950/30 px-3 py-2 text-xs text-amber-950 dark:text-amber-200 flex items-center justify-between gap-2">
              <span>
                Last Score:{' '}
                <strong className="tabular-nums">
                  {selectedRec.marks}/{selectedRec.maxMarks} Marks
                </strong>{' '}
                ({selectedRec.accuracy}%)
              </span>
              {selectedRec.attemptsCount > 1 && (
                <span className="font-semibold text-[11px] opacity-80">
                  Best: {selectedRec.bestMarks}/{selectedRec.maxMarks}
                </span>
              )}
            </div>
          )}

          <Button
            size="lg"
            variant="primary"
            className="w-full gap-2 font-bold shadow-[var(--sh-cta)] cursor-pointer"
            onClick={handleStart}
          >
            {selectedRec ? <RotateCcw className="size-4" /> : <Play className="size-4 fill-white" />}
            <span>
              {selectedRec
                ? `Re-attempt Set ${selectedSetInfo.setNumber} (${selectedSetInfo.questionCount} Qs)`
                : `Start Set ${selectedSetInfo.setNumber} (${selectedSetInfo.questionCount} Qs)`}
            </span>
          </Button>
        </div>
      )}
    </aside>
  );
}
