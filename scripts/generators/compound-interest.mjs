import { R, record, difficulty } from './common.mjs';

export function generate(index) {
  const type = index % 6;
  const sample = Math.floor(index / 6);
  const hard = difficulty(index) === 'Hard';
  const base = { topicSlug: 'compound_interest', index };

  if (type === 0) {
    const principal = 10000 + 10000 * sample;
    const rate = 10;
    const years = 2;
    const amount = principal * 121 / 100;
    return record({ ...base, templateType: 'annual_compound_amount', unit: '₹',
      questionText: hard
        ? `₹${principal} is compounded annually at 10% for 2 years. Find the compound interest, then add it to the principal to state the amount.`
        : `Find the amount on ₹${principal} compounded annually at 10% for 2 years.`,
      answer: R(amount), distractors: [R(principal * 120 / 100), R(principal * 110 / 100), R(amount + principal / 10)],
      explanation: `For annual compounding, A = P(1 + r/100)^t = ${principal} × 1.1² = ₹${amount}. The compound interest is ₹${amount - principal}.${hard ? ` Adding it to principal confirms the amount ₹${amount}.` : ''}`,
      auditData: { type: 'annual_compound_amount', principal, rate, years },
    });
  }

  if (type === 1 || type === 2) {
    const principal = 10000 + 10000 * sample;
    const rate = 10;
    const years = type === 1 ? 2 : 3;
    const ci = principal * (years === 2 ? 21 : 331) / (years === 2 ? 100 : 1000);
    const si = principal * rate * years / 100;
    const answer = ci - si;
    const label = years === 2 ? 'two_year_ci_si_difference' : 'three_year_ci_si_difference';
    return record({ ...base, templateType: label, unit: '₹',
      questionText: years === 2
        ? `For ₹${principal} at 10% per year for 2 years, calculate compound interest and simple interest, then state CI − SI.`
        : `A ₹${principal} deposit earns 10% annually for 3 years. How much extra interest comes from compounding compared with simple interest?`,
      answer: R(answer), distractors: [R(si), R(ci), R(answer * 2)],
      explanation: `Annual CI is ₹${ci}; SI = PRT/100 = ₹${si}. Their difference is ₹${ci} − ₹${si} = ₹${answer}. ${years === 3 ? 'The extra third-year compounding is included in CI.' : 'For two years, the difference comes from interest on the first year’s interest.'}`,
      auditData: { type: 'ci_si_difference', principal, rate, years },
    });
  }

  if (type === 3) {
    const principal = 10000 + 10000 * sample;
    const ratePerHalfYear = 10;
    const periods = hard ? 4 : 2;
    const amount = principal * (periods === 2 ? 121 : 14641) / (periods === 2 ? 100 : 10000);
    return record({ ...base, templateType: 'half_yearly_compounding', unit: '₹',
      questionText: hard
        ? `₹${principal} is compounded half-yearly at a nominal annual rate of 20% for 2 years. Find the amount.`
        : `₹${principal} is compounded half-yearly at a nominal annual rate of 20% for 1 year. Find the amount.`,
      answer: R(amount), distractors: [R(principal * (periods === 2 ? 120 : 140) / 100), R(principal * (periods === 2 ? 110 : 121) / 100), R(amount + principal / 10)],
      explanation: `The rate per half-year is 10%, and there are ${periods} compounding periods. The amount is ₹${principal} × 1.1^${periods} = ₹${amount}.`,
      auditData: { type: 'half_yearly_compounding', principal, ratePerHalfYear, periods },
    });
  }

  if (type === 4) {
    const principal = 1000 + 1000 * sample;
    const amount = principal * 121 / 100;
    const answer = hard ? principal * 1331 / 1000 : principal;
    return record({ ...base, templateType: 'principal_from_compound_amount', unit: '₹',
      questionText: hard
        ? `An amount of ₹${amount} is obtained after 2 years at 10% compounded annually. Recover the principal, then find the amount after one more year at the same rate.`
        : `An amount of ₹${amount} is obtained after 2 years at 10% compounded annually. Find the original principal.`,
      answer: R(answer), distractors: hard ? [R(principal), R(amount), R(principal * 1431 / 1000)] : [R(amount), R(amount - principal / 10), R(principal + principal / 10)],
      explanation: `The two-year growth factor is 1.1² = 1.21. Divide ₹${amount} by 1.21 to recover principal ₹${principal}.${hard ? ` Compound for one more year: ₹${principal} × 1.1³ = ₹${answer}.` : ''}`,
      auditData: { type: 'principal_from_compound_amount', amount, rate: 10, years: 2, hard },
    });
  }

  const principal = 5000 + 1000 * sample;
  const rate = 10 + 10 * (sample % 2);
  const amount = principal * (100 + rate) / 100;
  const answer = hard ? principal * (100 + rate) ** 2 / 10000 : rate;
  return record({ ...base, templateType: 'rate_from_one_year_amount', unit: hard ? '₹' : '%',
    questionText: hard
      ? `₹${principal} becomes ₹${amount} after one year with annual compounding. Find the rate, then calculate the amount after 2 years in total.`
      : `₹${principal} becomes ₹${amount} after one year with annual compounding. Find the annual rate.`,
    answer: R(answer), distractors: hard ? [R(amount), R(principal * (100 + 2 * rate) / 100), R(principal * (100 + 3 * rate) / 100)] : [R(rate + 5), R(rate * 2), R(rate + 15)],
    explanation: `In one year, compound interest is ₹${amount} − ₹${principal} = ₹${amount - principal}. Divide by principal and multiply by 100: the rate is ${rate}%. ${hard ? `Apply the rate for a second year: ₹${principal} × (1 + ${rate}/100)² = ₹${answer}.` : ''}`,
    auditData: { type: 'rate_from_one_year_amount', principal, amount, hard },
  });
}
