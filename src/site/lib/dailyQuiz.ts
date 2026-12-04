import { getQuestions, type BankQuestion } from './bank';
import { getPracticeSampleIds } from './practiceSamples';

/** Returns YYYY-MM-DD in Asia/Kolkata (IST = UTC+5:30). */
export function istDateString(date: Date = new Date()): string {
  const istMs = date.getTime() + 330 * 60 * 1000;
  const d = new Date(istMs);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Returns days elapsed since 2026-01-01 for a YYYY-MM-DD string. */
function daysSinceEpoch(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  const target = Date.UTC(y, m - 1, d);
  const epoch = Date.UTC(2026, 0, 1);
  return Math.floor((target - epoch) / 86400000);
}

/** Deterministic FNV-1a hash + Mulberry32 PRNG. */
function hashSeed(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededShuffle<T>(arr: T[], seed: string): T[] {
  const copy = [...arr];
  let s = hashSeed(seed);
  const rand = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Interleaves questions by subjectId so each 10-question slice has a balanced subject mix. */
function interleaveBySubject(qs: BankQuestion[]): BankQuestion[] {
  const buckets = new Map<string, BankQuestion[]>();
  for (const q of qs) {
    const list = buckets.get(q.subjectId) ?? [];
    list.push(q);
    buckets.set(q.subjectId, list);
  }
  const keys = Array.from(buckets.keys()).sort();
  const result: BankQuestion[] = [];
  let idx = 0;
  let added = true;
  while (added) {
    added = false;
    for (const k of keys) {
      const list = buckets.get(k)!;
      if (idx < list.length) {
        result.push(list[idx]);
        added = true;
      }
    }
    idx++;
  }
  return result;
}

export interface DailyQuizResult {
  exam: string;
  date: string;
  setId: string;
  questions: BankQuestion[];
}

export function getDailyQuiz(exam: string, dateStr: string = istDateString()): DailyQuizResult {
  const practiceIds = getPracticeSampleIds(exam);
  const rawPool = getQuestions({ exam, explainedOnly: true });
  const filteredPool = rawPool.filter((q) => !practiceIds.has(q._id));
  const pool = filteredPool.length >= 10 ? filteredPool : rawPool;
  const shuffled = seededShuffle(pool, `daily-${exam}-v1`);
  const balanced = interleaveBySubject(shuffled);

  const count = Math.min(10, balanced.length);
  const dayIndex = Math.max(0, daysSinceEpoch(dateStr));
  const questions: BankQuestion[] = [];

  if (balanced.length > 0) {
    const start = (dayIndex * 10) % balanced.length;
    for (let i = 0; i < count; i++) {
      questions.push(balanced[(start + i) % balanced.length]);
    }
  }

  return {
    exam,
    date: dateStr,
    setId: `daily-${exam}-${dateStr}`,
    questions,
  };
}

/** Returns the last `days` YYYY-MM-DD strings before `todayStr` (newest first). */
export function getRecentDates(days: number, todayStr: string = istDateString()): string[] {
  const [y, m, d] = todayStr.split('-').map(Number);
  const base = Date.UTC(y, m - 1, d);
  const out: string[] = [];
  for (let i = 1; i <= days; i++) {
    const dt = new Date(base - i * 86400000);
    const yy = dt.getUTCFullYear();
    const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(dt.getUTCDate()).padStart(2, '0');
    out.push(`${yy}-${mm}-${dd}`);
  }
  return out;
}
