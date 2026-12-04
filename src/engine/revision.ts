import type { OptionChoice } from '../mobile/types/question';
import type {
  RevisionAnswerResponse,
  RevisionQuestion,
  RevisionStartResponse,
  RevisionStats,
  RevisionSummary,
} from '../mobile/types/revision';
import { getQuestionById, getQuestionsByIds } from './data';
import { addDays } from './dates';
import { ApiError } from './errors';
import { shuffle } from './random';
import { getRevisions, setRevisions } from './storage';
import type { QuestionRevision } from './types';

export const REVISION_INTERVALS_DAYS: Record<number, number> = {
  1: 1,
  2: 3,
  3: 7,
  4: 14,
  5: 30,
};

export async function recordMistakeForRevision(
  questionId: string,
  subjectId?: string,
  topicId?: string
): Promise<QuestionRevision | null> {
  const question = await getQuestionById(questionId, subjectId);
  if (!question) return null;

  const revisions = await getRevisions();
  const existing = revisions[questionId];
  const now = new Date();
  const nextRevisionAt = addDays(now, 1).toISOString();

  const updated: QuestionRevision = {
    questionId,
    examId: question.examId,
    subjectId: subjectId || question.subjectId,
    topicId: topicId || question.topicId,
    status: 'SCHEDULED',
    revisionLevel: 1,
    nextRevisionAt,
    lastAttemptAt: now.toISOString(),
    lastRevisionCorrect: false,
    totalRevisionAttempts: existing?.totalRevisionAttempts ?? 0,
    correctRevisionAttempts: existing?.correctRevisionAttempts ?? 0,
    wrongRevisionAttempts: existing?.wrongRevisionAttempts ?? 0,
  };

  await setRevisions({ ...revisions, [questionId]: updated });
  return updated;
}

export async function getRevisionSummary(examSlug?: string): Promise<RevisionSummary> {
  const revisions = await getRevisions();
  const nowMs = Date.now();
  const all = Object.values(revisions).filter(
    (r) => !examSlug || r.examId === examSlug
  );

  const due = all.filter(
    (r) => r.status !== 'MASTERED' && new Date(r.nextRevisionAt).getTime() <= nowMs
  );

  if (due.length === 0) {
    return {
      dueCount: 0,
      criticalCount: 0,
      topicCount: 0,
      lastRevisionAt: null,
      hasRevision: false,
    };
  }

  const criticalCount = due.filter(
    (r) => r.revisionLevel === 1 || r.wrongRevisionAttempts >= 2
  ).length;
  const topicCount = new Set(due.map((r) => r.topicId)).size;

  const allRevs = Object.values(revisions);
  let lastRevisionAt: string | null = null;
  for (const r of allRevs) {
    if (!lastRevisionAt || r.lastAttemptAt > lastRevisionAt) {
      lastRevisionAt = r.lastAttemptAt;
    }
  }

  return {
    dueCount: due.length,
    criticalCount,
    topicCount,
    lastRevisionAt,
    hasRevision: true,
  };
}

export async function startRevisionSession(
  limit: number = 10,
  examSlug?: string
): Promise<RevisionStartResponse> {
  const cap = Math.max(1, Math.min(25, Number(limit) || 10));
  const revisions = await getRevisions();
  const nowMs = Date.now();

  const allDue = Object.values(revisions)
    .filter(
      (r) =>
        (!examSlug || r.examId === examSlug) &&
        r.status !== 'MASTERED' &&
        new Date(r.nextRevisionAt).getTime() <= nowMs
    )
    .sort((a, b) => {
      if (a.revisionLevel !== b.revisionLevel) return a.revisionLevel - b.revisionLevel;
      return new Date(a.nextRevisionAt).getTime() - new Date(b.nextRevisionAt).getTime();
    });

  if (allDue.length === 0) {
    return {
      totalQuestions: 0,
      questions: [],
      revisionInfo: { dueCount: 0, selectedCount: 0 },
    };
  }

  const pool = allDue.slice(0, cap * 2);
  const qMap = await getQuestionsByIds(
    pool.map((r) => r.questionId),
    pool.map((r) => r.subjectId)
  );

  const selected: RevisionQuestion[] = [];
  for (const rec of pool) {
    const q = qMap.get(rec.questionId);
    if (!q) continue;
    if (examSlug && q.examId !== examSlug) continue;

    selected.push({
      _id: q._id,
      subjectId: q.subjectId,
      topicId: q.topicId,
      ...(q.passageId ? { passageId: q.passageId } : {}),
      ...(q.passageText ? { passageText: q.passageText } : {}),
      questionText: q.questionText,
      ...(q.questionText_hi ? { questionText_hi: q.questionText_hi } : {}),
      optionA: q.optionA,
      optionB: q.optionB,
      optionC: q.optionC,
      optionD: q.optionD,
      ...(q.optionA_hi ? { optionA_hi: q.optionA_hi } : {}),
      ...(q.optionB_hi ? { optionB_hi: q.optionB_hi } : {}),
      ...(q.optionC_hi ? { optionC_hi: q.optionC_hi } : {}),
      ...(q.optionD_hi ? { optionD_hi: q.optionD_hi } : {}),
      difficulty: q.difficulty,
      revisionLevel: rec.revisionLevel,
      nextRevisionAt: rec.nextRevisionAt,
      wrongRevisionAttempts: rec.wrongRevisionAttempts,
    });
    if (selected.length >= cap) break;
  }

  const shuffled = shuffle(selected);
  return {
    totalQuestions: shuffled.length,
    questions: shuffled,
    revisionInfo: {
      dueCount: allDue.length,
      selectedCount: shuffled.length,
    },
  };
}

export async function submitRevisionAnswer(
  questionId: string,
  selectedAnswer: OptionChoice,
  recordPracticeAttemptFn: (
    questionId: string,
    selectedAnswer: OptionChoice,
    isCorrect: boolean,
    marks: number
  ) => Promise<unknown>
): Promise<RevisionAnswerResponse> {
  if (!['A', 'B', 'C', 'D'].includes(selectedAnswer)) {
    throw new ApiError('Selected answer must be one of A, B, C, D', 400);
  }

  const revisions = await getRevisions();
  const existing = revisions[questionId];
  const question = await getQuestionById(questionId, existing?.subjectId);
  if (!question) {
    throw new ApiError('Question not found or is inactive', 404);
  }

  const isCorrect = selectedAnswer === question.correctAnswer;
  const marks = isCorrect ? 1 : 0;

  try {
    await recordPracticeAttemptFn(questionId, selectedAnswer, isCorrect, marks);
  } catch {
    // Non-fatal
  }

  const now = new Date();
  const rev: QuestionRevision = existing
    ? { ...existing }
    : {
        questionId,
        examId: question.examId,
        subjectId: question.subjectId,
        topicId: question.topicId,
        status: 'SCHEDULED',
        revisionLevel: 1,
        nextRevisionAt: addDays(now, 1).toISOString(),
        lastAttemptAt: now.toISOString(),
        lastRevisionCorrect: false,
        totalRevisionAttempts: 0,
        correctRevisionAttempts: 0,
        wrongRevisionAttempts: 0,
      };

  rev.totalRevisionAttempts += 1;
  rev.lastAttemptAt = now.toISOString();

  if (isCorrect) {
    rev.correctRevisionAttempts += 1;
    rev.lastRevisionCorrect = true;
    if (rev.revisionLevel >= 5) {
      rev.status = 'MASTERED';
      rev.nextRevisionAt = addDays(now, 60).toISOString();
    } else {
      rev.revisionLevel += 1;
      const intervalDays = REVISION_INTERVALS_DAYS[rev.revisionLevel] || 3;
      rev.nextRevisionAt = addDays(now, intervalDays).toISOString();
      rev.status = 'SCHEDULED';
    }
  } else {
    rev.revisionLevel = 1;
    rev.wrongRevisionAttempts += 1;
    rev.lastRevisionCorrect = false;
    rev.status = 'SCHEDULED';
    rev.nextRevisionAt = addDays(now, 1).toISOString();
  }

  await setRevisions({ ...revisions, [questionId]: rev });

  return {
    isCorrect,
    selectedAnswer,
    correctAnswer: question.correctAnswer,
    marks,
    explanation: question.explanation,
    ...(question.explanation_hi ? { explanation_hi: question.explanation_hi } : {}),
    revision: {
      revisionLevel: rev.revisionLevel,
      nextRevisionAt: rev.nextRevisionAt,
      status: rev.status,
    },
  };
}

export async function getRevisionStats(examSlug?: string): Promise<RevisionStats> {
  const revisions = await getRevisions();
  const nowMs = Date.now();
  const list = Object.values(revisions).filter(
    (r) => !examSlug || r.examId === examSlug
  );

  return {
    dueToday: list.filter(
      (r) => r.status !== 'MASTERED' && new Date(r.nextRevisionAt).getTime() <= nowMs
    ).length,
    mastered: list.filter((r) => r.status === 'MASTERED').length,
    inRevision: list.filter((r) => r.status !== 'MASTERED').length,
    totalMistakes: list.length,
  };
}
