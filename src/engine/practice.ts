import type {
  AnswerResponse,
  OptionChoice,
  SubmitAnswerParams,
} from '../mobile/types/question';
import { getQuestionById } from './data';
import { ApiError } from './errors';
import { recordPracticeAttempt } from './performance';
import { recordMistakeForRevision } from './revision';
import { getMarkedMap, setMarkedMap } from './storage';

export async function evaluateAnswer(params: SubmitAnswerParams): Promise<AnswerResponse> {
  const { questionId, selectedAnswer } = params;
  if (!['A', 'B', 'C', 'D'].includes(selectedAnswer)) {
    throw new ApiError('Selected answer must be one of A, B, C, D', 400);
  }

  const question = await getQuestionById(questionId);
  if (!question) {
    throw new ApiError('Question not found or is inactive', 404);
  }

  const isCorrect = selectedAnswer === question.correctAnswer;
  const marks = isCorrect ? 1 : 0;

  try {
    await recordPracticeAttempt(questionId, selectedAnswer, isCorrect, marks);
    if (!isCorrect) {
      await recordMistakeForRevision(questionId, question.subjectId, question.topicId);
    }
  } catch {
    // Recording failure must not break answer feedback
  }

  return {
    isCorrect,
    selectedAnswer,
    correctAnswer: question.correctAnswer,
    marks,
    explanation: question.explanation,
    ...(question.explanation_hi ? { explanation_hi: question.explanation_hi } : {}),
  };
}

export async function toggleMarkQuestion(params: {
  questionId: string;
  userSelectedAnswer?: OptionChoice | null;
  isMarked?: boolean;
}): Promise<{ questionId: string; isMarked: boolean }> {
  const { questionId, userSelectedAnswer = null, isMarked = true } = params;
  const question = await getQuestionById(questionId);
  if (!question) {
    throw new ApiError('Question not found or is inactive', 404);
  }

  const marked = await getMarkedMap();
  if (!isMarked) {
    const next = { ...marked };
    delete next[questionId];
    await setMarkedMap(next);
    return { questionId, isMarked: false };
  }

  await setMarkedMap({
    ...marked,
    [questionId]: {
      questionId,
      subjectId: question.subjectId,
      userSelectedAnswer: userSelectedAnswer ?? null,
      source: 'PRACTICE',
      isMarked: true,
      updatedAt: new Date().toISOString(),
    },
  });

  return { questionId, isMarked: true };
}
