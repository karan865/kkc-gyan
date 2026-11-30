import type {
  DifficultyMetric,
  PracticeRecommendation,
  SubjectPerformanceMetric,
  TopicPerformanceMetric,
  UserPerformanceSummary,
  WeaknessStatus,
} from '../mobile/types/performance';
import type { Difficulty, OptionChoice } from '../mobile/types/question';
import { getQuestionById, getQuestionsByIds, loadHierarchy, loadSubjectQuestions } from './data';
import { newId } from './ids';
import { recordMistakeForRevision } from './revision';
import { getAttempts, setAttempts } from './storage';
import type { MockSession, QuestionAttempt } from './types';

export function classifyWeaknessStatus(accuracy: number, attempts: number): WeaknessStatus {
  if (attempts < 5) return 'INSUFFICIENT_DATA';
  if (accuracy < 50) return 'CRITICAL';
  if (accuracy < 70) return 'NEEDS_PRACTICE';
  if (accuracy < 85) return 'GOOD';
  return 'STRONG';
}

export function calculatePriorityScore(accuracy: number, attempts: number): number {
  if (attempts === 0) return 0;
  const inaccuracy = Math.max(0, 100 - accuracy);
  const volumeWeight = Math.log10(attempts + 1);
  return Number((inaccuracy * volumeWeight).toFixed(2));
}

export async function recordPracticeAttempt(
  questionId: string,
  selectedAnswer: OptionChoice,
  isCorrect: boolean,
  marks: number
): Promise<QuestionAttempt | null> {
  const attempts = await getAttempts();
  const cutoff = Date.now() - 3000;
  const recentDuplicate = attempts.find(
    (a) =>
      a.questionId === questionId &&
      a.selectedAnswer === selectedAnswer &&
      new Date(a.attemptedAt).getTime() >= cutoff
  );
  if (recentDuplicate) return recentDuplicate;

  const question = await getQuestionById(questionId);
  if (!question) return null;

  const attempt: QuestionAttempt = {
    id: newId(),
    questionId,
    examId: question.examId,
    stageId: question.stageId,
    paperId: question.paperId,
    subjectId: question.subjectId,
    topicId: question.topicId,
    selectedAnswer,
    correctAnswer: question.correctAnswer,
    isCorrect,
    marks,
    difficulty: question.difficulty,
    source: 'PRACTICE',
    attemptedAt: new Date().toISOString(),
  };

  await setAttempts([...attempts, attempt]);
  return attempt;
}

export async function recordMockTestAttempts(session: MockSession): Promise<number> {
  if (session.status !== 'COMPLETED') return 0;

  const answeredEntries = Object.entries(session.answers).filter(
    ([, a]) => a.selectedAnswer !== null
  );
  if (answeredEntries.length === 0) return 0;

  const subjectHints = session.sections.map((s) => s.subjectSlug);
  const qMap = await getQuestionsByIds(
    answeredEntries.map(([qId]) => qId),
    subjectHints
  );

  const attempts = await getAttempts();
  const existingSet = new Set(
    attempts.filter((a) => a.sessionId === session.sessionId).map((a) => a.questionId)
  );

  const correctMarks = session.scoringConfig?.correctMarks ?? 2;
  const wrongMarks = Math.abs(session.scoringConfig?.wrongMarks ?? 0.5);

  const newAttempts: QuestionAttempt[] = [];
  for (const [qId, ans] of answeredEntries) {
    if (existingSet.has(qId) || !ans.selectedAnswer) continue;
    const q = qMap.get(qId);
    if (!q) continue;

    const isCorrect = ans.selectedAnswer === q.correctAnswer;
    const marks = isCorrect ? correctMarks : -wrongMarks;

    if (!isCorrect) {
      await recordMistakeForRevision(qId, q.subjectId, q.topicId).catch(() => {});
    }

    newAttempts.push({
      id: newId(),
      questionId: qId,
      examId: q.examId,
      stageId: q.stageId,
      paperId: q.paperId,
      subjectId: q.subjectId,
      topicId: q.topicId,
      selectedAnswer: ans.selectedAnswer,
      correctAnswer: q.correctAnswer,
      isCorrect,
      marks,
      difficulty: q.difficulty,
      source: 'MOCK_TEST',
      sessionId: session.sessionId,
      attemptedAt: ans.updatedAt || new Date().toISOString(),
    });
  }

  if (newAttempts.length > 0) {
    await setAttempts([...attempts, ...newAttempts]);
  }
  return newAttempts.length;
}

export async function getUserPerformance(
  examSlug: string = 'ssc-cgl'
): Promise<UserPerformanceSummary> {
  const hierarchy = await loadHierarchy();
  const cleanSlug = (examSlug || 'ssc-cgl').toLowerCase();

  const allSubjects = hierarchy.subjects
    .filter((s) => {
      const ex = typeof s.examId === 'string' ? s.examId : s.examId?.slug;
      return s.isActive && ex === cleanSlug;
    })
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const subjectMap = new Map(allSubjects.map((s) => [s.slug, s]));
  const topicMap = new Map(
    hierarchy.topics
      .filter((t) => t.isActive && subjectMap.has(t.subjectId))
      .map((t) => [t.slug, t])
  );

  const attempts = await getAttempts();
  const scopedAttempts = attempts.filter((a) => subjectMap.has(a.subjectId));

  const topicStatsMap = new Map<string, TopicPerformanceMetric>();
  const subjectStatsMap = new Map<string, SubjectPerformanceMetric>();
  for (const s of allSubjects) {
    subjectStatsMap.set(s.slug, {
      subjectId: s.slug,
      subjectName: s.name,
      subjectSlug: s.slug,
      attempted: 0,
      correct: 0,
      wrong: 0,
      accuracy: 0,
      totalMarks: 0,
      averageMarks: 0,
    });
  }

  const difficultyStats: Record<Difficulty, DifficultyMetric> = {
    Easy: { attempted: 0, correct: 0, wrong: 0, accuracy: 0 },
    Medium: { attempted: 0, correct: 0, wrong: 0, accuracy: 0 },
    Hard: { attempted: 0, correct: 0, wrong: 0, accuracy: 0 },
  };

  let totalAttempted = 0;
  let totalCorrect = 0;
  let totalWrong = 0;
  let totalMarks = 0;

  for (const a of scopedAttempts) {
    const subMetric = subjectStatsMap.get(a.subjectId);
    if (subMetric) {
      subMetric.attempted++;
      if (a.isCorrect) subMetric.correct++;
      else subMetric.wrong++;
      subMetric.totalMarks += a.marks;
    }

    totalAttempted++;
    if (a.isCorrect) totalCorrect++;
    else totalWrong++;
    totalMarks += a.marks;

    if (difficultyStats[a.difficulty]) {
      difficultyStats[a.difficulty].attempted++;
      if (a.isCorrect) difficultyStats[a.difficulty].correct++;
      else difficultyStats[a.difficulty].wrong++;
    }

    const topicDoc = topicMap.get(a.topicId);
    if (!topicDoc) continue;
    const subDoc = subjectMap.get(topicDoc.subjectId);

    if (!topicStatsMap.has(a.topicId)) {
      topicStatsMap.set(a.topicId, {
        topicId: topicDoc.slug,
        topicName: topicDoc.name,
        topicSlug: topicDoc.slug,
        subjectId: topicDoc.subjectId,
        subjectName: subDoc?.name || 'Subject',
        subjectSlug: subDoc?.slug || '',
        attempted: 0,
        correct: 0,
        wrong: 0,
        accuracy: 0,
        lastAttempted: null,
        status: 'INSUFFICIENT_DATA',
        priorityScore: 0,
        difficultyBreakdown: {
          Easy: { attempted: 0, correct: 0, accuracy: 0 },
          Medium: { attempted: 0, correct: 0, accuracy: 0 },
          Hard: { attempted: 0, correct: 0, accuracy: 0 },
        },
      });
    }

    const tStat = topicStatsMap.get(a.topicId)!;
    tStat.attempted++;
    if (a.isCorrect) tStat.correct++;
    else tStat.wrong++;
    if (!tStat.lastAttempted || a.attemptedAt > tStat.lastAttempted) {
      tStat.lastAttempted = a.attemptedAt;
    }
    const db = tStat.difficultyBreakdown[a.difficulty];
    if (db) {
      db.attempted++;
      if (a.isCorrect) db.correct++;
      db.accuracy = db.attempted > 0 ? Number(((db.correct / db.attempted) * 100).toFixed(1)) : 0;
    }
  }

  const topicsList: TopicPerformanceMetric[] = [];
  for (const t of topicStatsMap.values()) {
    t.accuracy = t.attempted > 0 ? Number(((t.correct / t.attempted) * 100).toFixed(1)) : 0;
    t.status = classifyWeaknessStatus(t.accuracy, t.attempted);
    t.priorityScore = calculatePriorityScore(t.accuracy, t.attempted);
    topicsList.push(t);
  }

  const weakTopics = topicsList
    .filter((t) => t.status === 'CRITICAL' || t.status === 'NEEDS_PRACTICE')
    .sort((a, b) => b.priorityScore - a.priorityScore);

  (['Easy', 'Medium', 'Hard'] as const).forEach((d) => {
    const entry = difficultyStats[d];
    entry.accuracy =
      entry.attempted > 0 ? Number(((entry.correct / entry.attempted) * 100).toFixed(1)) : 0;
  });

  const subjectsList: SubjectPerformanceMetric[] = [];
  for (const s of subjectStatsMap.values()) {
    s.accuracy = s.attempted > 0 ? Number(((s.correct / s.attempted) * 100).toFixed(1)) : 0;
    s.averageMarks = s.attempted > 0 ? Number((s.totalMarks / s.attempted).toFixed(2)) : 0;
    s.totalMarks = Number(s.totalMarks.toFixed(2));
    subjectsList.push(s);
  }

  const overallAccuracy =
    totalAttempted > 0 ? Number(((totalCorrect / totalAttempted) * 100).toFixed(1)) : 0;

  return {
    userId: 'local',
    totalQuestions: totalAttempted,
    totalAttempted,
    totalCorrect,
    totalWrong,
    overallAccuracy,
    totalMarks: Number(totalMarks.toFixed(2)),
    subjects: subjectsList,
    topics: topicsList.sort((a, b) => b.attempted - a.attempted),
    weakTopics,
    difficulty: difficultyStats,
    hasEnoughData: totalAttempted >= 5,
  };
}

export async function getRecommendedPractice(
  examSlug: string = 'ssc-cgl'
): Promise<PracticeRecommendation> {
  const hierarchy = await loadHierarchy();
  const cleanSlug = (examSlug || 'ssc-cgl').toLowerCase();
  const examDoc =
    hierarchy.exams.find((e) => e.slug === cleanSlug) ||
    hierarchy.exams.find((e) => e.slug === 'ssc-cgl') ||
    hierarchy.exams[0];

  const performance = await getUserPerformance(examDoc.slug);

  let targetTopic: TopicPerformanceMetric | null = null;
  let recommendedDifficulty: Difficulty = 'Medium';
  let reason = '';
  let status: WeaknessStatus = 'INSUFFICIENT_DATA';

  if (performance.weakTopics.length > 0) {
    targetTopic = performance.weakTopics[0];
    status = targetTopic.status;

    if (status === 'CRITICAL') {
      const easyAcc = targetTopic.difficultyBreakdown.Easy.accuracy;
      if (easyAcc < 60 && targetTopic.difficultyBreakdown.Easy.attempted > 0) {
        recommendedDifficulty = 'Easy';
        reason = `Your accuracy in ${targetTopic.topicName} is ${targetTopic.accuracy}%. Rebuild fundamental formulas with Easy practice.`;
      } else {
        recommendedDifficulty = 'Medium';
        reason = `Your accuracy in ${targetTopic.topicName} is ${targetTopic.accuracy}% with ${targetTopic.attempted} attempts. Focus drill recommended.`;
      }
    } else {
      recommendedDifficulty = 'Medium';
      reason = `Your accuracy in ${targetTopic.topicName} is ${targetTopic.accuracy}%. Practice Medium sets to reach 75%+ exam accuracy.`;
    }
  } else if (performance.topics.length > 0) {
    const goodTopic = performance.topics.find((t) => t.status === 'GOOD');
    if (goodTopic) {
      targetTopic = goodTopic;
      status = 'GOOD';
      recommendedDifficulty = 'Hard';
      reason = `You have good accuracy (${goodTopic.accuracy}%) in ${goodTopic.topicName}. Challenge yourself with Hard questions!`;
    } else {
      targetTopic = performance.topics[0];
      status = targetTopic.status;
      recommendedDifficulty = 'Medium';
      reason = `Continue building speed and precision in ${targetTopic.topicName}.`;
    }
  } else {
    const examSubjects = hierarchy.subjects
      .filter((s) => {
        const ex = typeof s.examId === 'string' ? s.examId : s.examId?.slug;
        return s.isActive && ex === examDoc.slug;
      })
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    // Prefer first subject with questions so starter practice works immediately
    const examSubject =
      examSubjects.find((s) => (s.totalQuestions ?? 0) > 0) || examSubjects[0];

    if (examSubject) {
      const subjectTopics = hierarchy.topics
        .filter((t) => t.isActive && t.subjectId === examSubject.slug)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      const starterTopic =
        subjectTopics.find((t) => (t.totalQuestions ?? 0) > 0) || subjectTopics[0];

      if (starterTopic) {
        targetTopic = {
          topicId: starterTopic.slug,
          topicName: starterTopic.name,
          topicSlug: starterTopic.slug,
          subjectId: examSubject.slug,
          subjectName: examSubject.name,
          subjectSlug: examSubject.slug,
          attempted: 0,
          correct: 0,
          wrong: 0,
          accuracy: 0,
          lastAttempted: null,
          status: 'INSUFFICIENT_DATA',
          priorityScore: 0,
          difficultyBreakdown: {
            Easy: { attempted: 0, correct: 0, accuracy: 0 },
            Medium: { attempted: 0, correct: 0, accuracy: 0 },
            Hard: { attempted: 0, correct: 0, accuracy: 0 },
          },
        };
        recommendedDifficulty = 'Easy';
        reason = `Kickstart your ${examDoc.name} preparation with high-yield ${starterTopic.name} practice!`;
      }
    }
  }

  if (!targetTopic) {
    targetTopic = {
      topicId: '',
      topicName: 'General Practice',
      topicSlug: '',
      subjectId: '',
      subjectName: 'General',
      subjectSlug: '',
      attempted: 0,
      correct: 0,
      wrong: 0,
      accuracy: 0,
      lastAttempted: null,
      status: 'INSUFFICIENT_DATA',
      priorityScore: 0,
      difficultyBreakdown: {
        Easy: { attempted: 0, correct: 0, accuracy: 0 },
        Medium: { attempted: 0, correct: 0, accuracy: 0 },
        Hard: { attempted: 0, correct: 0, accuracy: 0 },
      },
    };
    recommendedDifficulty = 'Easy';
    reason = 'Begin customized question practice to unlock your personal performance analytics.';
  }

  let availableCount = 0;
  if (targetTopic.subjectId && targetTopic.topicId) {
    const qs = await loadSubjectQuestions(targetTopic.subjectId);
    const topicQs = qs.filter((q) => q.topicId === targetTopic!.topicId);
    availableCount = topicQs.filter((q) => q.difficulty === recommendedDifficulty).length;

    if (availableCount < 5) {
      const fallbackTiers: Difficulty[] = ['Medium', 'Easy', 'Hard'];
      for (const tier of fallbackTiers) {
        const count = topicQs.filter((q) => q.difficulty === tier).length;
        if (count >= 5) {
          recommendedDifficulty = tier;
          availableCount = count;
          break;
        }
      }
    }
  }

  const questionCount = Math.min(10, Math.max(5, availableCount >= 10 ? 10 : 5));

  return {
    topicId: targetTopic.topicId,
    topicName: targetTopic.topicName,
    subjectId: targetTopic.subjectId,
    subjectName: targetTopic.subjectName,
    difficulty: recommendedDifficulty,
    questionCount,
    reason,
    status,
    currentAccuracy: targetTopic.accuracy,
    attemptsCount: targetTopic.attempted,
    availableQuestions: availableCount,
  };
}

export async function getTopicPerformance(
  topicId: string
): Promise<TopicPerformanceMetric | null> {
  const hierarchy = await loadHierarchy();
  const topicDoc = hierarchy.topics.find((t) => t.slug === topicId || t._id === topicId);
  if (!topicDoc) return null;

  const subjectDoc = hierarchy.subjects.find((s) => s.slug === topicDoc.subjectId);
  const allAttempts = await getAttempts();
  const attempts = allAttempts
    .filter((a) => a.topicId === topicDoc.slug)
    .sort((a, b) => b.attemptedAt.localeCompare(a.attemptedAt));

  const total = attempts.length;
  const correct = attempts.filter((a) => a.isCorrect).length;
  const wrong = total - correct;
  const accuracy = total > 0 ? Number(((correct / total) * 100).toFixed(1)) : 0;
  const status = classifyWeaknessStatus(accuracy, total);
  const priorityScore = calculatePriorityScore(accuracy, total);

  const difficultyBreakdown = {
    Easy: { attempted: 0, correct: 0, accuracy: 0 },
    Medium: { attempted: 0, correct: 0, accuracy: 0 },
    Hard: { attempted: 0, correct: 0, accuracy: 0 },
  };

  for (const a of attempts) {
    const b = difficultyBreakdown[a.difficulty];
    if (b) {
      b.attempted++;
      if (a.isCorrect) b.correct++;
    }
  }
  (['Easy', 'Medium', 'Hard'] as const).forEach((d) => {
    const b = difficultyBreakdown[d];
    b.accuracy = b.attempted > 0 ? Number(((b.correct / b.attempted) * 100).toFixed(1)) : 0;
  });

  return {
    topicId: topicDoc.slug,
    topicName: topicDoc.name,
    topicSlug: topicDoc.slug,
    subjectId: topicDoc.subjectId,
    subjectName: subjectDoc?.name || '',
    subjectSlug: subjectDoc?.slug || '',
    attempted: total,
    correct,
    wrong,
    accuracy,
    lastAttempted: attempts[0]?.attemptedAt ?? null,
    status,
    priorityScore,
    difficultyBreakdown,
  };
}
