import type { Difficulty, OptionChoice } from '../mobile/types/question';
import type { MockScoreSummary } from '../mobile/types/mockTest';
import type { StudyPlanItemType, StudyPlanStatus } from '../mobile/types/studyPlan';
import type { Subject } from '../mobile/types/subject';
import type { Topic } from '../mobile/types/topic';

export interface WebQuestion {
  _id: string;
  examId: string;
  stageId: string;
  paperId: string;
  subjectId: string;
  topicId: string;
  passageId?: string;
  passageText?: string;
  questionText: string;
  questionText_hi?: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  optionA_hi?: string;
  optionB_hi?: string;
  optionC_hi?: string;
  optionD_hi?: string;
  correctAnswer: OptionChoice;
  explanation: string;
  explanation_hi?: string;
  difficulty: Difficulty;
  questionType?: string;
  year?: number;
  pyqExam?: string;
  pyqPaper?: string;
  pyqYear?: number;
  /** True only when the exam|year pair is in VERIFIED_PYQ_SETS (checked against the official paper). */
  pyqVerified?: boolean;
  setNumber?: number;
  setTitle?: string;
  chapter?: string;
  subtopic?: string;
  hasMath?: boolean;
}

export interface HierarchyExam {
  _id: string;
  slug: string;
  name: string;
  icon: string;
  order: number;
}

export interface HierarchyStage {
  _id: string;
  examId: string;
  slug: string;
  name: string;
  order: number;
}

export interface HierarchyPaper {
  _id: string;
  examId: string;
  stageId: string;
  slug: string;
  name: string;
  order: number;
  durationMinutes: number | null;
  totalQuestions: number | null;
  totalMarks: number | null;
  scoring: {
    correctMarks: number;
    wrongMarks: number;
    unansweredMarks: number;
  };
}

export interface HierarchyTopic extends Topic {
  difficultyCounts?: { Easy: number; Medium: number; Hard: number };
}

export interface HierarchyData {
  version: string;
  exams: HierarchyExam[];
  stages: HierarchyStage[];
  papers: HierarchyPaper[];
  subjects: Subject[];
  topics: HierarchyTopic[];
}

export interface ManifestData {
  version: string;
  builtAt: string;
  totalQuestions: number;
  perSubject: Record<string, { count: number; file: string; hash: string }>;
}

export interface QuestionAttempt {
  id: string;
  questionId: string;
  examId: string;
  stageId: string;
  paperId: string;
  subjectId: string;
  topicId: string;
  selectedAnswer: OptionChoice;
  correctAnswer: OptionChoice;
  isCorrect: boolean;
  marks: number;
  difficulty: Difficulty;
  source: 'PRACTICE' | 'MOCK_TEST';
  sessionId?: string;
  attemptedAt: string;
}

export interface QuestionRevision {
  questionId: string;
  examId: string;
  subjectId: string;
  topicId: string;
  status: 'DUE' | 'SCHEDULED' | 'MASTERED';
  revisionLevel: number;
  nextRevisionAt: string;
  lastAttemptAt: string;
  lastRevisionCorrect: boolean;
  totalRevisionAttempts: number;
  correctRevisionAttempts: number;
  wrongRevisionAttempts: number;
}

export interface MarkedQuestion {
  questionId: string;
  subjectId: string;
  userSelectedAnswer: OptionChoice | null;
  source: 'PRACTICE' | 'MOCK_TEST';
  isMarked: true;
  updatedAt: string;
}

export interface MockSectionStored {
  sectionIndex: number;
  subjectSlug: string;
  name: string;
  durationMinutes: number;
  startedAt: string | null;
  expiresAt: string | null;
  isLocked: boolean;
  questionIds: string[];
}

export interface MockAnswerStored {
  selectedAnswer: OptionChoice | null;
  isMarkedForReview: boolean;
  updatedAt: string;
}

export interface MockSession {
  sessionId: string;
  testType: string;
  examSlug: string;
  paperSlug: string;
  examTitle?: string;
  setNumber?: number;
  scoringConfig: {
    correctMarks: number;
    wrongMarks: number;
    unansweredMarks: number;
  };
  status: 'IN_PROGRESS' | 'COMPLETED';
  isContinuous: boolean;
  currentSectionIndex: number;
  totalDurationMinutes: number;
  sections: MockSectionStored[];
  answers: Record<string, MockAnswerStored>;
  startedAt: string;
  expiresAt: string;
  submittedAt?: string;
  scoreSummary?: MockScoreSummary;
  updatedAt: string;
}

export interface DailyPlanItemStored {
  id: string;
  type: StudyPlanItemType;
  title: string;
  subjectId?: string;
  subjectName?: string;
  topicId?: string;
  topicName?: string;
  difficulty?: Difficulty;
  questionCount: number;
  completedCount: number;
  priority: number;
  completed: boolean;
}

export interface DailyPlan {
  id: string;
  examSlug: string;
  dateKey: string;
  goalQuestions: number;
  requestedGoal: 20 | 35 | 50;
  completedQuestions: number;
  status: StudyPlanStatus;
  estimatedMinutes: number;
  items: DailyPlanItemStored[];
  createdAt: string;
}

export interface StudyStreak {
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
  totalCompletedDays: number;
}

export interface StorageMeta {
  schemaVersion: number;
  createdAt: string;
  lastOpenedAt: string;
}

export interface PracticeSetRecord {
  key: string;
  examSlug: string;
  subjectId: string;
  topicId: string;
  setNumber: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  marks: number;
  maxMarks: number;
  accuracy: number;
  attemptsCount: number;
  bestMarks: number;
  lastAttemptedAt: string;
  secondsElapsed: number;
}
