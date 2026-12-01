import { getQuestions, isPyq, type BankQuestion } from './bank';

const STOP_WORDS = new Set(['the', 'a', 'an', 'of', 'in', 'on', 'at', 'to', 'for', 'is', 'are', 'was', 'were', 'and', 'or']);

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
  if (exp.length < 200) return false;
  if (/^(the\s+)?correct\s+answer\s+is\s+option\s*\(?[a-d]\)?\.?$/i.test(exp)) return false;
  return true;
}

export function selectQuestionPages(limit = 300): Array<{ question: BankQuestion; slug: string }> {
  const all = getQuestions();
  const seenStems = new Set<string>();
  const seenSlugs = new Set<string>();
  const byTopic = new Map<string, BankQuestion[]>();

  // PYQs first, then others
  const sorted = [...all].sort((a, b) => Number(isPyq(b)) - Number(isPyq(a)));

  for (const q of sorted) {
    if (!isEligibleQuestionPage(q)) continue;
    const stem = normalizeStem(q.questionText);
    if (seenStems.has(stem)) continue;
    seenStems.add(stem);

    const topicKey = q.topicId || q.subjectId || 'general';
    const list = byTopic.get(topicKey) ?? [];
    list.push(q);
    byTopic.set(topicKey, list);
  }

  // Round-robin across topics up to `limit`
  const result: Array<{ question: BankQuestion; slug: string }> = [];
  const queues = Array.from(byTopic.values());
  let idx = 0;

  while (result.length < limit && queues.some((qList) => qList.length > idx)) {
    for (const qList of queues) {
      if (result.length >= limit) break;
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

/** Whole-word prefix of `text` that fits in `max` characters (no mid-word cut, no ellipsis). */
export function fitWords(text: string, max: number): string {
  let out = '';
  for (const word of text.split(/\s+/)) {
    const next = out ? `${out} ${word}` : word;
    if (next.length > max) break;
    out = next;
  }
  return (out || text.slice(0, max)).replace(/[\s,;:—–-]+$/, '');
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
 * Unique <title> per question page (≤ 60 chars): "<question core> – Answer".
 * When two pages would share a title, both use a longer core (up to 60 chars, no suffix).
 */
export function buildQuestionTitles(entries: Array<{ slug: string; question: BankQuestion }>): Map<string, string> {
  const short = new Map(entries.map((e) => [e.slug, `${fitWords(questionCore(e.question.questionText), 50)} – Answer`]));
  const counts = new Map<string, number>();
  for (const t of short.values()) counts.set(t, (counts.get(t) ?? 0) + 1);
  const out = new Map<string, string>();
  for (const e of entries) {
    const t = short.get(e.slug)!;
    out.set(e.slug, (counts.get(t) ?? 0) > 1 ? fitWords(questionCore(e.question.questionText), 60) : t);
  }
  return out;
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
