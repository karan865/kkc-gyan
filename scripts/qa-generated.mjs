import fs from 'node:fs';
import path from 'node:path';
import { normaliseText } from './build-data.mjs';

const generatedRoot = path.resolve('data-src/generated');
const bankRoot = path.resolve('public/data/questions');
const errors = [];
const units = ['candidates', 'integers', 'km/h', 'litres', 'students', 'units', 'years', 'hours', 'coins', 'votes', 'marks', 'days', 'times', 'ratio', 'items', 'cups'];
const glyphs = new Map([
  ['½', [1, 2]], ['⅓', [1, 3]], ['⅔', [2, 3]], ['¼', [1, 4]], ['¾', [3, 4]],
  ['⅕', [1, 5]], ['⅖', [2, 5]], ['⅗', [3, 5]], ['⅘', [4, 5]], ['⅙', [1, 6]],
  ['⅚', [5, 6]], ['⅛', [1, 8]], ['⅜', [3, 8]], ['⅝', [5, 8]], ['⅞', [7, 8]],
]);
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a || 1);
function rational(n, d = 1) {
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || d <= 0) throw new Error(`invalid exact value ${n}/${d}`);
  const divisor = gcd(n, d);
  return { n: n / divisor, d: d / divisor };
}
function parseNumber(value) {
  const mixed = value.match(/^(\d+)\s+(.+)$/);
  if (mixed) {
    const fraction = parseNumber(mixed[2]);
    return rational(Number(mixed[1]) * fraction.d + fraction.n, fraction.d);
  }
  if (glyphs.has(value)) {
    const [n, d] = glyphs.get(value);
    return rational(n, d);
  }
  const fraction = value.match(/^(\d+)\/(\d+)$/);
  if (fraction) return rational(Number(fraction[1]), Number(fraction[2]));
  if (/^\d+$/.test(value)) return rational(Number(value));
  throw new Error(`unsupported option number ${value}`);
}
function parseOption(text) {
  let value = String(text).trim();
  let unit = '';
  if (value.startsWith('₹')) {
    unit = '₹';
    value = value.slice(1);
  }
  if (value.endsWith('%')) {
    if (unit) throw new Error('currency and percent suffix used together');
    unit = '%';
    value = value.slice(0, -1);
  } else {
    const suffixUnit = units.find((candidate) => value.endsWith(` ${candidate}`));
    if (suffixUnit) {
      if (unit) throw new Error('currency prefix mixed with a second unit');
      unit = suffixUnit;
      value = value.slice(0, -(suffixUnit.length + 1));
    }
  }
  if (!/^(?:\d+(?:\s+(?:\d+\/\d+|[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]))?|\d+\/\d+|[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞])$/.test(value)) {
    throw new Error(`unsupported or mixed number format: ${text}`);
  }
  return { value: parseNumber(value), unit };
}
function equal(a, b) { return a.n === b.n && a.d === b.d; }
function normalizePattern(text) {
  return normaliseText(text)
    .replace(/\d[\d,]*(?:\.\d+)?(?:\/\d+)?/g, '#')
    .replace(/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]/g, '#')
    .replace(/\s+/g, ' ')
    .trim();
}

function readJsonFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return readJsonFiles(full);
    if (!entry.isFile() || !entry.name.endsWith('.json')) return [];
    return [{ file: full, rows: JSON.parse(fs.readFileSync(full, 'utf8')) }];
  });
}

const bankStems = new Set();
for (const { rows } of readJsonFiles(bankRoot)) {
  for (const question of rows) bankStems.add(`${question.subjectId}|${normaliseText(question.questionText)}`);
}

const seenStems = new Set();
const topicFiles = [];
let total = 0;
for (const { file, rows } of readJsonFiles(generatedRoot)) {
  if (file.includes(`${path.sep}_review${path.sep}`)) continue;
  if (!Array.isArray(rows)) {
    errors.push(`${file}: expected a JSON array`);
    continue;
  }
  if (path.dirname(file) === path.join(generatedRoot, 'quantitative-aptitude')) topicFiles.push({ file, rows });
  const topicPatterns = new Map();
  const difficulties = { Easy: 0, Medium: 0, Hard: 0 };
  const templates = new Set();
  for (const [index, q] of rows.entries()) {
    total++;
    const label = `${path.relative(generatedRoot, file)}#${index + 1}`;
    const rawOptions = ['A', 'B', 'C', 'D'].map((key) => String(q[`option${key}`] ?? '').trim());
    if (rawOptions.some((option) => !option)) errors.push(`${label}: all four options must be non-empty`);
    if (new Set(rawOptions).size !== 4) errors.push(`${label}: duplicate option text after formatting`);
    if (!['A', 'B', 'C', 'D'].includes(q.correctAnswer)) errors.push(`${label}: correctAnswer must be A-D`);
    if (String(q.explanation ?? '').trim().length < 60) errors.push(`${label}: explanation is shorter than 60 characters`);
    if (/pyq/i.test(JSON.stringify(q))) errors.push(`${label}: PYQ label or text found in generated record`);
    if (q.questionType !== 'PRACTICE') errors.push(`${label}: generated question must have questionType PRACTICE`);
    if (q.reviewedOn !== null) errors.push(`${label}: drafts must retain reviewedOn: null`);
    if (!String(q.templateType ?? '').trim()) errors.push(`${label}: TYPE/templateType is required`);
    else templates.add(q.templateType);
    if (difficulties[q.difficulty] === undefined) errors.push(`${label}: difficulty must be Easy, Medium, or Hard`);
    else difficulties[q.difficulty]++;

    const stem = `${q.subjectSlug}|${normaliseText(q.questionText)}`;
    if (bankStems.has(stem)) errors.push(`${label}: question stem duplicates an existing bank stem`);
    if (seenStems.has(stem)) errors.push(`${label}: question stem duplicates another generated stem`);
    seenStems.add(stem);
    const pattern = normalizePattern(q.questionText);
    topicPatterns.set(pattern, (topicPatterns.get(pattern) ?? 0) + 1);
    const hindiKeys = Object.keys(q).filter((key) => key.endsWith('_hi'));
    if (hindiKeys.length && hindiKeys.some((key) => !String(q[key] ?? '').trim())) errors.push(`${label}: Hindi fields must all be complete or absent`);

    const parsed = [];
    for (const option of rawOptions) {
      try {
        const result = parseOption(option);
        parsed.push(result);
        if (result.value.n <= 0) errors.push(`${label}: impossible quantity option must be positive (${option})`);
      } catch (error) {
        errors.push(`${label}: ${error.message}`);
      }
    }
    if (parsed.length === 4) {
      if (new Set(parsed.map(({ value }) => `${value.n}/${value.d}`)).size !== 4) errors.push(`${label}: duplicate option values after exact fraction formatting`);
      if (new Set(parsed.map(({ unit }) => unit)).size !== 1) errors.push(`${label}: mixed units/formats across options (${parsed.map(({ unit }) => unit || '(unitless)').join(', ')})`);
      if (['A', 'B', 'C', 'D'].includes(q.correctAnswer)) {
        const correct = parsed[['A', 'B', 'C', 'D'].indexOf(q.correctAnswer)].value;
        const finalAnswer = String(q.explanation ?? '').match(/Therefore, the answer is (.+)\.$/);
        if (!finalAnswer) errors.push(`${label}: explanation must end with an explicit formatted answer`);
        else {
          try {
            const stated = parseOption(finalAnswer[1]);
            if (!equal(stated.value, correct)) errors.push(`${label}: final explanation value does not match the correct option`);
            if (stated.unit !== parsed[['A', 'B', 'C', 'D'].indexOf(q.correctAnswer)].unit) errors.push(`${label}: final explanation answer unit does not match the options`);
          } catch (error) { errors.push(`${label}: cannot parse final explanation answer (${error.message})`); }
        }
      }
    }
  }

  if (path.dirname(file) === path.join(generatedRoot, 'quantitative-aptitude')) {
    const topicName = path.basename(file, '.json');
    if (rows.length !== 40) errors.push(`${path.relative(generatedRoot, file)}: expected exactly 40 drafts, found ${rows.length}`);
    if (templates.size < 5) errors.push(`${topicName}: fewer than 5 distinct templates (${templates.size})`);
    for (const [name, target] of [['Easy', 0.4], ['Medium', 0.4], ['Hard', 0.2]]) {
      const actual = rows.length ? (difficulties[name] ?? 0) / rows.length : 0;
      if (Math.abs(actual - target) > 0.1000001) errors.push(`${topicName}: ${name} mix ${(actual * 100).toFixed(1)}% is outside target ${target * 100}% ±10 percentage points`);
    }
    for (const [pattern, count] of topicPatterns) {
      if (count > 8) errors.push(`${topicName}: normalized stem pattern repeats ${count} times (maximum 8): ${pattern}`);
    }
  }
}

if (topicFiles.length !== 7) errors.push(`Expected 7 quantitative topic batches, found ${topicFiles.length}`);
if (errors.length) {
  console.error(`Generated-question QA failed: ${errors.length} issue(s) across ${total} records.`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Generated-question QA passed: ${total} records across ${topicFiles.length} topics; 4 positive unique options, consistent units/formats, ≥5 templates/topic, difficulty mix in tolerance, stem repetition ≤8, no duplicate stems or PYQ labels.`);
