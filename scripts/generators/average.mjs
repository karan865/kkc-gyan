import { nfmt, record } from './common.mjs';

export function generate(index) {
  const start = index + 3;
  const values = [start * 2, start * 3, start * 4];
  const answer = values.reduce((sum, n) => sum + n, 0) / values.length;
  return record({
    topicSlug: 'average', index,
    questionText: `Find the average of ${values.join(', ')}.`, answer: nfmt(answer),
    distractors: [nfmt(answer + start), nfmt(answer - 2), nfmt(values.reduce((a, b) => a + b, 0) / 2)],
    explanation: `Add the three values: ${values.join(' + ')} = ${values.reduce((a, b) => a + b, 0)}. Divide their sum by 3, the number of values. The average is ${nfmt(answer)}.`,
  });
}
