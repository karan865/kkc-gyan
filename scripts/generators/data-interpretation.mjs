import { R, record, difficulty } from './common.mjs';

export function generate(index) {
  const type = index % 5;
  const sample = Math.floor(index / 5);
  const hard = difficulty(index) === 'Hard';
  const base = { topicSlug: 'data_interpretation', index };

  if (type === 0) {
    const y1 = [80, 120, 160].map((value) => value + 20 * sample);
    const y2 = y1.map((value) => value * 5 / 4);
    const total1 = y1.reduce((sum, value) => sum + value, 0);
    const total2 = y2.reduce((sum, value) => sum + value, 0);
    return record({ ...base, templateType: 'table_total_and_growth', unit: hard ? '%' : 'candidates',
      questionText: hard
        ? `A table lists candidates at three centres. 2025: A ${y1[0]}, B ${y1[1]}, C ${y1[2]}. 2026: A ${y2[0]}, B ${y2[1]}, C ${y2[2]}. By what percent did the combined count grow?`
        : `A table lists candidates at three centres. 2025: A ${y1[0]}, B ${y1[1]}, C ${y1[2]}. 2026: A ${y2[0]}, B ${y2[1]}, C ${y2[2]}. Find the combined 2026 count.`,
      answer: R(hard ? 25 : total2),
      distractors: hard ? [R(20), R(30), R(125)] : [R(total1), R(total2 - total1), R(y2[0] + y2[1])],
      explanation: `The 2025 total is ${total1}; the 2026 total is ${total2}. ${hard ? `Increase = ${total2} − ${total1} = ${total2 - total1}. Divide by the 2025 total and multiply by 100: ${total2 - total1}/${total1} × 100 = 25%.` : `Add the three 2026 entries: ${y2.join(' + ')} = ${total2} candidates.`}`,
      auditData: { type: 'table_total_and_growth', y1, hard },
    });
  }

  if (type === 1) {
    const bars = [40, 60, 80, 100].map((value) => value + 10 * sample);
    const answer = hard ? R(bars[1] + bars[2] - bars[0]) : R(bars[0] + bars[1] + bars[2] + bars[3], 4);
    return record({ ...base, templateType: 'bar_data_average_and_difference', unit: 'units',
      questionText: hard
        ? `A bar chart gives sales for four shops: A ${bars[0]}, B ${bars[1]}, C ${bars[2]}, D ${bars[3]} units. How much do B and C sell together above A’s sales?`
        : `A bar chart gives sales for four shops: A ${bars[0]}, B ${bars[1]}, C ${bars[2]}, D ${bars[3]} units. Find the average sales per shop.`,
      answer, distractors: hard ? [R(bars[1] + bars[2]), R(bars[1] + bars[2] + bars[0]), R(bars[2] - bars[0])] : [R(bars[1] + bars[2]), R(bars[0] + bars[2]), R(bars[3])],
      explanation: hard
        ? `Add B and C: ${bars[1]} + ${bars[2]} = ${bars[1] + bars[2]}. Subtract A’s ${bars[0]} units to get ${answer.n} units.`
        : `Total sales are ${bars.join(' + ')} = ${bars.reduce((a, b) => a + b, 0)}. Divide by 4 shops to get an average of ${answer.n}/${answer.d} units.`,
      auditData: { type: 'bar_data_average_and_difference', bars, hard },
    });
  }

  if (type === 2) {
    const rows = [
      [120 + 20 * sample, 150 + 20 * sample],
      [180 + 20 * sample, 210 + 20 * sample],
      [240 + 20 * sample, 270 + 20 * sample],
    ];
    const total = rows.reduce((sum, row) => sum + row[1], 0);
    const difference = rows[2][1] - rows[0][1];
    const answer = hard ? R(rows[1][1] * 100, total) : R(difference);
    return record({ ...base, templateType: 'table_difference_and_share', unit: hard ? '%' : 'students',
      questionText: hard
        ? `A school table shows students choosing subjects: Maths ${rows[0][1]}, Science ${rows[1][1]}, English ${rows[2][1]}. What percent of all students chose Science?`
        : `A school table shows students choosing subjects in 2025 and 2026. Maths ${rows[0][0]} → ${rows[0][1]}, Science ${rows[1][0]} → ${rows[1][1]}, English ${rows[2][0]} → ${rows[2][1]}. How many more chose English than Maths in 2026?`,
      answer, distractors: hard ? [R(rows[1][1] * 100, rows[0][1] + rows[2][1]), R(rows[1][1]), R(rows[1][1] * 100, rows[1][1] + rows[2][1])] : [R(rows[0][0] + rows[1][0]), R(rows[2][0] - rows[1][0]), R(total)],
      explanation: hard
        ? `Total students = ${rows[0][1]} + ${rows[1][1]} + ${rows[2][1]} = ${total}. Science’s share is ${rows[1][1]}/${total} × 100 = ${answer.n}/${answer.d}%.`
        : `Use the 2026 column: English has ${rows[2][1]} and Maths has ${rows[0][1]}. Difference = ${rows[2][1]} − ${rows[0][1]} = ${answer.n} students.`,
      auditData: { type: 'table_difference_and_share', rows, hard },
    });
  }

  if (type === 3) {
    const bars = [30, 45, 60].map((value) => value + 15 * sample);
    const answer = hard ? R((bars[2] - bars[0]) * 100, bars[0]) : R(bars[2], bars[0]);
    return record({ ...base, templateType: 'bar_ratio_and_percent_change', unit: hard ? '%' : 'times',
      questionText: hard
        ? `A bar chart shows monthly production: January ${bars[0]}, February ${bars[1]}, March ${bars[2]} units. By what percent did production rise from January to March?`
        : `A bar chart shows monthly production: January ${bars[0]}, February ${bars[1]}, March ${bars[2]} units. How many times January’s production was March’s production?`,
      answer, distractors: hard ? [R((bars[2] - bars[0]) * 100, bars[2]), R(bars[2] * 100, bars[0]), R(50)] : [R(bars[2] - bars[0]), R(bars[2], bars[1]), R(bars[0], bars[2])],
      explanation: hard
        ? `The increase is ${bars[2]} − ${bars[0]} = ${bars[2] - bars[0]}. Divide by January’s ${bars[0]} and multiply by 100: ${answer.n}/${answer.d}%.`
        : `March:January = ${bars[2]}:${bars[0]}. Divide both terms by their greatest common factor to get ${answer.n}:${answer.d}.`,
      auditData: { type: 'bar_ratio_and_percent_change', bars, hard },
    });
  }

  const table = [100 * (sample + 1), 200 * (sample + 1), 300 * (sample + 1)];
  const total = table.reduce((sum, value) => sum + value, 0);
  const answer = hard ? table[1] + table[2] - 2 * table[0] : R(table[0] * 100, total);
  return record({ ...base, templateType: 'table_percentage_and_combined_count', unit: hard ? 'items' : '%',
    questionText: hard
      ? `A table shows books issued by three libraries: North ${table[0]}, Central ${table[1]}, South ${table[2]}. By how many books did Central and South together exceed twice North’s count?`
      : `A table shows books issued by three libraries: North ${table[0]}, Central ${table[1]}, South ${table[2]}. What percent of all listed books came from North?`,
    answer: typeof answer === 'number' ? R(answer) : answer,
    distractors: hard ? [R(table[1] + table[2]), R(total), R(2 * table[0])] : [R(table[0] * 100, table[0] + table[1]), R(table[0] * 100, table[0] + table[2]), R(20)],
    explanation: hard
      ? `Central and South total ${table[1]} + ${table[2]} = ${table[1] + table[2]}. Twice North is ${2 * table[0]}. The difference is ${table[1] + table[2]} − ${2 * table[0]} = ${answer} items.`
      : `All books total ${table[0]} + ${table[1]} + ${table[2]} = ${total}. North’s share is ${table[0]}/${total} × 100 = ${answer.n}/${answer.d}%.`,
    auditData: { type: 'table_percentage_and_combined_count', table, hard },
  });
}
