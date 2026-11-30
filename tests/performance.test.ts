import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { setupTestEnv } from './helpers/fixture';
import {
  calculatePriorityScore,
  classifyWeaknessStatus,
  getRecommendedPractice,
  getTopicPerformance,
  getUserPerformance,
  recordPracticeAttempt,
} from '../src/engine/performance';
import { evaluateAnswer } from '../src/engine/practice';

describe('performance engine', () => {
  beforeEach(async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-30T10:00:00Z'));
    await setupTestEnv();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('classifies weakness status and priority score accurately', () => {
    expect(classifyWeaknessStatus(100, 4)).toBe('INSUFFICIENT_DATA');
    expect(classifyWeaknessStatus(49.9, 5)).toBe('CRITICAL');
    expect(classifyWeaknessStatus(69.9, 5)).toBe('NEEDS_PRACTICE');
    expect(classifyWeaknessStatus(84.9, 5)).toBe('GOOD');
    expect(classifyWeaknessStatus(85, 5)).toBe('STRONG');

    expect(calculatePriorityScore(50, 0)).toBe(0);
    expect(calculatePriorityScore(40, 9)).toBe(60); // (100-40) * log10(10) = 60
  });

  it('prevents duplicate practice attempts within 3 seconds', async () => {
    await recordPracticeAttempt('quant_e_0', 'A', true, 1);
    await recordPracticeAttempt('quant_e_0', 'A', true, 1);
    const perf = await getUserPerformance('ssc-cgl');
    expect(perf.totalAttempted).toBe(1);

    vi.advanceTimersByTime(3500);
    await recordPracticeAttempt('quant_e_0', 'A', true, 1);
    const perfAfter = await getUserPerformance('ssc-cgl');
    expect(perfAfter.totalAttempted).toBe(2);
  });

  it('orders weak topics by priority and builds recommendations with exact copy', async () => {
    // Starter recommendation for new user
    const starterRec = await getRecommendedPractice('ssc-cgl');
    expect(starterRec.difficulty).toBe('Easy');
    expect(starterRec.reason).toContain('Kickstart your SSC CGL preparation');

    // Make percentage CRITICAL (1/5 = 20% accuracy, Easy < 60%)
    await evaluateAnswer({ questionId: 'quant_e_0', selectedAnswer: 'A' });
    for (let i = 1; i <= 4; i++) {
      await evaluateAnswer({ questionId: `quant_e_${i}`, selectedAnswer: 'B' });
    }

    // Make profit_loss NEEDS_PRACTICE (3/5 = 60% accuracy)
    for (let i = 0; i < 3; i++) {
      await evaluateAnswer({ questionId: `pl_${i}`, selectedAnswer: 'A' });
    }
    for (let i = 3; i < 5; i++) {
      await evaluateAnswer({ questionId: `pl_${i}`, selectedAnswer: 'B' });
    }

    const perf = await getUserPerformance('ssc-cgl');
    expect(perf.hasEnoughData).toBe(true);
    expect(perf.weakTopics.map((t) => t.topicId)).toEqual(['percentage', 'profit_loss']);
    expect(perf.weakTopics[0].status).toBe('CRITICAL');
    expect(perf.weakTopics[1].status).toBe('NEEDS_PRACTICE');

    const rec = await getRecommendedPractice('ssc-cgl');
    expect(rec.topicId).toBe('percentage');
    expect(rec.difficulty).toBe('Easy');
    expect(rec.reason).toBe(
      'Your accuracy in Percentage is 20%. Rebuild fundamental formulas with Easy practice.'
    );

    const topicPerf = await getTopicPerformance('profit_loss');
    expect(topicPerf?.accuracy).toBe(60);
  });
});
