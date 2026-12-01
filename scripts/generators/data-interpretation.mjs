import { nfmt, record } from './common.mjs';

export function generate(index) {
  const offset = index * 7;
  const values2024 = [120 + offset, 180 + offset, 240 + offset];
  const increases = [20 + index, 30 + index, 40 + index];
  const values2025 = values2024.map((value, i) => value + increases[i]);
  const total24 = values2024.reduce((a, b) => a + b, 0);
  const answer = values2025.reduce((a, b) => a + b, 0);
  return record({
    topicSlug: 'data_interpretation', index,
    questionText: `A table shows registered candidates at three centres. In 2024 the counts were Centre A ${values2024[0]}, Centre B ${values2024[1]}, Centre C ${values2024[2]}. In 2025 the counts increased by ${increases[0]}, ${increases[1]}, and ${increases[2]} respectively. What was the combined 2025 count?`,
    answer: nfmt(answer),
    distractors: [nfmt(total24), nfmt(answer - total24), nfmt(values2025[0])],
    explanation: `First update each centre: ${values2024[0]} + ${increases[0]} = ${values2025[0]}, ${values2024[1]} + ${increases[1]} = ${values2025[1]}, and ${values2024[2]} + ${increases[2]} = ${values2025[2]}. Add the 2025 counts: ${values2025.join(' + ')} = ${answer}.`,
  });
}
