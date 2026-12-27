// Exam-fit limits, measured on the real JPSC Prelims papers (2021, 2023, April 2026) and SSC CGL Tier 1 2024 shifts.
// Real papers are mostly one- or two-line direct questions; see QUESTION_BANK_RULES.md section 2.
export const LIMITS = { directWords: 32, structuredWords: 50, optionWords: 14, structuredPerSet: 4 };
// SSC CGL Tier 1 2024: reasoning and maths stems are longer (90th percentile 79 and 54 words), because the
// instructions of a reasoning question and the story of a maths question are printed in full.
export const SSC_LIMITS = { ...LIMITS, directWords: 70, structuredWords: 80 };
export const words = (s) => String(s || '').trim().split(/\s+/).filter(Boolean).length;
export function formatOf(q) {
  const t = String(q.questionText || '');
  if (/\bassertion\b/i.test(t) && /\breason\b/i.test(t)) return 'assertion';
  if (/\bmatch\b[^.?]*\b(list|following|column)|list[- ]?i\b/i.test(t)) return 'match';
  const listed = /(^|\s)(1|I|i|a|A)[.)]\s[\s\S]*\s(2|II|ii|b|B)[.)]\s/.test(t);
  if (listed) return /chronolog|arrange|sequence|order/i.test(t) ? 'chronology' : 'statements';
  return 'direct';
}
/** null when the question is as short as a real paper's; otherwise the reason it is not. */
export function examFitProblem(q, limits = q.examId === 'ssc-cgl' ? SSC_LIMITS : LIMITS) {
  const f = formatOf(q), n = words(q.questionText);
  if (f === 'assertion') return 'assertion-reason (not used in the real papers)';
  const max = f === 'direct' ? limits.directWords : limits.structuredWords;
  if (n > max) return `${f} stem of ${n} words (limit ${max})`;
  const o = Math.max(...['A', 'B', 'C', 'D'].map((k) => words(q['option' + k])));
  if (o > limits.optionWords) return `option of ${o} words (limit ${limits.optionWords})`;
  return null;
}
