import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { setupTestEnv } from './helpers/fixture';
import {
  advanceSection,
  getMarkedQuestions,
  getMockReview,
  getStartResponse,
  saveAnswer,
  startMockTest,
  submitMockTest,
} from '../src/engine/mock';

describe('mock test engine', () => {
  beforeEach(async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-30T10:00:00Z'));
    await setupTestEnv();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('enforces SSC sequential section locks, starts next section clock on advance (B2), and scores +2/-0.5 idempotently', async () => {
    const start = await startMockTest({ testType: 'TIER_1', examId: 'ssc-cgl', paperId: 'tier-1' });
    expect(start.totalQuestions).toBe(100);
    expect(start.sections.length).toBe(4);
    expect(start.sections[0].startedAt).toBeTruthy();
    expect(start.sections[1].startedAt).toBe(''); // Not started until reached

    const sec0Q = start.questions.filter((q) => q.sectionIndex === 0);
    const sec1Q = start.questions.filter((q) => q.sectionIndex === 1);

    // Cannot answer upcoming section 1 while on section 0
    await expect(
      saveAnswer({
        sessionId: start.sessionId,
        questionId: sec1Q[0]._id,
        selectedAnswer: 'A',
        isMarkedForReview: false,
      })
    ).rejects.toThrow('Cannot answer question from an upcoming section before advancing to it');

    // Answer 2 questions in section 0: 1 right (A), 1 wrong (B), and mark one for review
    await saveAnswer({
      sessionId: start.sessionId,
      questionId: sec0Q[0]._id,
      selectedAnswer: 'A',
      isMarkedForReview: true,
    });
    await saveAnswer({
      sessionId: start.sessionId,
      questionId: sec0Q[1]._id,
      selectedAnswer: 'B',
      isMarkedForReview: false,
    });

    // Advance after 5 minutes -> section 1 gets a full 15 min from now (B2 fix)
    vi.advanceTimersByTime(5 * 60 * 1000);
    const adv = await advanceSection(start.sessionId, 0);
    expect(adv.currentSectionIndex).toBe(1);
    expect(adv.sections[0].isLocked).toBe(true);

    const resumed = await getStartResponse(start.sessionId);
    expect(resumed?.startData.sections[1].startedAt).toBe('2026-11-30T10:05:00.000Z');
    expect(resumed?.startData.sections[1].expiresAt).toBe('2026-11-30T10:20:00.000Z');

    // Cannot modify locked section 0
    await expect(
      saveAnswer({
        sessionId: start.sessionId,
        questionId: sec0Q[0]._id,
        selectedAnswer: 'C',
        isMarkedForReview: false,
      })
    ).rejects.toThrow('Cannot modify questions in a locked section');

    // Section 1 expiry throws SECTION_LOCKED_EXPIRED
    vi.advanceTimersByTime(16 * 60 * 1000);
    await expect(
      saveAnswer({
        sessionId: start.sessionId,
        questionId: sec1Q[0]._id,
        selectedAnswer: 'A',
        isMarkedForReview: false,
      })
    ).rejects.toThrow('SECTION_LOCKED_EXPIRED');

    // Review blocked before submit
    await expect(getMockReview(start.sessionId)).rejects.toThrow('SESSION_NOT_COMPLETED');

    // Submit & idempotency
    const score1 = await submitMockTest(start.sessionId);
    const score2 = await submitMockTest(start.sessionId);
    expect(score1).toEqual(score2);
    expect(score1.totalCorrect).toBe(1);
    expect(score1.totalWrong).toBe(1);
    expect(score1.totalUnanswered).toBe(98);
    expect(score1.totalScore).toBe(1.5); // +2 - 0.5

    const review = await getMockReview(start.sessionId);
    expect(review.questions.length).toBe(100);

    const marked = await getMarkedQuestions(undefined, 'ssc-cgl');
    expect(marked.totalMarked).toBe(1);
    expect(marked.questions[0].questionId).toBe(sec0Q[0]._id);
  });

  it('supports JPSC Paper-1 continuous +2/0 and Paper-2 shortfall redistribution', async () => {
    const p1 = await startMockTest({ testType: 'JPSC_PRELIMS_P1', examId: 'jpsc', paperId: 'paper-1' });
    expect(p1.totalQuestions).toBe(100);
    expect(p1.totalDurationMinutes).toBe(120);

    // Answer from any section in continuous mode: 1 right, 1 wrong
    await saveAnswer({
      sessionId: p1.sessionId,
      questionId: p1.questions[0]._id,
      selectedAnswer: 'A',
      isMarkedForReview: false,
    });
    await saveAnswer({
      sessionId: p1.sessionId,
      questionId: p1.questions[99]._id,
      selectedAnswer: 'B',
      isMarkedForReview: false,
    });

    const p1Score = await submitMockTest(p1.sessionId);
    expect(p1Score.totalScore).toBe(2); // +2 / 0

    // Paper 2 has quota 5+5=10, but identity has 0 Qs and history has 10 -> redistributes all 10 to history!
    const p2 = await startMockTest({ testType: 'JPSC_PRELIMS_P2', examId: 'jpsc', paperId: 'paper-2' });
    expect(p2.totalQuestions).toBe(10);
    expect(p2.sections.length).toBe(1);
    expect(p2.sections[0].subjectSlug).toBe('prelims-gs2-history');
  });
});
