/**
 * URL for a study-plan item — mirrors the mobile DailyStudyPlanScreen routing:
 * revision gets `initialLimit`, practice items carry subject, topic, difficulty and the
 * remaining question count, and the mini mock runs as a mixed practice sprint.
 */
export interface PlanItemLike {
  id: string;
  type: string;
  subjectId?: string;
  topicId?: string;
  difficulty?: string;
  questionCount?: number;
  completedCount?: number;
  remainingCount?: number;
}

function remaining(item: PlanItemLike): number | undefined {
  if (typeof item.remainingCount === 'number' && item.remainingCount > 0) return item.remainingCount;
  if (typeof item.questionCount === 'number') {
    const left = item.questionCount - (item.completedCount ?? 0);
    return left > 0 ? left : item.questionCount;
  }
  return undefined;
}

export function planItemHref(item: PlanItemLike): string {
  const p = new URLSearchParams();
  const count = remaining(item);

  if (item.type === 'REVISION') {
    if (count) p.set('initialLimit', String(count));
    p.set('studyPlanItemId', item.id);
    return `/revision?${p.toString()}`;
  }

  if (item.type === 'MINI_MOCK') {
    p.set('mode', 'mini-mock');
    if (count) p.set('count', String(count));
    p.set('studyPlanItemId', item.id);
    return `/practice?${p.toString()}`;
  }

  if (!item.topicId) return '/plan';
  if (item.subjectId) p.set('subjectId', item.subjectId);
  p.set('topicId', item.topicId);
  p.set('difficulty', item.difficulty || 'Medium');
  if (count) p.set('count', String(count));
  p.set('studyPlanItemId', item.id);
  return `/practice?${p.toString()}`;
}
