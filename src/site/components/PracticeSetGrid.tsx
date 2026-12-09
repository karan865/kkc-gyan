import * as React from 'react';
import { ChevronDown, RotateCcw, Sparkles } from 'lucide-react';
import type { PracticeSetInfo } from '../../engine/practiceSets';
import type { PracticeSetRecord } from '../../engine/types';

export interface PracticeSetGridProps {
  sets: PracticeSetInfo[];
  recordsBySet: Record<number, PracticeSetRecord>;
  selectedSetNumber: number;
  onSelectSet: (setNumber: number) => void;
  filterChapter?: string | null;
  onClearChapterFilter?: () => void;
  variant?: 'panel' | 'compact';
}

function setMatchesChapter(setInfo: PracticeSetInfo, chapter: string): boolean {
  const target = chapter.trim().toLowerCase();
  if (!target) return false;
  if (setInfo.setTitle) {
    const titleLow = setInfo.setTitle.toLowerCase();
    if (titleLow.includes(target) || target.includes(titleLow)) return true;
  }
  const matchList = (items: string[]) =>
    items.some((item) => {
      const low = item.toLowerCase();
      return low.includes(target) || target.includes(low);
    });
  return matchList(setInfo.chapters) || matchList(setInfo.subtopics || []);
}

function getScoreBadgeClasses(accuracy: number): string {
  if (accuracy >= 60) {
    return 'border-emerald-200/90 bg-emerald-50/95 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200';
  }
  return 'border-amber-200/90 bg-amber-50/95 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200';
}

export function PracticeSetGrid({
  sets,
  recordsBySet,
  selectedSetNumber,
  onSelectSet,
  filterChapter = null,
  onClearChapterFilter,
  variant = 'panel',
}: PracticeSetGridProps) {
  const [showAllIgnoringChapter, setShowAllIgnoringChapter] = React.useState(false);
  const [expandedSubtopicSets, setExpandedSubtopicSets] = React.useState<Record<number, boolean>>({});

  React.useEffect(() => {
    setShowAllIgnoringChapter(false);
  }, [filterChapter]);

  const toggleExpandSubtopics = (e: React.MouseEvent, setNumber: number) => {
    e.stopPropagation();
    setExpandedSubtopicSets((prev) => ({
      ...prev,
      [setNumber]: !prev[setNumber],
    }));
  };

  const chapterMatches = React.useMemo(() => {
    if (!filterChapter) return [];
    return sets.filter((s) => setMatchesChapter(s, filterChapter));
  }, [sets, filterChapter]);

  const isFilteredByChapter = Boolean(
    filterChapter && chapterMatches.length > 0 && !showAllIgnoringChapter,
  );
  const visibleSets = isFilteredByChapter ? chapterMatches : sets;

  if (variant === 'compact') {
    const previewSets = visibleSets.slice(0, 12);
    const activeSetInfo =
      visibleSets.find((s) => s.setNumber === selectedSetNumber) ?? visibleSets[0] ?? null;
    const compactSubtopics = activeSetInfo?.subtopics ?? [];

    return (
      <div className="space-y-2">
        {isFilteredByChapter && filterChapter && (
          <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--brand)]">
            <span className="font-semibold truncate">
              {chapterMatches.length} sets for {filterChapter}
            </span>
            <button
              type="button"
              onClick={() => setShowAllIgnoringChapter(true)}
              className="shrink-0 underline font-semibold cursor-pointer"
            >
              Show all {sets.length}
            </button>
          </div>
        )}
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select practice set">
          {previewSets.map((s) => {
            const active = selectedSetNumber === s.setNumber;
            const rec = recordsBySet[s.setNumber];
            return (
              <button
                key={s.setNumber}
                type="button"
                onClick={() => onSelectSet(s.setNumber)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold tabular-nums transition-all cursor-pointer ${
                  active
                    ? 'border-transparent bg-[image:var(--grad-brand)] text-white shadow-xs'
                    : rec
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:border-[var(--brand)] dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-2)] hover:border-[var(--brand)]'
                }`}
                title={
                  rec
                    ? `Set ${s.setNumber} • Attempted (${rec.marks}/${rec.maxMarks} Marks, ${rec.accuracy}%)`
                    : `Set ${s.setNumber} • ${s.questionCount} Qs · ${s.maxMarks} Marks${s.setTitle ? ` — ${s.setTitle}` : ''}`
                }
              >
                <span>Set {s.setNumber}</span>
                <span className={active ? 'text-white/80' : 'text-[var(--text-3)]'}>
                  ({s.questionCount}Q)
                </span>
                {rec && (
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] font-extrabold ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-emerald-200/80 text-emerald-950 dark:bg-emerald-900 dark:text-emerald-100'
                    }`}
                  >
                    {rec.marks}/{rec.maxMarks}
                  </span>
                )}
              </button>
            );
          })}
          {visibleSets.length > previewSets.length && (
            <span className="inline-flex items-center px-2 py-1 text-[11px] font-semibold text-[var(--text-3)]">
              +{visibleSets.length - previewSets.length} more
            </span>
          )}
        </div>
        {activeSetInfo && (activeSetInfo.setTitle || compactSubtopics.length > 0) && (
          <div className="rounded-xl border border-slate-200/90 dark:border-slate-700 bg-[var(--surface)] overflow-hidden shadow-2xs">
            <div className="flex items-center justify-between gap-2 px-3 py-2 bg-violet-50/50 dark:bg-violet-950/25 border-b border-slate-100 dark:border-slate-800">
              <p className="text-[11px] font-bold text-[var(--text)] truncate">
                <span className="text-violet-700 dark:text-violet-300 mr-1">
                  Set {String(activeSetInfo.setNumber).padStart(2, '0')}:
                </span>
                {activeSetInfo.setTitle || activeSetInfo.chapterLabel}
              </p>
              {compactSubtopics.length > 0 && (
                <button
                  type="button"
                  onClick={(e) => toggleExpandSubtopics(e, activeSetInfo.setNumber)}
                  aria-expanded={Boolean(expandedSubtopicSets[activeSetInfo.setNumber])}
                  className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-slate-200/90 bg-slate-100/90 px-2 py-0.5 text-[10.5px] font-semibold text-slate-700 hover:bg-slate-200/80 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <span>Subtopics ({compactSubtopics.length})</span>
                  <ChevronDown
                    className={`size-3 transition-transform duration-150 ${
                      expandedSubtopicSets[activeSetInfo.setNumber] ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              )}
            </div>
            {compactSubtopics.length > 0 && expandedSubtopicSets[activeSetInfo.setNumber] && (
              <div className="p-2 flex flex-wrap gap-1 bg-[var(--surface-2)]/40">
                {compactSubtopics.map((sub) => (
                  <span
                    key={sub}
                    className="inline-flex items-center rounded-md border border-slate-200/90 bg-[var(--surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-2)] dark:border-slate-700"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {isFilteredByChapter && filterChapter && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--brand-200)] bg-[var(--brand-50)]/70 px-3 py-1.5 text-xs">
          <span className="font-semibold text-[var(--brand)] truncate">
            {chapterMatches.length} {chapterMatches.length === 1 ? 'set' : 'sets'} matching &ldquo;{filterChapter}&rdquo;
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowAllIgnoringChapter(true)}
              className="font-bold text-[var(--brand)] hover:underline cursor-pointer"
            >
              Show all {sets.length}
            </button>
            {onClearChapterFilter && (
              <button
                type="button"
                onClick={onClearChapterFilter}
                className="text-[var(--text-3)] hover:text-[var(--text)] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      )}

      <div className="max-h-[420px] overflow-y-auto pr-1 space-y-2">
        {visibleSets.map((s) => {
          const isSelected = selectedSetNumber === s.setNumber;
          const rec = recordsBySet[s.setNumber];
          const headline = s.setTitle || s.chapterLabel;
          const subtopics = s.subtopics || [];
          const isExpanded = Boolean(expandedSubtopicSets[s.setNumber]);

          return (
            <div
              key={s.setNumber}
              role="button"
              tabIndex={0}
              onClick={() => onSelectSet(s.setNumber)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectSet(s.setNumber);
                }
              }}
              aria-pressed={isSelected}
              className={`w-full rounded-2xl border px-3.5 py-3 text-left transition-all duration-150 cursor-pointer space-y-2 ${
                isSelected
                  ? 'border-[1.5px] border-violet-600 bg-violet-50/45 dark:bg-violet-950/25 shadow-[0_6px_20px_-8px_rgba(124,58,237,0.3)] ring-2 ring-violet-500/15'
                  : 'border-slate-200/90 dark:border-slate-700 bg-[var(--surface)] shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)] hover:border-violet-300 dark:hover:border-violet-700'
              }`}
            >
              {/* Top Row: Set Badge + Counts (Left) & Status Pill + Radio Circle (Right) */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`inline-flex items-center rounded-md px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${
                      isSelected
                        ? 'bg-violet-600 text-white shadow-2xs'
                        : 'border border-violet-200/75 bg-violet-100/75 text-violet-700 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300'
                    }`}
                  >
                    Set {String(s.setNumber).padStart(2, '0')}
                  </span>

                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums truncate">
                    {s.questionCount} Qs · {s.maxMarks} Marks
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {rec ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      <span className="size-1.5 rounded-full bg-emerald-500" />
                      Attempted
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full border border-slate-200/90 bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      Not attempted
                    </span>
                  )}

                  <span
                    className={`shrink-0 size-4 rounded-full border flex items-center justify-center ${
                      isSelected
                        ? 'border-violet-600 bg-violet-600'
                        : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-800'
                    }`}
                  >
                    {isSelected && <span className="size-1.5 rounded-full bg-white" />}
                  </span>
                </div>
              </div>

              {/* Middle Row: Topic Headline (Left) & Subtopics Dropdown Pill (Right) */}
              <div className="flex items-center justify-between gap-2.5">
                {headline ? (
                  <p className="text-[13px] font-bold text-slate-900 dark:text-slate-100 leading-snug flex-1 min-w-0">
                    {headline}
                  </p>
                ) : (
                  <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 flex-1">
                    Practice Set {String(s.setNumber).padStart(2, '0')}
                  </span>
                )}

                {subtopics.length > 0 && (
                  <button
                    type="button"
                    onClick={(e) => toggleExpandSubtopics(e, s.setNumber)}
                    aria-expanded={isExpanded}
                    className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-slate-200/90 bg-slate-100/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-200/75 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
                  >
                    <span>Subtopics ({subtopics.length})</span>
                    <ChevronDown
                      className={`size-3.5 transition-transform duration-150 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                )}
              </div>

              {isExpanded && subtopics.length > 0 && (
                <div className="pt-2 border-t border-dashed border-slate-200 dark:border-slate-700 flex flex-wrap items-center gap-1.5">
                  {subtopics.map((sub) => (
                    <span
                      key={sub}
                      className="inline-flex items-center rounded-md border border-slate-200/90 bg-slate-100/90 px-2 py-0.5 text-[10.5px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              )}

              {/* Bottom Score Bar (Shown on Attempted Sets) */}
              {rec && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-[11.5px]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 font-bold tabular-nums ${getScoreBadgeClasses(
                        rec.accuracy,
                      )}`}
                    >
                      Marks: {rec.marks}/{rec.maxMarks} ({rec.accuracy}%)
                    </span>
                    {rec.bestMarks > rec.marks && (
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                        Best: {rec.bestMarks}/{rec.maxMarks}
                      </span>
                    )}
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1 font-bold text-violet-700 dark:text-violet-300">
                    <RotateCcw className="size-3" /> Re-attempt
                  </span>
                </div>
              )}
            </div>
          );
        })}

        {visibleSets.length === 0 && (
          <div className="rounded-xl border border-dashed border-[var(--border)] p-4 text-center text-xs text-[var(--text-3)] space-y-1">
            <Sparkles className="size-4 mx-auto text-[var(--brand)]" />
            <p>Questions for this topic are being added soon.</p>
          </div>
        )}
      </div>
    </div>
  );
}
