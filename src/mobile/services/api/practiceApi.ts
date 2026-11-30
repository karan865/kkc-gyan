import { selectPracticeQuestions } from '../../../engine/selection';
import { evaluateAnswer, toggleMarkQuestion } from '../../../engine/practice';
import type {
  StartPracticeParams,
  SubmitAnswerParams,
  PracticeStartResponse,
  AnswerResponse,
  OptionChoice,
} from '../../types/question';

export const practiceApi = {
  startPractice: async (params: StartPracticeParams): Promise<PracticeStartResponse> => {
    return selectPracticeQuestions(params);
  },

  answerQuestion: async (params: SubmitAnswerParams): Promise<AnswerResponse> => {
    return evaluateAnswer(params);
  },

  markQuestion: async (params: {
    questionId: string;
    userSelectedAnswer?: OptionChoice | null;
    isMarked?: boolean;
  }): Promise<{ questionId: string; isMarked: boolean }> => {
    return toggleMarkQuestion(params);
  },
};
