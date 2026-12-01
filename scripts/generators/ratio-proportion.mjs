import { R, sub, record, difficulty } from './common.mjs';

const mixRatios = [[1, 1], [2, 1], [1, 2], [3, 2], [2, 3], [3, 1], [1, 3], [4, 1]];
export function generate(index) {
  const type = index % 6;
  const sample = Math.floor(index / 6);
  const hard = difficulty(index) === 'Hard';
  const base = { topicSlug: 'ratio_proportion', index };

  if (type === 0) {
    const a = 2 + sample;
    const b = 3 + 2 * sample;
    const part = 100;
    const total = (a + b) * part;
    const answer = hard ? a * part * 4 / 5 : a * part;
    return record({ ...base, templateType: 'divide_in_a_ratio', unit: '₹',
      questionText: hard
        ? `₹${total} is divided between two people in the ratio ${a}:${b}. The first person saves 80% of their share. How much do they save?`
        : `₹${total} is divided between two people in the ratio ${a}:${b}. How much does the first person receive?`,
      answer: R(answer), distractors: hard ? [R(a * part), R(b * part), R(total)] : [R(b * part), R(total), R(part)],
      explanation: `There are ${a} + ${b} = ${a + b} parts. One part is ₹${total} ÷ ${a + b} = ₹${part}. The first share is ${a} × ₹${part} = ₹${a * part}.${hard ? ` Saving 80% means ${a * part} × 4/5 = ₹${answer}.` : ''}`,
      auditData: { type: 'divide_in_a_ratio', a, b, total, hard },
    });
  }

  if (type === 1) {
    const [lowLitres, highLitres] = mixRatios[sample];
    const lowPercent = 20;
    const highPercent = 60;
    const solute = lowLitres * lowPercent + highLitres * highPercent;
    const volume = lowLitres + highLitres;
    const concentration = R(solute, volume);
    const finalLitres = hard ? R(solute, 30) : R(volume);
    const addedWater = hard ? sub(finalLitres, R(volume)) : R(0);
    return record({ ...base, templateType: 'mixing_solutions', unit: hard ? 'litres' : '%',
      questionText: hard
        ? `Mix ${lowLitres} L of a 20% solution with ${highLitres} L of a 60% solution. How many litres of water must be added to make the mixture 30% solution?`
        : `Mix ${lowLitres} L of a 20% solution with ${highLitres} L of a 60% solution. What is the concentration of the mixture?`,
      answer: hard ? addedWater : concentration,
      distractors: hard ? [R(volume), R(solute, 20), R(volume * 2)] : [R(lowPercent), R(highPercent), R(80)],
      explanation: hard
        ? `The solute amount is ${solute}/100 L. At 30%, the required final volume is ${solute}/30 L. Subtract the current ${volume} L: add ${addedWater.n}/${addedWater.d} L of water.`
        : `Solute amount = ${lowLitres} × 20 + ${highLitres} × 60 = ${solute} percentage-litres. Divide by ${volume} total litres to get ${concentration.n}/${concentration.d}%.`,
      auditData: { type: 'mixing_solutions', lowLitres, highLitres, hard },
    });
  }

  if (type === 2) {
    const aCapital = 6000 + 1500 * sample;
    const bCapital = 4000 + 1000 * sample;
    const aMonths = 12;
    const bMonths = 9;
    const cCapital = aCapital / 2;
    const cMonths = hard ? 6 : 0;
    const aProduct = aCapital * aMonths;
    const bProduct = bCapital * bMonths;
    const cProduct = cCapital * cMonths;
    const profit = 21000 * (sample + 2);
    const denominator = aProduct + bProduct + cProduct;
    const answer = R(profit * aProduct, denominator);
    return record({ ...base, templateType: 'partnership_profit_share', unit: '₹',
      questionText: hard
        ? `A invests ₹${aCapital} for 12 months, B invests ₹${bCapital} for 9 months, and C invests ₹${cCapital} for 6 months. If profit is ₹${profit}, find A’s share.`
        : `A invests ₹${aCapital} for 12 months and B invests ₹${bCapital} for 9 months. If their profit is ₹${profit}, find A’s share.`,
      answer, distractors: hard
        ? [R(profit / 2), R(profit * 2, 3), R(profit * 3, 7)]
        : [R(profit / 2), R(profit * 3, 5), R(profit / 3)],
      explanation: `Profit is divided by capital × time. A’s weight is ₹${aCapital} × 12 = ${aProduct}; B’s is ₹${bCapital} × 9 = ${bProduct}.${hard ? ` C’s weight is ₹${cCapital} × 6 = ${cProduct}.` : ''} A’s share is ₹${profit} × ${aProduct}/(${aProduct} + ${bProduct}${hard ? ` + ${cProduct}` : ''}) = ₹${answer.n}/${answer.d}.`,
      auditData: { type: 'partnership_profit_share', aCapital, bCapital, cCapital, aMonths, bMonths, cMonths, profit },
    });
  }

  if (type === 3) {
    const youngerRatio = 2 + sample % 4;
    const olderRatio = youngerRatio + 2;
    const unit = 5 + sample;
    const younger = youngerRatio * unit;
    const older = olderRatio * unit;
    const years = hard ? 5 : 0;
    const answer = hard ? younger + older + 2 * years : older;
    return record({ ...base, templateType: 'ages_in_a_ratio', unit: 'years',
      questionText: hard
        ? `Two siblings’ present ages are in the ratio ${youngerRatio}:${olderRatio}. The younger is ${younger} years old. Find their combined age 5 years from now.`
        : `Two siblings’ present ages are in the ratio ${youngerRatio}:${olderRatio}. The younger is ${younger} years old. Find the older sibling’s age.`,
      answer: R(answer), distractors: [R(younger), R(older + 5), R(younger + older)],
      explanation: `One ratio part is ${younger} ÷ ${youngerRatio} = ${unit} years. The older sibling is ${olderRatio} × ${unit} = ${older} years old.${hard ? ` In 5 years their combined age rises by 10 years, to ${answer}.` : ''}`,
      auditData: { type: 'ages_in_a_ratio', youngerRatio, olderRatio, younger, hard },
    });
  }

  if (type === 4) {
    const oneRupeeRatio = 2 + sample;
    const twoRupeeRatio = 3 + sample;
    const multiplier = 5 + sample;
    const totalValue = (oneRupeeRatio + 2 * twoRupeeRatio) * multiplier;
    const twoRupeeCoins = twoRupeeRatio * multiplier;
    const answer = hard ? twoRupeeCoins + multiplier : twoRupeeCoins;
    return record({ ...base, templateType: 'coin_count_ratio', unit: 'coins',
      questionText: hard
        ? `A box has ₹1 and ₹2 coins in the ratio ${oneRupeeRatio}:${twoRupeeRatio}. Their total value is ₹${totalValue}. If ${multiplier} more ₹2 coins are added, how many ₹2 coins are in the box?`
        : `A box has ₹1 and ₹2 coins in the ratio ${oneRupeeRatio}:${twoRupeeRatio}. Their total value is ₹${totalValue}. How many ₹2 coins are there?`,
      answer: R(answer), distractors: [R(oneRupeeRatio * multiplier), R(totalValue), R(twoRupeeCoins + 2 * multiplier)],
      explanation: `One complete ratio group is worth ₹${oneRupeeRatio} + ₹${2 * twoRupeeRatio} = ₹${oneRupeeRatio + 2 * twoRupeeRatio}. The total value gives ${multiplier} groups, so there are ${twoRupeeCoins} ₹2 coins.${hard ? ` Add ${multiplier} more to get ${answer} coins.` : ''}`,
      auditData: { type: 'coin_count_ratio', oneRupeeRatio, twoRupeeRatio, multiplier, hard },
    });
  }

  const flour = 4 + sample;
  const multiplier = difficulty(index) === 'Easy' ? 2 : 3;
  const answer = hard ? R(3 * flour, 2) : R(multiplier * flour);
  return record({ ...base, templateType: 'recipe_proportion', unit: 'cups',
    questionText: hard
      ? `A recipe uses ${flour} cups of flour for 10 cakes. Double the recipe for 20 cakes, then use three-quarters of that batch. How many cups of flour are used?`
      : `A recipe uses ${flour} cups of flour for 10 cakes. How many cups are needed for ${10 * multiplier} cakes?`,
    answer, distractors: hard ? [R(2 * flour), R(3 * flour, 4), R(5 * flour, 4)] : [R(flour), R(4 * flour), R((multiplier === 2 ? 3 : 2) * flour)],
    explanation: hard
      ? `Doubling uses ${2 * flour} cups. Three-quarters of that is ${2 * flour} × 3/4 = ${answer.n}/${answer.d} cups.`
      : `The recipe scales in direct proportion. ${10 * multiplier} cakes is ${multiplier} times 10, so flour needed = ${flour} × ${multiplier} = ${answer.n} cups.`,
    auditData: { type: 'recipe_proportion', flour, multiplier, hard },
  });
}
