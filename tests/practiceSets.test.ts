import * as fs from 'node:fs';
import * as path from 'node:path';
import { describe, it, expect, beforeEach } from 'vitest';
import { setupTestEnv } from './helpers/fixture';
import {
  PRACTICE_SET_SIZE,
  computePracticeSetInfos,
  buildPracticeSetsFromPool,
  recordPracticeSetResult,
  getPracticeSetRecordsForScope,
} from '../src/engine/practiceSets';
import { selectPracticeQuestions } from '../src/engine/selection';
import { evaluateAnswer } from '../src/engine/practice';
import { loadHierarchy, setTestData } from '../src/engine/data';
import type { WebQuestion } from '../src/engine/types';

function makeDummyQuestion(id: string, opts?: Partial<WebQuestion>): WebQuestion {
  return {
    _id: id,
    examId: 'jpsc',
    stageId: 'prelims',
    paperId: 'paper-1',
    subjectId: 'prelims-gs1-history',
    topicId: 'prelims-gs1-hist-ancient',
    questionText: `Sample question ${id}`,
    optionA: 'Option A',
    optionB: 'Option B',
    optionC: 'Option C',
    optionD: 'Option D',
    correctAnswer: 'A',
    explanation: `Explanation ${id}`,
    difficulty: 'Medium',
    ...opts,
  };
}

describe('practiceSets engine & curated S9 banks', () => {
  beforeEach(async () => {
    await setupTestEnv();
  });

  it('computes 25-question sequential sets with remainder in final set', () => {
    expect(computePracticeSetInfos(0)).toEqual([]);
    const infos = computePracticeSetInfos(60);
    expect(infos).toHaveLength(3);
    expect(infos[0]).toMatchObject({ setNumber: 1, questionCount: 25, maxMarks: 50 });
    expect(infos[1]).toMatchObject({ setNumber: 2, questionCount: 25, maxMarks: 50 });
    expect(infos[2]).toMatchObject({ setNumber: 3, questionCount: 10, maxMarks: 20 });
  });

  it('orders curated setNumber groups first with chapters, then chunks legacy questions into 25-Q sets', () => {
    const curatedSet2 = Array.from({ length: 25 }, (_, i) =>
      makeDummyQuestion(`cur-s2-${String(i).padStart(2, '0')}`, {
        setNumber: 2,
        chapter: 'Vedic Period',
      }),
    );
    const curatedSet1 = Array.from({ length: 25 }, (_, i) =>
      makeDummyQuestion(`cur-s1-${String(i).padStart(2, '0')}`, {
        setNumber: 1,
        chapter: 'Indus Valley Civilization',
      }),
    );
    const legacy = Array.from({ length: 30 }, (_, i) =>
      makeDummyQuestion(`leg-${String(i).padStart(2, '0')}`),
    );

    const built = buildPracticeSetsFromPool([...legacy, ...curatedSet2, ...curatedSet1]);
    expect(built).toHaveLength(4);
    expect(built[0]).toMatchObject({
      setNumber: 1,
      questionCount: 25,
      chapterLabel: 'Indus Valley Civilization',
      isCurated: true,
    });
    expect(built[1]).toMatchObject({
      setNumber: 2,
      questionCount: 25,
      chapterLabel: 'Vedic Period',
      isCurated: true,
    });
    expect(built[2]).toMatchObject({
      setNumber: 3,
      questionCount: 25,
      isCurated: false,
    });
    expect(built[3]).toMatchObject({
      setNumber: 4,
      questionCount: 5,
      isCurated: false,
    });
  });

  it('selects non-overlapping deterministic sets via selectPracticeQuestions({ setNumber })', async () => {
    const bigPool = Array.from({ length: 55 }, (_, i) =>
      makeDummyQuestion(`hist-${String(i + 1).padStart(3, '0')}`, {
        subjectId: 'quantitative-aptitude',
        topicId: 'percentage',
        examId: 'ssc-cgl',
        stageId: 'tier-1',
        paperId: 'tier-1',
        difficulty: 'Medium',
      }),
    );
    const hierarchy = await loadHierarchy();
    setTestData(hierarchy, { 'quantitative-aptitude': bigPool });

    const set1 = await selectPracticeQuestions({
      subjectId: 'quantitative-aptitude',
      topicId: 'percentage',
      setNumber: 1,
    });
    expect(set1.totalQuestions).toBe(PRACTICE_SET_SIZE);
    expect(set1.selectionInfo?.setNumber).toBe(1);
    expect(set1.selectionInfo?.totalSets).toBe(3);

    // Even after answering Set 1 questions, Set 2 returns the second 25-Q slice cleanly
    await evaluateAnswer({ questionId: set1.questions[0]._id, selectedAnswer: 'A' });

    const set2 = await selectPracticeQuestions({
      subjectId: 'quantitative-aptitude',
      topicId: 'percentage',
      setNumber: 2,
    });
    const set3 = await selectPracticeQuestions({
      subjectId: 'quantitative-aptitude',
      topicId: 'percentage',
      setNumber: 3,
    });

    expect(set2.totalQuestions).toBe(25);
    expect(set3.totalQuestions).toBe(5);
    const ids1 = new Set(set1.questions.map((q) => q._id));
    for (const q of set2.questions) expect(ids1.has(q._id)).toBe(false);
    for (const q of set3.questions) expect(ids1.has(q._id)).toBe(false);
  });

  it('persists attempted status, marks, bestMarks, and re-attempt counts per set', async () => {
    const first = await recordPracticeSetResult({
      examSlug: 'jpsc',
      subjectId: 'prelims-gs1-history',
      topicId: 'prelims-gs1-hist-ancient',
      setNumber: 1,
      totalQuestions: 25,
      correctCount: 10,
      wrongCount: 15,
      marks: 20,
      accuracy: 40,
      secondsElapsed: 300,
    });
    expect(first.attemptsCount).toBe(1);
    expect(first.bestMarks).toBe(20);
    expect(first.maxMarks).toBe(50);

    // Re-attempt with lower score updates marks but preserves bestMarks & increments attemptsCount
    await recordPracticeSetResult({
      examSlug: 'jpsc',
      subjectId: 'prelims-gs1-history',
      topicId: 'prelims-gs1-hist-ancient',
      setNumber: 1,
      totalQuestions: 25,
      correctCount: 8,
      wrongCount: 17,
      marks: 16,
      accuracy: 32,
      secondsElapsed: 240,
    });

    const scopeMap = await getPracticeSetRecordsForScope(
      'jpsc',
      'prelims-gs1-history',
      'prelims-gs1-hist-ancient',
    );
    expect(scopeMap[1]).toBeDefined();
    expect(scopeMap[1].marks).toBe(16);
    expect(scopeMap[1].bestMarks).toBe(20);
    expect(scopeMap[1].accuracy).toBe(32);
    expect(scopeMap[1].attemptsCount).toBe(2);
    expect(scopeMap[2]).toBeUndefined();
  });

  it('preserves ingested curated SETS metadata in built prelims-gs1-history.json', () => {
    const historyFile = path.resolve(
      process.cwd(),
      'public/data/questions/prelims-gs1-history.json',
    );
    const allHistory = JSON.parse(fs.readFileSync(historyFile, 'utf8')) as WebQuestion[];

    const ancientSets = buildPracticeSetsFromPool(
      allHistory.filter((q) => q.topicId === 'prelims-gs1-hist-ancient'),
    );
    const medievalSets = buildPracticeSetsFromPool(
      allHistory.filter((q) => q.topicId === 'prelims-gs1-hist-medieval'),
      {
        topicTitle: 'Medieval India',
        fallbackChapters: [
          'Arab & Turk invasions',
          'Delhi Sultanate',
          'Vijayanagara & Bahmani kingdoms',
          'Bhakti & Sufi movements',
          'Mughal Empire',
          'Maratha Empire',
          'Administration & Culture',
        ],
      },
    );
    const modernSets = buildPracticeSetsFromPool(
      allHistory.filter((q) => q.topicId === 'prelims-gs1-hist-modern'),
    );

    expect(ancientSets.filter((s) => s.isCurated)).toHaveLength(20);
    expect(ancientSets[0].questionCount).toBe(25);
    expect(ancientSets[0].chapters.length).toBeGreaterThan(0);

    expect(medievalSets.filter((s) => s.isCurated).length).toBeGreaterThanOrEqual(15);
    // Curated Delhi Sultanate set preserves setTitle + subtopics
    expect(medievalSets[1].setTitle).toContain('Delhi Sultanate (Mamluks)');
    expect(medievalSets[1].subtopics.length).toBeGreaterThan(0);
    // Curated Mixed Revision set preserves subtopics
    expect(medievalSets[14].subtopics.length).toBeGreaterThan(0);
    // Legacy non-curated sets (Set 17+) also receive inferred subtopics (never empty)
    for (const s of medievalSets) {
      expect(s.subtopics.length, `Set ${s.setNumber} should have visible subtopics`).toBeGreaterThan(0);
    }
    expect(modernSets.filter((s) => s.isCurated).length).toBeGreaterThanOrEqual(8);

    // Built History PYQ items preserve pyqExam + pyqYear for UI display when present
    const pyqDisplayItems = allHistory.filter((q) => q.pyqExam && q.pyqYear);
    // Questions longer than the real JPSC paper are replaced by short ones, so a few of these are gone.
    expect(pyqDisplayItems.length).toBeGreaterThan(200);
  });

  it('forwards pyqExam, pyqPaper, and pyqYear cleanly from selectPracticeQuestions without exposing answers', async () => {
    const bigPool = Array.from({ length: 10 }, (_, i) =>
      makeDummyQuestion(`pyq-meta-${i + 1}`, {
        subjectId: 'quantitative-aptitude',
        topicId: 'percentage',
        examId: 'ssc-cgl',
        stageId: 'tier-1',
        paperId: 'tier-1',
        pyqExam: i === 0 ? 'UPSC CSE' : 'JPSC Prelims',
        pyqPaper: i === 0 ? 'Prelims GS Paper I' : 'GS Paper I',
        pyqYear: 2021 + i,
      }),
    );
    const hierarchy = await loadHierarchy();
    setTestData(hierarchy, { 'quantitative-aptitude': bigPool });

    const res = await selectPracticeQuestions({
      subjectId: 'quantitative-aptitude',
      topicId: 'percentage',
      setNumber: 1,
    });
    expect(res.questions[0].pyqExam).toBe('UPSC CSE');
    expect(res.questions[0].pyqPaper).toBe('Prelims GS Paper I');
    expect(res.questions[0].pyqYear).toBe(2021);
    expect((res.questions[0] as any).correctAnswer).toBeUndefined();
  });
});
