import { getQuestions, isPyq, type BankQuestion } from './bank';

const STOP_WORDS = new Set(['the', 'a', 'an', 'of', 'in', 'on', 'at', 'to', 'for', 'is', 'are', 'was', 'were', 'and', 'or']);
export const Q_BATCH = 1;
export const Q_BATCH_SIZE = 50;

const STYLE_VARIANTS = /\b(jpsc[ -]?style|reverse association|statement[ -]?based|contextual(?: question)?|match the following style)\b/gi;

function questionFacts(q: BankQuestion): string {
  const answer = String((q as unknown as Record<string, unknown>)[`option${q.correctAnswer}`] ?? '');
  return normalizeStem(`${q.questionText} ${answer} ${q.explanation ?? ''}`.replace(STYLE_VARIANTS, ' '));
}

function shingles(text: string, size = 8): Set<string> {
  const words = text.split(' ').filter(Boolean);
  const result = new Set<string>();
  for (let i = 0; i <= words.length - size; i++) result.add(words.slice(i, i + size).join(' '));
  if (result.size === 0 && text) result.add(text);
  return result;
}

export function shingleJaccard(a: string, b: string): number {
  const left = shingles(a);
  const right = shingles(b);
  if (left.size === 0 && right.size === 0) return 1;
  let intersection = 0;
  for (const item of left) if (right.has(item)) intersection++;
  return intersection / (left.size + right.size - intersection);
}

export function normalizeStem(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function questionSlug(q: BankQuestion): string {
  const words = q.questionText
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 0 && !STOP_WORDS.has(w))
    .slice(0, 9);

  const prefix = words.length > 0 ? words.join('-') : 'question';
  const suffix = (q._id || '').replace(/[^a-zA-Z0-9]/g, '').slice(-6).toLowerCase() || '000000';
  return `${prefix}-${suffix}`;
}

export function isEligibleQuestionPage(q: BankQuestion): boolean {
  if (q.cloneOf) return false;
  if (q.source && q.source.startsWith('GEN')) return false;
  if (!q.questionText || q.questionText.trim().length < 60) return false;
  const exp = (q.explanation || '').trim();
  if (exp.length < 300) return false;
  if (/^(the\s+)?correct\s+answer\s+is\s+option\s*\(?[a-d]\)?\.?$/i.test(exp)) return false;
  if (/^(answer|correct option|option)\s*[:\-]/i.test(exp)) return false;
  return true;
}

export function selectQuestionPages(limit = 300): Array<{ question: BankQuestion; slug: string }> {
  const all = getQuestions();
  const seenSlugs = new Set<string>();
  const byTopic = new Map<string, BankQuestion[]>();

  // Resolve facts duplicates first; prefer a PYQ, then a longer explanation.
  const candidates = all.filter(isEligibleQuestionPage).sort((a, b) =>
    Number(isPyq(b)) - Number(isPyq(a))
    || Math.min((b.explanation ?? '').length, 1200) - Math.min((a.explanation ?? '').length, 1200)
    || a._id.localeCompare(b._id),
  );
  const unique: BankQuestion[] = [];
  const shingleSizes: number[] = [];
  const shingleIndex = new Map<string, number[]>();
  for (const q of candidates) {
    const qShingles = shingles(questionFacts(q));
    const qSize = qShingles.size;
    // Only candidates sharing at least one shingle can have Jaccard > 0; check exact overlap >= 0.45.
    const overlapCounts = new Map<number, number>();
    let isDuplicate = false;
    for (const gram of qShingles) {
      const owners = shingleIndex.get(gram);
      if (!owners) continue;
      for (const prevIdx of owners) {
        const nextCount = (overlapCounts.get(prevIdx) ?? 0) + 1;
        overlapCounts.set(prevIdx, nextCount);
        const prevSize = shingleSizes[prevIdx];
        if (nextCount / (qSize + prevSize - nextCount) >= 0.45) {
          isDuplicate = true;
          break;
        }
      }
      if (isDuplicate) break;
    }
    if (isDuplicate) continue;

    const acceptedIdx = unique.length;
    unique.push(q);
    shingleSizes.push(qSize);
    for (const gram of qShingles) {
      const owners = shingleIndex.get(gram);
      if (owners) owners.push(acceptedIdx);
      else shingleIndex.set(gram, [acceptedIdx]);
    }
  }

  for (const q of unique) {

    const topicKey = q.topicId || q.subjectId || 'general';
    const list = byTopic.get(topicKey) ?? [];
    list.push(q);
    byTopic.set(topicKey, list);
  }

  // Round-robin across topics up to `limit`
  const result: Array<{ question: BankQuestion; slug: string }> = [];
  const queues = Array.from(byTopic.values());
  let idx = 0;

  const cap = Math.min(limit, Q_BATCH * Q_BATCH_SIZE);
  while (result.length < cap && queues.some((qList) => qList.length > idx)) {
    for (const qList of queues) {
      if (result.length >= cap) break;
      const q = qList[idx];
      if (!q) continue;
      let slug = questionSlug(q);
      if (seenSlugs.has(slug)) {
        slug = `${slug}-${result.length}`;
      }
      seenSlugs.add(slug);
      result.push({ question: q, slug });
    }
    idx += 1;
  }

  return result;
}

/** Question text without generic openers like "Which of the following best explains …". */
export function questionCore(text: string): string {
  const clean = plainMath(text).replace(/\s+/g, ' ').replace(/["'<>]/g, '').trim();
  const core = clean
    .replace(/^(which|what)\s+(one\s+)?of\s+the\s+following\s+(statements?\s+)?((is|was|are|were|best|most|correctly)\s+)*/i, '')
    .replace(/^./, (c) => c.toUpperCase());
  return (core || clean).replace(/[?.!]+$/, '');
}

/**
 * Keep the complete question core in the title. These pages stay noindex until individually
 * curated snippets are available; automatically cutting a question would change its wording.
 */
export function buildQuestionTitles(entries: Array<{ slug: string; question: BankQuestion }>): Map<string, string> {
  return new Map(entries.map((entry) => [entry.slug, `${questionCore(entry.question.questionText)} – Answer`]));
}

/** LaTeX → readable plain text for <title>/meta (e.g. "$x + \frac{1}{x}$" → "x + 1/x"). */
export function plainMath(text: string): string {
  let s = String(text ?? '');
  for (let i = 0; i < 3; i++) s = s.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2');
  return s
    .replace(/\\sqrt\{([^{}]*)\}/g, '√$1')
    .replace(/\\(times|cdot)/g, '×')
    .replace(/\\div/g, '÷')
    .replace(/\\(le|leq)\b/g, '≤')
    .replace(/\\(ge|geq)\b/g, '≥')
    .replace(/\\pi\b/g, 'π')
    .replace(/\\theta\b/g, 'θ')
    .replace(/\\alpha\b/g, 'α')
    .replace(/\\beta\b/g, 'β')
    .replace(/\\circ/g, '°')
    .replace(/\\(left|right)/g, '')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[${}\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
