// Comprehensive validator for all SSC CGL set files under Docs/EXAMS - SUBJECTS/SSC CGL SUBJECTS/QUESTIONS/.
// Usage: node scripts/check-ssc-sets.mjs [relative-or-absolute-path ...]
import fs from 'node:fs';
import path from 'node:path';
import { examFitProblem, formatOf, SSC_LIMITS, words } from '../Docs/EXAMS - SUBJECTS/tools/exam-fit.mjs';

const ROOT = process.cwd();
const DEFAULT_DIR = path.join(ROOT, 'Docs', 'EXAMS - SUBJECTS', 'SSC CGL SUBJECTS', 'QUESTIONS');
const REQUIRED_KEYS = [
  'id', 'set', 'chapter', 'subtopic',
  'questionText', 'questionText_hi',
  'optionA', 'optionB', 'optionC', 'optionD',
  'optionA_hi', 'optionB_hi', 'optionC_hi', 'optionD_hi',
  'correctAnswer', 'explanation', 'explanation_hi',
  'difficulty', 'questionType',
];
const DEV = /[\u0900-\u097F]/;
const FILLER = new Set(['opposite meaning', 'minor inconvenience', 'sudden anger', 'part a', 'part d']);
const ALLOWED_HI_LATIN = /^[\d,\s\-ivxIVXand()–.\/√π%₹:+×÷°²³⁴=≤≥≠∠△θ∠αβ⅓⅔½¼¾:;'"?!A-Z&]+$/;

function walkMd(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walkMd(p));
    else if (ent.name.endsWith('.md')) out.push(p);
  }
  return out.sort();
}

const args = process.argv.slice(2);
const files = args.length > 0 ? args.map((a) => path.resolve(a)) : walkMd(DEFAULT_DIR);

const globalIds = new Set();
const globalStems = new Map();
let totalFiles = 0;
let totalSets = 0;
let totalQs = 0;
let totalErrors = 0;
let totalFitWarnings = 0;

const blockRe = /^## Set (\d+)[^\n]*\r?\n[\s\S]*?```json\s*\r?\n([\s\S]*?)\r?\n```/gm;

for (const file of files) {
  totalFiles++;
  const rel = path.relative(ROOT, file);
  const md = fs.readFileSync(file, 'utf8');
  const isMathOrReason = /Quantitative Aptitude|Reasoning|Tier 2 Mathematics/i.test(rel);
  const isEnglish = /English Comprehension/i.test(rel);
  const isClozeOrRc = /Cloze Test|Reading Comprehension/i.test(rel);
  let match;
  let fileSets = 0;
  let fileErrs = [];
  let fileFit = [];
  let seenSets = new Set();

  blockRe.lastIndex = 0;
  while ((match = blockRe.exec(md)) !== null) {
    const setNo = Number(match[1]);
    fileSets++;
    totalSets++;
    if (seenSets.has(setNo)) fileErrs.push(`Duplicate set heading Set ${setNo}`);
    seenSets.add(setNo);

    let arr;
    try {
      arr = JSON.parse(match[2]);
    } catch (e) {
      fileErrs.push(`Set ${setNo}: JSON parse error: ${e.message}`);
      continue;
    }
    if (!Array.isArray(arr) || arr.length !== 25) {
      fileErrs.push(`Set ${setNo}: expected 25 questions, got ${Array.isArray(arr) ? arr.length : typeof arr}`);
    }

    const diff = { Easy: 0, Medium: 0, Hard: 0 };
    const ans = { A: 0, B: 0, C: 0, D: 0 };
    let structuredCount = 0;

    for (let i = 0; i < (arr || []).length; i++) {
      const q = arr[i];
      totalQs++;
      const tag = `S${String(setNo).padStart(2, '0')}Q${String(i + 1).padStart(2, '0')}`;
      for (const k of REQUIRED_KEYS) {
        if (q[k] === undefined || q[k] === null || String(q[k]).trim() === '') {
          fileErrs.push(`${tag} missing ${k}`);
        }
      }
      if (q.set !== setNo) fileErrs.push(`${tag} q.set=${q.set} !== ${setNo}`);
      if (globalIds.has(q.id)) fileErrs.push(`${tag} duplicate id ${q.id}`);
      globalIds.add(q.id);

      const stemNorm = String(q.questionText || '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim();
      const stemKey = (q.passageId ? q.passageId + '|' : '') + stemNorm + '|' + (isEnglish ? '' : String(q.optionA || '').toLowerCase().trim());
      if (stemNorm && globalStems.has(stemKey) && !/select the (correctly|incorrectly) spelt/i.test(q.questionText)) {
        fileErrs.push(`${tag} dup stem with ${globalStems.get(stemKey)}`);
      }
      globalStems.set(stemKey, q.id);

      if (!['A', 'B', 'C', 'D'].includes(q.correctAnswer)) fileErrs.push(`${tag} bad correctAnswer=${q.correctAnswer}`);
      else ans[q.correctAnswer]++;

      if (!['Easy', 'Medium', 'Hard'].includes(q.difficulty)) fileErrs.push(`${tag} bad difficulty=${q.difficulty}`);
      else diff[q.difficulty]++;

      if (q.questionType === 'PYQ') fileErrs.push(`${tag} unverified PYQ label (must be PRACTICE)`);

      const opts = ['A', 'B', 'C', 'D'].map((k) => String(q['option' + k] || '').trim());
      if (new Set(opts.map((o) => o.toLowerCase())).size < 4) fileErrs.push(`${tag} duplicate options`);
      if (opts.filter((o) => FILLER.has(o.toLowerCase())).length >= 2) fileErrs.push(`${tag} filler options`);

      // Check English fields have no Devanagari
      for (const k of ['questionText', 'optionA', 'optionB', 'optionC', 'optionD', 'explanation']) {
        const v = String(q[k] || '');
        if (DEV.test(v)) fileErrs.push(`${tag} ${k} contains Devanagari`);
        if (/\\['"]/.test(v)) fileErrs.push(`${tag} ${k} has escaped quote`);
      }

      // Check Hindi fields have Devanagari (or numeric/symbol/English option for ssc-en-)
      for (const k of ['questionText_hi', 'optionA_hi', 'optionB_hi', 'optionC_hi', 'optionD_hi', 'explanation_hi']) {
        const v = String(q[k] || '');
        if (!v) continue;
        if (/^!\[[^\]]*\]\(\/figures\/[\w/-]+\.svg\)$/.test(v)) continue;
        if (isEnglish && k.startsWith('option')) continue;
        if (!DEV.test(v) && !ALLOWED_HI_LATIN.test(v) && !/^[a-zA-Z0-9\s,.\-–:()'"+×÷=:%√°²³⁴]+$/.test(v)) {
          fileErrs.push(`${tag} ${k} missing Devanagari`);
        }
      }

      // Math / Reasoning cleanliness
      if (isMathOrReason) {
        for (const k of ['questionText', 'optionA', 'optionB', 'optionC', 'optionD', 'explanation']) {
          const v = String(q[k] || '');
          if (/\\[a-zA-Z]+|\bsqrt\s*\(|\^°/.test(v)) fileErrs.push(`${tag} ${k} has raw LaTeX/sqrt`);
          if (!/Reasoning/i.test(rel) && /\$/.test(v)) fileErrs.push(`${tag} ${k} has $`);
        }
      }

      // Broken stems & bad ordinals
      if (/\(Options:|where the relation is/i.test(q.questionText)) fileErrs.push(`${tag} broken stem`);
      const ordCheck = String(q.questionText || '').replace(/\b1[123]th\b/g, '');
      if (/\b(?:\d*[02-9])?(?:1th|2th|3th)\b/.test(ordCheck)) fileErrs.push(`${tag} bad ordinal`);

      // Passage fields check
      if (isClozeOrRc) {
        if (!q.passageId || !q.passageText || String(q.passageText).trim().length < 40) {
          fileErrs.push(`${tag} missing/short passageId or passageText`);
        }
      } else if (Boolean(q.passageId) !== Boolean(q.passageText)) {
        fileErrs.push(`${tag} unpaired passageId/passageText`);
      }

      // Exam-fit check
      const fmt = formatOf(q);
      if (fmt !== 'direct') structuredCount++;
      const fit = examFitProblem(q, SSC_LIMITS);
      if (fit) fileFit.push(`${tag} ${fit} (${words(q.questionText)}w)`);
    }

    if (arr && arr.length === 25) {
      if (Math.max(ans.A, ans.B, ans.C, ans.D) > 10 || Math.min(ans.A, ans.B, ans.C, ans.D) < 3) {
        fileErrs.push(`S${String(setNo).padStart(2, '0')} imbalanced answers A=${ans.A} B=${ans.B} C=${ans.C} D=${ans.D}`);
      }
      if (!/Quant|Tier 2/i.test(rel) && structuredCount > 4) {
        fileFit.push(`S${String(setNo).padStart(2, '0')} has ${structuredCount} structured Qs (aim <= 4)`);
      }
    }
  }

  if (fileSets === 0) fileErrs.push('No ## Set NN json blocks found');
  totalErrors += fileErrs.length;
  totalFitWarnings += fileFit.length;
  const status = fileErrs.length === 0 ? (fileFit.length === 0 ? 'OK' : `WARN(${fileFit.length} fit)`) : `FAIL(${fileErrs.length} err, ${fileFit.length} fit)`;
  console.log(`${status.padEnd(20)} ${rel} [${fileSets} sets]`);
  for (const e of fileErrs.slice(0, 15)) console.log(`  ERR: ${e}`);
  if (fileErrs.length > 15) console.log(`  ... +${fileErrs.length - 15} more errors`);
  for (const w of fileFit.slice(0, 8)) console.log(`  FIT: ${w}`);
  if (fileFit.length > 8) console.log(`  ... +${fileFit.length - 8} more fit warnings`);
}

console.log(`\nSUMMARY: ${totalFiles} files, ${totalSets} sets, ${totalQs} questions, ${totalErrors} errors, ${totalFitWarnings} exam-fit warnings.`);
if (totalErrors > 0) process.exit(1);
