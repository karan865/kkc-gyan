/**
 * URL for a study-plan item — mirrors the mobile DailyStudyPlanScreen routing:
 * revision gets `initialLimit`, practice items carry subject, topic, difficulty and the
 * remaining question count, and the mini mock runs as a mixed practice sprint.
 */
import { routes } from './routes';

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
  const count = remaining(item);

  if (item.type === 'REVISION') {
    return routes.app.revision({
      initialLimit: count,
      studyPlanItemId: item.id,
    });
  }

  if (item.type === 'MINI_MOCK') {
    return routes.app.practice({
      mode: 'mini-mock',
      count,
      studyPlanItemId: item.id,
    });
  }

  if (!item.topicId) return routes.app.plan();
  return routes.app.practice({
    subjectId: item.subjectId,
    topicId: item.topicId,
    difficulty: item.difficulty || 'Medium',
    count,
    studyPlanItemId: item.id,
  });
}
