import { todayKey } from './dates';
import { loadHierarchy, loadManifest } from './data';
import {
  getAttempts,
  getMockSessions,
  getRevisions,
  initStorage,
  setAttempts,
  setMarkedMap,
  setMockSessions,
  setPlans,
  setRevisions,
  setStreakRecord,
} from './storage';
import type { QuestionAttempt } from './types';

export interface MockSessionListItem {
  sessionId: string;
  examSlug: string;
  paperSlug: string;
  examTitle?: string;
  status: 'IN_PROGRESS' | 'COMPLETED';
  startedAt: string;
  submittedAt?: string;
  durationMinutes: number;
  totalScore?: number;
  maxMarks?: number;
  accuracy?: number;
  totalCorrect?: number;
  totalWrong?: number;
  totalUnanswered?: number;
  currentSectionIndex: number;
  remainingSeconds: number;
}

export interface ActivityDay {
  dateKey: string;
  attempted: number;
  correct: number;
}

export interface AccuracyTrendDay {
  dateKey: string;
  attempted: number;
  accuracy: number | null;
}

export interface WeeklyDelta {
  attemptedThisWeek: number;
  accuracyThisWeek: number | null;
  accuracyLastWeek: number | null;
}

export interface RevisionLevelCounts {
  due: number;
  levels: { 1: number; 2: number; 3: number; 4: number };
  mastered: number;
}

export interface SiteStats {
  totalQuestions: number;
  perExam: Record<string, { questions: number; subjects: number; papers: number }>;
}

/**
 * Lists all mock test sessions, newest first, optionally filtered by exam.
 */
export async function listMockSessions(examSlug?: string): Promise<MockSessionListItem[]> {
  const sessionsMap = await getMockSessions();
  const sessions = Object.values(sessionsMap);
  const nowMs = Date.now();

  const filtered = examSlug
    ? sessions.filter((s) => s.examSlug.toLowerCase() === examSlug.toLowerCase())
    : sessions;

  filtered.sort((a, b) => (b.startedAt || '').localeCompare(a.startedAt || ''));

  return filtered.map((s) => {
    let remainingSeconds = 0;
    if (s.status === 'IN_PROGRESS') {
      if (s.isContinuous) {
        remainingSeconds = Math.max(0, Math.floor((new Date(s.expiresAt).getTime() - nowMs) / 1000));
      } else {
        const currentSec = s.sections?.[s.currentSectionIndex];
        if (currentSec?.expiresAt) {
          remainingSeconds = Math.max(
            0,
            Math.floor((new Date(currentSec.expiresAt).getTime() - nowMs) / 1000)
          );
        }
      }
    }

    const summary = s.scoreSummary;
    return {
      sessionId: s.sessionId,
      examSlug: s.examSlug,
      paperSlug: s.paperSlug,
      examTitle: s.examTitle,
      status: s.status,
      startedAt: s.startedAt,
      submittedAt: s.submittedAt,
      durationMinutes: s.totalDurationMinutes,
      totalScore: summary?.totalScore,
      maxMarks: summary?.maxMarks,
      accuracy: summary?.accuracy,
      totalCorrect: summary?.totalCorrect,
      totalWrong: summary?.totalWrong,
      totalUnanswered: summary?.totalUnanswered,
      currentSectionIndex: s.currentSectionIndex,
      remainingSeconds,
    };
  });
}

/**
 * Discards an IN_PROGRESS mock session.
 */
export async function discardMockSession(sessionId: string): Promise<boolean> {
  const sessionsMap = await getMockSessions();
  const session = sessionsMap[sessionId];
  if (!session || session.status !== 'IN_PROGRESS') {
    return false;
  }
  const updated = { ...sessionsMap };
  delete updated[sessionId];
  await setMockSessions(updated);
  return true;
}

/**
 * Helper to get attempts filtered by exam.
 */
async function getScopedAttempts(examSlug?: string): Promise<QuestionAttempt[]> {
  const attempts = await getAttempts();
  if (!examSlug) return attempts;

  const hierarchy = await loadHierarchy();
  const cleanSlug = examSlug.toLowerCase();
  const examSubjectSlugs = new Set(
    hierarchy.subjects
      .filter((s) => {
        const ex = typeof s.examId === 'string' ? s.examId : s.examId?.slug;
        return ex?.toLowerCase() === cleanSlug;
      })
      .map((s) => s.slug)
  );

  return attempts.filter((a) => examSubjectSlugs.has(a.subjectId));
}

/**
 * Generates an array of date keys ending at today.
 */
function getDateKeysRange(days: number): string[] {
  const keys: string[] = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    keys.push(todayKey(d));
  }
  return keys;
}

/**
 * Returns activity (attempted & correct counts) for each of the last `days` days.
 */
export async function getActivityCalendar(
  days: number = 84,
  examSlug?: string
): Promise<ActivityDay[]> {
  const attempts = await getScopedAttempts(examSlug);
  const dateKeys = getDateKeysRange(days);
  const byDate = new Map<string, { attempted: number; correct: number }>();

  for (const k of dateKeys) {
    byDate.set(k, { attempted: 0, correct: 0 });
  }

  for (const a of attempts) {
    const k = todayKey(new Date(a.attemptedAt));
    const entry = byDate.get(k);
    if (entry) {
      entry.attempted++;
      if (a.isCorrect) entry.correct++;
    }
  }

  return dateKeys.map((k) => ({
    dateKey: k,
    attempted: byDate.get(k)?.attempted ?? 0,
    correct: byDate.get(k)?.correct ?? 0,
  }));
}

/**
 * Returns accuracy trend for the last `days` days.
 */
export async function getAccuracyTrend(
  days: number = 14,
  examSlug?: string
): Promise<AccuracyTrendDay[]> {
  const calendar = await getActivityCalendar(days, examSlug);
  return calendar.map((day) => ({
    dateKey: day.dateKey,
    attempted: day.attempted,
    accuracy:
      day.attempted > 0 ? Number(((day.correct / day.attempted) * 100).toFixed(1)) : null,
  }));
}

/**
 * Returns KPI weekly delta (attempted and accuracy this week vs last week).
 */
export async function getWeeklyDelta(examSlug?: string): Promise<WeeklyDelta> {
  const calendar = await getActivityCalendar(14, examSlug);
  const lastWeek = calendar.slice(0, 7);
  const thisWeek = calendar.slice(7, 14);

  const attemptedThisWeek = thisWeek.reduce((sum, d) => sum + d.attempted, 0);
  const correctThisWeek = thisWeek.reduce((sum, d) => sum + d.correct, 0);

  const attemptedLastWeek = lastWeek.reduce((sum, d) => sum + d.attempted, 0);
  const correctLastWeek = lastWeek.reduce((sum, d) => sum + d.correct, 0);

  const accuracyThisWeek =
    attemptedThisWeek > 0 ? Number(((correctThisWeek / attemptedThisWeek) * 100).toFixed(1)) : null;
  const accuracyLastWeek =
    attemptedLastWeek > 0 ? Number(((correctLastWeek / attemptedLastWeek) * 100).toFixed(1)) : null;

  return {
    attemptedThisWeek,
    accuracyThisWeek,
    accuracyLastWeek,
  };
}

/**
 * Returns revision queue counts by mastery level.
 */
export async function getRevisionLevelCounts(examSlug?: string): Promise<RevisionLevelCounts> {
  const revisions = await getRevisions();
  const list = Object.values(revisions);
  const nowMs = Date.now();

  const filtered = examSlug
    ? list.filter((r) => r.examId?.toLowerCase() === examSlug.toLowerCase())
    : list;

  let due = 0;
  let mastered = 0;
  const levels = { 1: 0, 2: 0, 3: 0, 4: 0 };

  for (const r of filtered) {
    if (r.status === 'MASTERED' || (r.revisionLevel ?? 1) >= 5) {
      mastered++;
    } else {
      const lvl = Math.min(4, Math.max(1, r.revisionLevel ?? 1)) as 1 | 2 | 3 | 4;
      levels[lvl]++;
      if (new Date(r.nextRevisionAt).getTime() <= nowMs) {
        due++;
      }
    }
  }

  return { due, levels, mastered };
}

/**
 * Returns build-time site statistics from manifest + hierarchy.
 */
export async function getSiteStats(): Promise<SiteStats> {
  const [manifest, hierarchy] = await Promise.all([loadManifest(), loadHierarchy()]);

  const perExam: Record<string, { questions: number; subjects: number; papers: number }> = {};

  for (const exam of hierarchy.exams) {
    const slug = exam.slug;
    const subjects = hierarchy.subjects.filter((s) => {
      const ex = typeof s.examId === 'string' ? s.examId : s.examId?.slug;
      return ex === slug;
    });

    let qCount = 0;
    let subWithQCount = 0;
    for (const sub of subjects) {
      const info = manifest.perSubject[sub.slug];
      if (info && info.count > 0) {
        qCount += info.count;
        subWithQCount++;
      }
    }

    const papers = hierarchy.papers.filter((p) => p.examId === slug);

    perExam[slug] = {
      questions: qCount,
      subjects: subWithQCount,
      papers: papers.length,
    };
  }

  return {
    totalQuestions: manifest.totalQuestions,
    perExam,
  };
}

/**
 * Resets all user progress across attempts, revisions, marks, mocks, and plans.
 * Keeps user preferences (e.g. theme, language, active exam).
 */
export async function resetAllProgress(): Promise<void> {
  await initStorage();
  await Promise.all([
    setAttempts([]),
    setRevisions({}),
    setMarkedMap({}),
    setMockSessions({}),
    setPlans({}),
    setStreakRecord({
      currentStreak: 0,
      longestStreak: 0,
      lastCompletedDate: null,
      totalCompletedDays: 0,
    }),
  ]);
}
