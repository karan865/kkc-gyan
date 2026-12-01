import { nfmt, record } from './common.mjs';

export function generate(index) {
  const principal = 1000 + index * 250;
  const rate = [5, 10, 20, 25][index % 4];
  const amount = principal * (1 + rate / 100) ** 2;
  const simpleAmount = principal * (1 + (2 * rate) / 100);
  return record({
    topicSlug: 'compound_interest', index,
    questionText: `What is the amount after 2 years on ₹${principal} at ${rate}% per year, compounded annually?`,
    answer: nfmt(amount),
    distractors: [nfmt(simpleAmount), nfmt(amount - principal), nfmt(amount + principal * rate / 100)],
    explanation: `For annual compounding, amount = principal × (1 + rate ÷ 100)². Here it is ${principal} × (1 + ${rate} ÷ 100)² = ${nfmt(amount)}. Therefore the amount after two years is ₹${nfmt(amount)}.`,
  });
}
