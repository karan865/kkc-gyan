# JPSC — filtered keywords → pages to build

Source: Semrush export in `all Exported keywords/jpsc keywords/` (7 files, 700 rows → 536 unique). After filtering for a **brand-new site**, 283 keywords are kept and 253 removed (each with a reason).

## Files in this folder

| File | What's inside | Rows |
|---|---|---:|
| `00_jpsc_ALL-kept.csv` | Every kept keyword with page + URL (master list) | 283 |
| `01_jpsc_practice-pyq.csv` | JPSC PYQ, practice, question bank | 22 |
| `02_jpsc_exam-info.csv` | JPSC syllabus, pattern, eligibility, salary/posts, cut-off, books, notes, preparation | 82 |
| `03_jpsc_exam-updates.csv` | JPSC notification, dates, admit card, answer key, result, vacancy (Phase 3) | 59 |
| `04_jpsc_other-exams_cdpo-jet-apo-etc_future.csv` | Other exams JPSC conducts: CDPO, JET, APO, Assistant Professor, AE, FRO, Judiciary… | 82 |
| `05_jharkhand-jobs-and-jssc_future.csv` | JSSC + "Jharkhand govt jobs / vacancy" keywords (future) | 38 |
| `06_jpsc_rejected.csv` | Everything removed, with the reason | 253 |

**How to read the columns** (same in every CSV)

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
| cpc | cost-per-click as exported by Semrush — use it only to compare keywords (higher = more commercial) |

## 1. Headline numbers (JPSC Civil Services)

- **Quick wins (P1):** 28 keywords · 10,700 searches/mo
- **Next (P2):** 57 keywords · 27,610 searches/mo
- **Long-term (P3):** 19 keywords · 3,72,320 searches/mo
- **News / updates:** 59 keywords · 93,700 searches/mo

JPSC volumes are about 10× smaller than SSC CGL's, but competition is much lower and the audience is concentrated (Jharkhand, Hindi-first). Our bank is strongest here in two areas: **Jharkhand GK (1,056 questions, 996 in Hindi)** and **History (986, 896 in Hindi)**. Few sites have that much bilingual Jharkhand content, and the same Jharkhand GK bank serves **JPSC, JSSC CGL, Jharkhand Police and JPSC CDPO**. That is why the plan proposes a shared `/jharkhand-gk/` section (see §5).

## 2. JPSC — all pages at a glance

| # | URL | Page | Phase | KW | P1 searches | P1+P2 searches | All searches |
|---:|---|---|:-:|---:|---:|---:|---:|
| 1 | `/jpsc/` | Exam hub (overview) | 1 | 19 | 110 | 2,160 | 3,48,460 |
| 2 | `/jpsc/practice/` | Practice hub | 1 | 1 | 0 | 880 | 880 |
| 3 | `/jpsc/previous-year-papers/` | Previous year papers (PYQ) | 1 | 19 | 1,670 | 7,970 | 22,770 |
| 4 | `/jpsc/previous-year-papers/2024/` | Previous year papers (PYQ) | 1 | 1 | 0 | 170 | 170 |
| 5 | `/jpsc/previous-year-papers/2026/` | Previous year papers (PYQ) | 1 | 1 | 0 | 720 | 720 |
| 6 | `/jpsc/syllabus/` | Syllabus | 1 | 22 | 2,570 | 11,660 | 22,460 |
| 7 | `/jpsc/exam-pattern/` | Exam pattern | 1 | 1 | 1,000 | 1,000 | 1,000 |
| 8 | `/jpsc/eligibility/` | Eligibility (age, qualification, attempts) | 1 | 8 | 2,010 | 5,200 | 5,410 |
| 9 | `/jpsc/cut-off/` | Cut-off (history) | 1 | 13 | 1,450 | 3,760 | 3,970 |
| 10 | `/jpsc/salary/` | Salary & posts | 2 | 5 | 350 | 2,050 | 2,050 |
| 11 | `/jpsc/how-to-apply/` | How to apply (form guide) | 2 | 1 | 0 | 110 | 110 |
| 12 | `/jpsc/preparation/` | Preparation guide / strategy | 2 | 6 | 1,010 | 1,120 | 1,120 |
| 13 | `/jpsc/books/` | Best books | 2 | 3 | 0 | 870 | 870 |
| 14 | `/jpsc/notes/` | Notes | 2 | 3 | 530 | 530 | 530 |
| 15 | `/jpsc/toppers/` | Toppers | 3 | 1 | 0 | 110 | 110 |
| 16 | `/jpsc/notification/` | Notification & exam dates (updates page) | 3 | 30 | 1,730 | 25,440 | 50,660 |
| 17 | `/jpsc/admit-card/` | Admit card & exam city (updates page) | 3 | 11 | 0 | 12,170 | 22,280 |
| 18 | `/jpsc/answer-key/` | Answer key (updates page → later a marks calculator) | 3 | 5 | 320 | 5,700 | 5,700 |
| 19 | `/jpsc/result/` | Result (updates page) | 3 | 8 | 590 | 7,390 | 9,960 |
| 20 | `/jpsc/vacancy/` | Vacancy / recruitment (updates page) | 3 | 5 | 0 | 1,200 | 5,100 |

## 3. JPSC — page-by-page plan

### 3a. Practice & PYQ

#### `/jpsc/practice/` — Practice hub

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 0 · P2 880 · P3 0
- **Main keyword (title/H1):** "jpsc question" — 880/mo, KD 23
- **Put on the page:**
  - All subjects → topics for this exam
  - Practice sets (10/25 questions) + PDF option
- **Needs:** hierarchy.json.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc question | 880 | 23 | P2 |

#### `/jpsc/previous-year-papers/` — Previous year papers (PYQ)

- **Build in:** Phase 1 · **Keywords:** 19 · **Searches/month:** P1 1,670 · P2 6,300 · P3 14,800
- **Main keyword (title/H1):** "jpsc previous year question paper" — 1,900/mo, KD 27
- **Put on the page:**
  - Prelims papers by cycle (6th JPSC 2016 … 14th JPSC 2026) — Paper 1 and Paper 2
  - Attempt as a timed test or read with answers + explanations (Hindi + English)
  - Mains papers: show the question paper + model-answer pointers (Mains is descriptive, not MCQ)
  - PDF download
- **Needs:** Bank has PYQs tagged 2016/2021/2024 (~300). Add the 14th JPSC Prelims (April 2026) paper — "jpsc question paper 2026" (720 · KD 25). Verify which cycle each year belongs to before labelling.
- **Notes from the keywords:** Mains is descriptive — offer question papers + model answers, not MCQ; wants PDF → offer a printable / downloadable version; Hindi query → needs Hindi version of the page

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc mains question paper | 1,300 | 19 | P1 |
| 6th jpsc pt question paper 2 pdf download | 260 | 19 | P1 |
| jpsc mains paper | 110 | 20 | P1 |
| jpsc previous year question paper | 1,900 | 27 | P2 |
| jpsc question paper | 590 | 24 | P2 |
| jpsc question paper with answer | 590 | 23 | P2 |
| jpsc previous year question | 480 | 23 | P2 |
| jpsc previous year question papers with answers pdf | 480 | 23 | P2 |
| jpsc pyq prelims | 480 | 24 | P2 |
| jpsc pyq | 390 | 24 | P2 |
| … +9 more in the CSV | | | |

#### `/jpsc/previous-year-papers/2024/` — Previous year papers (PYQ)

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 0 · P2 170 · P3 0
- **Main keyword (title/H1):** "jpsc question paper 2024" — 170/mo, KD 23
- **Put on the page:**
  - Prelims papers by cycle (6th JPSC 2016 … 14th JPSC 2026) — Paper 1 and Paper 2
  - Attempt as a timed test or read with answers + explanations (Hindi + English)
  - Mains papers: show the question paper + model-answer pointers (Mains is descriptive, not MCQ)
  - PDF download
- **Needs:** Bank has PYQs tagged 2016/2021/2024 (~300). Add the 14th JPSC Prelims (April 2026) paper — "jpsc question paper 2026" (720 · KD 25). Verify which cycle each year belongs to before labelling.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc question paper 2024 | 170 | 23 | P2 |

#### `/jpsc/previous-year-papers/2026/` — Previous year papers (PYQ)

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 0 · P2 720 · P3 0
- **Main keyword (title/H1):** "jpsc question paper 2026" — 720/mo, KD 25
- **Put on the page:**
  - Prelims papers by cycle (6th JPSC 2016 … 14th JPSC 2026) — Paper 1 and Paper 2
  - Attempt as a timed test or read with answers + explanations (Hindi + English)
  - Mains papers: show the question paper + model-answer pointers (Mains is descriptive, not MCQ)
  - PDF download
- **Needs:** Bank has PYQs tagged 2016/2021/2024 (~300). Add the 14th JPSC Prelims (April 2026) paper — "jpsc question paper 2026" (720 · KD 25). Verify which cycle each year belongs to before labelling.
- **Notes from the keywords:** content gap: add the 14th JPSC (2026) prelims paper

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc question paper 2026 | 720 | 25 | P2 |

#### `/jpsc/mock-test/` — Prelims mock tests (not in the export, but needed)

- **Build in:** Phase 1
- **Put on the page:** full Prelims Paper 1 and Paper 2 mocks in the real JPSC pattern (100 Q · 200 marks · 2 h, no negative marking per our paper config), subject-wise tests, Hindi/English toggle.
- **Why:** the export has no "jpsc mock test" rows. The seed list was probably too narrow, not a sign of zero demand. Re-check the volume in Semrush (see README → "Research next").

### 3b. Exam information pages

#### `/jpsc/` — Exam hub (overview)

- **Build in:** Phase 1 · **Keywords:** 19 · **Searches/month:** P1 110 · P2 2,050 · P3 3,46,300
- **Main keyword (title/H1):** "jpsc kya hai" — 590/mo, KD 28
- **Put on the page:**
  - "What is JPSC" (full form in English + Hindi; also answers "jpsc kya hai", "jpsc full form in hindi")
  - JPSC Civil Services at a glance: posts (JAS, JPS, etc.), stages, eligibility, current cycle (14th CCE)
  - Other JPSC exams list → CDPO, JET, APO, Assistant Professor, AE, FRO (each becomes its own hub later)
  - Start-practising block: Prelims mock, Jharkhand GK practice, PYQ
  - FAQ
- **Needs:** SSC CGL and JPSC hubs exist today at /exam/ssc-cgl/ and /exam/jpsc/ — move them to the new URL (301 redirect) and keep them fully server-rendered. New exams get this page generated from the exam config.
- **Notes from the keywords:** Hindi query → needs Hindi version of the page

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc means | 110 | 10 | P1 |
| jpsc kya hai | 590 | 28 | P2 |
| jpsc comes under which ministry | 390 | 28 | P2 |
| jpsc civil services 2026 | 320 | 28 | P2 |
| jpsc ka full form kya hai | 320 | 29 | P2 |
| jpsc prelims | 260 | 26 | P2 |
| jpsc ka matlab kya hota hai | 170 | 26 | P2 |
| jpsc | 3,01,000 | 40 | P3 |
| jpsc full form | 18,100 | 32 | P3 |
| jharkhand psc | 8,100 | 36 | P3 |
| … +9 more in the CSV | | | |

#### `/jpsc/syllabus/` — Syllabus

- **Build in:** Phase 1 · **Keywords:** 22 · **Searches/month:** P1 2,570 · P2 9,090 · P3 10,800
- **Main keyword (title/H1):** "jpsc syllabus pdf" — 2,400/mo, KD 25
- **Put on the page:**
  - Prelims: Paper 1 (General Studies) + Paper 2 (Jharkhand-specific GS) — topic tables
  - Mains: all 6 papers (language, literature, GS papers) — tables with marks
  - Every Prelims topic links to its practice page with question count
  - **Hindi version is a must** — "jpsc syllabus in hindi" (1,300 · KD 16), "jpsc syllabus pdf in hindi download" (590 · KD 18) and similar
  - PDF download (English + Hindi)
- **Needs:** Official syllabus text; topic → question-count map from hierarchy.json; PYQ topic counts.
- **Notes from the keywords:** Hindi query → needs Hindi version of the page; wants PDF → offer a printable / downloadable version

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc syllabus in hindi | 1,300 | 16 | P1 |
| jpsc syllabus pdf in hindi download | 590 | 18 | P1 |
| jpsc mains syllabus in hindi pdf | 260 | 16 | P1 |
| jpsc mains syllabus pdf | 210 | 20 | P1 |
| jpsc syllabus pdf in hindi | 210 | 14 | P1 |
| jpsc syllabus pdf | 2,400 | 25 | P2 |
| jpsc syllabus 2026 | 1,900 | 26 | P2 |
| jpsc mains syllabus | 1,600 | 22 | P2 |
| jpsc ka syllabus | 480 | 28 | P2 |
| jpsc pt syllabus | 480 | 24 | P2 |
| … +12 more in the CSV | | | |

#### `/jpsc/exam-pattern/` — Exam pattern

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 1,000 · P2 0 · P3 0
- **Main keyword (title/H1):** "jpsc exam pattern" — 1,000/mo, KD 17
- **Put on the page:**
  - Tables per tier/paper: questions, marks, time, negative marking, sectional timing
  - Selection process step by step
  - Short FAQ: interview? calculator? descriptive paper? normalisation?
  - CTA: "Take a free mock in this exact pattern"
- **Needs:** Official notice. Paper config already exists in src/site/lib/paperConfig.ts — reuse it so pages and mocks never disagree.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc exam pattern | 1,000 | 17 | P1 |

#### `/jpsc/eligibility/` — Eligibility (age, qualification, attempts)

- **Build in:** Phase 1 · **Keywords:** 8 · **Searches/month:** P1 2,010 · P2 3,190 · P3 210
- **Main keyword (title/H1):** "age limit for jpsc" — 1,900/mo, KD 17
- **Put on the page:**
  - Post-wise age limit table + category relaxation table
  - Qualification per post (incl. final-year students)
  - Number of attempts
  - #physical-medical section: height/chest/running/medical standards where the exam has them
  - Small age-calculator widget ("Am I eligible on the cut-off date?")
- **Needs:** Official notice. Age calculator is a tiny client-side island.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| age limit for jpsc | 1,900 | 17 | P1 |
| jpsc age limit for st | 110 | 14 | P1 |
| jpsc age limit | 1,900 | 28 | P2 |
| jpsc age limit for general | 480 | 27 | P2 |
| jpsc eligibility | 390 | 27 | P2 |
| jpsc age limit for obc | 210 | 25 | P2 |
| jpsc eligibility criteria | 210 | 22 | P2 |
| jpsc qualification | 210 | 30 | P3 |

#### `/jpsc/cut-off/` — Cut-off (history)

- **Build in:** Phase 1 · **Keywords:** 13 · **Searches/month:** P1 1,450 · P2 2,310 · P3 210
- **Main keyword (title/H1):** "jpsc cut off prelims 2021" — 720/mo, KD 27
- **Put on the page:**
  - Year-wise, category-wise, tier-wise cut-off tables (one page holds all years — do NOT make one page per year)
  - "Compare your mock score with past cut-offs" — links our mock results to real cut-offs
  - Expected cut-off only when we have a real basis
- **Needs:** Official cut-off PDFs (past 4–6 years).

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc pre cut off | 480 | 17 | P1 |
| jpsc prelims cut off 2020 | 320 | 13 | P1 |
| jpsc expected cutoff | 260 | 15 | P1 |
| jpsc previous year cut off prelims | 170 | 19 | P1 |
| 6th jpsc prelims cut off marks | 110 | 20 | P1 |
| jpsc mains cut off | 110 | 19 | P1 |
| jpsc cut off prelims 2021 | 720 | 27 | P2 |
| jpsc cut off | 480 | 29 | P2 |
| jpsc cut off prelims 2016 | 390 | 23 | P2 |
| jpsc cut off marks 2021 prelims | 320 | 28 | P2 |
| … +3 more in the CSV | | | |

#### `/jpsc/salary/` — Salary & posts

- **Build in:** Phase 2 · **Keywords:** 5 · **Searches/month:** P1 350 · P2 1,700 · P3 0
- **Main keyword (title/H1):** "jpsc posts list" — 720/mo, KD 26
- **Put on the page:**
  - Post-wise list: department, pay level, in-hand salary estimate
  - Job profile + promotion path for top posts
  - Salary calculator (pay level + city class + current DA)
- **Needs:** 7th CPC pay matrix, current DA %, HRA rules.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| deputy collector salary in jharkhand | 210 | 19 | P1 |
| jas full form in jharkhand | 140 | 17 | P1 |
| jpsc posts list | 720 | 26 | P2 |
| jpsc posts | 590 | 29 | P2 |
| jpsc salary | 390 | 25 | P2 |

#### `/jpsc/how-to-apply/` — How to apply (form guide)

- **Build in:** Phase 2 · **Keywords:** 1 · **Searches/month:** P1 0 · P2 110 · P3 0
- **Main keyword (title/H1):** "jpsc form fee" — 110/mo, KD 25
- **Put on the page:**
  - Step-by-step registration with screenshots
  - Fee table, documents list
  - Photo/signature rules with a link to our resizer tool
- **Needs:** Official portal steps.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc form fee | 110 | 25 | P2 |

#### `/jpsc/preparation/` — Preparation guide / strategy

- **Build in:** Phase 2 · **Keywords:** 6 · **Searches/month:** P1 1,010 · P2 110 · P3 0
- **Main keyword (title/H1):** "jpsc coaching in ranchi" — 480/mo, KD 19
- **Put on the page:**
  - 3-month and 6-month study plans → each step links to our Plan feature
  - Subject-wise strategy, first-attempt tips, daily routine
  - "Free online coaching" section — honest: a free self-study programme (plan + practice + mocks), not video lectures
- **Needs:** Written by someone who has prepared/cleared the exam (E-E-A-T: show the author).
- **Notes from the keywords:** be honest: free self-study programme, not video coaching; Hindi query → needs Hindi version of the page

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc coaching in ranchi | 480 | 19 | P1 |
| jpsc online coaching | 170 | 20 | P1 |
| jpsc course | 140 | 12 | P1 |
| best jpsc coaching in ranchi | 110 | 12 | P1 |
| jpsc coaching | 110 | 13 | P1 |
| jpsc ki taiyari kaise karen | 110 | 26 | P2 |

#### `/jpsc/books/` — Best books

- **Build in:** Phase 2 · **Keywords:** 3 · **Searches/month:** P1 0 · P2 870 · P3 0
- **Main keyword (title/H1):** "jpsc books" — 590/mo, KD 24
- **Put on the page:**
  - Subject-wise book list with one line on why
  - Free alternatives on our site (practice pages)
  - Optional: affiliate links later (first revenue stream)
- **Needs:** Honest picks; avoid copying competitor lists.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc books | 590 | 24 | P2 |
| jpsc book list | 170 | 23 | P2 |
| jpsc mains book | 110 | 24 | P2 |

#### `/jpsc/notes/` — Notes

- **Build in:** Phase 2 · **Keywords:** 3 · **Searches/month:** P1 530 · P2 0 · P3 0
- **Main keyword (title/H1):** "jpsc notes" — 210/mo, KD 17
- **Put on the page:**
  - Topic notes (start with Jharkhand GK in Hindi)
  - Each note ends with 10 practice questions from the bank
- **Needs:** Original notes; can be generated from our explained questions and edited by hand.
- **Notes from the keywords:** wants PDF → offer a printable / downloadable version; Hindi query → needs Hindi version of the page

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc notes | 210 | 17 | P1 |
| jpsc notes pdf in hindi | 210 | 10 | P1 |
| jpsc mains notes | 110 | 17 | P1 |

#### `/jpsc/toppers/` — Toppers

- **Build in:** Phase 3 · **Keywords:** 1 · **Searches/month:** P1 0 · P2 110 · P3 0
- **Main keyword (title/H1):** "jpsc topper" — 110/mo, KD 29
- **Put on the page:**
  - Toppers list by year with marks
- **Needs:** Official result PDFs.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc topper | 110 | 29 | P2 |

### 3c. Exam updates (Phase 3)

| URL | Page | Keywords | Searches/mo | Top keywords (volume · KD) |
|---|---|---:|---:|---|
| `/jpsc/notification/` | Notification & exam dates (updates page) | 30 | 50,660 | jpsc exam date 2026 (9,900 · 28); jpsc application form 2026 (5,400 · 29); jpsc notification 2026 (5,400 · 28) |
| `/jpsc/admit-card/` | Admit card & exam city (updates page) | 11 | 22,280 | jpsc admit card 2026 (9,900 · 34); jpsc admit card (8,100 · 29); jpsc exam city (1,900 · 25) |
| `/jpsc/answer-key/` | Answer key (updates page → later a marks calculator) | 5 | 5,700 | jharkhand jpsc answer key (2,900 · 25); jpsc answer key 2026 (1,600 · 22); jpsc answer key (880 · 28) |
| `/jpsc/result/` | Result (updates page) | 8 | 9,960 | jpsc result 2026 (2,900 · 24); jpsc result (2,400 · 31); jpsc prelims result 2026 (1,900 · 24) |
| `/jpsc/vacancy/` | Vacancy / recruitment (updates page) | 5 | 5,100 | jpsc vacancy 2026 (1,900 · 32); jpsc recruitment (1,000 · 30); jpsc backlog vacancy 2026 (1,000 · 32) |

## 4. Other exams conducted by JPSC (future exam hubs)

Each becomes `/<slug>/` with the standard page set once we have questions for it. **JPSC CDPO is the clear first pick:** "jpsc cdpo" is 8,100/mo at KD 24, and "cdpo jharkhand" / "jharkhand cdpo" are KD 17–19. Its syllabus overlaps heavily with JPSC Prelims GS and Jharkhand GK, so the existing bank covers most of it.

| Exam | Keywords | All searches/mo | P1+P2 practice/tools (non-news) | P1+P2 info (non-news) | News searches | Best low-KD keywords |
|---|---:|---:|---:|---:|---:|---|
| Jharkhand JET (`/jharkhand-jet/`) | 35 | 41,420 | 0 | 4,030 | 34,790 | jharkhand eligibility test (2,900 · 20); jharkhand set (590 · 18); jharkhand set exam (110 · 17) |
| JPSC CDPO (`/jpsc-cdpo/`) | 9 | 11,570 | 0 | 10,120 | 1,450 | jharkhand cdpo (880 · 19); cdpo jharkhand (720 · 17); jpsc cdpo syllabus (210 · 20); jssc cdpo (210 · 16) |
| JPSC Assistant Professor / Lecturer (`/jpsc-assistant-professor/`) | 11 | 5,440 | 0 | 1,970 | 3,470 | jharkhand assistant professor (390 · 17); jharkhand public service commission assistant professor (110 · 16) |
| JPSC APO (`/jpsc-apo/`) | 6 | 3,290 | 0 | 880 | 1,930 | jharkhand apo (880 · 19) |
| JPSC Assistant Engineer (`/jpsc-ae/`) | 8 | 1,540 | 0 | 940 | 600 | jpsc assistant engineer syllabus (170 · 17) |
| JPSC other posts (FSO, Drug/Factory Inspector) (`/jpsc-other-posts/`) | 4 | 970 | 0 | 490 | 480 | factory inspector jharkhand (140 · 19); food safety officer jharkhand (140 · 20) |
| JPSC Forest Range Officer (`/jpsc-forest/`) | 3 | 970 | 0 | 580 | 390 | jpsc forest range officer (320 · 20) |
| Jharkhand Judiciary (Civil Judge) (`/jharkhand-judiciary/`) | 4 | 770 | 0 | 260 | 510 | — |
| JPSC Departmental Exam (`/jpsc-departmental/`) | 2 | 280 | 0 | 280 | 0 | departmental exam jharkhand (110 · 20) |

#### `/jharkhand-jet/` — Exam hub (overview)

- **Build in:** Phase 1 · **Keywords:** 7 · **Searches/month:** P1 3,600 · P2 430 · P3 2,600
- **Main keyword (title/H1):** "jharkhand eligibility test" — 2,900/mo, KD 20
- **Put on the page:**
  - "What is Jharkhand JET" in 2–3 lines (full form, who conducts it) — answers the "full form / kya hai" searches
  - Exam-at-a-glance table: posts, eligibility, pattern, salary range, next exam date (each row links to its own page)
  - Start-practising block: full mock, daily quiz, subject practice, PYQs
  - FAQ (8–12 real questions from this keyword list)
  - Links to every child page; every child links back here
- **Needs:** SSC CGL and JPSC hubs exist today at /exam/ssc-cgl/ and /exam/jpsc/ — move them to the new URL (301 redirect) and keep them fully server-rendered. New exams get this page generated from the exam config.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jharkhand eligibility test | 2,900 | 20 | P1 |
| jharkhand set | 590 | 18 | P1 |
| jharkhand set exam | 110 | 17 | P1 |
| jet jharkhand eligibility test | 260 | 23 | P2 |
| jharkhand net exam | 170 | 28 | P2 |
| jharkhand jet | 1,600 | 36 | P3 |
| … +1 more in the CSV | | | |

#### `/jharkhand-judiciary/` — Exam hub (overview)

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 0 · P2 260 · P3 0
- **Main keyword (title/H1):** "jpsc civil judge" — 260/mo, KD 21
- **Put on the page:**
  - "What is Jharkhand Judiciary (Civil Judge)" in 2–3 lines (full form, who conducts it) — answers the "full form / kya hai" searches
  - Exam-at-a-glance table: posts, eligibility, pattern, salary range, next exam date (each row links to its own page)
  - Start-practising block: full mock, daily quiz, subject practice, PYQs
  - FAQ (8–12 real questions from this keyword list)
  - Links to every child page; every child links back here
- **Needs:** SSC CGL and JPSC hubs exist today at /exam/ssc-cgl/ and /exam/jpsc/ — move them to the new URL (301 redirect) and keep them fully server-rendered. New exams get this page generated from the exam config.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc civil judge | 260 | 21 | P2 |

#### `/jpsc-ae/` — Exam hub (overview)

- **Build in:** Phase 1 · **Keywords:** 2 · **Searches/month:** P1 0 · P2 490 · P3 0
- **Main keyword (title/H1):** "jpsc assistant engineer" — 320/mo, KD 26
- **Put on the page:**
  - "What is JPSC Assistant Engineer" in 2–3 lines (full form, who conducts it) — answers the "full form / kya hai" searches
  - Exam-at-a-glance table: posts, eligibility, pattern, salary range, next exam date (each row links to its own page)
  - Start-practising block: full mock, daily quiz, subject practice, PYQs
  - FAQ (8–12 real questions from this keyword list)
  - Links to every child page; every child links back here
- **Needs:** SSC CGL and JPSC hubs exist today at /exam/ssc-cgl/ and /exam/jpsc/ — move them to the new URL (301 redirect) and keep them fully server-rendered. New exams get this page generated from the exam config.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc assistant engineer | 320 | 26 | P2 |
| jpsc ae | 170 | 24 | P2 |

#### `/jpsc-apo/` — Exam hub (overview)

- **Build in:** Phase 1 · **Keywords:** 2 · **Searches/month:** P1 880 · P2 0 · P3 480
- **Main keyword (title/H1):** "jharkhand apo" — 880/mo, KD 19
- **Put on the page:**
  - "What is JPSC APO" in 2–3 lines (full form, who conducts it) — answers the "full form / kya hai" searches
  - Exam-at-a-glance table: posts, eligibility, pattern, salary range, next exam date (each row links to its own page)
  - Start-practising block: full mock, daily quiz, subject practice, PYQs
  - FAQ (8–12 real questions from this keyword list)
  - Links to every child page; every child links back here
- **Needs:** SSC CGL and JPSC hubs exist today at /exam/ssc-cgl/ and /exam/jpsc/ — move them to the new URL (301 redirect) and keep them fully server-rendered. New exams get this page generated from the exam config.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jharkhand apo | 880 | 19 | P1 |
| jpsc apo | 480 | 30 | P3 |

#### `/jpsc-assistant-professor/` — Exam hub (overview)

- **Build in:** Phase 1 · **Keywords:** 4 · **Searches/month:** P1 500 · P2 1,470 · P3 0
- **Main keyword (title/H1):** "jpsc assistant professor" — 1,300/mo, KD 24
- **Put on the page:**
  - "What is JPSC Assistant Professor / Lecturer" in 2–3 lines (full form, who conducts it) — answers the "full form / kya hai" searches
  - Exam-at-a-glance table: posts, eligibility, pattern, salary range, next exam date (each row links to its own page)
  - Start-practising block: full mock, daily quiz, subject practice, PYQs
  - FAQ (8–12 real questions from this keyword list)
  - Links to every child page; every child links back here
- **Needs:** SSC CGL and JPSC hubs exist today at /exam/ssc-cgl/ and /exam/jpsc/ — move them to the new URL (301 redirect) and keep them fully server-rendered. New exams get this page generated from the exam config.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jharkhand assistant professor | 390 | 17 | P1 |
| jharkhand public service commission assistant professor | 110 | 16 | P1 |
| jpsc assistant professor | 1,300 | 24 | P2 |
| jharkhand psc assistant professor | 170 | 27 | P2 |

#### `/jpsc-cdpo/` — Exam hub (overview)

- **Build in:** Phase 1 · **Keywords:** 4 · **Searches/month:** P1 1,810 · P2 8,100 · P3 0
- **Main keyword (title/H1):** "jpsc cdpo" — 8,100/mo, KD 24
- **Put on the page:**
  - "What is JPSC CDPO" in 2–3 lines (full form, who conducts it) — answers the "full form / kya hai" searches
  - Exam-at-a-glance table: posts, eligibility, pattern, salary range, next exam date (each row links to its own page)
  - Start-practising block: full mock, daily quiz, subject practice, PYQs
  - FAQ (8–12 real questions from this keyword list)
  - Links to every child page; every child links back here
- **Needs:** SSC CGL and JPSC hubs exist today at /exam/ssc-cgl/ and /exam/jpsc/ — move them to the new URL (301 redirect) and keep them fully server-rendered. New exams get this page generated from the exam config.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jharkhand cdpo | 880 | 19 | P1 |
| cdpo jharkhand | 720 | 17 | P1 |
| jssc cdpo | 210 | 16 | P1 |
| jpsc cdpo | 8,100 | 24 | P2 |

#### `/jpsc-departmental/` — Exam hub (overview)

- **Build in:** Phase 1 · **Keywords:** 2 · **Searches/month:** P1 110 · P2 170 · P3 0
- **Main keyword (title/H1):** "jharkhand departmental exam" — 170/mo, KD 23
- **Put on the page:**
  - "What is JPSC Departmental Exam" in 2–3 lines (full form, who conducts it) — answers the "full form / kya hai" searches
  - Exam-at-a-glance table: posts, eligibility, pattern, salary range, next exam date (each row links to its own page)
  - Start-practising block: full mock, daily quiz, subject practice, PYQs
  - FAQ (8–12 real questions from this keyword list)
  - Links to every child page; every child links back here
- **Needs:** SSC CGL and JPSC hubs exist today at /exam/ssc-cgl/ and /exam/jpsc/ — move them to the new URL (301 redirect) and keep them fully server-rendered. New exams get this page generated from the exam config.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| departmental exam jharkhand | 110 | 20 | P1 |
| jharkhand departmental exam | 170 | 23 | P2 |

#### `/jpsc-forest/` — Exam hub (overview)

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 320 · P2 0 · P3 0
- **Main keyword (title/H1):** "jpsc forest range officer" — 320/mo, KD 20
- **Put on the page:**
  - "What is JPSC Forest Range Officer" in 2–3 lines (full form, who conducts it) — answers the "full form / kya hai" searches
  - Exam-at-a-glance table: posts, eligibility, pattern, salary range, next exam date (each row links to its own page)
  - Start-practising block: full mock, daily quiz, subject practice, PYQs
  - FAQ (8–12 real questions from this keyword list)
  - Links to every child page; every child links back here
- **Needs:** SSC CGL and JPSC hubs exist today at /exam/ssc-cgl/ and /exam/jpsc/ — move them to the new URL (301 redirect) and keep them fully server-rendered. New exams get this page generated from the exam config.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc forest range officer | 320 | 20 | P1 |

#### `/jpsc-other-posts/` — Exam hub (overview)

- **Build in:** Phase 1 · **Keywords:** 3 · **Searches/month:** P1 280 · P2 210 · P3 0
- **Main keyword (title/H1):** "jpsc fso" — 210/mo, KD 22
- **Put on the page:**
  - "What is JPSC other posts (FSO, Drug/Factory Inspector)" in 2–3 lines (full form, who conducts it) — answers the "full form / kya hai" searches
  - Exam-at-a-glance table: posts, eligibility, pattern, salary range, next exam date (each row links to its own page)
  - Start-practising block: full mock, daily quiz, subject practice, PYQs
  - FAQ (8–12 real questions from this keyword list)
  - Links to every child page; every child links back here
- **Needs:** SSC CGL and JPSC hubs exist today at /exam/ssc-cgl/ and /exam/jpsc/ — move them to the new URL (301 redirect) and keep them fully server-rendered. New exams get this page generated from the exam config.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| factory inspector jharkhand | 140 | 19 | P1 |
| food safety officer jharkhand | 140 | 20 | P1 |
| jpsc fso | 210 | 22 | P2 |

#### `/jpsc-ae/syllabus/` — Syllabus

- **Build in:** Phase 1 · **Keywords:** 2 · **Searches/month:** P1 170 · P2 170 · P3 0
- **Main keyword (title/H1):** "jpsc assistant engineer syllabus" — 170/mo, KD 17
- **Put on the page:**
  - Tier/paper-wise syllabus tables (official wording)
  - Every topic row links to its practice page and shows the question count — our unique edge over text-only syllabus pages
  - Topic weightage computed from OUR PYQ bank (e.g. "Geometry: 9% of 2023–24 questions") — original data Google can't find elsewhere
  - Download PDF button (several keywords ask for "pdf")
  - Hindi version of the same page (/hi/... ) — Hindi syllabus keywords are big and easier
  - Last-updated date + link to the official notice
- **Needs:** Official syllabus text; topic → question-count map from hierarchy.json; PYQ topic counts.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc assistant engineer syllabus | 170 | 17 | P1 |
| jpsc ae syllabus | 170 | 23 | P2 |

#### `/jpsc-cdpo/syllabus/` — Syllabus

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 210 · P2 0 · P3 0
- **Main keyword (title/H1):** "jpsc cdpo syllabus" — 210/mo, KD 20
- **Put on the page:**
  - Tier/paper-wise syllabus tables (official wording)
  - Every topic row links to its practice page and shows the question count — our unique edge over text-only syllabus pages
  - Topic weightage computed from OUR PYQ bank (e.g. "Geometry: 9% of 2023–24 questions") — original data Google can't find elsewhere
  - Download PDF button (several keywords ask for "pdf")
  - Hindi version of the same page (/hi/... ) — Hindi syllabus keywords are big and easier
  - Last-updated date + link to the official notice
- **Needs:** Official syllabus text; topic → question-count map from hierarchy.json; PYQ topic counts.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc cdpo syllabus | 210 | 20 | P1 |

#### `/jpsc-forest/syllabus/` — Syllabus

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 0 · P2 260 · P3 0
- **Main keyword (title/H1):** "jpsc forest range officer syllabus" — 260/mo, KD 28
- **Put on the page:**
  - Tier/paper-wise syllabus tables (official wording)
  - Every topic row links to its practice page and shows the question count — our unique edge over text-only syllabus pages
  - Topic weightage computed from OUR PYQ bank (e.g. "Geometry: 9% of 2023–24 questions") — original data Google can't find elsewhere
  - Download PDF button (several keywords ask for "pdf")
  - Hindi version of the same page (/hi/... ) — Hindi syllabus keywords are big and easier
  - Last-updated date + link to the official notice
- **Needs:** Official syllabus text; topic → question-count map from hierarchy.json; PYQ topic counts.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc forest range officer syllabus | 260 | 28 | P2 |

#### `/jpsc-ae/exam-pattern/` — Exam pattern

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 0 · P2 110 · P3 0
- **Main keyword (title/H1):** "jpsc ae exam pattern" — 110/mo, KD 23
- **Put on the page:**
  - Tables per tier/paper: questions, marks, time, negative marking, sectional timing
  - Selection process step by step
  - Short FAQ: interview? calculator? descriptive paper? normalisation?
  - CTA: "Take a free mock in this exact pattern"
- **Needs:** Official notice. Paper config already exists in src/site/lib/paperConfig.ts — reuse it so pages and mocks never disagree.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| jpsc ae exam pattern | 110 | 23 | P2 |

**Their update pages (Phase 3):**

| URL | Page | Keywords | Searches/mo | Top keywords (volume · KD) |
|---|---|---:|---:|---|
| `/jharkhand-jet/notification/` | Notification & exam dates (updates page) | 10 | 20,630 | jet exam date 2026 (9,900 · 30); jpsc jet exam date (2,400 · 32); jet exam date (1,600 · 31) |
| `/jharkhand-judiciary/notification/` | Notification & exam dates (updates page) | 3 | 510 | jharkhand judiciary form (260 · 10); jharkhand judiciary application form (140 · 10); jharkhand judiciary notification (110 · 12) |
| `/jpsc-ae/notification/` | Notification & exam dates (updates page) | 1 | 260 | jpsc aen exam date (260 · 23) |
| `/jpsc-apo/notification/` | Notification & exam dates (updates page) | 2 | 1,020 | jharkhand apo exam date (880 · 22); jpsc apo exam date (140 · 23) |
| `/jpsc-cdpo/notification/` | Notification & exam dates (updates page) | 3 | 1,060 | jpsc cdpo apply online (480 · 31); jpsc cdpo last date (320 · 23); jpsc cdpo online apply (260 · 20) |
| `/jpsc-forest/notification/` | Notification & exam dates (updates page) | 1 | 390 | jpsc forest range officer notification (390 · 25) |
| `/jharkhand-jet/admit-card/` | Admit card & exam city (updates page) | 14 | 12,340 | jpsc jet admit card (4,400 · 25); jpsc jet exam city (1,900 · 31); jpsc jet admit card 2026 (1,600 · 37) |
| `/jpsc-apo/admit-card/` | Admit card & exam city (updates page) | 2 | 910 | jharkhand apo admit card (590 · 21); jpsc apo admit card (320 · 29) |
| `/jharkhand-jet/answer-key/` | Answer key (updates page → later a marks calculator) | 2 | 800 | jpsc jet answer key 2026 (480 · 23); jpsc jet answer key (320 · 17) |
| `/jharkhand-jet/result/` | Result (updates page) | 2 | 1,020 | jpsc jet result 2026 (880 · 21); jharkhand eligibility test result 2026 (140 · 23) |
| `/jpsc-ae/vacancy/` | Vacancy / recruitment (updates page) | 2 | 340 | jpsc ae vacancy (170 · 25); jpsc assistant engineer vacancy (170 · 23) |
| `/jpsc-assistant-professor/vacancy/` | Vacancy / recruitment (updates page) | 7 | 3,470 | jpsc lecturer recruitment 2026 (1,600 · 32); jharkhand assistant professor vacancy (590 · 22); jpsc polytechnic lecturer recruitment (480 · 22) |
| `/jpsc-cdpo/vacancy/` | Vacancy / recruitment (updates page) | 1 | 390 | jharkhand cdpo vacancy (390 · 17) |
| `/jpsc-other-posts/vacancy/` | Vacancy / recruitment (updates page) | 1 | 480 | jharkhand drug inspector vacancy 2026 (480 · 21) |

## 5. Jharkhand jobs + JSSC (future section)

"Jharkhand vacancy 2026" style keywords are a **job-alert** business (like sarkariresult / freejobalert). That model needs daily updates and is dominated by very strong domains, so it is **not** recommended now. JSSC exams (JSSC CGL, Jharkhand Police) are recommended as **exams**, because they reuse our Jharkhand GK bank. The export here has almost only JSSC navigational keywords, so research them separately (README → "Research next").

| Exam | Keywords | All searches/mo | P1+P2 practice/tools (non-news) | P1+P2 info (non-news) | News searches | Best low-KD keywords |
|---|---:|---:|---:|---:|---:|---|
| Jharkhand govt jobs (`/jharkhand-jobs/`) | 32 | 33,420 | 0 | 9,060 | 20,380 | sarkari naukri jharkhand (880 · 19); government jobs in ranchi (390 · 20); latest government job in jharkhand (390 · 19); latest govt jobs in jharkhand (390 · 18) |
| JSSC (`/jssc/`) | 6 | 2,770 | 0 | 170 | 820 | — |

**Proposed shared section:** `/jharkhand-gk/` (hub) → `/jharkhand-gk/<topic>/` (history, tribes, rivers & minerals, schemes, land laws CNT/SPT, movement, folk culture …). Every Jharkhand exam (JPSC, JSSC CGL, Jharkhand Police, CDPO) links to it. That builds one strong topical cluster instead of four thin ones.

## 6. What we removed and why

| Why removed | Keywords | Searches/mo |
|---|---:|---:|
| Official-site navigational (users want jpsc.gov.in / jssc.nic.in) | 67 | 2,80,420 |
| Off-topic (general Jharkhand government query) | 21 | 67,090 |
| Old year (2021) — time-bound, no future value | 39 | 66,600 |
| Old year (2024) — time-bound, no future value | 40 | 66,480 |
| Too generic (not JPSC-specific) | 16 | 43,930 |
| Off-topic / unclear entity / brand | 21 | 36,780 |
| Old year (2023) — time-bound, no future value | 12 | 13,370 |
| Off-topic (JAC — school board) | 6 | 11,600 |
| Navigational to a job-portal brand (sarkariresult) | 7 | 9,290 |
| Old year (2022) — time-bound, no future value | 10 | 6,200 |
| Gossip / organisation trivia (low value) | 6 | 3,870 |
| Old year (2019) — time-bound, no future value | 2 | 1,170 |
| Last cycle (2025) — time-bound | 1 | 880 |
| Old year (2020) — time-bound, no future value | 1 | 720 |
| Daily "today exam" query (no stable page) | 2 | 650 |
| Old year (2018) — time-bound, no future value | 1 | 210 |
| Old year — stale current affairs | 1 | 170 |

## 7. Content gaps found while mapping

- **JPSC Prelims Paper 2 (Jharkhand-specific GS) is thin:** most sub-topics have 0–19 questions. **Quick fix:** re-tag the 1,056 Jharkhand GK questions (now under GS1 "Jharkhand-Specific Awareness") into the GS2 sub-topics (history of Jharkhand, movement, folk culture, land laws, schemes, forests …). That fills Paper 2 without new writing.
- **Mains = 0 questions.** Mains is descriptive, so offer papers + model answers + notes, not MCQ practice.
- **English coverage:** most JPSC questions outside History/Jharkhand GK have no Hindi, and most Hindi-heavy subjects have no English. JPSC students search in both languages.
- **14th JPSC (2026) paper** is not in the bank yet.
