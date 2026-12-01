export function R(n, d = 1) {
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || d === 0) throw new Error(`Invalid exact fraction ${n}/${d}`);
  if (d < 0) return R(-n, -d);
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a || 1);
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}
export const add = (a, b) => R(a.n * b.d + b.n * a.d, a.d * b.d);
export const sub = (a, b) => R(a.n * b.d - b.n * a.d, a.d * b.d);
export const mul = (a, b) => R(a.n * b.n, a.d * b.d);
export const div = (a, b) => R(a.n * b.d, a.d * b.n);
export const scale = (a, n) => mul(a, R(n));
export const key = (a) => `${a.n}/${a.d}`;

const glyphs = new Map([
  ['1/2', '½'], ['1/3', '⅓'], ['2/3', '⅔'], ['1/4', '¼'], ['3/4', '¾'],
  ['1/5', '⅕'], ['2/5', '⅖'], ['3/5', '⅗'], ['4/5', '⅘'],
  ['1/6', '⅙'], ['5/6', '⅚'], ['1/8', '⅛'], ['3/8', '⅜'], ['5/8', '⅝'], ['7/8', '⅞'],
]);
export function numberText(value) {
  const n = Math.abs(value.n);
  const whole = Math.floor(n / value.d);
  const remainder = n % value.d;
  const fraction = remainder ? (glyphs.get(`${remainder}/${value.d}`) ?? `${remainder}/${value.d}`) : '';
  const body = whole ? `${whole}${fraction ? ` ${fraction}` : ''}` : fraction || '0';
  return `${value.n < 0 ? '−' : ''}${body}`;
}
export function format(value, unit = '') {
  const body = numberText(value);
  if (unit === '₹') return `₹${body}`;
  if (unit === '%') return `${body}%`;
  return `${body}${unit ? ` ${unit}` : ''}`;
}

export function difficulty(index) {
  return index < 16 ? 'Easy' : index < 32 ? 'Medium' : 'Hard';
}

export function record({ topicSlug, index, templateType, questionText, answer, distractors, explanation, unit = '', auditData }) {
  const values = [answer, ...distractors];
  if (values.some((value) => !value || !Number.isSafeInteger(value.n) || !Number.isSafeInteger(value.d) || value.d <= 0)) {
    throw new Error(`${topicSlug}#${index + 1}: all options must be exact rational records`);
  }
  if (values.length !== 4 || values.some((value) => value.n <= 0)) throw new Error(`${topicSlug}#${index + 1}: options must be positive exact quantities (${values.map(key).join(', ')})`);
  if (new Set(values.map(key)).size !== 4) throw new Error(`${topicSlug}#${index + 1}: duplicate option values before formatting (${values.map(key).join(', ')})`);
  const options = values.map((value) => format(value, unit));
  if (new Set(options).size !== 4) throw new Error(`${topicSlug}#${index + 1}: duplicate options after formatting`);
  // Deterministic topic-specific shuffle, so a review batch remains stable.
  let state = 2166136261;
  for (const char of `${topicSlug}:${index}:S15-review`) state = Math.imul(state ^ char.charCodeAt(0), 16777619);
  const random = () => {
    state = (Math.imul(state ^ (state >>> 15), 1 | state) + 0x6d2b79f5) | 0;
    return (state >>> 0) / 4294967296;
  };
  for (let at = options.length - 1; at > 0; at--) {
    const swap = Math.floor(random() * (at + 1));
    [options[at], options[swap]] = [options[swap], options[at]];
  }
  const correctAnswer = ['A', 'B', 'C', 'D'][options.indexOf(format(answer, unit))];
  const finalExplanation = `${explanation} Therefore, the answer is ${format(answer, unit)}.`;
  return {
    subjectSlug: 'quantitative-aptitude', topicSlug, questionText,
    optionA: options[0], optionB: options[1], optionC: options[2], optionD: options[3],
    correctAnswer, explanation: finalExplanation, difficulty: difficulty(index), templateType,
    questionType: 'PRACTICE', source: 'GEN-2026-12', sourceNote: '', reviewedOn: null,
    auditData: { ...auditData, unit },
  };
}
