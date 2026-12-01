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
