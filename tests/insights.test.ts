import { describe, it, expect, beforeEach } from 'vitest';
import { setupTestEnv } from './helpers/fixture';
import {
  listMockSessions,
  discardMockSession,
  getActivityCalendar,
  getAccuracyTrend,
  getWeeklyDelta,
  getRevisionLevelCounts,
  getSiteStats,
  resetAllProgress,
} from '../src/engine/insights';
import { setAttempts, setMockSessions, setRevisions, initStorage } from '../src/engine/storage';
import { todayKey, yesterdayKey } from '../src/engine/dates';
import type { MockSession, QuestionAttempt, QuestionRevision } from '../src/engine/types';

describe('engine/insights helpers', () => {
  beforeEach(async () => {
    await setupTestEnv();
    await resetAllProgress();
  });

  it('lists mock sessions and discards only in-progress sessions', async () => {
    const s1: MockSession = {
      sessionId: 'sess-1',
      testType: 'FULL_MOCK',
      examSlug: 'ssc-cgl',
      paperSlug: 'tier-1',
      examTitle: 'SSC CGL Tier-1',
      scoringConfig: { correctMarks: 2, wrongMarks: 0.5, unansweredMarks: 0 },
      status: 'IN_PROGRESS',
      isContinuous: false,
      currentSectionIndex: 0,
      totalDurationMinutes: 60,
      sections: [
        {
          sectionIndex: 0,
          subjectSlug: 'reasoning',
          name: 'General Intelligence',
          durationMinutes: 15,
          startedAt: new Date().toISOString(),
          expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
          isLocked: false,
          questionIds: ['q1'],
        },
      ],
      answers: {},
      startedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const s2: MockSession = {
      sessionId: 'sess-2',
      testType: 'FULL_MOCK',
      examSlug: 'jpsc',
      paperSlug: 'paper-1',
      examTitle: 'JPSC Prelims Paper 1',
      scoringConfig: { correctMarks: 2, wrongMarks: 0, unansweredMarks: 0 },
      status: 'COMPLETED',
      isContinuous: true,
      currentSectionIndex: 0,
      totalDurationMinutes: 120,
      sections: [],
      answers: {},
      startedAt: new Date(Date.now() - 3600000).toISOString(),
      submittedAt: new Date().toISOString(),
      expiresAt: new Date().toISOString(),
      scoreSummary: {
        totalQuestions: 100,
        totalScore: 160,
        maxMarks: 200,
        accuracy: 80,
        totalCorrect: 80,
        totalWrong: 20,
        totalUnanswered: 0,
        sectionResults: [],
      },
      updatedAt: new Date().toISOString(),
    };

    await setMockSessions({ 'sess-1': s1, 'sess-2': s2 });

    const listAll = await listMockSessions();
    expect(listAll.length).toBe(2);
    expect(listAll[0].sessionId).toBe('sess-1');
    expect(listAll[0].remainingSeconds).toBeGreaterThan(0);

    const listJpsc = await listMockSessions('jpsc');
    expect(listJpsc.length).toBe(1);
    expect(listJpsc[0].sessionId).toBe('sess-2');
    expect(listJpsc[0].totalScore).toBe(160);

    // Discarding completed session should fail
    const discardedCompleted = await discardMockSession('sess-2');
    expect(discardedCompleted).toBe(false);

    // Discarding in-progress session should succeed
    const discardedInProgress = await discardMockSession('sess-1');
    expect(discardedInProgress).toBe(true);

    const remaining = await listMockSessions();
    expect(remaining.length).toBe(1);
    expect(remaining[0].sessionId).toBe('sess-2');
  });

  it('calculates activity calendar, accuracy trend, and weekly delta', async () => {
    const today = new Date();
    const yest = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const a1: QuestionAttempt = {
      id: 'att-1',
      questionId: 'q-1',
      examId: 'ssc-cgl',
      stageId: 'tier-1',
      paperId: 'tier-1',
      subjectId: 'ssc-quant',
      topicId: 't-1',
      selectedAnswer: 'A',
      correctAnswer: 'A',
      isCorrect: true,
      marks: 2,
      difficulty: 'Easy',
      source: 'PRACTICE',
      attemptedAt: today.toISOString(),
    };

    const a2: QuestionAttempt = {
      id: 'att-2',
      questionId: 'q-2',
      examId: 'ssc-cgl',
      stageId: 'tier-1',
      paperId: 'tier-1',
      subjectId: 'ssc-quant',
      topicId: 't-1',
      selectedAnswer: 'B',
      correctAnswer: 'A',
      isCorrect: false,
      marks: 0,
      difficulty: 'Medium',
      source: 'PRACTICE',
      attemptedAt: today.toISOString(),
    };

    const a3: QuestionAttempt = {
      id: 'att-3',
      questionId: 'q-3',
      examId: 'ssc-cgl',
      stageId: 'tier-1',
      paperId: 'tier-1',
      subjectId: 'ssc-quant',
      topicId: 't-1',
      selectedAnswer: 'C',
      correctAnswer: 'C',
      isCorrect: true,
      marks: 2,
      difficulty: 'Hard',
      source: 'PRACTICE',
      attemptedAt: yest.toISOString(),
    };

    await setAttempts([a1, a2, a3]);

    const cal = await getActivityCalendar(7);
    expect(cal.length).toBe(7);
    const todayEntry = cal.find((c) => c.dateKey === todayKey(today));
    expect(todayEntry?.attempted).toBe(2);
    expect(todayEntry?.correct).toBe(1);

    const trend = await getAccuracyTrend(7);
    const todayTrend = trend.find((t) => t.dateKey === todayKey(today));
    expect(todayTrend?.accuracy).toBe(50);

    const delta = await getWeeklyDelta();
    expect(delta.attemptedThisWeek).toBe(3);
    expect(delta.accuracyThisWeek).toBeCloseTo(66.7, 1);
  });

  it('calculates revision level counts correctly', async () => {
    const rev1: QuestionRevision = {
      questionId: 'rq-1',
      examId: 'ssc-cgl',
      subjectId: 'ssc-quant',
      topicId: 't-1',
      status: 'SCHEDULED',
      revisionLevel: 2,
      nextRevisionAt: new Date(Date.now() - 1000).toISOString(), // due
      lastAttemptAt: new Date().toISOString(),
      lastRevisionCorrect: true,
      totalRevisionAttempts: 2,
      correctRevisionAttempts: 2,
      wrongRevisionAttempts: 0,
    };

    const rev2: QuestionRevision = {
      questionId: 'rq-2',
      examId: 'ssc-cgl',
      subjectId: 'ssc-quant',
      topicId: 't-1',
      status: 'MASTERED',
      revisionLevel: 5,
      nextRevisionAt: new Date(Date.now() + 100000).toISOString(),
      lastAttemptAt: new Date().toISOString(),
      lastRevisionCorrect: true,
      totalRevisionAttempts: 5,
      correctRevisionAttempts: 5,
      wrongRevisionAttempts: 0,
    };

    await setRevisions({ 'rq-1': rev1, 'rq-2': rev2 });

    const counts = await getRevisionLevelCounts('ssc-cgl');
    expect(counts.due).toBe(1);
    expect(counts.levels[2]).toBe(1);
    expect(counts.mastered).toBe(1);
  });

  it('fetches site stats from hierarchy and manifest', async () => {
    const stats = await getSiteStats();
    expect(stats.totalQuestions).toBeGreaterThan(0);
    expect(stats.perExam['ssc-cgl']).toBeDefined();
    expect(stats.perExam['jpsc']).toBeDefined();
    expect(stats.perExam['ssc-cgl'].questions).toBeGreaterThan(0);
  });
});
