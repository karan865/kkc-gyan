export function difficulty(index) {
  return index < 16 ? 'Easy' : index < 32 ? 'Medium' : 'Hard';
}

function hashSeed(seed) {
  let h = 2166136261;
  for (const char of seed) h = Math.imul(h ^ char.charCodeAt(0), 16777619);
  return h >>> 0;
}

export function randomFor(seed) {
  let state = hashSeed(seed);
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function record({ topicSlug, questionText, answer, distractors, explanation, index }) {
  const values = [...new Set([String(answer), ...distractors.map(String)])];
  if (values.length !== 4) throw new Error(`${topicSlug} ${index}: options are not distinct: ${values.join(', ')}`);
  const rand = randomFor(`S15-2026-12:${topicSlug}:${index}`);
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return {
    subjectSlug: 'quantitative-aptitude', topicSlug, questionText,
    optionA: values[0], optionB: values[1], optionC: values[2], optionD: values[3],
    correctAnswer: ['A', 'B', 'C', 'D'][values.indexOf(String(answer))],
    explanation, difficulty: difficulty(index), questionType: 'PRACTICE',
    source: 'GEN-2026-12', sourceNote: '', reviewedOn: null,
  };
}

export const nfmt = (value) => Number.isInteger(value) ? String(value) : String(Number(value.toFixed(2)));
