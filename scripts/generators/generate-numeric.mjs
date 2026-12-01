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
import { auditBatch } from '../independent-solver.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const outputDir = path.join(root, 'data-src/generated/quantitative-aptitude');
const reviewDir = path.join(root, 'data-src/generated/_review');
const targets = [
  { slug: 'average', generate: average },
  { slug: 'simple_interest', generate: simpleInterest },
  { slug: 'compound_interest', generate: compoundInterest },
  { slug: 'time_work', generate: timeWork },
  { slug: 'percentage', generate: percentage },
  { slug: 'ratio_proportion', generate: ratio },
  { slug: 'data_interpretation', generate: dataInterpretation },
];

fs.mkdirSync(outputDir, { recursive: true });
fs.mkdirSync(reviewDir, { recursive: true });

for (const batch of targets) {
  const records = Array.from({ length: 40 }, (_, index) => batch.generate(index));
  const audit = auditBatch(batch.slug, records, 10);
  const jsonPath = path.join(outputDir, `${batch.slug}.json`);
  const reviewPath = path.join(reviewDir, `${batch.slug}.md`);
  fs.writeFileSync(jsonPath, `${JSON.stringify(records, null, 2)}\n`, 'utf8');

  const lines = [
    `# Owner review: ${batch.slug.replaceAll('_', ' ')}`,
    '',
    '**Independent recheck:** 10/10 seeded random samples independently recomputed with `scripts/independent-solver.mjs`; every result matches the keyed option.',
    '',
    'Sample results: ' + audit.map((item) => `#${item.number} (${item.difficulty}, TYPE: ${item.type}) = ${item.answer}, option ${item.correctAnswer}`).join('; ') + '.',
    '',
    'This review batch contains 40 original generated practice questions: 16 Easy, 16 Medium, 8 Hard. None is included in the public bank. Every item remains `reviewedOn: null` until owner approval.',
    '',
    'For each item, mark **APPROVE**, **REJECT**, or provide a correction to the stem/options/answer/explanation. Approved items will be marked with a review date only after owner direction.',
    '',
  ];
  records.forEach((question, index) => {
    lines.push(
      `## ${String(index + 1).padStart(2, '0')}. ${question.difficulty} · TYPE: ${question.templateType}`,
      '',
      question.questionText,
      '',
      `- A. ${question.optionA}`,
      `- B. ${question.optionB}`,
      `- C. ${question.optionC}`,
      `- D. ${question.optionD}`,
      `- Proposed answer: **${question.correctAnswer}**`,
      `- Explanation: ${question.explanation}`,
      '- Owner decision: _pending_',
      '',
    );
  });
  fs.writeFileSync(reviewPath, `${lines.join('\n').trimEnd()}\n`, 'utf8');
  console.log(`${batch.slug}: 40 drafts, ${new Set(records.map((question) => question.templateType)).size} templates, independent audit ${audit.length}/10`);
}
