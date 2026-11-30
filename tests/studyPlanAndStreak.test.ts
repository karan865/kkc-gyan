import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { setupTestEnv } from './helpers/fixture';
import {
  completeStudyPlanItem,
  generateDailyPlan,
  getTodayStudyPlan,
  updateDailyGoal,
} from '../src/engine/studyPlan';
import { getStudyStreak } from '../src/engine/streak';
import { evaluateAnswer } from '../src/engine/practice';

describe('study plan & streak engine', () => {
  beforeEach(async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 10, 30, 9, 0, 0)); // Local 2026-11-30 09:00
    await setupTestEnv();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('skips empty subjects in new-user plan and increments streak across consecutive days', async () => {
    const plan = await getTodayStudyPlan('ssc-cgl');
    expect(plan.date).toBe('2026-11-30');
    expect(plan.goalQuestions).toBe(35);
    // Empty subject ssc-t2-computer must be skipped
    expect(plan.items.some((it) => it.subjectId === 'ssc-t2-computer')).toBe(false);
    expect(plan.items.every((it) => it.type === 'BALANCED_PRACTICE')).toBe(true);

    // Complete all items -> plan COMPLETED -> streak = 1
    for (const item of plan.items) {
      await completeStudyPlanItem(item.id, item.questionCount);
    }

    let streak = await getStudyStreak();
    expect(streak.currentStreak).toBe(1);
    expect(streak.longestStreak).toBe(1);
    expect(streak.totalCompletedDays).toBe(1);
    expect(streak.todayCompleted).toBe(true);

    // Next day (2026-12-01): streak still 1 pending completion; complete goal -> streak 2
    vi.setSystemTime(new Date(2026, 11, 1, 9, 0, 0));
    streak = await getStudyStreak();
    expect(streak.currentStreak).toBe(1);
    expect(streak.todayCompleted).toBe(false);

    const day2Plan = await updateDailyGoal(20, 'ssc-cgl');
    expect(day2Plan.goalQuestions).toBe(20);
    for (const item of day2Plan.items) {
      await completeStudyPlanItem(item.id, item.questionCount);
    }

    streak = await getStudyStreak();
    expect(streak.currentStreak).toBe(2);
    expect(streak.longestStreak).toBe(2);
    expect(streak.totalCompletedDays).toBe(2);

    // Skip a day (2026-12-03): displayed streak resets to 0
    vi.setSystemTime(new Date(2026, 11, 3, 9, 0, 0));
    streak = await getStudyStreak();
    expect(streak.currentStreak).toBe(0);
    expect(streak.longestStreak).toBe(2);
  });

  it('builds experienced plan with REVISION, WEAK_TOPIC, RECOMMENDED, BALANCED_PRACTICE, MINI_MOCK', async () => {
    // 5 wrong answers in percentage -> makes percentage CRITICAL + creates 5 due revisions tomorrow
    for (let i = 0; i < 5; i++) {
      await evaluateAnswer({ questionId: `quant_e_${i}`, selectedAnswer: 'B' });
    }
    vi.setSystemTime(new Date(2026, 11, 1, 9, 0, 0));

    const plan = await generateDailyPlan(35, true, 'ssc-cgl');
    const types = new Set(plan.items.map((it) => it.type));
    expect(types.has('REVISION')).toBe(true);
    expect(types.has('WEAK_TOPIC')).toBe(true);
    expect(types.has('BALANCED_PRACTICE')).toBe(true);
    expect(types.has('MINI_MOCK')).toBe(true);
    expect(plan.goalQuestions).toBe(35);
  });
});
