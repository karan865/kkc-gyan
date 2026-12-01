// Writes the filtered keyword folders (CSV + page-plan Markdown) from classified.json.
import fs from 'node:fs';
import path from 'node:path';

const OUT = process.argv[2];
const { kept, rejected, mixed } = JSON.parse(fs.readFileSync('classified.json', 'utf8'));
const inr = (n) => n.toLocaleString('en-IN');
const sum = (a) => a.reduce((s, x) => s + x.volume, 0);

// ------------------------------------------------------------------ CSV
const COLS = ['priority', 'keyword', 'volume', 'kd', 'intent', 'lang', 'trend', 'exam', 'section', 'page', 'url', 'notes', 'cpc'];
const PR_ORDER = { P1: 1, P2: 2, P3: 3, 'P1-news': 4, 'P2-news': 5, 'P3-news': 6 };
function csv(file, rows, cols = COLS, sort = true) {
  if (sort) rows = [...rows].sort((a, b) => (a.url || '').localeCompare(b.url || '') || (PR_ORDER[a.priority] || 9) - (PR_ORDER[b.priority] || 9) || b.volume - a.volume);
  const q = (v) => {
    const s = String(v ?? '');
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const body = [cols.join(','), ...rows.map((r) => cols.map((c) => q(r[c])).join(','))].join('\r\n');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, '﻿' + body + '\r\n', 'utf8');
  return rows.length;
}

// ------------------------------------------------------------------ page catalogue
const EXAM_NAME = {
  'ssc-cgl': 'SSC CGL', ssc: 'SSC (all exams)', common: 'All exams', jpsc: 'JPSC Civil Services', 'ssc-chsl': 'SSC CHSL', 'ssc-mts': 'SSC MTS',
  'ssc-gd': 'SSC GD Constable', 'ssc-cpo': 'SSC CPO', 'ssc-je': 'SSC JE', 'ssc-steno': 'SSC Stenographer', 'ssc-selection-post': 'SSC Selection Post',
  'ssc-delhi-police': 'Delhi Police (SSC)', 'jpsc-cdpo': 'JPSC CDPO', 'jharkhand-jet': 'Jharkhand JET', 'jpsc-apo': 'JPSC APO',
  'jpsc-assistant-professor': 'JPSC Assistant Professor / Lecturer', 'jpsc-ae': 'JPSC Assistant Engineer', 'jpsc-forest': 'JPSC Forest Range Officer',
  'jharkhand-judiciary': 'Jharkhand Judiciary (Civil Judge)', 'jpsc-other-posts': 'JPSC other posts (FSO, Drug/Factory Inspector)',
  'jpsc-departmental': 'JPSC Departmental Exam', jssc: 'JSSC', 'jharkhand-jobs': 'Jharkhand govt jobs',
};

// What every page type is, what goes on it, what it needs, and when to build it.
const PAGE = {
  hub: { name: 'Exam hub (overview)', phase: 1, build: ['"What is {E}" in 2–3 lines (full form, who conducts it) — answers the "full form / kya hai" searches', 'Exam-at-a-glance table: posts, eligibility, pattern, salary range, next exam date (each row links to its own page)', 'Start-practising block: full mock, daily quiz, subject practice, PYQs', 'FAQ (8–12 real questions from this keyword list)', 'Links to every child page; every child links back here'], needs: 'SSC CGL and JPSC hubs exist today at /exam/ssc-cgl/ and /exam/jpsc/ — move them to the new URL (301 redirect) and keep them fully server-rendered. New exams get this page generated from the exam config.' },
  syllabus: { name: 'Syllabus', phase: 1, build: ['Tier/paper-wise syllabus tables (official wording)', 'Every topic row links to its practice page and shows the question count — our unique edge over text-only syllabus pages', 'Topic weightage computed from OUR PYQ bank (e.g. "Geometry: 9% of 2023–24 questions") — original data Google can\'t find elsewhere', 'Download PDF button (several keywords ask for "pdf")', 'Hindi version of the same page (/hi/... ) — Hindi syllabus keywords are big and easier', 'Last-updated date + link to the official notice'], needs: 'Official syllabus text; topic → question-count map from hierarchy.json; PYQ topic counts.' },
  'exam-pattern': { name: 'Exam pattern', phase: 1, build: ['Tables per tier/paper: questions, marks, time, negative marking, sectional timing', 'Selection process step by step', 'Short FAQ: interview? calculator? descriptive paper? normalisation?', 'CTA: "Take a free mock in this exact pattern"'], needs: 'Official notice. Paper config already exists in src/site/lib/paperConfig.ts — reuse it so pages and mocks never disagree.' },
  eligibility: { name: 'Eligibility (age, qualification, attempts)', phase: 1, build: ['Post-wise age limit table + category relaxation table', 'Qualification per post (incl. final-year students)', 'Number of attempts', '#physical-medical section: height/chest/running/medical standards where the exam has them', 'Small age-calculator widget ("Am I eligible on the cut-off date?")'], needs: 'Official notice. Age calculator is a tiny client-side island.' },
  'physical-medical': { name: 'Physical & medical standards (section of eligibility page)', phase: 1, build: ['Height/chest/running table by gender and category', 'Medical test details'], needs: 'Official notice.' },
  'salary-posts': { name: 'Salary & posts', phase: 2, build: ['Post-wise list: department, pay level, in-hand salary estimate', 'Job profile + promotion path for top posts', 'Salary calculator (pay level + city class + current DA)'], needs: '7th CPC pay matrix, current DA %, HRA rules.' },
  'cut-off': { name: 'Cut-off (history)', phase: 1, build: ['Year-wise, category-wise, tier-wise cut-off tables (one page holds all years — do NOT make one page per year)', '"Compare your mock score with past cut-offs" — links our mock results to real cut-offs', 'Expected cut-off only when we have a real basis'], needs: 'Official cut-off PDFs (past 4–6 years).' },
  'how-to-apply': { name: 'How to apply (form guide)', phase: 2, build: ['Step-by-step registration with screenshots', 'Fee table, documents list', 'Photo/signature rules with a link to our resizer tool'], needs: 'Official portal steps.' },
  books: { name: 'Best books', phase: 2, build: ['Subject-wise book list with one line on why', 'Free alternatives on our site (practice pages)', 'Optional: affiliate links later (first revenue stream)'], needs: 'Honest picks; avoid copying competitor lists.' },
  preparation: { name: 'Preparation guide / strategy', phase: 2, build: ['3-month and 6-month study plans → each step links to our Plan feature', 'Subject-wise strategy, first-attempt tips, daily routine', '"Free online coaching" section — honest: a free self-study programme (plan + practice + mocks), not video lectures'], needs: 'Written by someone who has prepared/cleared the exam (E-E-A-T: show the author).' },
  notes: { name: 'Notes', phase: 2, build: ['Topic notes (start with Jharkhand GK in Hindi)', 'Each note ends with 10 practice questions from the bank'], needs: 'Original notes; can be generated from our explained questions and edited by hand.' },
  toppers: { name: 'Toppers', phase: 3, build: ['Toppers list by year with marks'], needs: 'Official result PDFs.' },
  app: { name: 'Get the app', phase: 2, build: ['Play Store link + install-as-PWA steps', 'What works offline'], needs: 'Mobile app listing URL.' },
  'mock-test': { name: 'Full mock tests (free, no login)', phase: 1, build: ['List of full-length mocks (Tier 1 now, Tier 2 when content exists) with "Start" buttons', 'How our mock works: real CBT interface, timer, palette, result analysis', '"No registration" stated clearly — searchers explicitly ask for "without registration"', 'Printable/PDF version of a mock (several "pdf" searches)', 'Links to sectional tests, PYQ papers, daily quiz'], needs: 'Exists as /mock (client-only). Needs a static landing page with real text + test list in HTML.' },
  'mock-tier-2': { name: 'Tier 2 / Mains mocks', phase: 1, build: ['Same as mock page, Tier 2 pattern'], needs: 'Content gap: Tier 2 reasoning/English/GA/computer banks are empty — build only when filled.' },
  sectional: { name: 'Sectional test (one subject)', phase: 1, build: ['25-question, timed, one-subject test (matches the sectional timing SSC now uses)', 'Topic-wise mini tests', 'Answers + explanations after submit'], needs: 'Bank already has enough for Maths, Reasoning, English, GA.' },
  'subject-practice': { name: 'Subject practice page', phase: 1, build: ['Subject overview + topic list with question counts', '10 sample PYQs rendered in HTML with answer + explanation (collapsible) — this is what Google indexes', '"Start practice" button opens the app'], needs: 'Bank questions; only list topics that have questions.' },
  'practice-hub': { name: 'Practice hub', phase: 1, build: ['All subjects → topics for this exam', 'Practice sets (10/25 questions) + PDF option'], needs: 'hierarchy.json.' },
  pyq: { name: 'Previous year papers (PYQ)', phase: 1, build: ['Year-wise (and shift-wise when known) list of papers', 'Each paper: attempt as timed test OR read with answers + explanations', 'Topic-wise PYQ sets', 'PDF download'], needs: 'SSC CGL bank has 2023–2024 PYQs (year only, no shift). JPSC bank has 2016/2021/2024 PYQs. Add shift/date metadata + newer papers.' },
  'daily-quiz': { name: 'Daily quiz', phase: 1, build: ['10 new questions every day (date-seeded from the bank)', 'Answers + explanations, streak counter', 'Yesterday\'s quiz link; older archives noindex'], needs: 'Daily rebuild (Cloudflare Pages deploy hook on a cron) so the HTML really changes daily.' },
  'cbt-demo': { name: 'CBT exam interface demo', phase: 1, build: ['Explain the real computer-based-test screen: palette colours, mark-for-review, timer, section switch', '"Try the demo" with 10 questions in our exact CBT interface', 'Presets: SSC style, JPSC style'], needs: 'We already have the CBT engine — this page is almost free to build.' },
  'typing-test': { name: 'Typing test tool', phase: 1, build: ['SSC CGL DEST simulator: ~2000 key depressions, 15 minutes, error % as per SSC rules', 'SSC CHSL preset (English/Hindi wpm targets)', 'Result: gross/net speed, accuracy, error %, pass/fail per category', 'Rules explained below the tool (answers "typing test rules" searches)', 'Later: Hindi typing (Inscript/Remington), more exam presets'], needs: 'Passage set (public-domain text). Pure client-side.' },
  'photo-signature-resizer': { name: 'Photo & signature resizer tool', phase: 1, build: ['Presets per exam (SSC photo/signature sizes, JPSC, more later) — verify each against the current official notice', 'Runs 100% in the browser (no upload) — say so, it builds trust', 'Optional: name + date on photo, join photo + signature'], needs: 'Pure client-side canvas. Very low competition, recurring demand every form season.' },
  'current-affairs': { name: 'Current affairs', phase: 3, build: ['Monthly current-affairs MCQs (exam-relevant only)'], needs: 'Ongoing editorial work — start only when someone owns it.' },
  'exam-calendar': { name: 'Exam calendar', phase: 2, build: ['All exams of this body with notification / exam dates for the year', 'Same URL every year (year only in the title)'], needs: 'Update 3–4 times a year from the official calendar.' },
  notification: { name: 'Notification & exam dates (updates page)', phase: 3, build: ['Latest official dates in a table, official PDF link', 'One evergreen URL updated every cycle'], needs: 'Fast updates on notification day. Competes with official site + news giants.' },
  'admit-card': { name: 'Admit card & exam city (updates page)', phase: 3, build: ['Release date, download steps, official link'], needs: 'Same as above.' },
  'answer-key': { name: 'Answer key (updates page → later a marks calculator)', phase: 3, build: ['Answer-key dates + steps', 'Later: marks calculator from the response-sheet link (needs a small Cloudflare Worker)'], needs: 'Worker to fetch response sheet; normalisation caveat.' },
  result: { name: 'Result (updates page)', phase: 3, build: ['Result dates, how to check, cut-off link'], needs: 'Same as notification page.' },
  vacancy: { name: 'Vacancy / recruitment (updates page)', phase: 3, build: ['Post-wise vacancy table for the current cycle'], needs: 'Official notice.' },
};
const SECTION_ORDER = ['Practice & mock tests', 'Tools', 'Exam info', 'Exam updates'];
const PAGE_ORDER = ['hub', 'mock-test', 'mock-tier-2', 'sectional', 'subject-practice', 'practice-hub', 'pyq', 'daily-quiz', 'cbt-demo', 'typing-test', 'photo-signature-resizer', 'syllabus', 'exam-pattern', 'eligibility', 'physical-medical', 'cut-off', 'salary-posts', 'how-to-apply', 'preparation', 'books', 'notes', 'app', 'toppers', 'current-affairs', 'exam-calendar', 'notification', 'admit-card', 'answer-key', 'result', 'vacancy'];

function groupByUrl(rows) {
  const m = new Map();
  for (const r of rows) {
    if (!m.has(r.url)) m.set(r.url, []);
    m.get(r.url).push(r);
  }
  return [...m.entries()].map(([url, list]) => {
    let pageKey = list[0].page.split(':')[0];
    if (url.startsWith('/mock-test/') && pageKey === 'subject-practice') pageKey = 'sectional';
    return { url, list: list.sort((a, b) => (PR_ORDER[a.priority] || 9) - (PR_ORDER[b.priority] || 9) || b.volume - a.volume), pageKey, section: list[0].section, exam: list[0].exam };
  }).sort((a, b) => (b.pageKey === 'hub') - (a.pageKey === 'hub') || SECTION_ORDER.indexOf(a.section) - SECTION_ORDER.indexOf(b.section) || PAGE_ORDER.indexOf(a.pageKey) - PAGE_ORDER.indexOf(b.pageKey) || a.url.localeCompare(b.url));
}
function vols(list) {
  const by = (p) => sum(list.filter((x) => x.priority.startsWith(p)));
  return { p1: by('P1'), p2: by('P2'), p3: by('P3'), all: sum(list) };
}
function mainKw(list) {
  const easy = list.filter((x) => x.kd <= 29).sort((a, b) => b.volume - a.volume)[0];
  return easy || [...list].sort((a, b) => b.volume - a.volume)[0];
}
function pageTitle(g) {
  const p = PAGE[g.pageKey] || { name: g.pageKey };
  const subj = g.list[0].page.split(':')[1];
  const S = { english: 'English', reasoning: 'Reasoning', maths: 'Maths', gk: 'GK / GA' }[subj];
  return `${p.name}${S ? ` — ${S}` : ''}`;
}
const URL_OVERRIDES = {
  '/exams/': {
    build: ['Directory of every exam we cover: one card per exam (level, qualification, next exam date, free mocks, syllabus link)', 'Rendered as HTML (today the list is client-only, so Google sees an empty page)', '"Coming soon" exams shown without links until their pages exist'],
    needs: 'Exists as /exams (client-only list) — render it server-side.',
  },
  '/ssc/': {
    build: ['What SSC (Staff Selection Commission) is + full form in English and Hindi — "ssc full form" 1,65,000/mo, "ssc full form in hindi" 5,400 · KD 10', 'One line noting that "SSC" also means the 10th-class certificate in some states (link out), so confused visitors still get an answer', 'All SSC exams in one table (CGL, CHSL, MTS, GD, CPO, JE, Steno, Selection Post): level, qualification, posts, next exam → links to each hub (no link while "coming soon")', 'SSC exam-calendar summary + link', 'FAQ: kya hai, who conducts it, Group B/C posts'],
    needs: 'New page. Commission-level hub that grows automatically as SSC exams are added.',
  },
  '/questions/': { build: ['Shared question bank: every subject → topic, for all exams', 'Each topic page lists which exams it is relevant to'], needs: 'New section (see architecture doc: shared bank at /questions/<topic>/).' },
  '/questions/average/': { build: ['Average questions with solutions (SSC level)', 'Shortcut methods + 10 solved examples in HTML, then "practise 25 more"'], needs: 'Content gap: bank has 0 "average" questions — add ~50 before publishing.' },
};
function block(g, { maxRows = 10, examLabel, extra = {} } = {}) {
  const p = PAGE[g.pageKey] || { build: [], needs: '' };
  if (URL_OVERRIDES[g.url]) extra = { ...URL_OVERRIDES[g.url], ...extra };
  const v = vols(g.list);
  const mk = mainKw(g.list);
  const E = examLabel || EXAM_NAME[g.exam] || g.exam;
  const lines = [];
  lines.push(`#### \`${g.url}\` — ${pageTitle(g)}`);
  lines.push('');
  lines.push(`- **Build in:** Phase ${extra.phase ?? p.phase ?? '—'} · **Keywords:** ${g.list.length} · **Searches/month:** P1 ${inr(v.p1)} · P2 ${inr(v.p2)} · P3 ${inr(v.p3)}`);
  lines.push(`- **Main keyword (title/H1):** "${mk.keyword}" — ${inr(mk.volume)}/mo, KD ${mk.kd}`);
  const build = (extra.build || p.build || []).map((s) => s.replace(/\{E\}/g, E));
  if (build.length) lines.push(`- **Put on the page:**\n${build.map((b) => `  - ${b}`).join('\n')}`);
  const needs = (extra.needs || p.needs || '').replace(/\{slug\}/g, g.exam);
  if (needs) lines.push(`- **Needs:** ${needs}`);
  const notes = [...new Set(g.list.map((x) => x.notes).filter(Boolean).flatMap((n) => n.split('; ')))].filter((n) => !/spiky/.test(n));
  if (notes.length) lines.push(`- **Notes from the keywords:** ${notes.join('; ')}`);
  lines.push('');
  lines.push('| Keyword | Searches/mo | KD | Priority |');
  lines.push('|---|---:|---:|---|');
  for (const x of g.list.slice(0, maxRows)) lines.push(`| ${x.keyword} | ${inr(x.volume)} | ${x.kd} | ${x.priority} |`);
  if (g.list.length > maxRows) lines.push(`| … +${g.list.length - maxRows} more in the CSV | | | |`);
  lines.push('');
  return lines.join('\n');
}
function updatesTable(groups) {
  const lines = ['| URL | Page | Keywords | Searches/mo | Top keywords (volume · KD) |', '|---|---|---:|---:|---|'];
  for (const g of groups) {
    const top = g.list.slice().sort((a, b) => b.volume - a.volume).slice(0, 3).map((x) => `${x.keyword} (${inr(x.volume)} · ${x.kd})`).join('; ');
    lines.push(`| \`${g.url}\` | ${pageTitle(g)} | ${g.list.length} | ${inr(sum(g.list))} | ${top} |`);
  }
  return lines.join('\n');
}
function summaryTable(groups) {
  const lines = ['| # | URL | Page | Phase | KW | P1 searches | P1+P2 searches | All searches |', '|---:|---|---|:-:|---:|---:|---:|---:|'];
  groups.forEach((g, i) => {
    const v = vols(g.list);
    const ph = (PAGE[g.pageKey] || {}).phase ?? '—';
    lines.push(`| ${i + 1} | \`${g.url}\` | ${pageTitle(g)} | ${g.section === 'Exam updates' ? 3 : ph} | ${g.list.length} | ${inr(v.p1)} | ${inr(v.p1 + v.p2)} | ${inr(v.all)} |`);
  });
  return lines.join('\n');
}
function futureTable(rows) {
  const by = new Map();
  for (const r of rows) {
    if (!by.has(r.exam)) by.set(r.exam, []);
    by.get(r.exam).push(r);
  }
  const lines = ['| Exam | Keywords | All searches/mo | P1+P2 practice/tools (non-news) | P1+P2 info (non-news) | News searches | Best low-KD keywords |', '|---|---:|---:|---:|---:|---:|---|'];
  const arr = [...by.entries()].sort((a, b) => sum(b[1]) - sum(a[1]));
  for (const [exam, list] of arr) {
    const pr = list.filter((x) => /^P[12]$/.test(x.priority) && x.section !== 'Exam info');
    const inf = list.filter((x) => /^P[12]$/.test(x.priority) && x.section === 'Exam info');
    const news = list.filter((x) => x.priority.endsWith('news'));
    const best = list.filter((x) => x.kd <= 20 && !x.priority.endsWith('news')).sort((a, b) => b.volume - a.volume).slice(0, 4).map((x) => `${x.keyword} (${inr(x.volume)} · ${x.kd})`).join('; ');
    lines.push(`| ${EXAM_NAME[exam] || exam} (\`/${exam}/\`) | ${list.length} | ${inr(sum(list))} | ${inr(sum(pr))} | ${inr(sum(inf))} | ${inr(sum(news))} | ${best || '—'} |`);
  }
  return lines.join('\n');
}

const LEGEND = `**How to read the columns** (same in every CSV)

| Column | Meaning |
|---|---|
| priority | **P1** = KD 0–20 (go first) · **P2** = KD 21–29 (go next) · **P3** = KD 30+ (build the page now, expect rankings only after the site has authority) · **-news** suffix = time-bound update keyword (admit card, result, dates) — Phase 3 only |
| volume | Semrush monthly searches, India database (Nov 2026 snapshot) |
| kd | Semrush Keyword Difficulty % (0–100). Semrush's KD for Indian SERPs looks low across the board — treat KD ≤ 20 as "possible for a new site", not "easy". Check the live Google India SERP before writing a P1 page. |
| intent | Semrush intent (Commercial / Informational / Navigational / Transactional) |
| lang | en · hi (Roman) = Hindi typed in English letters → needs a Hindi version |
| trend | steady / seasonal / spiky over the last 12 months (spiky = event-driven) |
| exam · section · page · url | where this keyword should live on the site (proposed URL) |
| notes | content gaps and special needs |
| cpc | cost-per-click as exported by Semrush — use it only to compare keywords (higher = more commercial) |`;

// ------------------------------------------------------------------ SSC
const sscKept = kept.ssc.filter((x) => x.exam !== 'common');
const commonKept = kept.ssc.filter((x) => x.exam === 'common');
const cgl = sscKept.filter((x) => x.exam === 'ssc-cgl');
const sscWide = sscKept.filter((x) => x.exam === 'ssc' && x.section !== 'Tools');
const sscTools = sscKept.filter((x) => x.section === 'Tools');
const FUTURE_SSC = ['ssc-gd', 'ssc-chsl', 'ssc-mts', 'ssc-cpo', 'ssc-je', 'ssc-steno', 'ssc-selection-post', 'ssc-delhi-police'];
const sscFuture = sscKept.filter((x) => FUTURE_SSC.includes(x.exam) && x.section !== 'Tools');

const D = (...p) => path.join(OUT, ...p);
const counts = {};
counts.ssc_all = csv(D('SSC', '00_ssc_ALL-kept.csv'), sscKept);
counts.cgl_practice = csv(D('SSC', '01_ssc-cgl_practice-mock-pyq.csv'), cgl.filter((x) => x.section === 'Practice & mock tests'));
counts.cgl_info = csv(D('SSC', '02_ssc-cgl_exam-info.csv'), cgl.filter((x) => x.section === 'Exam info'));
counts.cgl_updates = csv(D('SSC', '03_ssc-cgl_exam-updates.csv'), cgl.filter((x) => x.section === 'Exam updates'));
counts.ssc_tools = csv(D('SSC', '04_ssc_tools_typing-and-photo.csv'), sscTools);
counts.ssc_wide = csv(D('SSC', '05_ssc-wide_pages.csv'), sscWide);
counts.ssc_future = csv(D('SSC', '06_ssc_future-exams_gd-chsl-mts-cpo-je-steno.csv'), sscFuture);
counts.ssc_mixed = csv(D('SSC', '07_ssc_mixed-intent_check-serp-first.csv'), mixed.map((x) => ({ ...x })), ['keyword', 'volume', 'kd', 'intent', 'lang', 'trend', 'note'], false);
counts.ssc_rej = csv(D('SSC', '08_ssc_rejected.csv'), rejected.ssc.sort((a, b) => a.reason.localeCompare(b.reason) || b.volume - a.volume), ['reason', 'keyword', 'volume', 'kd', 'intent', 'lang'], false);
counts.common = csv(D('COMMON', '01_common_all-exam-pages.csv'), commonKept);

// ------------------------------------------------------------------ JPSC
const jpscKept = kept.jpsc;
const jpsc = jpscKept.filter((x) => x.exam === 'jpsc');
const JPSC_OTHER = ['jpsc-cdpo', 'jharkhand-jet', 'jpsc-apo', 'jpsc-assistant-professor', 'jpsc-ae', 'jpsc-forest', 'jharkhand-judiciary', 'jpsc-other-posts', 'jpsc-departmental'];
const jOther = jpscKept.filter((x) => JPSC_OTHER.includes(x.exam));
const jJobs = jpscKept.filter((x) => x.exam === 'jssc' || x.exam === 'jharkhand-jobs');
counts.jpsc_all = csv(D('JPSC', '00_jpsc_ALL-kept.csv'), jpscKept);
counts.jpsc_practice = csv(D('JPSC', '01_jpsc_practice-pyq.csv'), jpsc.filter((x) => x.section === 'Practice & mock tests'));
counts.jpsc_info = csv(D('JPSC', '02_jpsc_exam-info.csv'), jpsc.filter((x) => x.section === 'Exam info'));
counts.jpsc_updates = csv(D('JPSC', '03_jpsc_exam-updates.csv'), jpsc.filter((x) => x.section === 'Exam updates'));
counts.jpsc_other = csv(D('JPSC', '04_jpsc_other-exams_cdpo-jet-apo-etc_future.csv'), jOther);
counts.jpsc_jobs = csv(D('JPSC', '05_jharkhand-jobs-and-jssc_future.csv'), jJobs);
counts.jpsc_rej = csv(D('JPSC', '06_jpsc_rejected.csv'), rejected.jpsc.sort((a, b) => a.reason.localeCompare(b.reason) || b.volume - a.volume), ['reason', 'keyword', 'volume', 'kd', 'intent', 'lang'], false);

fs.writeFileSync('counts.json', JSON.stringify(counts, null, 1));
console.log(counts);

// ------------------------------------------------------------------ exports for the markdown writer
fs.writeFileSync('groups.json', JSON.stringify({
  cgl: groupByUrl(cgl), sscWide: groupByUrl(sscWide), sscTools: groupByUrl(sscTools), common: groupByUrl(commonKept),
  jpsc: groupByUrl(jpsc), jOther: groupByUrl(jOther), jJobs: groupByUrl(jJobs),
}, null, 1));

export { block, updatesTable, summaryTable, futureTable, groupByUrl, vols, LEGEND, sum, inr, EXAM_NAME, PAGE };
globalThis.__gen = { block, updatesTable, summaryTable, futureTable, groupByUrl, vols, LEGEND, sum, inr, EXAM_NAME, PAGE, cgl, sscWide, sscTools, commonKept, jpsc, jOther, jJobs, sscFuture, sscKept, jpscKept, mixed, rejected, counts, kept };
