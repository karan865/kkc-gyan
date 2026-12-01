import { R, record, difficulty } from './common.mjs';

export function generate(index) {
  const type = index % 5;
  const sample = Math.floor(index / 5);
  const hard = difficulty(index) === 'Hard';
  const base = { topicSlug: 'simple_interest', index };

  if (type === 0) {
    const principal = 2000 + 1000 * sample;
    const rate = 5;
    const years = hard ? 3 : 2;
    const interest = principal * rate * years / 100;
    const answer = hard ? principal + interest : interest;
    return record({ ...base, templateType: 'simple_interest_on_principal', unit: '₹',
      questionText: hard
        ? `A sum of ₹${principal} earns simple interest at 5% per year. What amount will it become after 3 years?`
        : `Find the simple interest on ₹${principal} at 5% per year for 2 years.`,
      answer: R(answer), distractors: [R(principal * rate / 100), R(principal + principal * rate * 2 / 100), R(principal + principal * rate * years * years / 100)],
      explanation: `Use SI = PRT/100. For ₹${principal}, 5% per year and ${years} years, SI is ₹${interest}.${hard ? ` Add the principal to the interest: ₹${principal} + ₹${interest} = ₹${answer}.` : ` The requested interest is ₹${answer}.`}`,
      auditData: { type: 'simple_interest_on_principal', principal, rate, years, hard },
    });
  }

  if (type === 1) {
    const interest = 600 + 300 * sample;
    const rate = 10;
    const years = 2;
    const principal = interest * 100 / (rate * years);
    const answer = hard ? principal + 2 * interest : principal;
    return record({ ...base, templateType: 'principal_from_interest', unit: '₹',
      questionText: hard
        ? `A sum earns ₹${interest} simple interest at 10% per year in 2 years. Find the principal, then find its amount after 4 years in total.`
        : `A sum earns ₹${interest} simple interest at 10% per year in 2 years. Find the principal.`,
      answer: R(answer), distractors: hard ? [R(principal), R(principal + interest), R(principal + 3 * interest)] : [R(interest * 3), R(interest * 10), R(principal + interest * 2)],
      explanation: `First rearrange SI = PRT/100: P = 100 × ${interest}/(10 × 2) = ₹${principal}.${hard ? ` Four-year simple interest is twice the two-year interest, ₹${2 * interest}. Add it to principal: ₹${principal} + ₹${2 * interest} = ₹${answer}.` : ''}`,
      auditData: { type: 'principal_from_interest', interest, rate, years, hard },
    });
  }

  if (type === 2) {
    const principal = 2000 * (sample + 1);
    const years = 2;
    const rate = 5 + 5 * (sample % 3);
    const interest = principal * rate * years / 100;
    return record({ ...base, templateType: 'rate_from_interest', unit: hard ? '₹' : '%',
      questionText: hard
        ? `₹${principal} earns ₹${interest} simple interest in 2 years. Find the rate, then calculate the 2-year simple interest on twice the principal at that rate.`
        : `₹${principal} earns ₹${interest} simple interest in 2 years. Find the annual rate.`,
      answer: R(hard ? 2 * interest : rate), distractors: hard ? [R(interest), R(3 * interest), R(4 * interest)] : [R(rate + 5), R(rate + 10), R(rate + 15)],
      explanation: `From SI = PRT/100, R = 100 × SI/(P × T) = 100 × ${interest}/(${principal} × 2) = ${rate}%. ${hard ? `For twice the principal at the same rate and time, interest doubles: 2 × ₹${interest} = ₹${2 * interest}.` : ''}`,
      auditData: { type: 'rate_from_interest', principal, interest, years, hard },
    });
  }

  if (type === 3) {
    const principal = 3000 + 1000 * sample;
    const rate = 5;
    const years = 3;
    const interest = principal * rate * years / 100;
    const answer = hard ? principal + principal * rate * 5 / 100 : years;
    return record({ ...base, templateType: 'time_from_interest', unit: hard ? '₹' : 'years',
      questionText: hard
        ? `At 5% simple interest per year, ₹${principal} earns ₹${interest} in 3 years. Find the amount after 2 more years at the same rate.`
        : `At 5% simple interest per year, how long will ₹${principal} take to earn ₹${interest}?`,
      answer: R(answer), distractors: hard ? [R(principal + interest), R(principal + principal * rate * 4 / 100), R(principal + principal * rate * 6 / 100)] : [R(years + 1), R(years * 2), R(years - 1)],
      explanation: `Annual interest is ₹${principal} × 5/100 = ₹${principal * rate / 100}. The given ₹${interest} interest confirms 3 years. ${hard ? `After 2 more years, total time is 5 years; amount = ₹${principal} + ₹${principal * rate * 5 / 100} = ₹${answer}.` : `Divide ₹${interest} by the annual interest ₹${principal * rate / 100}: the time is ${years} years.`}`,
      auditData: { type: 'time_from_interest', principal, rate, interest, hard },
    });
  }

  const principal = 2000 + 1000 * sample;
  const years = hard ? 3 : 2;
  const lowerRate = 5;
  const higherRate = 15;
  const lowerInterest = principal * lowerRate * years / 100;
  const higherInterest = principal * higherRate * years / 100;
  const answer = hard ? principal + higherInterest : higherInterest - lowerInterest;
  return record({ ...base, templateType: 'compare_simple_interest_offers', unit: '₹',
    questionText: hard
        ? `Two banks offer simple interest on ₹${principal}: 5% and 15% per year. If the deposit stays for 3 years in the higher-rate bank, what amount is returned?`
        : `For ₹${principal} over 2 years, compare simple interest at 5% and 15% per year. How much more interest does the 15% offer earn?`,
    answer: R(answer), distractors: [R(higherInterest), R(lowerInterest), R(principal + lowerInterest)],
    explanation: `At 5%, the interest is ₹${lowerInterest}; at 15%, it is ₹${higherInterest}. ${hard ? `Add the higher interest to principal: ₹${principal} + ₹${higherInterest} = ₹${answer}.` : `Subtract the two interest amounts: ₹${higherInterest} − ₹${lowerInterest} = ₹${answer}.`}`,
    auditData: { type: 'compare_simple_interest_offers', principal, years, hard },
  });
}
