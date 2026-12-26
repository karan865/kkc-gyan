// Writes README + page-plan Markdown files. Run: node plans.mjs <outDir>
import fs from 'node:fs';
import path from 'node:path';
import './generate.mjs';

const OUT = process.argv[2];
const G = globalThis.__gen;
const { block, updatesTable, summaryTable, futureTable, groupByUrl, vols, LEGEND, sum, inr, counts, rejected, mixed } = G;
const D = (...p) => path.join(OUT, ...p);
const w = (file, text) => fs.writeFileSync(file, text.replace(/\n{3,}/g, '\n\n'), 'utf8');

const reasonTable = (rows) => {
  const m = {};
  for (const r of rows) { m[r.reason] = m[r.reason] || { n: 0, v: 0 }; m[r.reason].n++; m[r.reason].v += r.volume; }
  return ['| Why removed | Keywords | Searches/mo |', '|---|---:|---:|', ...Object.entries(m).sort((a, b) => b[1].v - a[1].v).map(([k, v]) => `| ${k} | ${v.n} | ${inr(v.v)} |`)].join('\n');
};
const bySection = (groups, sec) => groups.filter((g) => g.section === sec);
const blocks = (groups, opts) => groups.map((g) => block(g, opts)).join('\n');
const stat = (rows, f) => { const a = rows.filter(f); return `${a.length} keywords · ${inr(sum(a))} searches/mo`; };

// =================================================================== SSC
{
  const cglG = groupByUrl(G.cgl);
  const wideG = groupByUrl(G.sscWide);
  const toolG = groupByUrl(G.sscTools);
  const cgl = G.cgl;
  const t = `# SSC — filtered keywords → pages to build

Source: Semrush export in \`all Exported keywords/SSC-CGL keywords/\` (24 files, 2,400 rows → 1,670 unique). After filtering for a **brand-new site (authority ≈ 1)**, ${counts.ssc_all} keywords are kept for SSC pages and ${counts.common} exam-neutral ones moved to \`../COMMON/\`. ${counts.ssc_rej} were removed (each with a reason) and ${counts.ssc_mixed} need a manual SERP check.

## Files in this folder

| File | What's inside | Rows |
|---|---|---:|
| \`00_ssc_ALL-kept.csv\` | Every kept SSC keyword with its page + URL (master list) | ${counts.ssc_all} |
| \`01_ssc-cgl_practice-mock-pyq.csv\` | SSC CGL mock tests, sectional tests, PYQ, practice, daily quiz | ${counts.cgl_practice} |
| \`02_ssc-cgl_exam-info.csv\` | SSC CGL syllabus, pattern, eligibility, salary, cut-off, preparation, books | ${counts.cgl_info} |
| \`03_ssc-cgl_exam-updates.csv\` | SSC CGL notification, dates, admit card, result, answer key (Phase 3) | ${counts.cgl_updates} |
| \`04_ssc_tools_typing-and-photo.csv\` | Typing test + photo/signature resizer tools (all SSC exams) | ${counts.ssc_tools} |
| \`05_ssc-wide_pages.csv\` | Commission-level pages: /ssc/ hub, SSC mock tests, SSC GK/maths question bank, calendar | ${counts.ssc_wide} |
| \`06_ssc_future-exams_gd-chsl-mts-cpo-je-steno.csv\` | Exams we will add later (GD, CHSL, MTS, CPO, JE, Steno, Selection Post, Delhi Police) | ${counts.ssc_future} |
| \`07_ssc_mixed-intent_check-serp-first.csv\` | Keywords shared with 10th-board "SSC" — check Google before targeting | ${counts.ssc_mixed} |
| \`08_ssc_rejected.csv\` | Everything removed, with the reason | ${counts.ssc_rej} |

${LEGEND}

## 1. Headline numbers (SSC CGL only)

- **Quick wins (P1, KD ≤ 20, not news):** ${stat(cgl, (x) => x.priority === 'P1')}
- **Next (P2, KD 21–29, not news):** ${stat(cgl, (x) => x.priority === 'P2')}
- **Long-term pillars (P3, KD 30+):** ${stat(cgl, (x) => x.priority === 'P3')}
- **News / updates (Phase 3):** ${stat(cgl, (x) => x.priority.endsWith('news'))}
- Biggest single quick wins: "ssc cgl syllabus 2026" (33,100 · KD 8), "ssc cgl qualification" (27,100 · KD 20), "ssc cgl practice quiz" (27,100 · KD 13), "ssc cgl cut off 2024" (14,800 · KD 19), "ssc cgl mock test" (12,100 · KD 15), "ssc cgl typing test" (12,100 · KD 7).

**Reading the numbers:** info pages (syllabus, eligibility, cut-off) carry most of the search volume. Practice pages (mock, quiz, PYQ) carry less volume, but those visitors come back daily. That split is why the architecture doc recommends a **hybrid** site. See \`../../WEBSITE_ARCHITECTURE_AND_TRAFFIC_PLAN.md\`.

## 2. SSC CGL — all pages at a glance

${summaryTable(cglG)}

## 3. SSC CGL — page-by-page plan

### 3a. Practice & mock tests (our core product — build first)

${blocks(bySection(cglG, 'Practice & mock tests'))}

### 3b. Tools

${blocks(bySection(cglG, 'Tools'))}

### 3c. Exam information pages

${blocks(bySection(cglG, 'Exam info'))}

### 3d. Exam updates (Phase 3 — only when we can update on the same day)

These have huge volume, but the official site and big news portals own them, and they need same-day updates. Make **one evergreen URL per type** (no year in the URL) and refresh it every cycle.

${updatesTable(bySection(cglG, 'Exam updates'))}

## 4. SSC-wide pages (shared by every SSC exam)

These are not tied to CGL. When CHSL/MTS/GD are added they get linked from here automatically.

${blocks(wideG.filter((g) => g.section !== 'Exam updates'), { maxRows: 8 })}

**SSC-wide updates (Phase 3):**

${updatesTable(wideG.filter((g) => g.section === 'Exam updates'))}

## 5. Tools (one tool, many exam presets)

${blocks(toolG, { maxRows: 16 })}

## 6. Future SSC exams — what the data says to add next

Every future exam gets the **same page set** as CGL: hub, syllabus, exam-pattern, eligibility, salary, cut-off, mock-test, sectional tests, PYQ, daily quiz, plus a preset in each tool. That repeatable set is the reason the URL plan is \`/<exam-slug>/<page>/\`.

${futureTable(G.sscFuture.concat(G.sscTools.filter((x) => x.exam !== 'ssc' && x.exam !== 'ssc-cgl')))}

**Recommendation:**
1. **SSC GD Constable next.** It has the biggest low-KD practice demand of any SSC exam: "ssc gd mock test" (12,100 · KD 13), "ssc gd mock test 2026" (6,600 · KD 9), plus ~25 more mock/online-test keywords at KD 5–17. Its info pages also have big volume ("ssc gd age limit" 33,100 · KD 16, "ssc gd salary" 22,200 · KD 18). The syllabus is 10th-level GK, maths, reasoning and English/Hindi, so the CGL bank needs easier questions plus a Hindi translation.
2. **SSC CHSL second.** About 70% of its syllabus overlaps with CGL Tier 1, so the bank is largely reusable. Low-KD mocks: "free ssc chsl mock test" (1,600 · KD 10), "ssc chsl mock test" (5,400 · KD 13). The typing tool already covers "ssc chsl typing test" (4,400 · KD 7).
3. **SSC MTS third.** "ssc mts" is 450,000/mo at KD 18 (as a hub keyword) and "what is ssc mts" is KD 15. The exam is easy, the audience is huge, and it reuses the GD-level bank.
4. CPO, JE, Steno and Selection Post later. Each needs subject content we don't have (JE = engineering; Steno = shorthand).

## 7. Mixed-intent keywords — check Google first

These look like ours but also match 10th-board "SSC" (Maharashtra/AP/Telangana/Bangladesh). Open Google India in incognito. Target the keyword only if most top results are Staff Selection Commission pages.

| Keyword | Searches/mo | KD |
|---|---:|---:|
${mixed.sort((a, b) => b.volume - a.volume).map((x) => `| ${x.keyword} | ${inr(x.volume)} | ${x.kd} |`).join('\n')}

## 8. What we removed and why

${reasonTable(rejected.ssc)}

**Main lesson:** about 300 of the exported "SSC" keywords were really about the 10th-class board (Maharashtra SSC results, AP/TS hall tickets, Bangladesh SSC maths). Future exports should use negative keywords: \`-board -maharashtra -10th -result -hall ticket -bangla\`.

## 9. Content gaps found while mapping (fix before indexing those pages)

- **No Hindi in the SSC bank** (0 of 1,709 Tier-1 questions). Hindi searches ("ssc cgl mock test in hindi", "ssc cgl syllabus in hindi", "ssc math question in hindi") have no matching content yet.
- **Empty topics:** average, time & work, simple interest, data interpretation (Maths); venn diagram (Reasoning); direct-indirect, fill in the blanks, cloze test, reading comprehension (English); static GK has only 2 questions. "average questions for ssc" alone is 6,600/mo.
- **Tier 2:** only Maths has questions (265). Reasoning, English, GA and Computer are empty, so build no Tier 2 mocks yet.
- **PYQ metadata:** questions carry the year (2023/2024) but not the shift/date. People search for shift-wise papers, and 2025 papers are missing ("ssc cgl question paper 2025" 6,600 · KD 27).
`;
  w(D('SSC', 'SSC_PAGE_PLAN.md'), t);
}

// =================================================================== JPSC
{
  const jG = groupByUrl(G.jpsc);
  const oG = groupByUrl(G.jOther);
  const jobsG = groupByUrl(G.jJobs);
  const j = G.jpsc;
  const JEXTRA = {
    syllabus: { build: ['Prelims: Paper 1 (General Studies) + Paper 2 (Jharkhand-specific GS) — topic tables', 'Mains: all 6 papers (language, literature, GS papers) — tables with marks', 'Every Prelims topic links to its practice page with question count', '**Hindi version is a must** — "jpsc syllabus in hindi" (1,300 · KD 16), "jpsc syllabus pdf in hindi download" (590 · KD 18) and similar', 'PDF download (English + Hindi)'] },
    pyq: { build: ['Prelims papers by cycle (6th JPSC 2016 … 14th JPSC 2026) — Paper 1 and Paper 2', 'Attempt as a timed test or read with answers + explanations (Hindi + English)', 'Mains papers: show the question paper + model-answer pointers (Mains is descriptive, not MCQ)', 'PDF download'], needs: 'Bank has PYQs tagged 2016/2021/2024 (~300). Add the 14th JPSC Prelims (April 2026) paper — "jpsc question paper 2026" (720 · KD 25). Verify which cycle each year belongs to before labelling.' },
    hub: { build: ['"What is JPSC" (full form in English + Hindi; also answers "jpsc kya hai", "jpsc full form in hindi")', 'JPSC Civil Services at a glance: posts (JAS, JPS, etc.), stages, eligibility, current cycle (14th CCE)', 'Other JPSC exams list → CDPO, JET, APO, Assistant Professor, AE, FRO (each becomes its own hub later)', 'Start-practising block: Prelims mock, Jharkhand GK practice, PYQ', 'FAQ'] },
  };
  const t = `# JPSC — filtered keywords → pages to build

Source: Semrush export in \`all Exported keywords/jpsc keywords/\` (7 files, 700 rows → 536 unique). After filtering for a **brand-new site**, ${counts.jpsc_all} keywords are kept and ${counts.jpsc_rej} removed (each with a reason).

## Files in this folder

| File | What's inside | Rows |
|---|---|---:|
| \`00_jpsc_ALL-kept.csv\` | Every kept keyword with page + URL (master list) | ${counts.jpsc_all} |
| \`01_jpsc_practice-pyq.csv\` | JPSC PYQ, practice, question bank | ${counts.jpsc_practice} |
| \`02_jpsc_exam-info.csv\` | JPSC syllabus, pattern, eligibility, salary/posts, cut-off, books, notes, preparation | ${counts.jpsc_info} |
| \`03_jpsc_exam-updates.csv\` | JPSC notification, dates, admit card, answer key, result, vacancy (Phase 3) | ${counts.jpsc_updates} |
| \`04_jpsc_other-exams_cdpo-jet-apo-etc_future.csv\` | Other exams JPSC conducts: CDPO, JET, APO, Assistant Professor, AE, FRO, Judiciary… | ${counts.jpsc_other} |
| \`05_jharkhand-jobs-and-jssc_future.csv\` | JSSC + "Jharkhand govt jobs / vacancy" keywords (future) | ${counts.jpsc_jobs} |
| \`06_jpsc_rejected.csv\` | Everything removed, with the reason | ${counts.jpsc_rej} |

${LEGEND}

## 1. Headline numbers (JPSC Civil Services)

- **Quick wins (P1):** ${stat(j, (x) => x.priority === 'P1')}
- **Next (P2):** ${stat(j, (x) => x.priority === 'P2')}
- **Long-term (P3):** ${stat(j, (x) => x.priority === 'P3')}
- **News / updates:** ${stat(j, (x) => x.priority.endsWith('news'))}

JPSC volumes are about 10× smaller than SSC CGL's, but competition is much lower and the audience is concentrated (Jharkhand, Hindi-first). Our bank is strongest here in two areas: **Jharkhand GK (1,056 questions, 996 in Hindi)** and **History (986, 896 in Hindi)**. Few sites have that much bilingual Jharkhand content, and the same Jharkhand GK bank serves **JPSC, JSSC CGL, Jharkhand Police and JPSC CDPO**. That is why the plan proposes a shared \`/jharkhand-gk/\` section (see §5).

## 2. JPSC — all pages at a glance

${summaryTable(jG)}

## 3. JPSC — page-by-page plan

### 3a. Practice & PYQ

${jG.filter((g) => g.section === 'Practice & mock tests').map((g) => block(g, { extra: JEXTRA[g.pageKey] || {} })).join('\n')}

#### \`/jpsc/mock-test/\` — Prelims mock tests (not in the export, but needed)

- **Build in:** Phase 1
- **Put on the page:** full Prelims Paper 1 and Paper 2 mocks in the real JPSC pattern (100 Q · 200 marks · 2 h, no negative marking per our paper config), subject-wise tests, Hindi/English toggle.
- **Why:** the export has no "jpsc mock test" rows. The seed list was probably too narrow, not a sign of zero demand. Re-check the volume in Semrush (see README → "Research next").

### 3b. Exam information pages

${jG.filter((g) => g.section === 'Exam info').map((g) => block(g, { extra: JEXTRA[g.pageKey] || {} })).join('\n')}

### 3c. Exam updates (Phase 3)

${updatesTable(jG.filter((g) => g.section === 'Exam updates'))}

## 4. Other exams conducted by JPSC (future exam hubs)

Each becomes \`/<slug>/\` with the standard page set once we have questions for it. **JPSC CDPO is the clear first pick:** "jpsc cdpo" is 8,100/mo at KD 24, and "cdpo jharkhand" / "jharkhand cdpo" are KD 17–19. Its syllabus overlaps heavily with JPSC Prelims GS and Jharkhand GK, so the existing bank covers most of it.

${futureTable(G.jOther)}

${blocks(oG.filter((g) => g.section !== 'Exam updates'), { maxRows: 6 })}

**Their update pages (Phase 3):**

${updatesTable(oG.filter((g) => g.section === 'Exam updates'))}

## 5. Jharkhand jobs + JSSC (future section)

"Jharkhand vacancy 2026" style keywords are a **job-alert** business (like sarkariresult / freejobalert). That model needs daily updates and is dominated by very strong domains, so it is **not** recommended now. JSSC exams (JSSC CGL, Jharkhand Police) are recommended as **exams**, because they reuse our Jharkhand GK bank. The export here has almost only JSSC navigational keywords, so research them separately (README → "Research next").

${futureTable(G.jJobs)}

**Proposed shared section:** \`/jharkhand-gk/\` (hub) → \`/jharkhand-gk/<topic>/\` (history, tribes, rivers & minerals, schemes, land laws CNT/SPT, movement, folk culture …). Every Jharkhand exam (JPSC, JSSC CGL, Jharkhand Police, CDPO) links to it. That builds one strong topical cluster instead of four thin ones.

## 6. What we removed and why

${reasonTable(rejected.jpsc)}

## 7. Content gaps found while mapping

- **JPSC Prelims Paper 2 (Jharkhand-specific GS) is thin:** most sub-topics have 0–19 questions. **Quick fix:** re-tag the 1,056 Jharkhand GK questions (now under GS1 "Jharkhand-Specific Awareness") into the GS2 sub-topics (history of Jharkhand, movement, folk culture, land laws, schemes, forests …). That fills Paper 2 without new writing.
- **Mains = 0 questions.** Mains is descriptive, so offer papers + model answers + notes, not MCQ practice.
- **English coverage:** most JPSC questions outside History/Jharkhand GK have no Hindi, and most Hindi-heavy subjects have no English. JPSC students search in both languages.
- **14th JPSC (2026) paper** is not in the bank yet.
`;
  w(D('JPSC', 'JPSC_PAGE_PLAN.md'), t);
}

// =================================================================== COMMON
{
  const cG = groupByUrl(G.commonKept);
  const t = `# COMMON — exam-neutral keywords (all exams)

These came from the SSC export but name **no exam** ("mock test", "reasoning mock test", "cbt mock test", "online exam demo"). They belong to pages that serve every exam, so they keep working as exams are added.

File: \`01_common_all-exam-pages.csv\` (${counts.common} keywords).

${LEGEND}

## Pages

${summaryTable(cG)}

${blocks(cG, { maxRows: 12 })}

### Note on "mock test" (60,500/mo · KD 29)

The head term is a long-term target for \`/mock-test/\` (an all-exams mock directory). It ranks only once the site has many exam hubs and links. The **quick wins** here are the subject tests: "reasoning mock test" (5,400 · KD 10), "reasoning mock test free" (2,900 · KD 10), "free reasoning mock test" (210 · KD 6). Add the CBT demo too, since we already own the interface ("online exam demo test" 1,000 · KD 17, "cbt exam practice" 480 · KD 12).
`;
  w(D('COMMON', 'COMMON_PAGE_PLAN.md'), t);
}

// =================================================================== README
{
  const all = [...G.kept.ssc, ...G.kept.jpsc];
  const t = `# Filtered keywords — start here

**What this is:** the Semrush exports in \`../all Exported keywords/\` (3,100 rows → 2,206 unique keywords), filtered for **our site as it is today**: a brand-new domain (authority ≈ 1), free practice + mock-test platform, SSC CGL + JPSC now, more exams later.

**Result:** ${all.length} keywords kept, ${counts.ssc_rej + counts.jpsc_rej} removed (each with a reason), ${counts.ssc_mixed} flagged "check Google first". Every kept keyword is mapped to **a page and a proposed URL**, so each CSV doubles as a build list.

## Folder map

\`\`\`
filtered-keywords/
├── README.md                      ← this file
├── SSC/
│   ├── SSC_PAGE_PLAN.md           ← page-by-page plan for SSC CGL + SSC-wide pages + future SSC exams
│   ├── 00_ssc_ALL-kept.csv
│   ├── 01_ssc-cgl_practice-mock-pyq.csv
│   ├── 02_ssc-cgl_exam-info.csv
│   ├── 03_ssc-cgl_exam-updates.csv
│   ├── 04_ssc_tools_typing-and-photo.csv
│   ├── 05_ssc-wide_pages.csv
│   ├── 06_ssc_future-exams_gd-chsl-mts-cpo-je-steno.csv
│   ├── 07_ssc_mixed-intent_check-serp-first.csv
│   └── 08_ssc_rejected.csv
├── JPSC/
│   ├── JPSC_PAGE_PLAN.md          ← page-by-page plan for JPSC + other JPSC exams + Jharkhand
│   ├── 00_jpsc_ALL-kept.csv
│   ├── 01_jpsc_practice-pyq.csv
│   ├── 02_jpsc_exam-info.csv
│   ├── 03_jpsc_exam-updates.csv
│   ├── 04_jpsc_other-exams_cdpo-jet-apo-etc_future.csv
│   ├── 05_jharkhand-jobs-and-jssc_future.csv
│   └── 06_jpsc_rejected.csv
└── COMMON/
    ├── COMMON_PAGE_PLAN.md        ← exam-neutral pages (/mock-test/, CBT demo, subject tests)
    └── 01_common_all-exam-pages.csv
\`\`\`

The overall architecture, the "test platform vs information pages" decision and the feature list are in **\`../WEBSITE_ARCHITECTURE_AND_TRAFFIC_PLAN.md\`**.

## How the filter worked

1. **Merged + de-duplicated** all CSVs per folder (same keyword in several files → one row).
2. **Removed off-topic and unwinnable keywords:** 10th-board "SSC" (Maharashtra/AP/Telangana/Bangladesh), cricket and other "SSC" meanings, competitor or YouTuber brand names, official-site navigation (\`ssc.gov.in\`, \`jssc.nic.in\`…), leak gossip, other states' commissions.
3. **Removed expired years:** e.g. "ssc cgl admit card 2023". Old years were **kept** where they still matter: cut-off history, previous-year papers, and mock tests (someone searching "ssc cgl mock test 2022" still wants a mock today).
4. **Sorted the rest by exam → section → page → URL**, and gave each keyword a priority from Semrush KD:
   - **P1** KD 0–20 → build first
   - **P2** KD 21–29 → next
   - **P3** KD 30+ → build the page, expect rankings later
   - **\\*-news** → time-bound updates, Phase 3
5. **Added notes:** content gaps, "wants PDF", "Hindi query", etc.

## Re-running after a new export

The filter is a set of scripts in \`_scripts/\`. Drop the new Semrush CSVs into \`../all Exported keywords/<folder>/\`, then:

\`\`\`
cd _scripts
node merge.mjs "../../all Exported keywords"
node classify.mjs
node plans.mjs ..
\`\`\`

This regenerates every CSV and page plan. To change a rule (e.g. a new exam or a new "reject" pattern), edit \`classify.mjs\`. The page descriptions live in \`generate.mjs\`.

## Headline numbers (both folders)

| Group | Keywords · searches/mo |
|---|---|
| P1 quick wins (not news) | ${stat(all, (x) => x.priority === 'P1')} |
| P2 (not news) | ${stat(all, (x) => x.priority === 'P2')} |
| P3 long-term (not news) | ${stat(all, (x) => x.priority === 'P3')} |
| News / updates | ${stat(all, (x) => x.priority.endsWith('news'))} |
| Practice & mock pages, P1+P2 | ${stat(all, (x) => x.section === 'Practice & mock tests' && /^P[12]$/.test(x.priority))} |
| Information pages, P1+P2 | ${stat(all, (x) => x.section === 'Exam info' && /^P[12]$/.test(x.priority))} |
| Tools (typing test + photo resizer) | ${stat(all, (x) => x.section === 'Tools')} |
| Hindi queries kept | ${stat(all, (x) => x.lang.startsWith('hi'))} |

**Caveat on KD:** Semrush KD is low for almost every Indian exam keyword, even "ssc mts" (450,000/mo) shows KD 18. The real top 10 is usually the official site plus Testbook, Adda247, Jagran Josh and PW. Use KD to **rank our options against each other**, and before writing any P1 page, look at the live Google India results. If small or new sites appear in the top 10, go ahead.

## Research next (not in these exports — verify volumes in Semrush before building)

The exports were seeded with SSC/JPSC terms, so some obvious opportunities are missing. Check these seeds next:

- **Jharkhand:** jharkhand gk, jharkhand gk in hindi, jharkhand gk questions, jharkhand gk quiz, jssc cgl syllabus, jssc cgl previous year paper, jssc cgl mock test, jharkhand police syllabus, jpsc mock test, jpsc prelims mock test, jpsc test series, jpsc cdpo previous year paper
- **Topic practice (shared bank):** percentage questions, profit and loss questions, time and work questions, simple interest questions, number series reasoning, coding decoding questions, blood relation questions, idioms and phrases for ssc, one word substitution, synonyms antonyms for ssc, polity mcq, history gk questions in hindi
- **Tools:** hindi typing test, ssc cgl age calculator, ssc cgl marks calculator / rank predictor, ssc gd marks calculator, photo resize 20kb to 50kb, jpsc photo signature size
- **Future exams:** ssc gd mock test in hindi, ssc gd gk questions in hindi, ssc chsl previous year paper pdf, ssc mts mock test, rrb ntpc / group d mock test (if railway exams are planned)
- **Export tip:** add negative keywords \`board, maharashtra, 10th, hall ticket, bangla, result\` to SSC seeds, and \`jac, nic, gov\` to Jharkhand seeds.
`;
  w(D('README.md'), t);
}
console.log('plans written');
