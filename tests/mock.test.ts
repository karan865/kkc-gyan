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
import { computeMockSetCount } from '../src/engine/mockSets';
import { setTestData } from '../src/engine/data';
import { createInMemoryStorageBackend, initStorage, resetStorageForTests } from '../src/engine/storage';
import type { HierarchyData, WebQuestion } from '../src/engine/types';
import fs from 'node:fs';
import path from 'node:path';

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

describe('deterministic non-overlapping fixed mock sets', () => {
  async function setupMultiSetFixture(perSubject = 60) {
    resetStorageForTests(createInMemoryStorageBackend());
    await initStorage();
    const subjects = ['reasoning', 'general-awareness', 'quantitative-aptitude', 'english'];
    const hierarchy: HierarchyData = {
      version: 'test-sets',
      exams: [{ _id: 'ssc-cgl', slug: 'ssc-cgl', name: 'SSC CGL', icon: '🏆', order: 1 }],
      stages: [{ _id: 'tier-1', examId: 'ssc-cgl', slug: 'tier-1', name: 'Tier 1', order: 1 }],
      papers: [
        {
          _id: 'tier-1',
          examId: 'ssc-cgl',
          stageId: 'tier-1',
          slug: 'tier-1',
          name: 'Tier 1',
          order: 1,
          durationMinutes: 60,
          totalQuestions: 100,
          totalMarks: 200,
          scoring: { correctMarks: 2, wrongMarks: 0.5, unansweredMarks: 0 },
        },
      ],
      subjects: subjects.map((slug, idx) => ({
        _id: slug,
        slug,
        name: slug,
        order: idx + 1,
        isActive: true,
        examId: { _id: 'ssc-cgl', name: 'SSC CGL', slug: 'ssc-cgl', icon: '🏆', shortName: 'SSC' },
        stageId: { _id: 'tier-1', name: 'Tier 1', slug: 'tier-1', order: 1 },
        paperId: { _id: 'tier-1', name: 'Tier 1', slug: 'tier-1', order: 1 },
        totalQuestions: perSubject,
      })),
      topics: subjects.map((slug) => ({
        _id: `${slug}_t1`,
        subjectId: slug,
        slug: `${slug}_t1`,
        name: `${slug} topic`,
        order: 1,
        isActive: true,
        totalQuestions: perSubject,
      })),
    };

    const qMap: Record<string, WebQuestion[]> = {};
    for (const slug of subjects) {
      qMap[slug] = Array.from({ length: perSubject }, (_, i) => ({
        _id: `${slug}_q_${i}`,
        examId: 'ssc-cgl',
        stageId: 'tier-1',
        paperId: 'tier-1',
        subjectId: slug,
        topicId: `${slug}_t1`,
        questionText: `Question ${slug} ${i}?`,
        optionA: 'A',
        optionB: 'B',
        optionC: 'C',
        optionD: 'D',
        correctAnswer: 'A',
        explanation: `Explanation ${i}`,
        difficulty: 'Medium',
      }));
    }
    setTestData(hierarchy, qMap);
  }

  it('returns identical ids when starting the same full mock set twice', async () => {
    await setupMultiSetFixture(60);
    const run1 = await startMockTest({ examId: 'ssc-cgl', paperId: 'tier-1', set: 1 });
    const run2 = await startMockTest({ examId: 'ssc-cgl', paperId: 'tier-1', set: 1 });

    expect(run1.setNumber).toBe(1);
    expect(run1.totalQuestions).toBe(100);
    expect(run1.questions.map((q) => q._id)).toEqual(run2.questions.map((q) => q._id));
  });

  it('produces zero overlapping question ids between set 1 and set 2', async () => {
    await setupMultiSetFixture(60);
    const s1 = await startMockTest({ examId: 'ssc-cgl', paperId: 'tier-1', set: 1 });
    const s2 = await startMockTest({ examId: 'ssc-cgl', paperId: 'tier-1', set: 2 });

    const ids1 = new Set(s1.questions.map((q) => q._id));
    const ids2 = s2.questions.map((q) => q._id);
    expect(ids1.size).toBe(100);
    expect(new Set(ids2).size).toBe(100);
    expect(ids2.filter((id) => ids1.has(id))).toEqual([]);
  });

  it('produces deterministic non-overlapping sectional sets matching full-mock sections', async () => {
    await setupMultiSetFixture(60);
    const full1 = await startMockTest({ examId: 'ssc-cgl', paperId: 'tier-1', set: 1 });
    const sec1a = await startMockTest({ examId: 'ssc-cgl', paperId: 'tier-1', section: 'quantitative-aptitude', set: 1 });
    const sec1b = await startMockTest({ examId: 'ssc-cgl', paperId: 'tier-1', section: 'quantitative-aptitude', set: 1 });
    const sec2 = await startMockTest({ examId: 'ssc-cgl', paperId: 'tier-1', section: 'quantitative-aptitude', set: 2 });

    expect(sec1a.totalQuestions).toBe(25);
    expect(sec1a.setNumber).toBe(1);
    expect(sec1a.questions.map((q) => q._id)).toEqual(sec1b.questions.map((q) => q._id));
    expect(sec1a.questions.map((q) => q._id)).toEqual(
      full1.questions.filter((q) => q.subjectSlug === 'quantitative-aptitude').map((q) => q._id)
    );

    const sec1Ids = new Set(sec1a.questions.map((q) => q._id));
    expect(sec2.questions.filter((q) => sec1Ids.has(q._id))).toEqual([]);
  });

  it('rejects invalid or out-of-range mock set numbers', async () => {
    await setupMultiSetFixture(60);
    await expect(startMockTest({ examId: 'ssc-cgl', paperId: 'tier-1', set: 0 })).rejects.toThrow('Invalid mock set number');
    await expect(startMockTest({ examId: 'ssc-cgl', paperId: 'tier-1', set: 3 })).rejects.toThrow('Set 3 is not available');
  });

  it('computes fixed set count N as floor(min(section bank) / 25) capped at 10', () => {
    expect(computeMockSetCount([291, 170, 421, 75])).toBe(3);
    expect(computeMockSetCount([300, 350, 400, 450])).toBe(10);
    expect(computeMockSetCount([24])).toBe(0);

    const qDir = path.resolve(process.cwd(), 'public/data/questions');
    const countOf = (file: string) => JSON.parse(fs.readFileSync(path.join(qDir, file), 'utf8')).length;
    const bankCounts = [
      countOf('reasoning.json'),
      countOf('general-awareness.json'),
      countOf('quantitative-aptitude.json'),
      countOf('english.json'),
    ];
    expect(computeMockSetCount(bankCounts, 25)).toBeGreaterThanOrEqual(3);
    expect(computeMockSetCount(bankCounts, 25)).toBeLessThanOrEqual(10);
  });
});
