import { nfmt, record } from './common.mjs';

export function generate(index) {
  const principal = 1000 + index * 100;
  const rate = [5, 8, 10, 12][index % 4];
  const years = 1 + (index % 5);
  const interest = principal * rate * years / 100;
  return record({
    topicSlug: 'simple_interest', index,
    questionText: `What simple interest is earned on ₹${principal} at ${rate}% per year for ${years} year${years === 1 ? '' : 's'}?`,
    answer: nfmt(interest),
    distractors: [nfmt(principal * rate * years), nfmt(principal * years / 100), nfmt(interest + principal)],
    explanation: `Use simple interest = principal × rate × time ÷ 100. Substitute ${principal} × ${rate} × ${years} ÷ 100 = ${nfmt(interest)}. The simple interest earned is ₹${nfmt(interest)}.`,
  });
}
