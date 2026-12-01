import { nfmt, record } from './common.mjs';

export function generate(index) {
  const a = 2 + index % 7;
  const rawB = 4 + (index * 2) % 9;
  const b = rawB === a ? rawB + 1 : rawB;
  const multiplier = 3 + index % 8;
  const total = (a + b) * multiplier;
  const answer = a * multiplier;
  return record({
    topicSlug: 'ratio_proportion', index,
    questionText: `Two amounts are in the ratio ${a}:${b} and their total is ${total}. What is the first amount?`,
    answer: nfmt(answer),
    distractors: [nfmt(b * multiplier), nfmt(total), nfmt((a + b) * multiplier / 2)],
    explanation: `The ratio has ${a} + ${b} = ${a + b} total parts. One part is ${total} ÷ ${a + b} = ${multiplier}. The first amount is ${a} × ${multiplier} = ${answer}.`,
  });
}
