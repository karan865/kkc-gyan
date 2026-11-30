import { setTestData } from '../../src/engine/data';
import {
  createInMemoryStorageBackend,
  initStorage,
  resetStorageForTests,
} from '../../src/engine/storage';
import type { HierarchyData, WebQuestion } from '../../src/engine/types';
import type { Difficulty } from '../../src/mobile/types/question';

function makeQ(
  id: string,
  examId: string,
  stageId: string,
  paperId: string,
  subjectId: string,
  topicId: string,
  difficulty: Difficulty,
  correctAnswer: 'A' | 'B' | 'C' | 'D' = 'A'
): WebQuestion {
  return {
    _id: id,
    examId,
    stageId,
    paperId,
    subjectId,
    topicId,
    questionText: `Question ${id}?`,
    optionA: 'Opt A',
    optionB: 'Opt B',
    optionC: 'Opt C',
    optionD: 'Opt D',
    correctAnswer,
    explanation: `Explanation for ${id}`,
    difficulty,
  };
}

export async function setupTestEnv() {
  resetStorageForTests(createInMemoryStorageBackend());
  await initStorage();

  const hierarchy: HierarchyData = {
    version: 'test-1',
    exams: [
      { _id: 'ssc-cgl', slug: 'ssc-cgl', name: 'SSC CGL', icon: '🏆', order: 1 },
      { _id: 'jpsc', slug: 'jpsc', name: 'JPSC', icon: '🏛️', order: 2 },
    ],
    stages: [
      { _id: 'tier-1', examId: 'ssc-cgl', slug: 'tier-1', name: 'Tier 1', order: 1 },
      { _id: 'prelims', examId: 'jpsc', slug: 'prelims', name: 'Prelims', order: 1 },
    ],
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
      {
        _id: 'paper-1',
        examId: 'jpsc',
        stageId: 'prelims',
        slug: 'paper-1',
        name: 'Paper 1',
        order: 1,
        durationMinutes: 120,
        totalQuestions: 100,
        totalMarks: 200,
        scoring: { correctMarks: 2, wrongMarks: 0, unansweredMarks: 0 },
      },
      {
        _id: 'paper-2',
        examId: 'jpsc',
        stageId: 'prelims',
        slug: 'paper-2',
        name: 'Paper 2',
        order: 2,
        durationMinutes: 120,
        totalQuestions: 100,
        totalMarks: 200,
        scoring: { correctMarks: 2, wrongMarks: 0, unansweredMarks: 0 },
      },
    ],
    subjects: [
      {
        _id: 'reasoning',
        slug: 'reasoning',
        name: 'General Intelligence & Reasoning',
        order: 1,
        isActive: true,
        examId: { _id: 'ssc-cgl', name: 'SSC CGL', slug: 'ssc-cgl', icon: '🏆', shortName: 'SSC' },
        stageId: { _id: 'tier-1', name: 'Tier 1', slug: 'tier-1', order: 1 },
        paperId: { _id: 'tier-1', name: 'Tier 1', slug: 'tier-1', order: 1 },
        totalQuestions: 30,
      },
      {
        _id: 'general-awareness',
        slug: 'general-awareness',
        name: 'General Awareness',
        order: 2,
        isActive: true,
        examId: { _id: 'ssc-cgl', name: 'SSC CGL', slug: 'ssc-cgl', icon: '🏆', shortName: 'SSC' },
        stageId: { _id: 'tier-1', name: 'Tier 1', slug: 'tier-1', order: 1 },
        paperId: { _id: 'tier-1', name: 'Tier 1', slug: 'tier-1', order: 1 },
        totalQuestions: 25,
      },
      {
        _id: 'quantitative-aptitude',
        slug: 'quantitative-aptitude',
        name: 'Quantitative Aptitude',
        order: 3,
        isActive: true,
        examId: { _id: 'ssc-cgl', name: 'SSC CGL', slug: 'ssc-cgl', icon: '🏆', shortName: 'SSC' },
        stageId: { _id: 'tier-1', name: 'Tier 1', slug: 'tier-1', order: 1 },
        paperId: { _id: 'tier-1', name: 'Tier 1', slug: 'tier-1', order: 1 },
        totalQuestions: 30,
      },
      {
        _id: 'english',
        slug: 'english',
        name: 'English Comprehension',
        order: 4,
        isActive: true,
        examId: { _id: 'ssc-cgl', name: 'SSC CGL', slug: 'ssc-cgl', icon: '🏆', shortName: 'SSC' },
        stageId: { _id: 'tier-1', name: 'Tier 1', slug: 'tier-1', order: 1 },
        paperId: { _id: 'tier-1', name: 'Tier 1', slug: 'tier-1', order: 1 },
        totalQuestions: 25,
      },
      {
        _id: 'ssc-t2-computer',
        slug: 'ssc-t2-computer',
        name: 'Computer Knowledge Module',
        order: 5,
        isActive: true,
        examId: { _id: 'ssc-cgl', name: 'SSC CGL', slug: 'ssc-cgl', icon: '🏆', shortName: 'SSC' },
        stageId: { _id: 'tier-1', name: 'Tier 1', slug: 'tier-1', order: 1 },
        paperId: { _id: 'tier-1', name: 'Tier 1', slug: 'tier-1', order: 1 },
        totalQuestions: 0,
      },
      ...['history', 'geography', 'polity', 'economy', 'science', 'jharkhand', 'current', 'misc'].map(
        (name, idx) => ({
          _id: `prelims-gs1-${name}`,
          slug: `prelims-gs1-${name}`,
          name: `GS1 ${name}`,
          order: idx + 1,
          isActive: true,
          examId: { _id: 'jpsc', name: 'JPSC', slug: 'jpsc', icon: '🏛️', shortName: 'JPSC' },
          stageId: { _id: 'prelims', name: 'Prelims', slug: 'prelims', order: 1 },
          paperId: { _id: 'gs-1', name: 'GS I', slug: 'gs-1', order: 1 },
          totalQuestions: 20,
        })
      ),
      {
        _id: 'prelims-gs2-history',
        slug: 'prelims-gs2-history',
        name: 'A. History of Jharkhand',
        order: 1,
        isActive: true,
        examId: { _id: 'jpsc', name: 'JPSC', slug: 'jpsc', icon: '🏛️', shortName: 'JPSC' },
        stageId: { _id: 'prelims', name: 'Prelims', slug: 'prelims', order: 1 },
        paperId: { _id: 'gs-2', name: 'GS II', slug: 'gs-2', order: 2 },
        questionCount: 5,
        totalQuestions: 10,
      },
      {
        _id: 'prelims-gs2-identity',
        slug: 'prelims-gs2-identity',
        name: 'C. Unique Identity',
        order: 2,
        isActive: true,
        examId: { _id: 'jpsc', name: 'JPSC', slug: 'jpsc', icon: '🏛️', shortName: 'JPSC' },
        stageId: { _id: 'prelims', name: 'Prelims', slug: 'prelims', order: 1 },
        paperId: { _id: 'gs-2', name: 'GS II', slug: 'gs-2', order: 2 },
        questionCount: 5,
        totalQuestions: 0,
      },
    ],
    topics: [
      { _id: 'analogy', subjectId: 'reasoning', slug: 'analogy', name: 'Analogy', order: 1, isActive: true, totalQuestions: 30 },
      { _id: 'polity', subjectId: 'general-awareness', slug: 'polity', name: 'Polity', order: 1, isActive: true, totalQuestions: 25 },
      { _id: 'percentage', subjectId: 'quantitative-aptitude', slug: 'percentage', name: 'Percentage', order: 1, isActive: true, totalQuestions: 20 },
      { _id: 'profit_loss', subjectId: 'quantitative-aptitude', slug: 'profit_loss', name: 'Profit & Loss', order: 2, isActive: true, totalQuestions: 10 },
      { _id: 'empty_topic', subjectId: 'quantitative-aptitude', slug: 'empty_topic', name: 'Empty Topic', order: 3, isActive: true, totalQuestions: 0 },
      { _id: 'error_spotting', subjectId: 'english', slug: 'error_spotting', name: 'Error Spotting', order: 1, isActive: true, totalQuestions: 25 },
      { _id: 'ssc-t2-computer-all', subjectId: 'ssc-t2-computer', slug: 'ssc-t2-computer-all', name: 'All Topics', order: 1, isActive: true, totalQuestions: 0 },
      ...['history', 'geography', 'polity', 'economy', 'science', 'jharkhand', 'current', 'misc'].map(
        (name) => ({
          _id: `gs1-${name}-t1`,
          subjectId: `prelims-gs1-${name}`,
          slug: `gs1-${name}-t1`,
          name: `GS1 ${name} Topic`,
          order: 1,
          isActive: true,
          totalQuestions: 20,
        })
      ),
      { _id: 'gs2-hist-t1', subjectId: 'prelims-gs2-history', slug: 'gs2-hist-t1', name: 'Munda', order: 1, isActive: true, totalQuestions: 10 },
      { _id: 'gs2-id-t1', subjectId: 'prelims-gs2-identity', slug: 'gs2-id-t1', name: 'Identity', order: 1, isActive: true, totalQuestions: 0 },
    ],
  };

  const questionsMap: Record<string, WebQuestion[]> = {
    reasoning: Array.from({ length: 30 }, (_, i) =>
      makeQ(`reas_${i}`, 'ssc-cgl', 'tier-1', 'tier-1', 'reasoning', 'analogy', i < 15 ? 'Easy' : 'Medium')
    ),
    'general-awareness': Array.from({ length: 25 }, (_, i) =>
      makeQ(`ga_${i}`, 'ssc-cgl', 'tier-1', 'tier-1', 'general-awareness', 'polity', 'Easy')
    ),
    'quantitative-aptitude': [
      ...Array.from({ length: 12 }, (_, i) =>
        makeQ(`quant_e_${i}`, 'ssc-cgl', 'tier-1', 'tier-1', 'quantitative-aptitude', 'percentage', 'Easy')
      ),
      ...Array.from({ length: 5 }, (_, i) =>
        makeQ(`quant_m_${i}`, 'ssc-cgl', 'tier-1', 'tier-1', 'quantitative-aptitude', 'percentage', 'Medium')
      ),
      ...Array.from({ length: 3 }, (_, i) =>
        makeQ(`quant_h_${i}`, 'ssc-cgl', 'tier-1', 'tier-1', 'quantitative-aptitude', 'percentage', 'Hard')
      ),
      ...Array.from({ length: 10 }, (_, i) =>
        makeQ(`pl_${i}`, 'ssc-cgl', 'tier-1', 'tier-1', 'quantitative-aptitude', 'profit_loss', 'Easy')
      ),
    ],
    english: Array.from({ length: 25 }, (_, i) =>
      makeQ(`eng_${i}`, 'ssc-cgl', 'tier-1', 'tier-1', 'english', 'error_spotting', 'Easy')
    ),
    'ssc-t2-computer': [],
    'prelims-gs2-history': Array.from({ length: 10 }, (_, i) =>
      makeQ(`gs2h_${i}`, 'jpsc', 'prelims', 'gs-2', 'prelims-gs2-history', 'gs2-hist-t1', 'Medium')
    ),
    'prelims-gs2-identity': [],
  };

  for (const name of ['history', 'geography', 'polity', 'economy', 'science', 'jharkhand', 'current', 'misc']) {
    questionsMap[`prelims-gs1-${name}`] = Array.from({ length: 20 }, (_, i) =>
      makeQ(`gs1_${name}_${i}`, 'jpsc', 'prelims', 'gs-1', `prelims-gs1-${name}`, `gs1-${name}-t1`, 'Medium')
    );
  }

  setTestData(hierarchy, questionsMap);
}
