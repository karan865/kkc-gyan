import { getStreakRecord, setStreakRecord } from './storage';
import { todayKey, yesterdayKey } from './dates';
import type { StudyStreak } from './types';
import type { StudyStreakSummary } from '../mobile/types/streak';

export function calculateStreakUpdate(
  lastCompletedDate: string | null,
  currentStreak: number,
  longestStreak: number,
  totalCompletedDays: number,
  targetDateKey: string
) {
  if (lastCompletedDate === targetDateKey) {
    return {
      currentStreak,
      longestStreak,
      totalCompletedDays,
      lastCompletedDate,
      todayCompleted: true,
    };
  }

  const yKey = yesterdayKey(targetDateKey);
  const newCurrentStreak = lastCompletedDate === yKey ? currentStreak + 1 : 1;
  const newLongestStreak = Math.max(longestStreak, newCurrentStreak);
  const newTotalCompletedDays = totalCompletedDays + 1;

  return {
    currentStreak: newCurrentStreak,
    longestStreak: newLongestStreak,
    totalCompletedDays: newTotalCompletedDays,
    lastCompletedDate: targetDateKey,
    todayCompleted: true,
  };
}

export async function getStudyStreak(): Promise<StudyStreakSummary> {
  const streak = await getStreakRecord();
  if (!streak || !streak.lastCompletedDate) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      totalCompletedDays: 0,
      todayCompleted: false,
    };
  }

  const tKey = todayKey();
  const yKey = yesterdayKey(tKey);
  const last = streak.lastCompletedDate;

  let activeStreak = 0;
  let todayCompleted = false;

  if (last === tKey) {
    todayCompleted = true;
    activeStreak = streak.currentStreak;
  } else if (last === yKey) {
    todayCompleted = false;
    activeStreak = streak.currentStreak;
  } else {
    todayCompleted = false;
    activeStreak = 0;
  }

  return {
    currentStreak: activeStreak,
    longestStreak: streak.longestStreak,
    totalCompletedDays: streak.totalCompletedDays,
    todayCompleted,
  };
}

export async function recordDailyGoalCompletion(
  dateKey: string = todayKey()
): Promise<StudyStreakSummary> {
  const current = await getStreakRecord();
  const updated = calculateStreakUpdate(
    current.lastCompletedDate,
    current.currentStreak,
    current.longestStreak,
    current.totalCompletedDays,
    dateKey
  );

  const stored: StudyStreak = {
    currentStreak: updated.currentStreak,
    longestStreak: updated.longestStreak,
    lastCompletedDate: updated.lastCompletedDate,
    totalCompletedDays: updated.totalCompletedDays,
  };

  await setStreakRecord(stored);
  return {
    currentStreak: stored.currentStreak,
    longestStreak: stored.longestStreak,
    totalCompletedDays: stored.totalCompletedDays,
    todayCompleted: true,
  };
}

export async function completeDailyGoal(): Promise<StudyStreakSummary> {
  return recordDailyGoalCompletion(todayKey());
}
