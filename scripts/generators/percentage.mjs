import { R, record, difficulty } from './common.mjs';

export function generate(index) {
  const type = index % 5;
  const sample = Math.floor(index / 5);
  const hard = difficulty(index) === 'Hard';
  const base = { topicSlug: 'percentage', index };

  if (type === 0) {
    const amount = 400 + 200 * sample;
    const percent = 10 + 5 * (sample % 3);
    const answer = hard ? amount * 85 * 10 / 10000 : amount * percent / 100;
    return record({ ...base, templateType: 'percentage_of_amount', unit: '₹',
      questionText: hard
        ? `A marked price of ₹${amount} is reduced by 15%. Find 10% of the reduced price.`
        : `Find ${percent}% of ₹${amount}.`,
      answer: R(answer), distractors: [R(hard ? amount * 15 / 100 : amount * percent / 10), R(hard ? amount * 85 / 100 : amount + amount * percent / 100), R(hard ? amount * 10 / 100 : amount * percent / 1000)],
      explanation: hard
        ? `The reduced price is ₹${amount} × 85/100 = ₹${amount * 85 / 100}. Ten percent of that is ₹${answer}.`
        : `${percent}% means ${percent}/100. Calculate ₹${amount} × ${percent}/100 = ₹${answer}.`,
      auditData: { type: 'percentage_of_amount', amount, percent, hard },
    });
  }

  if (type === 1) {
    const price = 500 + 500 * sample;
    const answer = hard ? R(price * 108, 100) : R(price * 108, 100);
    return record({ ...base, templateType: 'successive_price_changes', unit: '₹',
      questionText: hard
        ? `A price of ₹${price} rises by 20%, then the new price falls by 10%. Find the final price.`
        : `A price of ₹${price} rises by 20% and then falls by 10%. What is the final price?`,
      answer, distractors: [R(price * 110, 100), R(price * 112, 100), R(price * 90, 100)],
      explanation: `Apply the changes in order: ₹${price} × 120/100 × 90/100 = ₹${answer.n}. The net change is an 8% increase, not 10%.`,
      auditData: { type: 'successive_price_changes', price },
    });
  }

  if (type === 2) {
    const originalQuantity = 50 + 25 * sample;
    const priceIncrease = 25;
    const expenditureIncrease = hard ? 10 : 0;
    const newQuantity = R(originalQuantity * (100 + expenditureIncrease), 100 + priceIncrease);
    const answer = hard ? R(12) : R(20);
    return record({ ...base, templateType: 'expenditure_consumption_adjustment', unit: '%',
      questionText: hard
        ? `A household buys ${originalQuantity} kg of rice. Price per kg rises by 25%, while total spending is allowed to rise by 10%. By what percent must quantity fall?`
        : `A household buys ${originalQuantity} kg of rice. If the price per kg rises by 25% and total spending stays fixed, by what percent should quantity fall?`,
      answer, distractors: hard ? [R(10), R(15), R(25)] : [R(25), R(16), R(15)],
      explanation: hard
        ? `New quantity = old quantity × 110/125 = ${newQuantity.n}/${newQuantity.d} of the old quantity. The decrease is 1 − 110/125 = 15/125 = 12%.`
        : `To keep spending fixed, quantity must be multiplied by 100/125 = 4/5. The reduction is 1 − 4/5 = 1/5 = 20%.`,
      auditData: { type: 'expenditure_consumption_adjustment', originalQuantity, priceIncrease, expenditureIncrease, hard },
    });
  }

  if (type === 3) {
    const margin = 200 + 200 * sample;
    const validVotes = margin * 5;
    const totalVotes = hard ? validVotes * 5 / 4 : validVotes;
    return record({ ...base, templateType: 'marks_and_votes', unit: 'votes',
      questionText: hard
        ? `In an election, the winner receives 60% of valid votes and the runner-up 40%. Invalid ballots are 20% of all ballots. The winning margin is ${margin} votes. Find the total ballots cast.`
        : `In an election, the winner receives 60% and the runner-up 40% of valid votes. The winning margin is ${margin} votes. Find the number of valid votes.`,
      answer: R(totalVotes), distractors: hard ? [R(margin * 2), R(validVotes), R(totalVotes + margin)] : [R(margin * 2), R(margin * 4), R(margin * 6)],
      explanation: `The margin is 20% of valid votes, so valid votes = ${margin} ÷ 0.20 = ${validVotes}. ${hard ? `Valid votes are 80% of all ballots, so total ballots = ${validVotes} ÷ 0.8 = ${totalVotes}.` : `Therefore there were ${totalVotes} valid votes.`}`,
      auditData: { type: 'marks_and_votes', margin, hard },
    });
  }

  const whole = 500 + 100 * sample;
  const firstPercent = 40;
  const secondPercent = hard ? 25 : 30;
  const answer = whole * firstPercent * secondPercent / 10000;
  return record({ ...base, templateType: 'percentage_of_percentage', unit: '₹',
    questionText: hard
      ? `A shop sets aside 40% of ₹${whole} for supplies. It spends 25% of that supply budget on packaging. How much is spent on packaging?`
      : `Find 30% of 40% of ₹${whole}.`,
    answer: R(answer), distractors: [R(whole * firstPercent / 100), R(whole * secondPercent / 100), R(answer + whole / 10)],
    explanation: `First find 40% of ₹${whole}: ₹${whole * firstPercent / 100}. Then take ${secondPercent}% of that amount: ₹${whole * firstPercent / 100} × ${secondPercent}/100 = ₹${answer}.`,
    auditData: { type: 'percentage_of_percentage', whole, firstPercent, secondPercent },
  });
}
