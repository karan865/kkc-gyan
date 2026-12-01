import { R, add, sub, div, mul, record, difficulty } from './common.mjs';

const sum = (values) => values.reduce((total, value) => add(total, value), R(0));
export function generate(index) {
  const type = index % 5;
  const sample = Math.floor(index / 5);
  const hard = difficulty(index) === 'Hard';
  const base = { topicSlug: 'average', index };

  if (type === 0) {
    const values = [R(18 + 2 * sample), R(24 + 2 * sample), R(30 + 2 * sample)];
    const initial = div(sum(values), R(3));
    const added = add(initial, R(12));
    const answer = hard ? div(add(sum(values), added), R(4)) : initial;
    return record({ ...base, templateType: 'direct_mean', unit: 'marks',
      questionText: hard
        ? `Three test scores are ${values.map((v) => v.n).join(', ')}. A fourth test score is 12 marks above their average. What is the average across all four tests?`
        : `A student scores ${values.map((v) => `${v.n} marks`).join(', ')} in three tests. Find the average score.`,
      answer, distractors: [add(initial, R(2)), div(add(sum(values), R(12)), R(3)), added],
      explanation: `Add the three scores to get ${sum(values).n}. Their average is ${initial.n} marks. ${hard ? `The fourth score is ${added.n}; adding it gives ${add(sum(values), added).n}, and dividing by 4 gives ${answer.n} marks.` : `Divide the total by 3: ${sum(values).n} ÷ 3 = ${initial.n} marks.`}`,
      auditData: { type: 'direct_mean', values: values.map((v) => v.n), hard },
    });
  }

  if (type === 1) {
    const oldAverage = R(32 + 2 * sample);
    const count = 4;
    const removed = add(oldAverage, R(8));
    const replacement = sub(oldAverage, R(4));
    const afterReplacement = sub(oldAverage, R(3));
    const added = add(oldAverage, R(10));
    const answer = hard ? div(add(mul(afterReplacement, R(4)), added), R(5)) : afterReplacement;
    return record({ ...base, templateType: 'replacement_average', unit: 'marks',
      questionText: hard
        ? `Four papers have an average of ${oldAverage.n} marks. Replace a ${removed.n}-mark score with ${replacement.n}, then add a fifth paper scored ${added.n}. Find the new average.`
        : `Four papers have an average of ${oldAverage.n} marks. Replace a ${removed.n}-mark score with ${replacement.n}. Find the new average.`,
      answer, distractors: [oldAverage, sub(oldAverage, R(8)), hard ? afterReplacement : add(afterReplacement, R(2))],
      explanation: `The replacement reduces the total by ${removed.n - replacement.n}, so the four-paper average falls by ${R(removed.n - replacement.n, count).n}. ${hard ? `The updated four-paper total is ${mul(afterReplacement, R(4)).n}. Add ${added.n} and divide the five-paper total by 5 to get ${answer.n} marks.` : `The new average is ${answer.n} marks.`}`,
      auditData: { type: 'replacement_average', oldAverage: oldAverage.n, removed: removed.n, replacement: replacement.n, added: added.n, hard },
    });
  }

  if (type === 2) {
    const groupAverage = R(20 + 4 * sample);
    const firstFour = mul(groupAverage, R(4));
    const fifth = add(groupAverage, R(5));
    const firstFiveAverage = add(groupAverage, R(1));
    const sixth = add(firstFiveAverage, R(6));
    const answer = hard ? div(add(mul(firstFiveAverage, R(5)), sixth), R(6)) : firstFiveAverage;
    return record({ ...base, templateType: 'new_member_added', unit: 'marks',
      questionText: hard
        ? `Four students average ${groupAverage.n} marks. A fifth scores 5 above that average. A sixth then scores 6 above the new five-student average. Find the six-student average.`
        : `Four students average ${groupAverage.n} marks. A fifth student scores ${fifth.n} marks. Find the new average.`,
      answer, distractors: [groupAverage, add(firstFiveAverage, R(2)), div(add(firstFour, sixth), R(5))],
      explanation: `The first four scores total ${firstFour.n}. Adding ${fifth.n} gives a five-student average of ${firstFiveAverage.n}. ${hard ? `The sixth score is ${sixth.n}; the six-score total is ${add(mul(firstFiveAverage, R(5)), sixth).n}, so the final average is ${answer.n} marks.` : `The five-student average is ${answer.n} marks.`}`,
      auditData: { type: 'new_member_added', initialAverage: groupAverage.n, fifth: fifth.n, hard },
    });
  }

  if (type === 3) {
    const speed = R(30 + 5 * sample);
    const faster = mul(speed, R(2));
    const answer = hard ? mul(speed, R(8, 5)) : mul(speed, R(4, 3));
    const unit = 'km/h';
    return record({ ...base, templateType: 'average_speed', unit,
      questionText: hard
        ? `A car travels ${mul(speed, R(2)).n} km at ${speed.n} km/h, then ${mul(speed, R(2)).n} km at ${faster.n} km/h, and finally ${mul(speed, R(4)).n} km at ${faster.n} km/h. Find the average speed for the whole trip.`
        : `A car travels equal distances at ${speed.n} km/h and ${faster.n} km/h. Find its average speed.`,
      answer, distractors: [hard ? mul(speed, R(5, 3)) : mul(speed, R(3, 2)), speed, faster],
      explanation: hard
        ? `The total distance is ${mul(speed, R(8)).n} km. The three travel times are 2, 1, and 2 hours, for 5 hours total. Divide total distance by total time: ${mul(speed, R(8)).n} ÷ 5 = ${answer.n}/${answer.d} km/h.`
        : `For equal distances, average speed is 2ab/(a+b), not the arithmetic mean. Thus 2 × ${speed.n} × ${faster.n} ÷ (${speed.n} + ${faster.n}) = ${answer.n}/${answer.d} km/h.`,
      auditData: { type: 'average_speed', speed: speed.n, hard },
    });
  }

  const start = 10 + 5 * sample;
  const values = [0, 1, 2, 3, 4].map((offset) => start + offset);
  const ordinary = R(start + 2);
  const answer = hard ? R(start + 3) : ordinary;
  return record({ ...base, templateType: 'consecutive_numbers', unit: 'integers',
    questionText: hard
      ? `Five consecutive integers start at ${start}. Remove the smallest, then add a new integer ${start + 5}. Find the average of the resulting five integers.`
      : `What is the average of the five consecutive integers from ${start} through ${start + 4}?`,
    answer, distractors: hard ? [R(start + 1), R(start + 2), R(start + 4)] : [R(start + 1), R(start + 3), R(start + 4)],
    explanation: hard
      ? `The original sum is ${values.reduce((total, value) => total + value, 0)}. Removing ${start} leaves ${values.reduce((total, value) => total + value, 0) - start}; adding ${start + 5} gives ${values.reduce((total, value) => total + value, 0) + 5}. Divide by 5 to get ${answer.n}.`
      : `The middle integer is ${start + 2}. The values on either side balance around it, so the mean is ${answer.n}.`,
    auditData: { type: 'consecutive_numbers', start, hard },
  });
}
