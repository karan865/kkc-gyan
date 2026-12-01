import fs from 'node:fs';
import path from 'node:path';
import { normaliseText } from './build-data.mjs';

const generatedRoot = path.resolve('data-src/generated');
const bankRoot = path.resolve('public/data/questions');
const errors = [];
const readJsonFiles = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const full = path.join(dir, entry.name);
  if (entry.isDirectory()) return readJsonFiles(full);
  if (!entry.isFile() || !entry.name.endsWith('.json')) return [];
  return [{ file: full, rows: JSON.parse(fs.readFileSync(full, 'utf8')) }];
});

const bankStems = new Set();
for (const { rows } of readJsonFiles(bankRoot)) {
  for (const question of rows) bankStems.add(`${question.subjectId}|${normaliseText(question.questionText)}`);
}

const seenStems = new Set();
let total = 0;
for (const { file, rows } of readJsonFiles(generatedRoot)) {
  if (file.includes(`${path.sep}_review${path.sep}`)) continue;
  if (!Array.isArray(rows)) {
    errors.push(`${file}: expected a JSON array`);
    continue;
  }
  for (const [index, q] of rows.entries()) {
    total++;
    const label = `${path.relative(generatedRoot, file)}#${index + 1}`;
    const options = [q.optionA, q.optionB, q.optionC, q.optionD].map((x) => String(x ?? '').trim());
    if (options.some((x) => !x) || new Set(options).size !== 4) errors.push(`${label}: options must be four distinct non-empty values`);
    if (!['A', 'B', 'C', 'D'].includes(q.correctAnswer)) errors.push(`${label}: correctAnswer must be A-D`);
    if (String(q.explanation ?? '').trim().length < 60) errors.push(`${label}: explanation is shorter than 60 characters`);
    if (/pyq/i.test(JSON.stringify(q))) errors.push(`${label}: PYQ label or text found in generated record`);
    const stem = `${q.subjectSlug}|${normaliseText(q.questionText)}`;
    if (bankStems.has(stem)) errors.push(`${label}: question stem duplicates an existing bank stem`);
    if (seenStems.has(stem)) errors.push(`${label}: question stem duplicates another generated stem`);
    seenStems.add(stem);
    const hindiKeys = Object.keys(q).filter((key) => key.endsWith('_hi'));
    if (hindiKeys.length && hindiKeys.some((key) => !String(q[key] ?? '').trim())) errors.push(`${label}: Hindi fields must all be complete or absent`);

    if (q.subjectSlug === 'quantitative-aptitude') {
      const correctOption = options[['A', 'B', 'C', 'D'].indexOf(q.correctAnswer)];
      const lastNumber = String(q.explanation ?? '').match(/(-?\d+(?:\.\d+)?)(?!.*\d)/)?.[1];
      const optionNumber = correctOption?.match(/-?\d+(?:\.\d+)?/)?.[0];
      if (!lastNumber || !optionNumber || Number(lastNumber) !== Number(optionNumber)) errors.push(`${label}: final explanation number does not match the correct option`);
    }
  }
}

if (errors.length) {
  console.error(`Generated-question QA failed: ${errors.length} issue(s) across ${total} records.`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Generated-question QA passed: ${total} records; four distinct options, answer/explanation checks, no duplicate stems, no PYQ labels.`);
