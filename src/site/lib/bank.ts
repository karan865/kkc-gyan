import fs from 'node:fs';
import path from 'node:path';
import { THRESHOLDS } from '../seo/indexing';

export interface BankQuestion {
  _id: string;
  examId: string;
  stageId?: string;
  paperId?: string;
  subjectId: string;
  topicId: string;
  passageId?: string;
  passageText?: string;
  questionText: string;
  questionText_hi?: string;
  optionA: string;
  optionA_hi?: string;
  optionB: string;
  optionB_hi?: string;
  optionC: string;
  optionC_hi?: string;
  optionD: string;
  optionD_hi?: string;
  correctAnswer: string;
  explanation?: string;
  explanation_hi?: string;
  difficulty?: string;
  questionType?: string;
  source?: string;
  year?: number | null;
  hasMath?: boolean;
  cloneOf?: string;
}

export interface QuestionFilter {
  exam?: string;
  subject?: string;
  topic?: string;
  year?: number;
  pyqOnly?: boolean;
  withHindi?: boolean;
  explainedOnly?: boolean;
  dedupeClones?: boolean;
  excludeIds?: ReadonlySet<string>;
}

let cachedQuestions: BankQuestion[] | null = null;

function loadAllQuestions(): BankQuestion[] {
  if (cachedQuestions) return cachedQuestions;
  const qDir = path.resolve(process.cwd(), 'public/data/questions');
  if (!fs.existsSync(qDir)) {
    cachedQuestions = [];
    return cachedQuestions;
  }
  const all: BankQuestion[] = [];
  for (const file of fs.readdirSync(qDir).sort()) {
    if (!file.endsWith('.json')) continue;
    const raw = JSON.parse(fs.readFileSync(path.join(qDir, file), 'utf8'));
    if (Array.isArray(raw)) {
      all.push(...raw);
    }
  }
  cachedQuestions = all;
  return cachedQuestions;
}

export const isExplained = (
  q: BankQuestion,
  minChars: number = THRESHOLDS.explanationMinChars,
): boolean => Boolean(q.explanation && q.explanation.trim().length >= minChars);

export const isPyq = (q: BankQuestion): boolean => q.questionType === 'PYQ';

export function getQuestions(filter: QuestionFilter = {}): BankQuestion[] {
  const all = loadAllQuestions();
  const dedupe = filter.dedupeClones !== false;
  const seenOrig = new Set<string>();
  return all.filter((q) => {
    if (filter.exam && q.examId !== filter.exam) return false;
    if (filter.subject && q.subjectId !== filter.subject) return false;
    if (filter.topic && q.topicId !== filter.topic) return false;
    if (filter.year !== undefined && q.year !== filter.year) return false;
    if (filter.pyqOnly && !isPyq(q)) return false;
    if (filter.withHindi && !q.questionText_hi?.trim()) return false;
    if (filter.explainedOnly && !isExplained(q)) return false;
    if (filter.excludeIds?.has(q._id)) return false;
    if (dedupe) {
      const key = q.cloneOf ?? q._id;
      if (seenOrig.has(key)) return false;
      seenOrig.add(key);
    }
    return true;
  });
}

export function getTopicQuestions(topicIds: string[]): BankQuestion[] {
  const ids = new Set(topicIds);
  return getQuestions().filter((q) => ids.has(q.topicId));
}

export interface TopicStat {
  subject: string;
  topic: string;
  total: number;
  explained: number;
  pyq: number;
  byDifficulty: Record<string, number>;
  withHindi: number;
}

let topicNames: Map<string, string> | null = null;
/** Human topic name from hierarchy.json (falls back to a prettified slug). */
let subjectNames: Map<string, string> | null = null;

/** Display name of a bank subject slug, from hierarchy.json. */
export function subjectName(slug: string): string {
  if (!subjectNames) {
    subjectNames = new Map();
    try {
      const h = JSON.parse(fs.readFileSync(path.resolve('./public/data/hierarchy.json'), 'utf8'));
      for (const sub of h.subjects ?? []) subjectNames.set(sub.slug, sub.name);
    } catch {
      // fall through to the slug
    }
  }
  return subjectNames.get(slug) ?? slug;
}

export function topicName(slug: string): string {
  if (!topicNames) {
    topicNames = new Map();
    try {
      const h = JSON.parse(fs.readFileSync(path.resolve('./public/data/hierarchy.json'), 'utf8'));
      for (const t of h.topics ?? []) topicNames.set(t.slug, t.name);
    } catch {
      // fall through to prettified slug
    }
  }
  return topicNames.get(slug) ?? slug.replace(/[_-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function getTopicStats(exam: string): TopicStat[] {
  const map = new Map<string, TopicStat>();
  for (const q of getQuestions({ exam })) {
    const key = `${q.subjectId}::${q.topicId}`;
    let stat = map.get(key);
    if (!stat) {
      stat = {
        subject: q.subjectId,
        topic: q.topicId,
        total: 0,
        explained: 0,
        pyq: 0,
        byDifficulty: {},
        withHindi: 0,
      };
      map.set(key, stat);
    }
    stat.total += 1;
    if (isExplained(q)) stat.explained += 1;
    if (isPyq(q)) stat.pyq += 1;
    if (q.questionText_hi?.trim()) stat.withHindi += 1;
    const diff = q.difficulty || 'Unknown';
    stat.byDifficulty[diff] = (stat.byDifficulty[diff] || 0) + 1;
  }
  return Array.from(map.values());
}

export interface PyqYearStat {
  year: number;
  total: number;
  bySubject: Record<string, number>;
}

export function getPyqYears(exam: string): PyqYearStat[] {
  const map = new Map<number, PyqYearStat>();
  for (const q of getQuestions({ exam, pyqOnly: true })) {
    if (!q.year) continue;
    let stat = map.get(q.year);
    if (!stat) {
      stat = { year: q.year, total: 0, bySubject: {} };
      map.set(q.year, stat);
    }
    stat.total += 1;
    stat.bySubject[q.subjectId] = (stat.bySubject[q.subjectId] || 0) + 1;
  }
  return Array.from(map.values()).sort((a, b) => b.year - a.year);
}

/** True when the exam has at least one year-subject set of verified PYQs big enough for its own page. */
export function hasVerifiedPyq(exam: string): boolean {
  return getPyqYears(exam).some((y) => Object.values(y.bySubject).some((n) => n >= THRESHOLDS.pyqYearSubjectMin));
}

export interface PyqWeightageRow {
  subject: string;
  topic: string;
  count: number;
  percentOfSubject: number;
}

export function getPyqWeightage(exam: string, years?: number[]): PyqWeightageRow[] {
  const yearSet = years ? new Set(years) : null;
  const subjectTotals = new Map<string, number>();
  const topicCounts = new Map<string, { subject: string; topic: string; count: number }>();

  for (const q of getQuestions({ exam, pyqOnly: true })) {
    if (yearSet && (!q.year || !yearSet.has(q.year))) continue;
    subjectTotals.set(q.subjectId, (subjectTotals.get(q.subjectId) || 0) + 1);
    const key = `${q.subjectId}::${q.topicId}`;
    const entry = topicCounts.get(key) || { subject: q.subjectId, topic: q.topicId, count: 0 };
    entry.count += 1;
    topicCounts.set(key, entry);
  }

  return Array.from(topicCounts.values()).map((row) => {
    const subTotal = subjectTotals.get(row.subject) || 1;
    return {
      subject: row.subject,
      topic: row.topic,
      count: row.count,
      percentOfSubject: Math.round((row.count / subTotal) * 1000) / 10,
    };
  });
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getSample(
  filter: QuestionFilter,
  n: number,
  seed: string,
): BankQuestion[] {
  const pool = getQuestions(filter);
  const rand = mulberry32(hashSeed(seed));

  // Score by PYQ + explained so preferred questions sort first, then deterministic tie-break
  const scored = pool.map((q) => ({
    q,
    score: (isPyq(q) ? 2 : 0) + (isExplained(q) ? 1 : 0),
    tie: rand(),
  }));
  scored.sort((a, b) => b.score - a.score || a.tie - b.tie);

  const picked: BankQuestion[] = [];
  const seen = new Set<string>();
  for (const item of scored) {
    if (seen.has(item.q._id)) continue;
    seen.add(item.q._id);
    picked.push(item.q);
    if (picked.length >= n) break;
  }
  return picked;
}

export function renderMath(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(
      /!\[([^\]"]*)\]\((\/figures\/[\w./-]+\.svg)\)/g,
      '<img src="$2" alt="$1" loading="lazy" class="inline-block max-w-full h-auto rounded-lg border border-slate-300 bg-white" />',
    );
}
