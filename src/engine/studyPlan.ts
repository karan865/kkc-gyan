import { ApiError } from './errors';
import {
  getSubjectsForExamSync,
  getTopicBySlug,
  getTopicsForSubjectSync,
  loadHierarchy,
  loadSubjectQuestions,
} from './data';
import { getPlans, getSelectedExamPref, setPlans } from './storage';
import { todayKey } from './dates';
import { newId } from './ids';
import { getRecommendedPractice, getUserPerformance } from './performance';
import { startRevisionSession } from './revision';
import { recordDailyGoalCompletion } from './streak';
import type { DailyPlan, DailyPlanItemStored } from './types';
import type {
  CompletePlanItemResponse,
  DailyStudyPlanSummary,
  StartDailyPlanResponse,
  StudyPlanItem,
} from '../mobile/types/studyPlan';

function toSummaryItem(item: DailyPlanItemStored): StudyPlanItem {
  return {
    id: item.id,
    type: item.type,
    title: item.title,
    subjectId: item.subjectId,
    subjectName: item.subjectName,
    topicId: item.topicId,
    topicName: item.topicName,
    difficulty: item.difficulty,
    questionCount: item.questionCount,
    completedCount: item.completedCount,
    remainingCount: Math.max(0, item.questionCount - item.completedCount),
    completed: item.completed,
  };
}

function toSummary(plan: DailyPlan): DailyStudyPlanSummary {
  const remainingQuestions = Math.max(0, plan.goalQuestions - plan.completedQuestions);
  const progressPercent =
    plan.goalQuestions > 0 ? Math.round((plan.completedQuestions / plan.goalQuestions) * 100) : 0;

  return {
    date: plan.dateKey,
    goalQuestions: plan.goalQuestions,
    completedQuestions: plan.completedQuestions,
    remainingQuestions,
    progressPercent,
    estimatedMinutes: plan.estimatedMinutes,
    status: plan.status,
    items: plan.items.map(toSummaryItem),
  };
}

function resolveExamSlug(examSlug?: string): string {
  if (examSlug && examSlug.trim() !== '') return examSlug.trim().toLowerCase();
  return getSelectedExamPref() || 'ssc-cgl';
}

export async function generateDailyPlan(
  goalQuestions: number = 35,
  forceRegenerate: boolean = false,
  examSlug?: string
): Promise<DailyStudyPlanSummary> {
  await loadHierarchy();
  const resolvedExam = resolveExamSlug(examSlug);
  const dateKey = todayKey();
  const planKey = `${resolvedExam}:${dateKey}`;
  const validGoal: 20 | 35 | 50 = [20, 35, 50].includes(Number(goalQuestions))
    ? (Number(goalQuestions) as 20 | 35 | 50)
    : 35;

  const plans = await getPlans();
  if (!forceRegenerate && plans[planKey]) {
    return toSummary(plans[planKey]);
  }

  const performance = await getUserPerformance(resolvedExam);
  const attempts = performance.totalAttempted;

  const planItems: DailyPlanItemStored[] = [];

  if (attempts < 5) {
    // New user: balanced starter drill across subjects whose first topic has > 0 questions
    const examSubjects = getSubjectsForExamSync(resolvedExam)
      .filter((sub) => {
        const topics = getTopicsForSubjectSync(sub.slug);
        return topics.length > 0 && (topics[0].totalQuestions ?? 0) > 0;
      })
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    const n = examSubjects.length;
    if (n > 0) {
      const perSubject = Math.floor(validGoal / n);
      let remaining: number = validGoal;

      for (let i = 0; i < n; i++) {
        const sub = examSubjects[i];
        const firstTopic = getTopicsForSubjectSync(sub.slug)[0];
        if (!firstTopic) continue;
        const available = firstTopic.totalQuestions ?? 0;
        const isLast = i === n - 1;
        const target = isLast ? remaining : perSubject;
        const allocated = Math.min(target, available > 0 ? available : target);

        if (allocated > 0) {
          planItems.push({
            id: newId(),
            type: 'BALANCED_PRACTICE',
            title: `${sub.name} Foundation`,
            subjectId: sub.slug,
            subjectName: sub.name,
            topicId: firstTopic.slug,
            topicName: firstTopic.name,
            difficulty: 'Easy',
            questionCount: allocated,
            completedCount: 0,
            priority: 50,
            completed: false,
          });
          remaining -= allocated;
        }
      }

      if (remaining > 0 && planItems.length > 0) {
        for (const item of planItems) {
          if (remaining <= 0) break;
          const topic = item.topicId ? getTopicBySlug(item.topicId) : undefined;
          const cap = topic?.totalQuestions ?? item.questionCount;
          const spare = Math.max(0, cap - item.questionCount);
          const add = Math.min(remaining, spare);
          item.questionCount += add;
          remaining -= add;
        }
      }
    }
  } else {
    let remainingSlots: number = validGoal;

    // 1. PRIORITY 1: DUE REVISION
    try {
      const dueData = await startRevisionSession(15, resolvedExam);
      const dueCount = dueData.revisionInfo.dueCount;
      if (dueCount > 0) {
        const maxRevision = Math.min(
          dueCount,
          Math.max(1, Math.min(10, Math.floor(validGoal * 0.35)))
        );
        if (maxRevision > 0) {
          planItems.push({
            id: newId(),
            type: 'REVISION',
            title: "Today's Spaced Revision",
            questionCount: maxRevision,
            completedCount: 0,
            priority: 100,
            completed: false,
          });
          remainingSlots -= maxRevision;
        }
      }
    } catch (err) {
      console.warn('Failed to check revision due in study planner:', err);
    }

    // 2. PRIORITY 2: WEAK TOPICS (up to 2)
    for (const weak of performance.weakTopics) {
      if (remainingSlots < 4) break;
      if (planItems.filter((it) => it.type === 'WEAK_TOPIC').length >= 2) break;

      const targetCount = Math.min(10, remainingSlots);
      const diff = weak.status === 'CRITICAL' ? 'Easy' : 'Medium';
      const subQuestions = await loadSubjectQuestions(weak.subjectSlug);
      const available = subQuestions.filter((q) => q.topicId === weak.topicId).length;

      if (available >= 4) {
        const allocated = Math.min(targetCount, available, remainingSlots);
        planItems.push({
          id: newId(),
          type: 'WEAK_TOPIC',
          title: weak.topicName,
          subjectId: weak.subjectId,
          subjectName: weak.subjectName,
          topicId: weak.topicId,
          topicName: weak.topicName,
          difficulty: diff,
          questionCount: allocated,
          completedCount: 0,
          priority: weak.status === 'CRITICAL' ? 90 : 75,
          completed: false,
        });
        remainingSlots -= allocated;
      }
    }

    // 3. PRIORITY 3: RECOMMENDED
    if (remainingSlots >= 5) {
      try {
        const rec = await getRecommendedPractice(resolvedExam);
        const alreadyIncluded = planItems.some((it) => it.topicId === rec.topicId);
        if (!alreadyIncluded && rec.availableQuestions >= 4) {
          const allocated = Math.min(remainingSlots, 10, rec.availableQuestions);
          planItems.push({
            id: newId(),
            type: 'RECOMMENDED',
            title: rec.topicName,
            subjectId: rec.subjectId,
            subjectName: rec.subjectName,
            topicId: rec.topicId,
            topicName: rec.topicName,
            difficulty: rec.difficulty,
            questionCount: allocated,
            completedCount: 0,
            priority: 65,
            completed: false,
          });
          remainingSlots -= allocated;
        }
      } catch (err) {
        console.warn('Failed to get recommendation for planner:', err);
      }
    }

    // 4. PRIORITY 4: BALANCED PRACTICE (least-practiced non-empty subject)
    if (remainingSlots >= 5) {
      const sortedSubjects = [...performance.subjects].sort((a, b) => a.attempted - b.attempted);
      for (const under of sortedSubjects) {
        const firstTopic = getTopicsForSubjectSync(under.subjectSlug)[0];
        if (!firstTopic) continue;
        const available = firstTopic.totalQuestions ?? 0;
        if (available >= 4) {
          const allocated = Math.min(remainingSlots, 10, available);
          planItems.push({
            id: newId(),
            type: 'BALANCED_PRACTICE',
            title: `${under.subjectName} Practice`,
            subjectId: under.subjectId,
            subjectName: under.subjectName,
            topicId: firstTopic.slug,
            topicName: firstTopic.name,
            difficulty: 'Medium',
            questionCount: allocated,
            completedCount: 0,
            priority: 50,
            completed: false,
          });
          remainingSlots -= allocated;
          break;
        }
      }
    }

    // 5. PRIORITY 5: MINI MOCK DRILL
    if (remainingSlots >= 5) {
      const isJpsc = resolvedExam === 'jpsc' || resolvedExam === 'jpsc-cce';
      planItems.push({
        id: newId(),
        type: 'MINI_MOCK',
        title: isJpsc ? 'Prelims Mini Mock Sprint' : 'Tier-1 Mini Mock Sprint',
        questionCount: remainingSlots,
        completedCount: 0,
        priority: 40,
        completed: false,
      });
      remainingSlots = 0;
    } else if (remainingSlots > 0 && planItems.length > 0) {
      const firstTask = planItems.find((it) => it.type !== 'REVISION') || planItems[0];
      firstTask.questionCount += remainingSlots;
      remainingSlots = 0;
    }
  }

  planItems.sort((a, b) => b.priority - a.priority);
  const totalQuestions = planItems.reduce((sum, item) => sum + item.questionCount, 0);
  const estimatedMinutes = Math.round(totalQuestions * 1.2);

  const newPlan: DailyPlan = {
    id: newId(),
    examSlug: resolvedExam,
    dateKey,
    goalQuestions: totalQuestions,
    requestedGoal: validGoal,
    completedQuestions: 0,
    status: 'NOT_STARTED',
    estimatedMinutes,
    items: planItems,
    createdAt: new Date().toISOString(),
  };

  await setPlans({ ...plans, [planKey]: newPlan });
  return toSummary(newPlan);
}

export async function getTodayPlan(examSlug?: string): Promise<DailyPlan> {
  const resolvedExam = resolveExamSlug(examSlug);
  const dateKey = todayKey();
  const planKey = `${resolvedExam}:${dateKey}`;
  const plans = await getPlans();
  if (plans[planKey]) return plans[planKey];
  await generateDailyPlan(35, false, resolvedExam);
  const updated = await getPlans();
  return updated[planKey];
}

export async function getStudyPlanProgress(examSlug?: string): Promise<DailyStudyPlanSummary> {
  const plan = await getTodayPlan(examSlug);
  return toSummary(plan);
}

export async function getTodayStudyPlan(examSlug?: string): Promise<DailyStudyPlanSummary> {
  return getStudyPlanProgress(examSlug);
}

export async function startStudyPlan(examSlug?: string): Promise<StartDailyPlanResponse> {
  const resolvedExam = resolveExamSlug(examSlug);
  const plan = await getTodayPlan(resolvedExam);
  const updated: DailyPlan = { ...plan };

  if (updated.status === 'NOT_STARTED') {
    updated.status = 'IN_PROGRESS';
    const plans = await getPlans();
    await setPlans({ ...plans, [`${updated.examSlug}:${updated.dateKey}`]: updated });
  }

  const summaryItems = updated.items.map(toSummaryItem);
  const nextItem = summaryItems.find((it) => !it.completed) || summaryItems[0] || null;

  return {
    plan: {
      id: updated.id,
      dateKey: updated.dateKey,
      goalQuestions: updated.goalQuestions,
      completedQuestions: updated.completedQuestions,
      status: updated.status,
      estimatedMinutes: updated.estimatedMinutes,
      items: summaryItems,
    },
    nextItem,
  };
}

export async function completeStudyPlanItem(
  itemId: string,
  answeredCount: number = 1,
  examSlug?: string
): Promise<CompletePlanItemResponse> {
  const tKey = todayKey();
  const plans = await getPlans();

  let targetPlan: DailyPlan | undefined;
  let targetKey: string | undefined;

  if (examSlug) {
    const k = `${resolveExamSlug(examSlug)}:${tKey}`;
    if (plans[k]?.items.some((it) => it.id === itemId)) {
      targetPlan = plans[k];
      targetKey = k;
    }
  }

  if (!targetPlan) {
    const activeKey = `${resolveExamSlug()}:${tKey}`;
    if (plans[activeKey]?.items.some((it) => it.id === itemId)) {
      targetPlan = plans[activeKey];
      targetKey = activeKey;
    }
  }

  if (!targetPlan) {
    for (const [k, p] of Object.entries(plans)) {
      if (p.dateKey === tKey && p.items.some((it) => it.id === itemId)) {
        targetPlan = p;
        targetKey = k;
        break;
      }
    }
  }

  if (!targetPlan || !targetKey) {
    throw new ApiError('Study plan item not found', 404);
  }

  const clonedPlan: DailyPlan = {
    ...targetPlan,
    items: targetPlan.items.map((it) => ({ ...it })),
  };
  const targetItem = clonedPlan.items.find((it) => it.id === itemId)!;
  const added = Math.max(1, Number(answeredCount) || 1);
  targetItem.completedCount += added;

  if (targetItem.completedCount >= targetItem.questionCount) {
    targetItem.completed = true;
    targetItem.completedCount = targetItem.questionCount;
  }

  clonedPlan.completedQuestions = clonedPlan.items.reduce((sum, it) => sum + it.completedCount, 0);
  const allCompleted = clonedPlan.items.every((it) => it.completed);
  if (allCompleted || clonedPlan.completedQuestions >= clonedPlan.goalQuestions) {
    clonedPlan.status = 'COMPLETED';
    clonedPlan.completedQuestions = clonedPlan.goalQuestions;
  } else {
    clonedPlan.status = 'IN_PROGRESS';
  }

  await setPlans({ ...plans, [targetKey]: clonedPlan });

  if (clonedPlan.status === 'COMPLETED') {
    try {
      await recordDailyGoalCompletion(clonedPlan.dateKey);
    } catch (err) {
      console.warn('Failed to update streak upon plan completion:', err);
    }
  }

  const summaryItems = clonedPlan.items.map(toSummaryItem);
  const updatedSummaryItem = summaryItems.find((it) => it.id === itemId)!;
  const nextItem = summaryItems.find((it) => !it.completed) || null;

  return {
    plan: {
      id: clonedPlan.id,
      dateKey: clonedPlan.dateKey,
      goalQuestions: clonedPlan.goalQuestions,
      completedQuestions: clonedPlan.completedQuestions,
      status: clonedPlan.status,
      estimatedMinutes: clonedPlan.estimatedMinutes,
      items: summaryItems,
    },
    updatedItem: updatedSummaryItem,
    nextItem,
  };
}

export async function updateDailyGoal(
  goalQuestions: number,
  examSlug?: string
): Promise<DailyStudyPlanSummary> {
  if (![20, 35, 50].includes(Number(goalQuestions))) {
    throw new ApiError('Daily goal must be 20, 35, or 50 questions', 400);
  }
  return generateDailyPlan(Number(goalQuestions), true, examSlug);
}
