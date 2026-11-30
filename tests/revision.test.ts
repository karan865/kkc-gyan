import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { setupTestEnv } from './helpers/fixture';
import { evaluateAnswer } from '../src/engine/practice';
import { recordPracticeAttempt } from '../src/engine/performance';
import {
  getRevisionStats,
  getRevisionSummary,
  startRevisionSession,
  submitRevisionAnswer,
} from '../src/engine/revision';

describe('revision engine (spaced repetition)', () => {
  beforeEach(async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-30T10:00:00Z'));
    await setupTestEnv();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('schedules mistake for +1 day, advances levels 1->5->MASTERED, and resets on wrong', async () => {
    await evaluateAnswer({ questionId: 'quant_e_0', selectedAnswer: 'B' });

    let summary = await getRevisionSummary('ssc-cgl');
    expect(summary.dueCount).toBe(0);
    expect(summary.hasRevision).toBe(false);

    vi.advanceTimersByTime(24 * 60 * 60 * 1000 + 1000);
    summary = await getRevisionSummary('ssc-cgl');
    expect(summary.dueCount).toBe(1);
    expect(summary.criticalCount).toBe(1);

    const session = await startRevisionSession(10, 'ssc-cgl');
    expect(session.totalQuestions).toBe(1);
    expect(session.questions[0]._id).toBe('quant_e_0');

    let ans = await submitRevisionAnswer('quant_e_0', 'A', recordPracticeAttempt);
    expect(ans.revision.revisionLevel).toBe(2);
    expect(ans.revision.status).toBe('SCHEDULED');

    vi.advanceTimersByTime(2 * 24 * 60 * 60 * 1000);
    expect((await getRevisionSummary('ssc-cgl')).dueCount).toBe(0);

    vi.advanceTimersByTime(24 * 60 * 60 * 1000 + 1000);
    expect((await getRevisionSummary('ssc-cgl')).dueCount).toBe(1);

    ans = await submitRevisionAnswer('quant_e_0', 'C', recordPracticeAttempt);
    expect(ans.revision.revisionLevel).toBe(1);
    expect(ans.revision.status).toBe('SCHEDULED');

    const expectedIntervals = [3, 7, 14, 30];
    for (let i = 0; i < expectedIntervals.length; i++) {
      vi.advanceTimersByTime(
        (i === 0 ? 1 : expectedIntervals[i - 1]) * 24 * 60 * 60 * 1000 + 1000
      );
      const step = await submitRevisionAnswer('quant_e_0', 'A', recordPracticeAttempt);
      expect(step.revision.revisionLevel).toBe(i + 2);
      expect(step.revision.status).toBe('SCHEDULED');
    }

    vi.advanceTimersByTime(30 * 24 * 60 * 60 * 1000 + 1000);
    const mastered = await submitRevisionAnswer('quant_e_0', 'A', recordPracticeAttempt);
    expect(mastered.revision.status).toBe('MASTERED');

    const stats = await getRevisionStats('ssc-cgl');
    expect(stats.mastered).toBe(1);
    expect(stats.inRevision).toBe(0);
    expect(stats.totalMistakes).toBe(1);
  });
});
