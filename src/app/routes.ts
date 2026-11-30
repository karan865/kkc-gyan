import type { RootStackParamList } from '../mobile/navigation/types';

export type ScreenName = keyof RootStackParamList;

export const SCREEN_PATHS: Record<ScreenName, string> = {
  Splash: '/',
  Home: '/',
  Onboarding: '/onboarding',
  ExamSelection: '/exams',
  Exams: '/exams',
  Exam: '/exam',
  Subjects: '/home',
  Dashboard: '/home',
  Topics: '/topics',
  Difficulty: '/difficulty',
  Practice: '/practice',
  Result: '/result',
  MockInstructions: '/mock',
  MockExamInstructions: '/mock/instructions',
  MockTest: '/mock/test',
  MockResult: '/mock/result',
  MockReview: '/mock/review',
  Performance: '/performance',
  Revision: '/revision',
  DailyStudyPlan: '/plan',
  Bookmarks: '/bookmarks',
  Settings: '/settings',
};

const NUMBER_FIELDS: Partial<Record<ScreenName, Set<string>>> = {
  Difficulty: new Set(['totalQuestions', 'targetQuestions']),
  Practice: new Set(['questionCount']),
  Result: new Set(['totalQuestions', 'correctCount', 'wrongCount', 'marks', 'accuracy']),
  Revision: new Set(['initialLimit']),
};

export function buildUrl<T extends ScreenName>(
  screen: T,
  params?: RootStackParamList[T]
): string {
  const basePath = SCREEN_PATHS[screen];
  if (!params || typeof params !== 'object') return basePath;

  const sp = new URLSearchParams();
  const p = params as Record<string, any>;

  if (screen === 'MockTest') {
    const sessionId = p.initialData?.sessionId || p.sessionId || p.session;
    if (sessionId) sp.set('session', String(sessionId));
  } else if (screen === 'MockResult' || screen === 'MockReview') {
    const sessionId = p.sessionId || p.session;
    if (sessionId) sp.set('session', String(sessionId));
    if (p.examSlug) sp.set('examSlug', String(p.examSlug));
    if (p.paperSlug) sp.set('paperSlug', String(p.paperSlug));
  } else {
    for (const [k, v] of Object.entries(p)) {
      if (v === undefined || v === null || v === '') continue;
      sp.set(k, String(v));
    }
  }

  const qs = sp.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export function parseParams<T extends ScreenName>(
  screen: T,
  search: string
): Record<string, any> | undefined {
  const sp = new URLSearchParams(search);
  const numFields = NUMBER_FIELDS[screen];
  const out: Record<string, any> = {};

  if (screen === 'MockTest' || screen === 'MockResult' || screen === 'MockReview') {
    const sessionId = sp.get('session') || sp.get('sessionId') || '';
    if (sessionId) out.sessionId = sessionId;
    const examSlug = sp.get('examSlug');
    const paperSlug = sp.get('paperSlug');
    if (examSlug) out.examSlug = examSlug;
    if (paperSlug) out.paperSlug = paperSlug;
    return out;
  }

  for (const [k, v] of sp.entries()) {
    if (numFields?.has(k)) {
      const n = Number(v);
      if (!Number.isNaN(n)) out[k] = n;
    } else {
      out[k] = v;
    }
  }

  if (
    screen === 'Splash' ||
    screen === 'Home' ||
    screen === 'Onboarding' ||
    screen === 'ExamSelection' ||
    screen === 'Exams' ||
    screen === 'Subjects' ||
    screen === 'Dashboard' ||
    screen === 'Performance' ||
    screen === 'DailyStudyPlan' ||
    screen === 'Bookmarks' ||
    screen === 'Settings'
  ) {
    return Object.keys(out).length > 0 ? out : undefined;
  }

  return out;
}
