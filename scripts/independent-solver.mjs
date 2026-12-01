// Deliberately independent of scripts/generators/common.mjs and all topic generators.
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a || 1);
const f = (n, d = 1) => {
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || d === 0) throw new Error(`Independent solver received invalid fraction ${n}/${d}`);
  if (d < 0) return f(-n, -d);
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
};
const plus = (a, b) => f(a.n * b.d + b.n * a.d, a.d * b.d);
const minus = (a, b) => f(a.n * b.d - b.n * a.d, a.d * b.d);
const times = (a, b) => f(a.n * b.n, a.d * b.d);
const over = (a, b) => f(a.n * b.d, a.d * b.n);

export const same = (a, b) => a.n === b.n && a.d === b.d;

const glyph = new Map([
  ['½', f(1, 2)], ['⅓', f(1, 3)], ['⅔', f(2, 3)], ['¼', f(1, 4)], ['¾', f(3, 4)],
  ['⅕', f(1, 5)], ['⅖', f(2, 5)], ['⅗', f(3, 5)], ['⅘', f(4, 5)],
  ['⅙', f(1, 6)], ['⅚', f(5, 6)], ['⅛', f(1, 8)], ['⅜', f(3, 8)], ['⅝', f(5, 8)], ['⅞', f(7, 8)],
]);
function parseNumber(value) {
  const mixed = value.match(/^(\d+)\s+(.+)$/);
  if (mixed) return plus(f(Number(mixed[1])), parseNumber(mixed[2]));
  if (glyph.has(value)) return glyph.get(value);
  const fraction = value.match(/^(\d+)\/(\d+)$/);
  if (fraction) return f(Number(fraction[1]), Number(fraction[2]));
  if (/^\d+$/.test(value)) return f(Number(value));
  throw new Error(`Cannot parse exact display value: ${value}`);
}
export function parseDisplay(text) {
  let value = String(text).trim();
  if (value.startsWith('₹')) value = value.slice(1);
  if (value.endsWith('%')) value = value.slice(0, -1);
  else {
    for (const unit of ['candidates', 'integers', 'km/h', 'litres', 'students', 'units', 'years', 'hours', 'coins', 'votes', 'marks', 'days', 'times', 'ratio', 'items', 'cups']) {
      const suffix = ` ${unit}`;
      if (value.endsWith(suffix)) { value = value.slice(0, -suffix.length); break; }
    }
  }
  return parseNumber(value.trim());
}

export function recompute(question) {
  const d = question.auditData;
  switch (d.type) {
    case 'direct_mean': {
      const total = d.values.reduce((sum, value) => sum + value, 0);
      if (!d.hard) return f(total, 3);
      const priorMean = f(total, 3);
      const fourth = plus(priorMean, f(12));
      return over(plus(f(total), fourth), f(4));
    }
    case 'replacement_average': {
      const changed = plus(f(d.oldAverage), f(d.replacement - d.removed, 4));
      return d.hard ? over(plus(times(changed, f(4)), f(d.added)), f(5)) : changed;
    }
    case 'new_member_added': {
      const firstFive = f(4 * d.initialAverage + d.fifth, 5);
      return d.hard ? f(5 * firstFive.n + (firstFive.n + 6 * firstFive.d), 6 * firstFive.d) : firstFive;
    }
    case 'average_speed': return d.hard ? f(d.speed * 8, 5) : f(d.speed * 4, 3);
    case 'consecutive_numbers': {
      const oldTotal = 5 * d.start + 10;
      return d.hard ? f(oldTotal - d.start + (d.start + 5), 5) : f(d.start + 2);
    }
    case 'simple_interest_on_principal': {
      const interest = d.principal * d.rate * d.years / 100;
      return f(d.hard ? d.principal + interest : interest);
    }
    case 'principal_from_interest': {
      const principal = f(100 * d.interest, d.rate * d.years);
      return d.hard ? plus(principal, f(2 * d.interest)) : principal;
    }
    case 'rate_from_interest': return d.hard ? f(2 * d.interest) : f(100 * d.interest, d.principal * d.years);
    case 'time_from_interest': return d.hard ? f(d.principal * 125, 100) : f(100 * d.interest, d.principal * d.rate);
    case 'compare_simple_interest_offers': {
      const highInterest = d.principal * 15 * d.years / 100;
      const lowInterest = d.principal * 5 * d.years / 100;
      return f(d.hard ? d.principal + highInterest : highInterest - lowInterest);
    }
    case 'annual_compound_amount': return f(d.principal * 121, 100);
    case 'ci_si_difference': {
      const compoundGain = d.years === 2 ? f(21, 100) : f(331, 1000);
      const simpleGain = f(d.rate * d.years, 100);
      return times(f(d.principal), minus(compoundGain, simpleGain));
    }
    case 'half_yearly_compounding': return times(f(d.principal), f(d.periods === 2 ? 121 : 14641, d.periods === 2 ? 100 : 10000));
    case 'principal_from_compound_amount': {
      const principal = f(d.amount * 100, 121);
      return d.hard ? times(principal, f(1331, 1000)) : principal;
    }
    case 'rate_from_one_year_amount': {
      const rate = f((d.amount - d.principal) * 100, d.principal);
      return d.hard ? times(f(d.principal), times(plus(f(1), over(rate, f(100))), plus(f(1), over(rate, f(100))))) : rate;
    }
    case 'workers_together': return d.hard ? f(5 * d.a, 6) : f(2 * d.a, 3);
    case 'worker_leaves_midway': return f(d.hard ? d.a - 2 : d.a - 1);
    case 'efficiency_ratio': return d.hard ? f(d.aDays - 3) : f(2 * d.aDays, 5);
    case 'wages_by_work_contribution': {
      const sharedWage = f(d.wage * d.aWork, d.aWork + d.bWork);
      return d.hard ? plus(sharedWage, f(d.bonus)) : sharedWage;
    }
    case 'pipes_and_cisterns': return d.hard ? f(3 * d.a, 4) : f(2 * d.a, 3);
    case 'work_days_hours': return f(d.totalWork, d.hard ? 60 : 48);
    case 'percentage_of_amount': return d.hard ? f(d.amount * 85 * 10, 10000) : f(d.amount * d.percent, 100);
    case 'successive_price_changes': return f(d.price * 108, 100);
    case 'expenditure_consumption_adjustment': return f(d.hard ? 12 : 20);
    case 'marks_and_votes': return d.hard ? f(d.margin * 25, 4) : f(d.margin * 5);
    case 'percentage_of_percentage': return f(d.whole * d.firstPercent * d.secondPercent, 10000);
    case 'divide_in_a_ratio': {
      const share = f(d.total * d.a, d.a + d.b);
      return d.hard ? times(share, f(4, 5)) : share;
    }
    case 'mixing_solutions': {
      const soluteHundredths = 20 * d.lowLitres + 60 * d.highLitres;
      return d.hard ? minus(f(soluteHundredths, 30), f(d.lowLitres + d.highLitres)) : f(soluteHundredths, d.lowLitres + d.highLitres);
    }
    case 'partnership_profit_share': {
      const a = d.aCapital * d.aMonths;
      const b = d.bCapital * d.bMonths;
      const c = d.cCapital * d.cMonths;
      return f(d.profit * a, a + b + c);
    }
    case 'ages_in_a_ratio': {
      const older = d.younger / d.youngerRatio * d.olderRatio;
      return f(d.hard ? d.younger + older + 10 : older);
    }
    case 'coin_count_ratio': return f(d.twoRupeeRatio * d.multiplier + (d.hard ? d.multiplier : 0));
    case 'recipe_proportion': return d.hard ? f(3 * d.flour, 2) : f(d.flour * d.multiplier);
    case 'table_total_and_growth': {
      const previous = d.y1.reduce((sum, value) => sum + value, 0);
      return d.hard ? f(25) : f(previous * 5, 4);
    }
    case 'bar_data_average_and_difference': return d.hard ? f(d.bars[1] + d.bars[2] - d.bars[0]) : f(d.bars.reduce((sum, value) => sum + value, 0), 4);
    case 'table_difference_and_share': {
      const total = d.rows.reduce((sum, row) => sum + row[1], 0);
      return d.hard ? f(d.rows[1][1] * 100, total) : f(d.rows[2][1] - d.rows[0][1]);
    }
    case 'bar_ratio_and_percent_change': return d.hard ? f((d.bars[2] - d.bars[0]) * 100, d.bars[0]) : f(d.bars[2], d.bars[0]);
    case 'table_percentage_and_combined_count': {
      const total = d.table.reduce((sum, value) => sum + value, 0);
      return d.hard ? f(d.table[1] + d.table[2] - 2 * d.table[0]) : f(d.table[0] * 100, total);
    }
    default: throw new Error(`No independent formula for ${d.type}`);
  }
}

const fractionGlyphs = new Map([
  ['1/2', '½'], ['1/3', '⅓'], ['2/3', '⅔'], ['1/4', '¼'], ['3/4', '¾'], ['1/5', '⅕'],
  ['2/5', '⅖'], ['3/5', '⅗'], ['4/5', '⅘'], ['1/6', '⅙'], ['5/6', '⅚'], ['1/8', '⅛'],
  ['3/8', '⅜'], ['5/8', '⅝'], ['7/8', '⅞'],
]);
function fractionText(value) {
  const whole = Math.floor(Math.abs(value.n) / value.d);
  const remainder = Math.abs(value.n) % value.d;
  const fraction = remainder ? fractionGlyphs.get(`${remainder}/${value.d}`) ?? `${remainder}/${value.d}` : '';
  return `${value.n < 0 ? '−' : ''}${whole ? `${whole}${fraction ? ` ${fraction}` : ''}` : fraction || '0'}`;
}
export function displayAnswer(value, unit = '') {
  const body = fractionText(value);
  if (unit === '₹') return `₹${body}`;
  if (unit === '%') return `${body}%`;
  return `${body}${unit ? ` ${unit}` : ''}`;
}

function seededIndices(topic, length, count = 10) {
  let state = 2166136261;
  for (const character of topic) state = Math.imul(state ^ character.charCodeAt(0), 16777619);
  const indices = new Set();
  while (indices.size < Math.min(count, length)) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    indices.add(state % length);
  }
  return [...indices].sort((a, b) => a - b);
}

export function auditBatch(topic, questions, count = 10) {
  const selected = seededIndices(topic, questions.length, count);
  const rows = selected.map((index) => {
    const question = questions[index];
    let computed;
    try { computed = recompute(question); }
    catch (error) { throw new Error(`${topic}#${index + 1} TYPE ${question.templateType}: ${error.message}`); }
    const correctOption = question[`option${question.correctAnswer}`];
    const displayed = parseDisplay(correctOption);
    if (!same(computed, displayed)) {
      throw new Error(`${topic}#${index + 1}: independent solver gives ${displayAnswer(computed, question.auditData.unit)}, but answer key ${question.correctAnswer} is ${correctOption}`);
    }
    return { number: index + 1, type: question.templateType, difficulty: question.difficulty, answer: displayAnswer(computed, question.auditData.unit), correctAnswer: question.correctAnswer };
  });
  return rows;
}
