import { keepPassagesTogether } from './passages';
import { getPracticeSetMap, setPracticeSetMap } from './storage';
import type { PracticeSetRecord, WebQuestion } from './types';

export const PRACTICE_SET_SIZE = 25;

export interface PracticeSetContext {
  topicTitle?: string;
  fallbackChapters?: string[];
}

export interface PracticeSetInfo {
  setNumber: number;
  questionCount: number;
  maxMarks: number;
  setTitle?: string;
  chapterLabel?: string;
  chapters: string[];
  subtopics: string[];
  isCurated?: boolean;
}

export interface BuiltPracticeSet extends PracticeSetInfo {
  questions: WebQuestion[];
}

const CHAPTER_STOP_WORDS = new Set([
  'and',
  'with',
  'from',
  'for',
  'the',
  'into',
  'age',
  'period',
  'empire',
  'kingdom',
  'kingdoms',
  'movement',
  'movements',
  'early',
  'general',
  'basic',
  'basics',
  'indian',
  'india',
  'jharkhand',
  'special',
  'acts',
  'post',
]);

const CHAPTER_SYNONYMS: Array<{ match: RegExp; keywords: string[] }> = [
  { match: /pre[- ]?historic/i, keywords: ['palaeolithic', 'mesolithic', 'neolithic', 'chalcolithic', 'bhimbetka', 'stone age'] },
  { match: /indus|harappa/i, keywords: ['harappa', 'mohenjo', 'lothal', 'dholavira', 'kalibangan', 'indus valley'] },
  { match: /vedic/i, keywords: ['rigveda', 'vedic', 'upanishad', 'sabha', 'samiti', 'brahmana', 'aryan'] },
  { match: /buddhis|jain/i, keywords: ['buddha', 'buddhism', 'jain', 'mahavira', 'tripitaka', 'tirthankara', 'stupa'] },
  { match: /mahajanapada/i, keywords: ['mahajanapada', 'magadha', 'bimbisara', 'ajatashatru', 'nanda', 'alexander'] },
  { match: /mauryan/i, keywords: ['maurya', 'chandragupta', 'ashoka', 'kautilya', 'arthashastra', 'kalinga', 'megasthenes'] },
  { match: /post[- ]?mauryan/i, keywords: ['shunga', 'satavahana', 'kushana', 'kanishka', 'saka', 'indo-greek', 'gandhara'] },
  { match: /gupta/i, keywords: ['samudragupta', 'vikramaditya', 'harsha', 'pallava', 'chalukya', 'nalanda', 'kalidasa'] },
  { match: /sangam/i, keywords: ['sangam', 'chera', 'pandya', 'tolkappiyam', 'silappadikaram'] },
  { match: /art\s*&?\s*arch/i, keywords: ['stupa', 'temple', 'sculpture', 'ajanta', 'ellora', 'nagara', 'dravida'] },
  { match: /arab|turk/i, keywords: ['ghazni', 'ghori', 'pratihara', 'rashtrakuta', 'rajput', 'kannauj', 'chola'] },
  { match: /delhi sultanate/i, keywords: ['sultanate', 'aibak', 'iltutmish', 'razia', 'balban', 'khalji', 'khilji', 'tughlaq', 'sayyid', 'lodi', 'iqta', 'battuta', 'barani'] },
  { match: /vijayanagara|bahmani/i, keywords: ['vijayanagara', 'bahmani', 'krishnadevaraya', 'harihara', 'bukka', 'hampi', 'talikota', 'gawan'] },
  { match: /bhakti|sufi/i, keywords: ['bhakti', 'sufi', 'kabir', 'nanak', 'mirabai', 'chaitanya', 'chishti', 'nizamuddin', 'tulsidas'] },
  { match: /mughal/i, keywords: ['mughal', 'babur', 'humayun', 'akbar', 'jahangir', 'shah jahan', 'aurangzeb', 'mansab', 'sher shah', 'panipat', 'todar mal'] },
  { match: /maratha/i, keywords: ['maratha', 'shivaji', 'peshwa', 'ashtapradhan', 'chauth', 'sardeshmukhi', 'baji rao'] },
  { match: /advent of europeans/i, keywords: ['portuguese', 'dutch', 'french', 'carnatic', 'albuquerque', 'vasco', 'east india company'] },
  { match: /british expansion/i, keywords: ['plassey', 'buxar', 'mysore', 'tipu', 'subsidiary alliance', 'maratha war', 'permanent settlement'] },
  { match: /1857/i, keywords: ['1857', 'mangal pandey', 'jhansi', 'kunwar singh', 'bahadur shah', 'sepoy', 'revolt'] },
  { match: /socio[- ]?religious/i, keywords: ['brahmo', 'arya samaj', 'ram mohan', 'dayananda', 'vivekananda', 'jyotiba phule', 'aligarh', 'theosophical'] },
  { match: /tribal|peasant/i, keywords: ['santhal', 'birsa', 'munda', 'kol ', 'tana bhagat', 'indigo', 'bardoli', 'moplah', 'champaran', 'kisan'] },
  { match: /national movement/i, keywords: ['congress', 'gandhi', 'swadeshi', 'non-cooperation', 'civil disobedience', 'quit india', 'subhas', 'bhagat singh', 'simon', 'partition'] },
  { match: /governor[- ]?general/i, keywords: ['warren hastings', 'cornwallis', 'wellesley', 'bentinck', 'dalhousie', 'curzon', 'regulating act', 'charter act', 'doctrine of lapse'] },
  { match: /constitution|preamble|rights|dpsp|parliament|judiciary/i, keywords: ['constitution', 'article', 'preamble', 'fundamental', 'directive principles', 'parliament', 'president', 'supreme court', 'amendment', 'governor'] },
  { match: /panchayat|decentralization|municipality/i, keywords: ['panchayat', '73rd', '74th', 'municipality', 'gram sabha', 'pesa'] },
  { match: /public administration|governance/i, keywords: ['lokpal', 'lokayukta', 'rti', 'right to information', 'e-governance', 'citizen charter', 'administration'] },
  { match: /cnt|spt|land law/i, keywords: ['chotanagpur tenancy', 'cnt', 'santhal pargana', 'spt', 'bhuinhari', 'mundari khuntkatti'] },
];

function cleanSubtopicLabel(raw: string): string {
  const s = raw.replace(/\s+/g, ' ').trim();
  if (!s) return '';
  if (s.length <= 40) return s;
  const dashIdx = s.indexOf(' — ');
  if (dashIdx > 10 && dashIdx <= 38) {
    return s.slice(0, dashIdx).trim();
  }
  const parenIdx = s.indexOf(' (');
  if (parenIdx > 10 && parenIdx <= 38) {
    return s.slice(0, parenIdx).trim();
  }
  const cut = s.slice(0, 38);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 18 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function buildKeywordsForChapter(chapter: string): string[] {
  const tokens = chapter
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 4 && !CHAPTER_STOP_WORDS.has(w));
  const extra: string[] = [];
  for (const rule of CHAPTER_SYNONYMS) {
    if (rule.match.test(chapter)) {
      extra.push(...rule.keywords);
    }
  }
  return Array.from(new Set([...tokens, ...extra]));
}

function inferChaptersFromQuestions(qs: WebQuestion[], fallbackChapters: string[]): string[] {
  if (!fallbackChapters || fallbackChapters.length === 0 || qs.length === 0) return [];
  const rules = fallbackChapters.map((ch) => ({ ch, keywords: buildKeywordsForChapter(ch) }));
  const counts = new Map<string, number>();

  for (const q of qs) {
    const blob = `${q.questionText} ${q.optionA} ${q.optionB} ${q.optionC} ${q.optionD} ${q.chapter || ''} ${q.subtopic || ''}`.toLowerCase();
    for (const r of rules) {
      if (r.keywords.some((kw) => blob.includes(kw))) {
        counts.set(r.ch, (counts.get(r.ch) ?? 0) + 1);
      }
    }
  }

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([ch]) => ch);
}

function extractOrderedByFrequency(values: Array<string | undefined>): string[] {
  const counts = new Map<string, number>();
  const firstVal = new Map<string, string>();
  for (const raw of values) {
    const s = (raw || '').trim();
    if (!s) continue;
    const key = s.toLowerCase();
    counts.set(key, (counts.get(key) ?? 0) + 1);
    if (!firstVal.has(key)) firstVal.set(key, s);
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([k]) => firstVal.get(k)!);
}

function summarizeSetMetadata(
  qs: WebQuestion[],
  isCurated: boolean,
  context?: PracticeSetContext,
): Pick<PracticeSetInfo, 'setTitle' | 'chapterLabel' | 'chapters' | 'subtopics'> {
  const explicitTitle = qs.map((q) => (q.setTitle || '').trim()).find(Boolean);
  const explicitChapters = extractOrderedByFrequency(qs.map((q) => q.chapter));
  const rawSubtopics = extractOrderedByFrequency(
    qs.map((q) => (q.subtopic ? cleanSubtopicLabel(q.subtopic) : '')),
  );

  const fallbackChapters = context?.fallbackChapters ?? [];
  const inferredChapters =
    explicitChapters.length > 0 ? explicitChapters : inferChaptersFromQuestions(qs, fallbackChapters);

  const chapters =
    explicitChapters.length > 0
      ? explicitChapters
      : inferredChapters.length > 0
        ? inferredChapters
        : fallbackChapters.slice(0, 6);

  const subtopics =
    rawSubtopics.length > 0
      ? rawSubtopics
      : inferredChapters.length > 0
        ? inferredChapters
        : fallbackChapters.length > 0
          ? fallbackChapters.slice(0, 6)
          : Array.from(
              new Set(
                qs.map((q) => q.difficulty).filter(Boolean).map((d) => `${d} Level`),
              ),
            );

  const setTitle =
    explicitTitle ||
    (explicitChapters.length === 1
      ? explicitChapters[0]
      : inferredChapters.length === 1
        ? inferredChapters[0]
        : context?.topicTitle
          ? isCurated
            ? context.topicTitle
            : `Mixed Practice · ${context.topicTitle}`
          : inferredChapters.length > 1
            ? `Mixed Revision (${inferredChapters.slice(0, 2).join(' & ')})`
            : undefined);

  const chapterLabel =
    setTitle ||
    (chapters.length > 1
      ? `Mixed (${chapters.slice(0, 2).join(' · ')})`
      : chapters[0]);

  return {
    ...(setTitle ? { setTitle } : {}),
    ...(chapterLabel ? { chapterLabel } : {}),
    chapters,
    subtopics,
  };
}

export function computePracticeSetInfos(
  totalQuestions: number,
  context?: PracticeSetContext,
): PracticeSetInfo[] {
  const total = Math.max(0, Math.floor(totalQuestions));
  if (total === 0) return [];
  const count = Math.ceil(total / PRACTICE_SET_SIZE);
  const fallbackChapters = context?.fallbackChapters ?? [];
  const setTitle = context?.topicTitle ? `Mixed Practice · ${context.topicTitle}` : undefined;
  const out: PracticeSetInfo[] = [];
  for (let i = 0; i < count; i++) {
    const startIndex = i * PRACTICE_SET_SIZE;
    const endIndex = Math.min(total, startIndex + PRACTICE_SET_SIZE);
    const questionCount = endIndex - startIndex;
    out.push({
      setNumber: i + 1,
      questionCount,
      maxMarks: questionCount * 2,
      ...(setTitle ? { setTitle, chapterLabel: setTitle } : {}),
      chapters: fallbackChapters,
      subtopics: fallbackChapters.slice(0, 6),
      isCurated: false,
    });
  }
  return out;
}

/**
 * Splits any topic or subject pool into sequential 25-question Sets:
 * 1) Explicit curated sets (`q.setNumber`) appear first in setNumber order (preserving title/chapter/subtopic metadata).
 * 2) Remaining un-tagged bank questions are chunked deterministically by `_id` in groups of 25,
 *    with automatic chapter & subtopic inference so every set displays covered subtopics.
 */
export function buildPracticeSetsFromPool(
  pool: WebQuestion[],
  context?: PracticeSetContext,
): BuiltPracticeSet[] {
  if (!pool || pool.length === 0) return [];

  const curatedByNum = new Map<number, WebQuestion[]>();
  const remaining: WebQuestion[] = [];

  for (const q of pool) {
    if (typeof q.setNumber === 'number' && Number.isFinite(q.setNumber) && q.setNumber >= 1) {
      const n = Math.floor(q.setNumber);
      const list = curatedByNum.get(n);
      if (list) list.push(q);
      else curatedByNum.set(n, [q]);
    } else {
      remaining.push(q);
    }
  }

  const sets: BuiltPracticeSet[] = [];
  const sortedCuratedNums = Array.from(curatedByNum.keys()).sort((a, b) => a - b);
  let nextSetNumber = 1;

  for (const rawNum of sortedCuratedNums) {
    const qs = keepPassagesTogether(
      [...(curatedByNum.get(rawNum) ?? [])].sort((a, b) => a._id.localeCompare(b._id)),
    );
    if (qs.length === 0) continue;
    sets.push({
      setNumber: nextSetNumber++,
      questionCount: qs.length,
      maxMarks: qs.length * 2,
      ...summarizeSetMetadata(qs, true, context),
      isCurated: true,
      questions: qs,
    });
  }

  remaining.sort((a, b) => a._id.localeCompare(b._id));
  for (let i = 0; i < remaining.length; i += PRACTICE_SET_SIZE) {
    const slice = remaining.slice(i, i + PRACTICE_SET_SIZE);
    sets.push({
      setNumber: nextSetNumber++,
      questionCount: slice.length,
      maxMarks: slice.length * 2,
      ...summarizeSetMetadata(slice, false, context),
      isCurated: false,
      questions: slice,
    });
  }

  return sets;
}

function norm(val: string | undefined | null, fallback: string): string {
  const s = (val || '').trim().toLowerCase();
  return s || fallback;
}

export function buildPracticeSetKey(
  examSlug: string,
  subjectId: string,
  topicId: string,
  setNumber: number,
): string {
  return `${norm(examSlug, 'all')}::${norm(subjectId, 'mixed')}::${norm(topicId, 'mixed')}::set-${Math.max(1, Math.floor(setNumber))}`;
}

export async function recordPracticeSetResult(input: {
  examSlug: string;
  subjectId: string;
  topicId: string;
  setNumber: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  marks: number;
  maxMarks?: number;
  accuracy: number;
  secondsElapsed: number;
}): Promise<PracticeSetRecord> {
  const setNumber = Math.max(1, Math.floor(input.setNumber));
  const examSlug = norm(input.examSlug, 'all');
  const subjectId = norm(input.subjectId, 'mixed');
  const topicId = norm(input.topicId, 'mixed');
  const key = buildPracticeSetKey(examSlug, subjectId, topicId, setNumber);

  const map = await getPracticeSetMap();
  const prev = map[key];
  const maxMarks = input.maxMarks ?? input.totalQuestions * 2;
  const record: PracticeSetRecord = {
    key,
    examSlug,
    subjectId,
    topicId,
    setNumber,
    totalQuestions: input.totalQuestions,
    correctCount: input.correctCount,
    wrongCount: input.wrongCount,
    marks: input.marks,
    maxMarks,
    accuracy: input.accuracy,
    attemptsCount: (prev?.attemptsCount ?? 0) + 1,
    bestMarks: Math.max(prev?.bestMarks ?? 0, input.marks),
    lastAttemptedAt: new Date().toISOString(),
    secondsElapsed: input.secondsElapsed,
  };

  await setPracticeSetMap({
    ...map,
    [key]: record,
  });

  return record;
}

export async function getPracticeSetRecordsForScope(
  examSlug: string,
  subjectId: string,
  topicId: string,
): Promise<Record<number, PracticeSetRecord>> {
  const map = await getPracticeSetMap();
  const normExam = norm(examSlug, 'all');
  const normSub = norm(subjectId, 'mixed');
  const normTop = norm(topicId, 'mixed');

  const result: Record<number, PracticeSetRecord> = {};
  for (const rec of Object.values(map)) {
    if (
      rec.subjectId === normSub &&
      rec.topicId === normTop &&
      (normExam === 'all' || rec.examSlug === normExam || rec.examSlug === 'all')
    ) {
      result[rec.setNumber] = rec;
    }
  }
  return result;
}
