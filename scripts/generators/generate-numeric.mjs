import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generate as average } from './average.mjs';
import { generate as simpleInterest } from './simple-interest.mjs';
import { generate as compoundInterest } from './compound-interest.mjs';
import { generate as timeWork } from './time-work.mjs';
import { generate as percentage } from './percentage.mjs';
import { generate as ratio } from './ratio-proportion.mjs';
import { generate as dataInterpretation } from './data-interpretation.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const bankDir = path.join(root, 'public/data/questions');
const outputDir = path.join(root, 'data-src/generated/quantitative-aptitude');
const reviewDir = path.join(root, 'data-src/generated/_review');
const targets = [
  { slug: 'average', target: 40, generate: average },
  { slug: 'simple_interest', target: 40, generate: simpleInterest },
  { slug: 'compound_interest', target: 40, generate: compoundInterest },
  { slug: 'time_work', target: 40, generate: timeWork },
  { slug: 'percentage', target: 40, generate: percentage },
  { slug: 'ratio_proportion', target: 40, generate: ratio },
  { slug: 'data_interpretation', target: 40, generate: dataInterpretation },
];

const current = [];
for (const file of fs.readdirSync(bankDir).filter((name) => name.endsWith('.json'))) {
  const rows = JSON.parse(fs.readFileSync(path.join(bankDir, file), 'utf8'));
  current.push(...rows.filter((row) => row.subjectId === 'quantitative-aptitude'));
}
const counts = new Map();
for (const q of current) counts.set(q.topicId, (counts.get(q.topicId) ?? 0) + 1);
fs.mkdirSync(outputDir, { recursive: true });
fs.mkdirSync(reviewDir, { recursive: true });

for (const batch of targets) {
  const count = Math.max(0, batch.target - (counts.get(batch.slug) ?? 0));
  const records = Array.from({ length: count }, (_, index) => batch.generate(index));
  const jsonPath = path.join(outputDir, `${batch.slug}.json`);
  const reviewPath = path.join(reviewDir, `${batch.slug}.md`);
  fs.writeFileSync(jsonPath, `${JSON.stringify(records, null, 2)}\n`, 'utf8');
  const lines = [
    `# Owner review: ${batch.slug.replaceAll('_', ' ')}`,
    '',
    `Draft batch: ${records.length} original generated practice questions. Existing bank count: ${counts.get(batch.slug) ?? 0}; target total: ${batch.target}. Nothing in this file is included in the public bank yet.`,
    '',
    'For each item, mark **APPROVE**, **REJECT**, or provide the corrected question/options/answer/explanation. Approved items will be marked with a review date only after your direction.',
    '',
  ];
  records.forEach((q, index) => {
    lines.push(`## ${index + 1}. ${q.questionText}`, '', `- A. ${q.optionA}`, `- B. ${q.optionB}`, `- C. ${q.optionC}`, `- D. ${q.optionD}`, `- Proposed answer: **${q.correctAnswer}**`, `- Explanation: ${q.explanation}`, '- Owner decision: _pending_', '');
  });
  fs.writeFileSync(reviewPath, `${lines.join('\n').trimEnd()}\n`, 'utf8');
  console.log(`${batch.slug}: ${records.length} drafts -> ${path.relative(root, jsonPath)} and ${path.relative(root, reviewPath)}`);
}
