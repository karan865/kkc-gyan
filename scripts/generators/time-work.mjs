import { nfmt, record } from './common.mjs';

export function generate(index) {
  const a = 4 + index % 7;
  const rawB = 8 + index;
  const b = rawB === a ? rawB + 1 : rawB;
  const days = a * b / (a + b);
  const rounded = Number(days.toFixed(2));
  const choices = [Number((a + b) / 2).toFixed(2), Number(Math.min(a, b)).toFixed(2), Number((a * b / (a - b)).toFixed(2))];
  return record({
    topicSlug: 'time_work', index,
    questionText: `Worker A can finish a job in ${a} days and Worker B in ${b} days. How many days will they take working together?`,
    answer: nfmt(rounded), distractors: choices,
    explanation: `A's one-day work is 1/${a} and B's is 1/${b}. Together their daily rate is 1/${a} + 1/${b} = ${(a + b)}/${a * b}. The time is the reciprocal, ${a * b}/${a + b} = ${nfmt(rounded)} days.`,
  });
}
