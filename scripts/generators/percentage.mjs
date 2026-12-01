import { nfmt, record } from './common.mjs';

export function generate(index) {
  const base = 200 + 25 * index;
  const percent = 5 + 5 * (index % 10);
  const answer = base * percent / 100;
  return record({
    topicSlug: 'percentage', index,
    questionText: `What is ${percent}% of ${base}?`, answer: nfmt(answer),
    distractors: [nfmt(base + answer), nfmt(answer / 10), nfmt(answer * 10)],
    explanation: `${percent}% means ${percent}/100. Calculate ${base} × ${percent}/100 = ${nfmt(answer)}. Therefore ${percent}% of ${base} is ${nfmt(answer)}.`,
  });
}
