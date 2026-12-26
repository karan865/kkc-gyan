// Checks every "## Set NN" json block in a unit file. Usage: node "Docs/EXAMS - SUBJECTS/tools/validate-question-sets.mjs" "<unit .md file>" [setNo]
import fs from 'node:fs';
const [file, only] = process.argv.slice(2);
const md = fs.readFileSync(file, 'utf8');
const re = /^## Set (\d+)[^\n]*\n[\s\S]*?```json\n([\s\S]*?)\n```/gm;
const KEYS = ['id','set','chapter','subtopic','questionText','questionText_hi','optionA','optionB','optionC','optionD','optionA_hi','optionB_hi','optionC_hi','optionD_hi','correctAnswer','explanation','explanation_hi','difficulty','questionType'];
const DEV = /[\u0900-\u097F]/;
let m, total = 0, bad = 0; const ids = new Set(); const stems = new Map();
while ((m = re.exec(md))) {
  const n = +m[1]; if (only && n !== +only) { try { for (const q of JSON.parse(m[2])) { ids.add(q.id); stems.set(q.questionText.toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,80), q.id);} } catch {} ; continue; }
  let arr; try { arr = JSON.parse(m[2]); } catch (e) { console.log(`Set ${n}: JSON ERROR ${e.message}`); bad++; continue; }
  const errs = []; const diff = {Easy:0,Medium:0,Hard:0}; const ans = {A:0,B:0,C:0,D:0}; let pyq = 0;
  if (arr.length !== 25) errs.push(`count=${arr.length}`);
  arr.forEach((q, i) => {
    for (const k of KEYS) if (q[k] === undefined || q[k] === '') errs.push(`q${i+1} missing ${k}`);
    if (q.set !== n) errs.push(`q${i+1} set=${q.set}`);
    if (ids.has(q.id)) errs.push(`dup id ${q.id}`); ids.add(q.id);
    const sk = String(q.questionText).toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,80);
    if (stems.has(sk)) errs.push(`q${i+1} similar stem to ${stems.get(sk)}`); stems.set(sk, q.id);
    diff[q.difficulty] = (diff[q.difficulty] ?? 0) + 1; ans[q.correctAnswer] = (ans[q.correctAnswer] ?? 0) + 1;
    for (const k of ['questionText_hi','optionA_hi','optionB_hi','optionC_hi','optionD_hi','explanation_hi']) if (q[k] && !(/^ssc-en-/.test(q.id) && k.startsWith('option')) && !DEV.test(q[k]) && !/^[\d,\s\-ivxand()–.\/√π%₹:+×÷°²³=]+$/.test(q[k]) && !/^[A-Z\d\s,\-–.\/()+×÷=:%√°]+$/.test(q[k])) errs.push(`q${i+1} ${k} not Hindi`);
    for (const k of ['questionText','optionA','optionB','optionC','optionD','explanation']) if (DEV.test(q[k])) errs.push(`q${i+1} ${k} has Devanagari`);
    const opts = ['A','B','C','D'].map(l => String(q['option'+l]).trim().toLowerCase()); if (new Set(opts).size < 4) errs.push(`q${i+1} duplicate options`);
    if (!['A','B','C','D'].includes(q.correctAnswer)) errs.push(`q${i+1} bad answer`);
    if (q.questionType === 'PYQ') { pyq++; for (const k of ['year','pyqExam','pyqPaper']) if (!q[k]) errs.push(`q${i+1} PYQ missing ${k}`); }
  });
  total += arr.length;
  console.log(`Set ${String(n).padStart(2,'0')}: ${arr.length}q | E${diff.Easy} M${diff.Medium} H${diff.Hard} | A${ans.A} B${ans.B} C${ans.C} D${ans.D} | PYQ ${pyq}${errs.length ? ' | ERRORS: ' + errs.join('; ') : ' | OK'}`);
  if (errs.length) bad++;
}
console.log(`TOTAL ${total} questions, ${bad} set(s) with problems`);
