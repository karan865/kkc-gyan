export type QuestionStatus =
  | 'notVisited'
  | 'notAnswered'
  | 'answered'
  | 'marked'
  | 'answeredMarked';

export function getQuestionStatus(
  questionId: string,
  isVisited: boolean,
  savedAnswer?: { selectedAnswer: string | null; isMarkedForReview: boolean }
): QuestionStatus {
  if (!isVisited) return 'notVisited';
  const hasAnswer = !!savedAnswer && savedAnswer.selectedAnswer !== null;
  const isMarked = !!savedAnswer && savedAnswer.isMarkedForReview;
  if (isMarked && hasAnswer) return 'answeredMarked';
  if (isMarked && !hasAnswer) return 'marked';
  if (hasAnswer) return 'answered';
  return 'notAnswered';
}
