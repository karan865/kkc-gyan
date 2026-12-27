import { describe, it, expect, beforeEach } from 'vitest';
import { setupTestEnv } from './helpers/fixture';
import { selectPracticeQuestions } from '../src/engine/selection';
import { evaluateAnswer } from '../src/engine/practice';
import { loadHierarchy, loadSubjectQuestions, setTestData } from '../src/engine/data';

describe('selection engine', () => {
  beforeEach(async () => {
    await setupTestEnv();
  });

  it('throws on invalid difficulty', async () => {
    await expect(
      selectPracticeQuestions({
        subjectId: 'quantitative-aptitude',
        topicId: 'percentage',
        difficulty: 'Extreme' as any,
      })
    ).rejects.toThrow('Difficulty must be Easy, Medium, or Hard');
  });

  it('throws on empty topic pool', async () => {
    await expect(
      selectPracticeQuestions({
        subjectId: 'quantitative-aptitude',
        topicId: 'empty_topic',
        difficulty: 'Easy',
      })
    ).rejects.toThrow('Not enough questions available for this test.');
  });

  it('prioritises unseen in requested difficulty, then supplements with attempted and other difficulties', async () => {
    // 12 Easy questions exist in percentage; answer 10 of them first
    const first = await selectPracticeQuestions({
      subjectId: 'quantitative-aptitude',
      topicId: 'percentage',
      difficulty: 'Easy',
      count: 10,
    });
    expect(first.totalQuestions).toBe(10);
    expect(first.selectionInfo?.unseenCount).toBe(10);
    expect(first.selectionInfo?.reviewCount).toBe(0);

    // Strip check: correctAnswer & explanation must not be leaked
    expect((first.questions[0] as any).correctAnswer).toBeUndefined();
    expect((first.questions[0] as any).explanation).toBeUndefined();

    for (const q of first.questions) {
      await evaluateAnswer({ questionId: q._id, selectedAnswer: 'A' });
    }

    // Request 15 Easy: should get 2 unseen Easy + 10 review Easy + 3 unseen other difficulties = 15
    const second = await selectPracticeQuestions({
      subjectId: 'quantitative-aptitude',
      topicId: 'percentage',
      difficulty: 'Easy',
      count: 15,
    });
    expect(second.totalQuestions).toBe(15);
    expect(second.selectionInfo?.unseenCount).toBe(5); // 2 Easy unseen + 3 Medium/Hard unseen
    expect(second.selectionInfo?.reviewCount).toBe(10);
  });

  it('caps requested count to total available in topic', async () => {
    const res = await selectPracticeQuestions({
      subjectId: 'quantitative-aptitude',
      topicId: 'profit_loss',
      difficulty: 'Easy',
      count: 25,
    });
    expect(res.totalQuestions).toBe(10);
  });

  it('supports mini-mock across the whole exam', async () => {
    const res = await selectPracticeQuestions({
      subjectId: 'mini-mock',
      topicId: 'mixed',
      difficulty: 'Medium',
      count: 15,
      examId: 'ssc-cgl',
    });
    expect(res.totalQuestions).toBe(15);
  });

  it('supports full-subject mixed practice scoped to a single subjectId', async () => {
    const res = await selectPracticeQuestions({
      subjectId: 'quantitative-aptitude',
      topicId: 'mixed',
      difficulty: 'Easy',
      count: 10,
      examId: 'ssc-cgl',
    });
    expect(res.totalQuestions).toBe(10);
    expect(res.questions.every((q) => q.subjectId === 'quantitative-aptitude')).toBe(true);
  });

  it('serves whole passages with the blanks in order for a passage topic', async () => {
    const hierarchy = await loadHierarchy();
    const base = (await loadSubjectQuestions('english'))[0]!;
    const cloze = ['p1', 'p2', 'p3', 'p4'].flatMap((p) =>
      [3, 1, 5, 2, 4].map((n) => ({
        ...base,
        _id: `${p}-${n}`,
        passageId: p,
        passageText: `Passage ${p}`,
        questionText: `Select the most appropriate option to fill in blank number (${n}).`,
        difficulty: n % 2 ? ('Easy' as const) : ('Medium' as const),
      }))
    );
    setTestData(hierarchy, { english: cloze });
    const res = await selectPracticeQuestions({ subjectId: 'english', topicId: base.topicId, difficulty: 'Medium', count: 10 });
    const ids = res.questions.map((q) => q._id);
    const [a, b] = [ids[0]!.slice(0, 2), ids[5]!.slice(0, 2)];
    expect(a).not.toBe(b);
    expect(ids).toEqual([a, b].flatMap((p) => [1, 2, 3, 4, 5].map((n) => `${p}-${n}`)));
  });
});
