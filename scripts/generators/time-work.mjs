import { R, add, record, difficulty } from './common.mjs';

export function generate(index) {
  const type = index % 6;
  const sample = Math.floor(index / 6);
  const hard = difficulty(index) === 'Hard';
  const base = { topicSlug: 'time_work', index };

  if (type === 0) {
    const a = 12 + 6 * sample;
    const b = 2 * a;
    const together = R(2 * a, 3);
    const answer = hard ? R(5 * a, 6) : together;
    return record({ ...base, templateType: 'workers_together', unit: 'days',
      questionText: hard
        ? `A can finish a job in ${a} days and B in ${b} days. They work together until half the job is complete; A alone finishes the rest. How many days does the job take?`
        : `A can finish a job in ${a} days and B in ${b} days. How many days do they need when working together?`,
      answer, distractors: [R(a), R(3 * a, 2), R(b)],
      explanation: `Their combined daily rate is 1/${a} + 1/${b} = 3/${2 * a}, so the full-job time together is ${2 * a}/3 days. ${hard ? `Half the job takes ${a}/3 days together, and the remaining half takes ${a}/2 days with A alone. Total = ${a}/3 + ${a}/2 = ${answer.n}/${answer.d} days.` : `The reciprocal of the combined rate gives ${answer.n}/${answer.d} days.`}`,
      auditData: { type: 'workers_together', a, b, hard },
    });
  }

  if (type === 1) {
    const a = 12 + 6 * sample;
    const b = 2 * a;
    const answer = hard ? R(a - 2) : R(a - 1);
    return record({ ...base, templateType: 'worker_leaves_midway', unit: 'days',
      questionText: hard
        ? `A can finish a job in ${a} days and B in ${b} days. They work together for 2 days; B leaves, and A works with C (who works at half A’s rate) for 2 more days. A then finishes alone. Find the total time.`
        : `A can finish a job in ${a} days and B in ${b} days. They work together for 2 days, then B leaves. How many days in total does A and B’s plan take?`,
      answer, distractors: hard ? [R(a), R(a - 1), R(a - 3)] : [R(a), R(a - 2), R(a + 1)],
      explanation: `A and B together complete 3/${a} of the job each day. In the first 2 days they finish 6/${a}. ${hard ? `A and C together complete 3/${2 * a} per day, so two more days complete 6/${2 * a}. A completes the remaining work alone; the total simplifies to ${answer.n} days.` : `A alone completes the remaining 1 − 6/${a} in ${a - 3} days. Including the first 2 days, the total is ${answer.n} days.`}`,
      auditData: { type: 'worker_leaves_midway', a, b, hard },
    });
  }

  if (type === 2) {
    const aDays = 15 + 15 * sample;
    const bDays = 2 * aDays / 3;
    const together = 2 * aDays / 5;
    const answer = hard ? R(aDays - 3) : R(together);
    return record({ ...base, templateType: 'efficiency_ratio', unit: 'days',
      questionText: hard
        ? `A and B’s efficiency ratio is 2:3. A alone takes ${aDays} days. They work together for 2 days, after which A finishes the job alone. Find the total time.`
        : `A and B work at an efficiency ratio of 2:3. If A alone takes ${aDays} days, how many days do they need together?`,
      answer, distractors: [R(5 * aDays, 6), R(bDays), R(aDays)],
      explanation: `If A’s rate is 2 parts, B’s rate is 3 parts. B alone takes ${bDays} days, so together they take ${together} days. ${hard ? `In the first 2 days they complete 10/${aDays} of the job; A alone completes the rest in ${aDays - 5} more days. Total = ${answer.n} days.` : `The combined efficiency is 5 parts, giving ${answer.n} days.`}`,
      auditData: { type: 'efficiency_ratio', aDays, hard },
    });
  }

  if (type === 3) {
    const wage = 300 * (15 + 3 * sample);
    const aWork = 6;
    const bWork = 9 + 3 * sample;
    const aShare = R(wage * aWork, aWork + bWork);
    const bonus = 100 + 50 * sample;
    const answer = hard ? add(aShare, R(bonus)) : aShare;
    return record({ ...base, templateType: 'wages_by_work_contribution', unit: '₹',
      questionText: hard
        ? `A and B share ₹${wage} in proportion to work completed. Their work contributions are 6 and ${bWork} units. A also receives a separate ₹${bonus} completion bonus. How much does A receive in all?`
        : `A and B share ₹${wage} in proportion to work completed. Their contributions are 6 and ${bWork} units. Find A’s wage share.`,
      answer, distractors: [R(wage - aShare.n), R(wage), hard ? aShare : R(wage / 2)],
      explanation: `A’s share of the common wage is ₹${wage} × 6/(6 + ${bWork}) = ₹${aShare.n}. ${hard ? `Add A’s separate completion bonus of ₹${bonus}: total received = ₹${answer.n}.` : `Therefore, A receives ₹${answer.n}.`}`,
      auditData: { type: 'wages_by_work_contribution', wage, aWork, bWork, bonus, hard },
    });
  }

  if (type === 4) {
    const a = 12 + 6 * sample;
    const b = 2 * a;
    const answer = hard ? R(3 * a, 4) : R(2 * a, 3);
    return record({ ...base, templateType: 'pipes_and_cisterns', unit: 'hours',
      questionText: hard
        ? `Pipe A fills a tank in ${a} hours and pipe B in ${b} hours. A leak empties a full tank in ${6 * a} hours. If all three are open, how long does filling take?`
        : `Two inlet pipes fill a tank separately in ${a} hours and ${b} hours. How long will they take together?`,
      answer, distractors: [R(a), R(2 * a), hard ? R(2 * a, 3) : R(a / 2)],
      explanation: `The inlet rates are 1/${a} and 1/${b} tank per hour. ${hard ? `Subtract the leak rate 1/${6 * a}; the net rate is 4/(3 × ${a}). Its reciprocal gives ${answer.n}/${answer.d} hours.` : `Their combined rate is 3/(2 × ${a}), whose reciprocal is ${answer.n}/${answer.d} hours.`}`,
      auditData: { type: 'pipes_and_cisterns', a, b, hard },
    });
  }

  const totalWork = 240 * (sample + 1);
  const answer = hard ? R(4 * (sample + 1)) : R(5 * (sample + 1));
  return record({ ...base, templateType: 'work_days_hours', unit: 'days',
    questionText: hard
      ? `A job requires ${totalWork + 96} worker-hours. Eight workers work 6 hours daily for 2 days, complete 96 worker-hours, and leave. How many more days will 10 workers need if each works 6 hours daily?`
      : `A team completes ${totalWork} worker-hours of work. How many days will 8 workers need if each works 6 hours daily?`,
    answer, distractors: [R(sample + 1), R(6 * (sample + 1)), R(8 * (sample + 1))],
    explanation: hard
      ? `After the first 96 worker-hours, ${totalWork} remain. The new crew completes 10 × 6 = 60 worker-hours per day, so it needs ${totalWork}/60 = ${answer.n} days.`
      : `The team completes 8 × 6 = 48 worker-hours each day. Divide ${totalWork} by 48 to get ${answer.n} days.`,
    auditData: { type: 'work_days_hours', totalWork, hard },
  });
}
