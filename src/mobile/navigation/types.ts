import type { Difficulty, TestResultData } from '../types/question';
import type { MockStartResponse, MockScoreSummary, MockOptionChoice } from '../types/mockTest';
import type { AppNavigation } from '../../app/navigation';

export type RootStackParamList = {
  Splash: undefined;
  Home: undefined;
  Onboarding: undefined;
  ExamSelection: undefined;
  Exams: undefined;
  Exam: { slug?: string } | undefined;
  Subjects: undefined;
  Dashboard: undefined;
  Topics: {
    subjectId: string;
    subjectName: string;
    topicId?: string;
  };
  Difficulty: {
    subjectId: string;
    topicId: string;
    topicName: string;
    totalQuestions?: number;
    targetQuestions?: number;
  };
  Practice: {
    subjectId: string;
    topicId: string;
    topicName: string;
    difficulty: Difficulty;
    questionCount?: number;
    studyPlanItemId?: string;
    examId?: string;
  };
  Result: TestResultData;
  MockInstructions: { examSlug?: string; paperSlug?: string } | undefined;
  MockExamInstructions: { examSlug?: string; paperSlug?: string } | undefined;
  MockTest: {
    initialData: MockStartResponse;
    savedAnswers?: Record<string, { selectedAnswer: MockOptionChoice | null; isMarkedForReview: boolean }>;
  };
  MockResult: {
    sessionId: string;
    scoreSummary: MockScoreSummary;
    examSlug?: string;
    paperSlug?: string;
  };
  MockReview: {
    sessionId: string;
  };
  Performance: undefined;
  Revision: undefined | { initialLimit?: number; studyPlanItemId?: string };
  DailyStudyPlan: undefined;
  Bookmarks: undefined;
  Settings: undefined;
};

export interface NativeStackScreenProps<
  ParamList extends Record<string, any>,
  RouteName extends keyof ParamList
> {
  navigation: AppNavigation;
  route: {
    key?: string;
    name: RouteName;
    params: ParamList[RouteName];
  };
}

export type SplashScreenProps = NativeStackScreenProps<RootStackParamList, 'Splash'>;
export type OnboardingScreenProps = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;
export type ExamSelectionScreenProps = NativeStackScreenProps<RootStackParamList, 'ExamSelection'>;
export type SubjectsScreenProps = NativeStackScreenProps<RootStackParamList, 'Subjects'>;
export type TopicsScreenProps = NativeStackScreenProps<RootStackParamList, 'Topics'>;
export type DifficultyScreenProps = NativeStackScreenProps<RootStackParamList, 'Difficulty'>;
export type PracticeScreenProps = NativeStackScreenProps<RootStackParamList, 'Practice'>;
export type ResultScreenProps = NativeStackScreenProps<RootStackParamList, 'Result'>;
export type MockInstructionsScreenProps = NativeStackScreenProps<RootStackParamList, 'MockInstructions'>;
export type MockTestScreenProps = NativeStackScreenProps<RootStackParamList, 'MockTest'>;
export type MockResultScreenProps = NativeStackScreenProps<RootStackParamList, 'MockResult'>;
export type MockReviewScreenProps = NativeStackScreenProps<RootStackParamList, 'MockReview'>;
export type PerformanceScreenProps = NativeStackScreenProps<RootStackParamList, 'Performance'>;
export type RevisionScreenProps = NativeStackScreenProps<RootStackParamList, 'Revision'>;
export type DailyStudyPlanScreenProps = NativeStackScreenProps<RootStackParamList, 'DailyStudyPlan'>;
