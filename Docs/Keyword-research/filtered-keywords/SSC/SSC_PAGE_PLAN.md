# SSC — filtered keywords → pages to build

Source: Semrush export in `all Exported keywords/SSC-CGL keywords/` (24 files, 2,400 rows → 1,670 unique). After filtering for a **brand-new site (authority ≈ 1)**, 743 keywords are kept for SSC pages and 73 exam-neutral ones moved to `../COMMON/`. 829 were removed (each with a reason) and 25 need a manual SERP check.

## Files in this folder

| File | What's inside | Rows |
|---|---|---:|
| `00_ssc_ALL-kept.csv` | Every kept SSC keyword with its page + URL (master list) | 743 |
| `01_ssc-cgl_practice-mock-pyq.csv` | SSC CGL mock tests, sectional tests, PYQ, practice, daily quiz | 133 |
| `02_ssc-cgl_exam-info.csv` | SSC CGL syllabus, pattern, eligibility, salary, cut-off, preparation, books | 103 |
| `03_ssc-cgl_exam-updates.csv` | SSC CGL notification, dates, admit card, result, answer key (Phase 3) | 43 |
| `04_ssc_tools_typing-and-photo.csv` | Typing test + photo/signature resizer tools (all SSC exams) | 20 |
| `05_ssc-wide_pages.csv` | Commission-level pages: /ssc/ hub, SSC mock tests, SSC GK/maths question bank, calendar | 116 |
| `06_ssc_future-exams_gd-chsl-mts-cpo-je-steno.csv` | Exams we will add later (GD, CHSL, MTS, CPO, JE, Steno, Selection Post, Delhi Police) | 328 |
| `07_ssc_mixed-intent_check-serp-first.csv` | Keywords shared with 10th-board "SSC" — check Google before targeting | 25 |
| `08_ssc_rejected.csv` | Everything removed, with the reason | 829 |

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

## 1. Headline numbers (SSC CGL only)

- **Quick wins (P1, KD ≤ 20, not news):** 132 keywords · 2,55,690 searches/mo
- **Next (P2, KD 21–29, not news):** 83 keywords · 3,43,300 searches/mo
- **Long-term pillars (P3, KD 30+):** 35 keywords · 12,55,490 searches/mo
- **News / updates (Phase 3):** 43 keywords · 11,26,090 searches/mo
- Biggest single quick wins: "ssc cgl syllabus 2026" (33,100 · KD 8), "ssc cgl qualification" (27,100 · KD 20), "ssc cgl practice quiz" (27,100 · KD 13), "ssc cgl cut off 2024" (14,800 · KD 19), "ssc cgl mock test" (12,100 · KD 15), "ssc cgl typing test" (12,100 · KD 7).

**Reading the numbers:** info pages (syllabus, eligibility, cut-off) carry most of the search volume. Practice pages (mock, quiz, PYQ) carry less volume, but those visitors come back daily. That split is why the architecture doc recommends a **hybrid** site. See `../../WEBSITE_ARCHITECTURE_AND_TRAFFIC_PLAN.md`.

## 2. SSC CGL — all pages at a glance

| # | URL | Page | Phase | KW | P1 searches | P1+P2 searches | All searches |
|---:|---|---|:-:|---:|---:|---:|---:|
| 1 | `/ssc-cgl/` | Exam hub (overview) | 1 | 22 | 0 | 28,280 | 9,95,480 |
| 2 | `/ssc-cgl/mock-test/` | Full mock tests (free, no login) | 1 | 69 | 53,960 | 56,720 | 83,640 |
| 3 | `/ssc-cgl/mock-test/tier-2/` | Tier 2 / Mains mocks | 1 | 2 | 850 | 850 | 850 |
| 4 | `/ssc-cgl/mock-test/english/` | Sectional test (one subject) — English | 1 | 9 | 5,280 | 6,000 | 6,000 |
| 5 | `/ssc-cgl/mock-test/general-awareness/` | Sectional test (one subject) — GK / GA | 1 | 1 | 480 | 480 | 480 |
| 6 | `/ssc-cgl/mock-test/maths/` | Sectional test (one subject) — Maths | 1 | 1 | 260 | 260 | 260 |
| 7 | `/ssc-cgl/mock-test/reasoning/` | Sectional test (one subject) — Reasoning | 1 | 4 | 1,580 | 1,580 | 1,580 |
| 8 | `/ssc-cgl/practice/general-awareness/` | Subject practice page — GK / GA | 1 | 9 | 5,860 | 9,520 | 9,520 |
| 9 | `/ssc-cgl/practice/maths/` | Subject practice page — Maths | 1 | 7 | 640 | 12,460 | 12,460 |
| 10 | `/ssc-cgl/practice/reasoning/` | Subject practice page — Reasoning | 1 | 3 | 400 | 1,280 | 1,280 |
| 11 | `/ssc-cgl/practice/` | Practice hub | 1 | 12 | 9,880 | 10,260 | 10,650 |
| 12 | `/ssc-cgl/previous-year-papers/` | Previous year papers (PYQ) | 1 | 6 | 5,400 | 28,890 | 60,390 |
| 13 | `/ssc-cgl/previous-year-papers/2019/` | Previous year papers (PYQ) | 1 | 2 | 0 | 7,300 | 7,300 |
| 14 | `/ssc-cgl/previous-year-papers/2023/` | Previous year papers (PYQ) | 1 | 1 | 0 | 0 | 2,900 |
| 15 | `/ssc-cgl/previous-year-papers/2025/` | Previous year papers (PYQ) | 1 | 3 | 0 | 9,500 | 14,900 |
| 16 | `/ssc-cgl/daily-quiz/` | Daily quiz | 1 | 4 | 30,210 | 31,510 | 31,510 |
| 17 | `/tools/typing-test/ssc-cgl/` | Typing test tool | 1 | 14 | 22,070 | 22,660 | 22,660 |
| 18 | `/ssc-cgl/syllabus/` | Syllabus | 1 | 9 | 39,380 | 52,880 | 1,87,980 |
| 19 | `/ssc-cgl/exam-pattern/` | Exam pattern | 1 | 17 | 2,700 | 85,480 | 1,16,980 |
| 20 | `/ssc-cgl/eligibility/` | Eligibility (age, qualification, attempts) | 1 | 10 | 35,490 | 95,280 | 95,280 |
| 21 | `/ssc-cgl/eligibility/#physical-medical` | Physical & medical standards (section of eligibility page) | 1 | 3 | 960 | 1,280 | 1,280 |
| 22 | `/ssc-cgl/cut-off/` | Cut-off (history) | 1 | 10 | 28,700 | 56,280 | 62,080 |
| 23 | `/ssc-cgl/salary/` | Salary & posts | 2 | 8 | 0 | 23,790 | 56,690 |
| 24 | `/ssc-cgl/how-to-apply/` | How to apply (form guide) | 2 | 4 | 2,900 | 6,190 | 7,070 |
| 25 | `/ssc-cgl/preparation/` | Preparation guide / strategy | 2 | 11 | 8,690 | 20,570 | 35,570 |
| 26 | `/ssc-cgl/books/` | Best books | 2 | 6 | 0 | 28,670 | 28,670 |
| 27 | `/mobile-app/` | Get the app | 2 | 3 | 0 | 1,020 | 1,020 |
| 28 | `/ssc-cgl/notification/` | Notification & exam dates (updates page) | 3 | 20 | 12,100 | 1,74,370 | 6,37,370 |
| 29 | `/ssc-cgl/admit-card/` | Admit card & exam city (updates page) | 3 | 12 | 58,320 | 3,14,730 | 3,14,730 |
| 30 | `/ssc-cgl/answer-key/` | Answer key (updates page → later a marks calculator) | 3 | 3 | 0 | 40,890 | 81,390 |
| 31 | `/ssc-cgl/result/` | Result (updates page) | 3 | 6 | 0 | 13,900 | 65,700 |
| 32 | `/ssc-cgl/vacancy/` | Vacancy / recruitment (updates page) | 3 | 2 | 0 | 0 | 26,900 |

## 3. SSC CGL — page-by-page plan

### 3a. Practice & mock tests (our core product — build first)

#### `/ssc-cgl/mock-test/` — Full mock tests (free, no login)

- **Build in:** Phase 1 · **Keywords:** 69 · **Searches/month:** P1 53,960 · P2 2,760 · P3 26,920
- **Main keyword (title/H1):** "ssc cgl mock test" — 12,100/mo, KD 15
- **Put on the page:**
  - List of full-length mocks (Tier 1 now, Tier 2 when content exists) with "Start" buttons
  - How our mock works: real CBT interface, timer, palette, result analysis
  - "No registration" stated clearly — searchers explicitly ask for "without registration"
  - Printable/PDF version of a mock (several "pdf" searches)
  - Links to sectional tests, PYQ papers, daily quiz
- **Needs:** Exists as /mock (client-only). Needs a static landing page with real text + test list in HTML.
- **Notes from the keywords:** wants PDF → offer a printable / downloadable version; Hindi query → needs Hindi version of the page; SSC bank has no Hindi yet

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl mock test | 12,100 | 15 | P1 |
| ssc cgl mock test free | 6,600 | 12 | P1 |
| cgl test paper | 3,600 | 19 | P1 |
| ssc cgl free mock test | 2,400 | 12 | P1 |
| cgl mock test online | 1,900 | 15 | P1 |
| mock test for ssc cgl | 1,900 | 19 | P1 |
| ssc cgl online mock test | 1,900 | 8 | P1 |
| cgl free mock test | 1,600 | 12 | P1 |
| cgl online test | 1,000 | 10 | P1 |
| ssc cgl mock test 2024 | 1,000 | 19 | P1 |
| … +59 more in the CSV | | | |

#### `/ssc-cgl/mock-test/tier-2/` — Tier 2 / Mains mocks

- **Build in:** Phase 1 · **Keywords:** 2 · **Searches/month:** P1 850 · P2 0 · P3 0
- **Main keyword (title/H1):** "ssc cgl tier 2 mock test" — 590/mo, KD 14
- **Put on the page:**
  - Same as mock page, Tier 2 pattern
- **Needs:** Content gap: Tier 2 reasoning/English/GA/computer banks are empty — build only when filled.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl tier 2 mock test | 590 | 14 | P1 |
| ssc cgl tier 2 free mock test | 260 | 19 | P1 |

#### `/ssc-cgl/mock-test/english/` — Sectional test (one subject) — English

- **Build in:** Phase 1 · **Keywords:** 9 · **Searches/month:** P1 5,280 · P2 720 · P3 0
- **Main keyword (title/H1):** "english quiz for ssc cgl" — 2,900/mo, KD 17
- **Put on the page:**
  - 25-question, timed, one-subject test (matches the sectional timing SSC now uses)
  - Topic-wise mini tests
  - Answers + explanations after submit
- **Needs:** Bank already has enough for Maths, Reasoning, English, GA.
- **Notes from the keywords:** content gap: bank has 0 cloze-test questions

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| english quiz for ssc cgl | 2,900 | 17 | P1 |
| ssc cgl english mock test | 880 | 6 | P1 |
| ssc cgl english mock test free | 480 | 18 | P1 |
| english test for ssc cgl | 320 | 10 | P1 |
| cgl english mock test | 210 | 9 | P1 |
| english ssc cgl mock test | 210 | 9 | P1 |
| english sectional test for ssc cgl | 140 | 10 | P1 |
| ssc cgl english mock | 140 | 7 | P1 |
| cloze test for ssc cgl | 720 | 21 | P2 |

#### `/ssc-cgl/mock-test/general-awareness/` — Sectional test (one subject) — GK / GA

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 480 · P2 0 · P3 0
- **Main keyword (title/H1):** "ssc cgl gk quiz" — 480/mo, KD 5
- **Put on the page:**
  - 25-question, timed, one-subject test (matches the sectional timing SSC now uses)
  - Topic-wise mini tests
  - Answers + explanations after submit
- **Needs:** Bank already has enough for Maths, Reasoning, English, GA.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl gk quiz | 480 | 5 | P1 |

#### `/ssc-cgl/mock-test/maths/` — Sectional test (one subject) — Maths

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 260 · P2 0 · P3 0
- **Main keyword (title/H1):** "ssc cgl maths mock test" — 260/mo, KD 13
- **Put on the page:**
  - 25-question, timed, one-subject test (matches the sectional timing SSC now uses)
  - Topic-wise mini tests
  - Answers + explanations after submit
- **Needs:** Bank already has enough for Maths, Reasoning, English, GA.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl maths mock test | 260 | 13 | P1 |

#### `/ssc-cgl/mock-test/reasoning/` — Sectional test (one subject) — Reasoning

- **Build in:** Phase 1 · **Keywords:** 4 · **Searches/month:** P1 1,580 · P2 0 · P3 0
- **Main keyword (title/H1):** "ssc cgl reasoning mock test" — 880/mo, KD 10
- **Put on the page:**
  - 25-question, timed, one-subject test (matches the sectional timing SSC now uses)
  - Topic-wise mini tests
  - Answers + explanations after submit
- **Needs:** Bank already has enough for Maths, Reasoning, English, GA.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl reasoning mock test | 880 | 10 | P1 |
| ssc cgl reasoning mock test free | 390 | 12 | P1 |
| reasoning mock test for ssc cgl | 170 | 8 | P1 |
| cgl reasoning mock test | 140 | 6 | P1 |

#### `/ssc-cgl/practice/general-awareness/` — Subject practice page — GK / GA

- **Build in:** Phase 1 · **Keywords:** 9 · **Searches/month:** P1 5,860 · P2 3,660 · P3 0
- **Main keyword (title/H1):** "ssc cgl general awareness questions" — 2,900/mo, KD 18
- **Put on the page:**
  - Subject overview + topic list with question counts
  - 10 sample PYQs rendered in HTML with answer + explanation (collapsible) — this is what Google indexes
  - "Start practice" button opens the app
- **Needs:** Bank questions; only list topics that have questions.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl general awareness questions | 2,900 | 18 | P1 |
| general knowledge questions for ssc cgl | 1,300 | 19 | P1 |
| cgl gk questions | 590 | 20 | P1 |
| ssc cgl gk questions and answers | 590 | 19 | P1 |
| ssc cgl gk questions | 480 | 17 | P1 |
| general knowledge for ssc cgl | 1,300 | 26 | P2 |
| gk for ssc cgl | 1,000 | 22 | P2 |
| gk gs for ssc cgl | 880 | 23 | P2 |
| ga questions for ssc cgl | 480 | 21 | P2 |

#### `/ssc-cgl/practice/maths/` — Subject practice page — Maths

- **Build in:** Phase 1 · **Keywords:** 7 · **Searches/month:** P1 640 · P2 11,820 · P3 0
- **Main keyword (title/H1):** "ssc cgl maths" — 9,900/mo, KD 28
- **Put on the page:**
  - Subject overview + topic list with question counts
  - 10 sample PYQs rendered in HTML with answer + explanation (collapsible) — this is what Google indexes
  - "Start practice" button opens the app
- **Needs:** Bank questions; only list topics that have questions.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl math practice set | 260 | 20 | P1 |
| ssc cgl maths practice questions | 210 | 15 | P1 |
| cgl math practice set | 170 | 20 | P1 |
| ssc cgl maths | 9,900 | 28 | P2 |
| cgl maths questions | 880 | 24 | P2 |
| ssc cgl maths questions | 720 | 23 | P2 |
| ssc cgl mathematics practice set | 320 | 25 | P2 |

#### `/ssc-cgl/practice/reasoning/` — Subject practice page — Reasoning

- **Build in:** Phase 1 · **Keywords:** 3 · **Searches/month:** P1 400 · P2 880 · P3 0
- **Main keyword (title/H1):** "ssc cgl reasoning practice set" — 880/mo, KD 21
- **Put on the page:**
  - Subject overview + topic list with question counts
  - 10 sample PYQs rendered in HTML with answer + explanation (collapsible) — this is what Google indexes
  - "Start practice" button opens the app
- **Needs:** Bank questions; only list topics that have questions.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| cgl reasoning questions | 260 | 19 | P1 |
| cgl reasoning practice set | 140 | 15 | P1 |
| ssc cgl reasoning practice set | 880 | 21 | P2 |

#### `/ssc-cgl/practice/` — Practice hub

- **Build in:** Phase 1 · **Keywords:** 12 · **Searches/month:** P1 9,880 · P2 380 · P3 390
- **Main keyword (title/H1):** "ssc cgl questions" — 6,600/mo, KD 18
- **Put on the page:**
  - All subjects → topics for this exam
  - Practice sets (10/25 questions) + PDF option
- **Needs:** hierarchy.json.
- **Notes from the keywords:** Hindi query → needs Hindi version of the page; SSC bank has no Hindi yet; wants PDF → offer a printable / downloadable version

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl questions | 6,600 | 18 | P1 |
| cgl practice set | 720 | 11 | P1 |
| ssc cgl practice questions | 590 | 20 | P1 |
| ssc cgl practice set | 590 | 15 | P1 |
| ssc cgl questions and answers | 480 | 16 | P1 |
| ssc cgl practice | 390 | 12 | P1 |
| ssc cgl mcq | 170 | 15 | P1 |
| ssc cgl practice set in hindi | 170 | 12 | P1 |
| ssc cgl practice set pdf | 170 | 10 | P1 |
| ssc cgl important questions | 210 | 22 | P2 |
| … +2 more in the CSV | | | |

#### `/ssc-cgl/previous-year-papers/` — Previous year papers (PYQ)

- **Build in:** Phase 1 · **Keywords:** 6 · **Searches/month:** P1 5,400 · P2 23,490 · P3 31,500
- **Main keyword (title/H1):** "ssc cgl pyq" — 14,800/mo, KD 22
- **Put on the page:**
  - Year-wise (and shift-wise when known) list of papers
  - Each paper: attempt as timed test OR read with answers + explanations
  - Topic-wise PYQ sets
  - PDF download
- **Needs:** SSC CGL bank has 2023–2024 PYQs (year only, no shift). JPSC bank has 2016/2021/2024 PYQs. Add shift/date metadata + newer papers.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl question paper | 5,400 | 17 | P1 |
| ssc cgl pyq | 14,800 | 22 | P2 |
| ssc cgl previous year paper | 8,100 | 28 | P2 |
| ssc cgl paper solve | 590 | 27 | P2 |
| ssc cgl previous year question paper | 27,100 | 34 | P3 |
| ssc cgl previous year question | 4,400 | 30 | P3 |

#### `/ssc-cgl/previous-year-papers/2019/` — Previous year papers (PYQ)

- **Build in:** Phase 1 · **Keywords:** 2 · **Searches/month:** P1 0 · P2 7,300 · P3 0
- **Main keyword (title/H1):** "ssc cgl exam paper 2019" — 4,400/mo, KD 25
- **Put on the page:**
  - Year-wise (and shift-wise when known) list of papers
  - Each paper: attempt as timed test OR read with answers + explanations
  - Topic-wise PYQ sets
  - PDF download
- **Needs:** SSC CGL bank has 2023–2024 PYQs (year only, no shift). JPSC bank has 2016/2021/2024 PYQs. Add shift/date metadata + newer papers.
- **Notes from the keywords:** content gap: bank has CGL PYQs from 2023–2024 only; wants PDF → offer a printable / downloadable version

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl exam paper 2019 | 4,400 | 25 | P2 |
| ssc cgl 2019 question paper pdf download | 2,900 | 29 | P2 |

#### `/ssc-cgl/previous-year-papers/2023/` — Previous year papers (PYQ)

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 0 · P2 0 · P3 2,900
- **Main keyword (title/H1):** "ssc cgl question paper 2023" — 2,900/mo, KD 30
- **Put on the page:**
  - Year-wise (and shift-wise when known) list of papers
  - Each paper: attempt as timed test OR read with answers + explanations
  - Topic-wise PYQ sets
  - PDF download
- **Needs:** SSC CGL bank has 2023–2024 PYQs (year only, no shift). JPSC bank has 2016/2021/2024 PYQs. Add shift/date metadata + newer papers.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl question paper 2023 | 2,900 | 30 | P3 |

#### `/ssc-cgl/previous-year-papers/2025/` — Previous year papers (PYQ)

- **Build in:** Phase 1 · **Keywords:** 3 · **Searches/month:** P1 0 · P2 9,500 · P3 5,400
- **Main keyword (title/H1):** "ssc cgl question paper 2025" — 6,600/mo, KD 27
- **Put on the page:**
  - Year-wise (and shift-wise when known) list of papers
  - Each paper: attempt as timed test OR read with answers + explanations
  - Topic-wise PYQ sets
  - PDF download
- **Needs:** SSC CGL bank has 2023–2024 PYQs (year only, no shift). JPSC bank has 2016/2021/2024 PYQs. Add shift/date metadata + newer papers.
- **Notes from the keywords:** content gap: bank has CGL PYQs from 2023–2024 only

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl question paper 2025 | 6,600 | 27 | P2 |
| ssc cgl pyq 2025 | 2,900 | 29 | P2 |
| ssc cgl 2025 question paper | 5,400 | 30 | P3 |

#### `/ssc-cgl/daily-quiz/` — Daily quiz

- **Build in:** Phase 1 · **Keywords:** 4 · **Searches/month:** P1 30,210 · P2 1,300 · P3 0
- **Main keyword (title/H1):** "ssc cgl practice quiz" — 27,100/mo, KD 13
- **Put on the page:**
  - 10 new questions every day (date-seeded from the bank)
  - Answers + explanations, streak counter
  - Yesterday's quiz link; older archives noindex
- **Needs:** Daily rebuild (Cloudflare Pages deploy hook on a cron) so the HTML really changes daily.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl practice quiz | 27,100 | 13 | P1 |
| combined graduate level examination daily quiz | 2,900 | 15 | P1 |
| ssc cgl daily quiz | 210 | 17 | P1 |
| ssc cgl quiz | 1,300 | 25 | P2 |

### 3b. Tools

#### `/tools/typing-test/ssc-cgl/` — Typing test tool

- **Build in:** Phase 1 · **Keywords:** 14 · **Searches/month:** P1 22,070 · P2 590 · P3 0
- **Main keyword (title/H1):** "ssc cgl typing test" — 12,100/mo, KD 7
- **Put on the page:**
  - SSC CGL DEST simulator: ~2000 key depressions, 15 minutes, error % as per SSC rules
  - SSC CHSL preset (English/Hindi wpm targets)
  - Result: gross/net speed, accuracy, error %, pass/fail per category
  - Rules explained below the tool (answers "typing test rules" searches)
  - Later: Hindi typing (Inscript/Remington), more exam presets
- **Needs:** Passage set (public-domain text). Pure client-side.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl typing test | 12,100 | 7 | P1 |
| typing test for ssc cgl | 2,900 | 14 | P1 |
| ssc cgl typing test online | 2,400 | 7 | P1 |
| typing test ssc cgl | 1,300 | 10 | P1 |
| ssc cgl typing test practice | 1,000 | 11 | P1 |
| ssc cgl free typing test | 480 | 7 | P1 |
| free typing test for ssc cgl | 390 | 12 | P1 |
| ssc cgl tier 2 typing test | 390 | 15 | P1 |
| ssc cgl typing test online free | 260 | 6 | P1 |
| ssc cgl typing test speed | 260 | 7 | P1 |
| … +4 more in the CSV | | | |

### 3c. Exam information pages

#### `/ssc-cgl/` — Exam hub (overview)

- **Build in:** Phase 1 · **Keywords:** 22 · **Searches/month:** P1 0 · P2 28,280 · P3 9,67,200
- **Main keyword (title/H1):** "ssc cgl kya hai" — 8,100/mo, KD 29
- **Put on the page:**
  - "What is SSC CGL" in 2–3 lines (full form, who conducts it) — answers the "full form / kya hai" searches
  - Exam-at-a-glance table: posts, eligibility, pattern, salary range, next exam date (each row links to its own page)
  - Start-practising block: full mock, daily quiz, subject practice, PYQs
  - FAQ (8–12 real questions from this keyword list)
  - Links to every child page; every child links back here
- **Needs:** SSC CGL and JPSC hubs exist today at /exam/ssc-cgl/ and /exam/jpsc/ — move them to the new URL (301 redirect) and keep them fully server-rendered. New exams get this page generated from the exam config.
- **Notes from the keywords:** Hindi query → needs Hindi version of the page

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl kya hai | 8,100 | 29 | P2 |
| cgl 2026 | 6,600 | 29 | P2 |
| ssc cgl ka full form | 4,400 | 25 | P2 |
| ssc cgl means | 4,400 | 28 | P2 |
| what is cgl | 1,900 | 29 | P2 |
| when is ssc cgl exam 2026 | 1,900 | 23 | P2 |
| what is ssc cgl job | 590 | 23 | P2 |
| how many times ssc cgl exam held in a year | 390 | 24 | P2 |
| ssc cgl | 4,50,000 | 49 | P3 |
| ssc cgl 2026 | 90,500 | 44 | P3 |
| … +12 more in the CSV | | | |

#### `/ssc-cgl/syllabus/` — Syllabus

- **Build in:** Phase 1 · **Keywords:** 9 · **Searches/month:** P1 39,380 · P2 13,500 · P3 1,35,100
- **Main keyword (title/H1):** "ssc cgl syllabus 2026" — 33,100/mo, KD 8
- **Put on the page:**
  - Tier/paper-wise syllabus tables (official wording)
  - Every topic row links to its practice page and shows the question count — our unique edge over text-only syllabus pages
  - Topic weightage computed from OUR PYQ bank (e.g. "Geometry: 9% of 2023–24 questions") — original data Google can't find elsewhere
  - Download PDF button (several keywords ask for "pdf")
  - Hindi version of the same page (/hi/... ) — Hindi syllabus keywords are big and easier
  - Last-updated date + link to the official notice
- **Needs:** Official syllabus text; topic → question-count map from hierarchy.json; PYQ topic counts.
- **Notes from the keywords:** wants PDF → offer a printable / downloadable version; Hindi query → needs Hindi version of the page

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl syllabus 2026 | 33,100 | 8 | P1 |
| ssc cgl english comprehension basic comprehension and writing ability | 2,900 | 18 | P1 |
| ssc cgl syllabus 2026 pdf | 2,900 | 14 | P1 |
| what is the syllabus of ssc cgl | 480 | 17 | P1 |
| ssc cgl syllabus 2025 pdf free download | 8,100 | 29 | P2 |
| ssc cgl syllabus in hindi | 5,400 | 24 | P2 |
| ssc cgl syllabus | 1,10,000 | 42 | P3 |
| ssc cgl syllabus 2025 | 22,200 | 37 | P3 |
| ssc cgl tier 1 syllabus | 2,900 | 30 | P3 |

#### `/ssc-cgl/exam-pattern/` — Exam pattern

- **Build in:** Phase 1 · **Keywords:** 17 · **Searches/month:** P1 2,700 · P2 82,780 · P3 31,500
- **Main keyword (title/H1):** "ssc cgl tier1" — 27,100/mo, KD 25
- **Put on the page:**
  - Tables per tier/paper: questions, marks, time, negative marking, sectional timing
  - Selection process step by step
  - Short FAQ: interview? calculator? descriptive paper? normalisation?
  - CTA: "Take a free mock in this exact pattern"
- **Needs:** Official notice. Paper config already exists in src/site/lib/paperConfig.ts — reuse it so pages and mocks never disagree.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| does ssc cgl have interview | 1,000 | 16 | P1 |
| is there interview in ssc cgl | 720 | 15 | P1 |
| is there any interview in ssc cgl | 590 | 14 | P1 |
| how many tier in ssc cgl | 390 | 20 | P1 |
| ssc cgl tier1 | 27,100 | 25 | P2 |
| ssc cgl exam pattern | 22,200 | 24 | P2 |
| ssc cgl descriptive paper | 9,900 | 27 | P2 |
| ssc cgl exam guidelines | 6,600 | 29 | P2 |
| ssc cgl tier 2 pattern | 4,400 | 26 | P2 |
| ssc cgl paper pattern | 2,900 | 21 | P2 |
| … +7 more in the CSV | | | |

#### `/ssc-cgl/eligibility/` — Eligibility (age, qualification, attempts)

- **Build in:** Phase 1 · **Keywords:** 10 · **Searches/month:** P1 35,490 · P2 59,790 · P3 0
- **Main keyword (title/H1):** "ssc cgl age limit" — 40,500/mo, KD 23
- **Put on the page:**
  - Post-wise age limit table + category relaxation table
  - Qualification per post (incl. final-year students)
  - Number of attempts
  - #physical-medical section: height/chest/running/medical standards where the exam has them
  - Small age-calculator widget ("Am I eligible on the cut-off date?")
- **Needs:** Official notice. Age calculator is a tiny client-side island.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl qualification | 27,100 | 20 | P1 |
| ssc cgl age limit obc | 4,400 | 17 | P1 |
| age limit for ssc cgl | 3,600 | 17 | P1 |
| can final year students apply for ssc cgl | 390 | 20 | P1 |
| ssc cgl age limit | 40,500 | 23 | P2 |
| ssc cgl eligibility | 8,100 | 26 | P2 |
| ssc cgl eligibility criteria | 6,600 | 26 | P2 |
| ssc cgl age limit for general | 2,900 | 22 | P2 |
| how many attempts for ssc cgl | 1,300 | 22 | P2 |
| can 12 pass apply for ssc cgl | 390 | 21 | P2 |

#### `/ssc-cgl/eligibility/#physical-medical` — Physical & medical standards (section of eligibility page)

- **Build in:** Phase 1 · **Keywords:** 3 · **Searches/month:** P1 960 · P2 320 · P3 0
- **Main keyword (title/H1):** "ssc cgl medical test details" — 480/mo, KD 16
- **Put on the page:**
  - Height/chest/running table by gender and category
  - Medical test details
- **Needs:** Official notice.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl medical test details | 480 | 16 | P1 |
| ssc cgl physical test | 480 | 12 | P1 |
| ssc cgl medical test | 320 | 21 | P2 |

#### `/ssc-cgl/cut-off/` — Cut-off (history)

- **Build in:** Phase 1 · **Keywords:** 10 · **Searches/month:** P1 28,700 · P2 27,580 · P3 5,800
- **Main keyword (title/H1):** "ssc cgl cut off 2024" — 14,800/mo, KD 19
- **Put on the page:**
  - Year-wise, category-wise, tier-wise cut-off tables (one page holds all years — do NOT make one page per year)
  - "Compare your mock score with past cut-offs" — links our mock results to real cut-offs
  - Expected cut-off only when we have a real basis
- **Needs:** Official cut-off PDFs (past 4–6 years).

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl cut off 2024 | 14,800 | 19 | P1 |
| ssc cgl tier 1 cut off | 6,600 | 17 | P1 |
| ssc cgl 2023 cut off | 4,400 | 17 | P1 |
| ssc cgl tier 2 expected cut off 2023 | 2,900 | 13 | P1 |
| ssc cgl cut off 2023 | 12,100 | 23 | P2 |
| ssc cgl cut off 2025 | 12,100 | 21 | P2 |
| ssc cgl cut off tier 1 | 2,900 | 22 | P2 |
| is there sectional cut off in ssc cgl | 480 | 23 | P2 |
| ssc cgl result 2024 tier 1 cut off | 2,900 | 30 | P3 |
| ssc cgl tier 1 cut off 2025 | 2,900 | 30 | P3 |

#### `/ssc-cgl/salary/` — Salary & posts

- **Build in:** Phase 2 · **Keywords:** 8 · **Searches/month:** P1 0 · P2 23,790 · P3 32,900
- **Main keyword (title/H1):** "ssc cgl salary per month" — 6,600/mo, KD 22
- **Put on the page:**
  - Post-wise list: department, pay level, in-hand salary estimate
  - Job profile + promotion path for top posts
  - Salary calculator (pay level + city class + current DA)
- **Needs:** 7th CPC pay matrix, current DA %, HRA rules.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl salary per month | 6,600 | 22 | P2 |
| ssc cgl posts list and salary | 5,400 | 22 | P2 |
| ssc cgl uniform | 5,400 | 27 | P2 |
| ssc cgl income tax inspector | 2,900 | 26 | P2 |
| ssc cgl income tax inspector salary | 2,900 | 23 | P2 |
| what are the posts in ssc cgl | 590 | 28 | P2 |
| ssc cgl salary | 18,100 | 30 | P3 |
| ssc cgl posts | 14,800 | 32 | P3 |

#### `/ssc-cgl/how-to-apply/` — How to apply (form guide)

- **Build in:** Phase 2 · **Keywords:** 4 · **Searches/month:** P1 2,900 · P2 3,290 · P3 880
- **Main keyword (title/H1):** "ssc cgl registration" — 2,900/mo, KD 19
- **Put on the page:**
  - Step-by-step registration with screenshots
  - Fee table, documents list
  - Photo/signature rules with a link to our resizer tool
- **Needs:** Official portal steps.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl registration | 2,900 | 19 | P1 |
| ssc cgl form fees | 2,900 | 28 | P2 |
| how to fill ssc cgl form | 390 | 29 | P2 |
| how to apply for ssc cgl | 880 | 30 | P3 |

#### `/ssc-cgl/preparation/` — Preparation guide / strategy

- **Build in:** Phase 2 · **Keywords:** 11 · **Searches/month:** P1 8,690 · P2 11,880 · P3 15,000
- **Main keyword (title/H1):** "ssc cgl guide" — 6,600/mo, KD 26
- **Put on the page:**
  - 3-month and 6-month study plans → each step links to our Plan feature
  - Subject-wise strategy, first-attempt tips, daily routine
  - "Free online coaching" section — honest: a free self-study programme (plan + practice + mocks), not video lectures
- **Needs:** Written by someone who has prepared/cleared the exam (E-E-A-T: show the author).
- **Notes from the keywords:** be honest: free self-study programme, not video coaching

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl preparation material | 5,400 | 14 | P1 |
| ssc cgl online coaching | 2,900 | 7 | P1 |
| how to start preparation for ssc cgl | 390 | 17 | P1 |
| ssc cgl guide | 6,600 | 26 | P2 |
| how to prepare for ssc cgl | 1,900 | 25 | P2 |
| is ssc cgl tough | 1,300 | 29 | P2 |
| ssc cgl tier 1 exam preparation | 880 | 21 | P2 |
| how to crack ssc cgl | 720 | 23 | P2 |
| how to crack ssc cgl in first attempt | 480 | 22 | P2 |
| ssc cgl preparation books | 12,100 | 43 | P3 |
| … +1 more in the CSV | | | |

#### `/ssc-cgl/books/` — Best books

- **Build in:** Phase 2 · **Keywords:** 6 · **Searches/month:** P1 0 · P2 28,670 · P3 0
- **Main keyword (title/H1):** "ssc cgl books" — 9,900/mo, KD 26
- **Put on the page:**
  - Subject-wise book list with one line on why
  - Free alternatives on our site (practice pages)
  - Optional: affiliate links later (first revenue stream)
- **Needs:** Honest picks; avoid copying competitor lists.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl books | 9,900 | 26 | P2 |
| english book for ssc cgl | 5,400 | 28 | P2 |
| best book for ssc cgl | 4,400 | 27 | P2 |
| maths book for ssc cgl | 4,400 | 29 | P2 |
| reasoning book for ssc cgl | 4,400 | 29 | P2 |
| ssc cgl mock test book | 170 | 27 | P2 |

#### `/mobile-app/` — Get the app

- **Build in:** Phase 2 · **Keywords:** 3 · **Searches/month:** P1 0 · P2 1,020 · P3 0
- **Main keyword (title/H1):** "ssc cgl preparation app" — 590/mo, KD 27
- **Put on the page:**
  - Play Store link + install-as-PWA steps
  - What works offline
- **Needs:** Mobile app listing URL.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl preparation app | 590 | 27 | P2 |
| best app for ssc cgl preparation | 260 | 26 | P2 |
| ssc cgl mock test app | 170 | 25 | P2 |

### 3d. Exam updates (Phase 3 — only when we can update on the same day)

These have huge volume, but the official site and big news portals own them, and they need same-day updates. Make **one evergreen URL per type** (no year in the URL) and refresh it every cycle.

| URL | Page | Keywords | Searches/mo | Top keywords (volume · KD) |
|---|---|---:|---:|---|
| `/ssc-cgl/notification/` | Notification & exam dates (updates page) | 20 | 6,37,370 | ssc cgl notification 2026 (1,35,000 · 28); ssc cgl exam date 2026 (1,35,000 · 34); ssc cgl 2026 exam date (1,10,000 · 39) |
| `/ssc-cgl/admit-card/` | Admit card & exam city (updates page) | 12 | 3,14,730 | ss cgl admit card (1,65,000 · 23); ssc admit card cgl (49,500 · 17); ssc cgl admit card (49,500 · 23) |
| `/ssc-cgl/answer-key/` | Answer key (updates page → later a marks calculator) | 3 | 81,390 | ssc cgl answer sheet (40,500 · 25); ssc cgl answer key (40,500 · 36); is ssc cgl answer key out (390 · 26) |
| `/ssc-cgl/result/` | Result (updates page) | 6 | 65,700 | ssc cgl result (27,100 · 43); tier 1 ssc cgl result (14,800 · 37); combined graduate level examination results (9,900 · 42) |
| `/ssc-cgl/vacancy/` | Vacancy / recruitment (updates page) | 2 | 26,900 | ssc cgl vacancy 2026 (14,800 · 33); ssc has opened the cgl 2026 application process for vacancies (12,100 · 44) |

## 4. SSC-wide pages (shared by every SSC exam)

These are not tied to CGL. When CHSL/MTS/GD are added they get linked from here automatically.

#### `/ssc/` — Exam hub (overview)

- **Build in:** Phase 1 · **Keywords:** 16 · **Searches/month:** P1 5,400 · P2 4,100 · P3 4,38,200
- **Main keyword (title/H1):** "ssc full form in hindi" — 5,400/mo, KD 10
- **Put on the page:**
  - What SSC (Staff Selection Commission) is + full form in English and Hindi — "ssc full form" 1,65,000/mo, "ssc full form in hindi" 5,400 · KD 10
  - One line noting that "SSC" also means the 10th-class certificate in some states (link out), so confused visitors still get an answer
  - All SSC exams in one table (CGL, CHSL, MTS, GD, CPO, JE, Steno, Selection Post): level, qualification, posts, next exam → links to each hub (no link while "coming soon")
  - SSC exam-calendar summary + link
  - FAQ: kya hai, who conducts it, Group B/C posts
- **Needs:** New page. Commission-level hub that grows automatically as SSC exams are added.
- **Notes from the keywords:** Hindi query → needs Hindi version of the page

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc full form in hindi | 5,400 | 10 | P1 |
| ssc exam kya hota hai | 2,900 | 29 | P2 |
| who conduct ssc exam | 720 | 23 | P2 |
| which company conduct ssc exam | 480 | 23 | P2 |
| ssc full form | 1,65,000 | 35 | P3 |
| ssc government | 1,35,000 | 43 | P3 |
| ssc ka full form | 27,100 | 37 | P3 |
| ssc means | 22,200 | 42 | P3 |
| … +8 more in the CSV | | | |

#### `/ssc/mock-test/` — Full mock tests (free, no login)

- **Build in:** Phase 1 · **Keywords:** 30 · **Searches/month:** P1 29,580 · P2 5,400 · P3 2,220
- **Main keyword (title/H1):** "ssc free mock test" — 9,900/mo, KD 17
- **Put on the page:**
  - List of full-length mocks (Tier 1 now, Tier 2 when content exists) with "Start" buttons
  - How our mock works: real CBT interface, timer, palette, result analysis
  - "No registration" stated clearly — searchers explicitly ask for "without registration"
  - Printable/PDF version of a mock (several "pdf" searches)
  - Links to sectional tests, PYQ papers, daily quiz
- **Needs:** Exists as /mock (client-only). Needs a static landing page with real text + test list in HTML.
- **Notes from the keywords:** Hindi query → needs Hindi version of the page; SSC bank has no Hindi yet

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc free mock test | 9,900 | 17 | P1 |
| ssc mock test | 8,100 | 15 | P1 |
| ssc mock test free | 3,600 | 17 | P1 |
| ssc online test | 1,600 | 18 | P1 |
| ssc exam online test | 1,000 | 17 | P1 |
| ssc mock test online free | 1,000 | 12 | P1 |
| ssc mock | 880 | 10 | P1 |
| ssc test | 720 | 17 | P1 |
| … +22 more in the CSV | | | |

#### `/mock-test/english/` — Sectional test (one subject) — English

- **Build in:** Phase 1 · **Keywords:** 2 · **Searches/month:** P1 490 · P2 0 · P3 0
- **Main keyword (title/H1):** "english mock test for ssc" — 320/mo, KD 8
- **Put on the page:**
  - 25-question, timed, one-subject test (matches the sectional timing SSC now uses)
  - Topic-wise mini tests
  - Answers + explanations after submit
- **Needs:** Bank already has enough for Maths, Reasoning, English, GA.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| english mock test for ssc | 320 | 8 | P1 |
| ssc english mock test free | 170 | 6 | P1 |

#### `/mock-test/general-awareness/` — Sectional test (one subject) — GK / GA

- **Build in:** Phase 1 · **Keywords:** 2 · **Searches/month:** P1 620 · P2 0 · P3 0
- **Main keyword (title/H1):** "ssc gk quiz" — 480/mo, KD 17
- **Put on the page:**
  - 25-question, timed, one-subject test (matches the sectional timing SSC now uses)
  - Topic-wise mini tests
  - Answers + explanations after submit
- **Needs:** Bank already has enough for Maths, Reasoning, English, GA.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc gk quiz | 480 | 17 | P1 |
| ssc gk mock test | 140 | 6 | P1 |

#### `/mock-test/maths/` — Sectional test (one subject) — Maths

- **Build in:** Phase 1 · **Keywords:** 2 · **Searches/month:** P1 280 · P2 0 · P3 0
- **Main keyword (title/H1):** "ssc maths mock test" — 140/mo, KD 12
- **Put on the page:**
  - 25-question, timed, one-subject test (matches the sectional timing SSC now uses)
  - Topic-wise mini tests
  - Answers + explanations after submit
- **Needs:** Bank already has enough for Maths, Reasoning, English, GA.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc maths mock test | 140 | 12 | P1 |
| ssc maths quiz | 140 | 20 | P1 |

#### `/mock-test/reasoning/` — Sectional test (one subject) — Reasoning

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 720 · P2 0 · P3 0
- **Main keyword (title/H1):** "reasoning mock test for ssc" — 720/mo, KD 12
- **Put on the page:**
  - 25-question, timed, one-subject test (matches the sectional timing SSC now uses)
  - Topic-wise mini tests
  - Answers + explanations after submit
- **Needs:** Bank already has enough for Maths, Reasoning, English, GA.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| reasoning mock test for ssc | 720 | 12 | P1 |

#### `/questions/average/` — Subject practice page — Maths

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 0 · P2 6,600 · P3 0
- **Main keyword (title/H1):** "average questions for ssc" — 6,600/mo, KD 23
- **Put on the page:**
  - Average questions with solutions (SSC level)
  - Shortcut methods + 10 solved examples in HTML, then "practise 25 more"
- **Needs:** Content gap: bank has 0 "average" questions — add ~50 before publishing.
- **Notes from the keywords:** content gap: bank has 0 "average" questions

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| average questions for ssc | 6,600 | 23 | P2 |

#### `/questions/general-awareness/` — Subject practice page — GK / GA

- **Build in:** Phase 1 · **Keywords:** 9 · **Searches/month:** P1 2,150 · P2 2,340 · P3 0
- **Main keyword (title/H1):** "ssc gk gs" — 880/mo, KD 23
- **Put on the page:**
  - Subject overview + topic list with question counts
  - 10 sample PYQs rendered in HTML with answer + explanation (collapsible) — this is what Google indexes
  - "Start practice" button opens the app
- **Needs:** Bank questions; only list topics that have questions.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| general knowledge questions for ssc exam | 590 | 10 | P1 |
| ssc gk questions | 590 | 17 | P1 |
| ssc gk questions and answers | 590 | 19 | P1 |
| ssc gk question in english | 210 | 18 | P1 |
| ssc level gk | 170 | 13 | P1 |
| ssc gk gs | 880 | 23 | P2 |
| ssc gk question with answer | 590 | 21 | P2 |
| ssc general knowledge questions | 480 | 23 | P2 |
| … +1 more in the CSV | | | |

#### `/questions/maths/` — Subject practice page — Maths

- **Build in:** Phase 1 · **Keywords:** 2 · **Searches/month:** P1 260 · P2 5,400 · P3 0
- **Main keyword (title/H1):** "ssc math question in hindi" — 5,400/mo, KD 25
- **Put on the page:**
  - Subject overview + topic list with question counts
  - 10 sample PYQs rendered in HTML with answer + explanation (collapsible) — this is what Google indexes
  - "Start practice" button opens the app
- **Needs:** Bank questions; only list topics that have questions.
- **Notes from the keywords:** Hindi query → needs Hindi version of the page; SSC bank has no Hindi yet

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc math practice set | 260 | 20 | P1 |
| ssc math question in hindi | 5,400 | 25 | P2 |

#### `/questions/` — Practice hub

- **Build in:** Phase 1 · **Keywords:** 2 · **Searches/month:** P1 320 · P2 720 · P3 0
- **Main keyword (title/H1):** "ssc practice set" — 720/mo, KD 21
- **Put on the page:**
  - Shared question bank: every subject → topic, for all exams
  - Each topic page lists which exams it is relevant to
- **Needs:** New section (see architecture doc: shared bank at /questions/<topic>/).

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc practice | 320 | 16 | P1 |
| ssc practice set | 720 | 21 | P2 |

#### `/ssc/previous-year-papers/` — Previous year papers (PYQ) — GK / GA

- **Build in:** Phase 1 · **Keywords:** 3 · **Searches/month:** P1 520 · P2 0 · P3 2,900
- **Main keyword (title/H1):** "ssc previous year gk questions" — 260/mo, KD 20
- **Put on the page:**
  - Year-wise (and shift-wise when known) list of papers
  - Each paper: attempt as timed test OR read with answers + explanations
  - Topic-wise PYQ sets
  - PDF download
- **Needs:** SSC CGL bank has 2023–2024 PYQs (year only, no shift). JPSC bank has 2016/2021/2024 PYQs. Add shift/date metadata + newer papers.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc previous year gk questions | 260 | 20 | P1 |
| ssc previous year | 260 | 9 | P1 |
| ssc pyq | 2,900 | 32 | P3 |

#### `/daily-quiz/` — Daily quiz

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 880 · P2 0 · P3 0
- **Main keyword (title/H1):** "ssc quiz" — 880/mo, KD 12
- **Put on the page:**
  - 10 new questions every day (date-seeded from the bank)
  - Answers + explanations, streak counter
  - Yesterday's quiz link; older archives noindex
- **Needs:** Daily rebuild (Cloudflare Pages deploy hook on a cron) so the HTML really changes daily.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc quiz | 880 | 12 | P1 |

#### `/mock-test/cbt-exam-demo/` — CBT exam interface demo

- **Build in:** Phase 1 · **Keywords:** 2 · **Searches/month:** P1 320 · P2 260 · P3 0
- **Main keyword (title/H1):** "ssc cbt" — 320/mo, KD 20
- **Put on the page:**
  - Explain the real computer-based-test screen: palette colours, mark-for-review, timer, section switch
  - "Try the demo" with 10 questions in our exact CBT interface
  - Presets: SSC style, JPSC style
- **Needs:** We already have the CBT engine — this page is almost free to build.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cbt | 320 | 20 | P1 |
| ssc cbt exam | 260 | 25 | P2 |

#### `/current-affairs/` — Current affairs

- **Build in:** Phase 3 · **Keywords:** 1 · **Searches/month:** P1 0 · P2 2,900 · P3 0
- **Main keyword (title/H1):** "ssc current affairs" — 2,900/mo, KD 22
- **Put on the page:**
  - Monthly current-affairs MCQs (exam-relevant only)
- **Needs:** Ongoing editorial work — start only when someone owns it.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc current affairs | 2,900 | 22 | P2 |

#### `/ssc/syllabus/` — Syllabus

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 0 · P2 0 · P3 18,100
- **Main keyword (title/H1):** "ssc syllabus" — 18,100/mo, KD 41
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
| ssc syllabus | 18,100 | 41 | P3 |

#### `/ssc/exam-pattern/` — Exam pattern

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 0 · P2 0 · P3 9,900
- **Main keyword (title/H1):** "ssc descriptive paper" — 9,900/mo, KD 30
- **Put on the page:**
  - Tables per tier/paper: questions, marks, time, negative marking, sectional timing
  - Selection process step by step
  - Short FAQ: interview? calculator? descriptive paper? normalisation?
  - CTA: "Take a free mock in this exact pattern"
- **Needs:** Official notice. Paper config already exists in src/site/lib/paperConfig.ts — reuse it so pages and mocks never disagree.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc descriptive paper | 9,900 | 30 | P3 |

#### `/ssc/eligibility/` — Eligibility (age, qualification, attempts)

- **Build in:** Phase 1 · **Keywords:** 3 · **Searches/month:** P1 6,600 · P2 8,300 · P3 0
- **Main keyword (title/H1):** "ssc age limit" — 6,600/mo, KD 18
- **Put on the page:**
  - Post-wise age limit table + category relaxation table
  - Qualification per post (incl. final-year students)
  - Number of attempts
  - #physical-medical section: height/chest/running/medical standards where the exam has them
  - Small age-calculator widget ("Am I eligible on the cut-off date?")
- **Needs:** Official notice. Age calculator is a tiny client-side island.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc age limit | 6,600 | 18 | P1 |
| ssc eligibility criteria | 5,400 | 23 | P2 |
| ssc exam age limit | 2,900 | 25 | P2 |

#### `/ssc/salary/` — Salary & posts

- **Build in:** Phase 2 · **Keywords:** 3 · **Searches/month:** P1 0 · P2 8,590 · P3 0
- **Main keyword (title/H1):** "ssc salary" — 4,400/mo, KD 24
- **Put on the page:**
  - Post-wise list: department, pay level, in-hand salary estimate
  - Job profile + promotion path for top posts
  - Salary calculator (pay level + city class + current DA)
- **Needs:** 7th CPC pay matrix, current DA %, HRA rules.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc salary | 4,400 | 24 | P2 |
| ssc uniform | 3,600 | 23 | P2 |
| what are the posts in ssc | 590 | 29 | P2 |

#### `/ssc/how-to-apply/` — How to apply (form guide)

- **Build in:** Phase 2 · **Keywords:** 1 · **Searches/month:** P1 0 · P2 390 · P3 0
- **Main keyword (title/H1):** "how to apply ssc exam" — 390/mo, KD 26
- **Put on the page:**
  - Step-by-step registration with screenshots
  - Fee table, documents list
  - Photo/signature rules with a link to our resizer tool
- **Needs:** Official portal steps.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| how to apply ssc exam | 390 | 26 | P2 |

#### `/ssc/preparation/` — Preparation guide / strategy

- **Build in:** Phase 2 · **Keywords:** 11 · **Searches/month:** P1 6,510 · P2 5,360 · P3 14,120
- **Main keyword (title/H1):** "ssc exam preparation material" — 5,400/mo, KD 20
- **Put on the page:**
  - 3-month and 6-month study plans → each step links to our Plan feature
  - Subject-wise strategy, first-attempt tips, daily routine
  - "Free online coaching" section — honest: a free self-study programme (plan + practice + mocks), not video lectures
- **Needs:** Written by someone who has prepared/cleared the exam (E-E-A-T: show the author).
- **Notes from the keywords:** be honest: free self-study programme, not video coaching

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc exam preparation material | 5,400 | 20 | P1 |
| how to crack ssc exam | 720 | 18 | P1 |
| how to prepare for ssc | 390 | 20 | P1 |
| ssc preparation tips | 3,600 | 25 | P2 |
| how to crack ssc | 720 | 23 | P2 |
| how to prepare for ssc exam | 390 | 23 | P2 |
| is ssc exam tough | 390 | 26 | P2 |
| ssc coaching online free | 260 | 26 | P2 |
| … +3 more in the CSV | | | |

#### `/ssc/books/` — Best books

- **Build in:** Phase 2 · **Keywords:** 5 · **Searches/month:** P1 2,900 · P2 8,800 · P3 9,800
- **Main keyword (title/H1):** "ssc english book" — 4,400/mo, KD 29
- **Put on the page:**
  - Subject-wise book list with one line on why
  - Free alternatives on our site (practice pages)
  - Optional: affiliate links later (first revenue stream)
- **Needs:** Honest picks; avoid copying competitor lists.
- **Notes from the keywords:** wants PDF → offer a printable / downloadable version

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc book pdf | 2,900 | 15 | P1 |
| ssc english book | 4,400 | 29 | P2 |
| ssc reasoning book | 4,400 | 29 | P2 |
| ssc maths book | 5,400 | 30 | P3 |
| best book for ssc | 4,400 | 30 | P3 |

#### `/mobile-app/` — Get the app

- **Build in:** Phase 2 · **Keywords:** 1 · **Searches/month:** P1 0 · P2 0 · P3 170
- **Main keyword (title/H1):** "ssc mock test app" — 170/mo, KD 37
- **Put on the page:**
  - Play Store link + install-as-PWA steps
  - What works offline
- **Needs:** Mobile app listing URL.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc mock test app | 170 | 37 | P3 |

**SSC-wide updates (Phase 3):**

| URL | Page | Keywords | Searches/mo | Top keywords (volume · KD) |
|---|---|---:|---:|---|
| `/ssc/exam-calendar/` | Exam calendar | 11 | 2,39,000 | ssc calendar 2026 (90,500 · 38); ssc exam date 2026 (49,500 · 34); ssc 2026 calendar (22,200 · 25) |
| `/ssc/admit-card/` | Admit card & exam city (updates page) | 4 | 61,400 | staff selection commission hall ticket download (40,500 · 38); ssc admit card 2026 (9,900 · 26); ssc will activate the online portal to select exam slots (6,600 · 28) |
| `/ssc/result/` | Result (updates page) | 1 | 12,100 | ssc tier 1 result (12,100 · 48) |

## 5. Tools (one tool, many exam presets)

#### `/tools/typing-test/` — Typing test tool

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 9,900 · P2 0 · P3 0
- **Main keyword (title/H1):** "ssc typing test" — 9,900/mo, KD 10
- **Put on the page:**
  - SSC CGL DEST simulator: ~2000 key depressions, 15 minutes, error % as per SSC rules
  - SSC CHSL preset (English/Hindi wpm targets)
  - Result: gross/net speed, accuracy, error %, pass/fail per category
  - Rules explained below the tool (answers "typing test rules" searches)
  - Later: Hindi typing (Inscript/Remington), more exam presets
- **Needs:** Passage set (public-domain text). Pure client-side.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc typing test | 9,900 | 10 | P1 |

#### `/tools/typing-test/ssc-cgl/` — Typing test tool

- **Build in:** Phase 1 · **Keywords:** 14 · **Searches/month:** P1 22,070 · P2 590 · P3 0
- **Main keyword (title/H1):** "ssc cgl typing test" — 12,100/mo, KD 7
- **Put on the page:**
  - SSC CGL DEST simulator: ~2000 key depressions, 15 minutes, error % as per SSC rules
  - SSC CHSL preset (English/Hindi wpm targets)
  - Result: gross/net speed, accuracy, error %, pass/fail per category
  - Rules explained below the tool (answers "typing test rules" searches)
  - Later: Hindi typing (Inscript/Remington), more exam presets
- **Needs:** Passage set (public-domain text). Pure client-side.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc cgl typing test | 12,100 | 7 | P1 |
| typing test for ssc cgl | 2,900 | 14 | P1 |
| ssc cgl typing test online | 2,400 | 7 | P1 |
| typing test ssc cgl | 1,300 | 10 | P1 |
| ssc cgl typing test practice | 1,000 | 11 | P1 |
| ssc cgl free typing test | 480 | 7 | P1 |
| free typing test for ssc cgl | 390 | 12 | P1 |
| ssc cgl tier 2 typing test | 390 | 15 | P1 |
| ssc cgl typing test online free | 260 | 6 | P1 |
| ssc cgl typing test speed | 260 | 7 | P1 |
| data entry speed test ssc cgl | 210 | 10 | P1 |
| online typing test for ssc cgl | 210 | 8 | P1 |
| ssc cgl data entry speed test | 170 | 9 | P1 |
| ssc cgl typing test rules | 590 | 21 | P2 |

#### `/tools/typing-test/ssc-chsl/` — Typing test tool

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 4,400 · P2 0 · P3 0
- **Main keyword (title/H1):** "ssc chsl typing test" — 4,400/mo, KD 7
- **Put on the page:**
  - SSC CGL DEST simulator: ~2000 key depressions, 15 minutes, error % as per SSC rules
  - SSC CHSL preset (English/Hindi wpm targets)
  - Result: gross/net speed, accuracy, error %, pass/fail per category
  - Rules explained below the tool (answers "typing test rules" searches)
  - Later: Hindi typing (Inscript/Remington), more exam presets
- **Needs:** Passage set (public-domain text). Pure client-side.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc chsl typing test | 4,400 | 7 | P1 |

#### `/tools/photo-signature-resizer/ssc/` — Photo & signature resizer tool

- **Build in:** Phase 1 · **Keywords:** 4 · **Searches/month:** P1 22,700 · P2 0 · P3 0
- **Main keyword (title/H1):** "ssc sign resize" — 8,100/mo, KD 5
- **Put on the page:**
  - Presets per exam (SSC photo/signature sizes, JPSC, more later) — verify each against the current official notice
  - Runs 100% in the browser (no upload) — say so, it builds trust
  - Optional: name + date on photo, join photo + signature
- **Needs:** Pure client-side canvas. Very low competition, recurring demand every form season.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| ssc sign resize | 8,100 | 5 | P1 |
| ssc signature resize | 6,600 | 5 | P1 |
| ssc signature size | 4,400 | 4 | P1 |
| ssc photo resize | 3,600 | 4 | P1 |

## 6. Future SSC exams — what the data says to add next

Every future exam gets the **same page set** as CGL: hub, syllabus, exam-pattern, eligibility, salary, cut-off, mock-test, sectional tests, PYQ, daily quiz, plus a preset in each tool. That repeatable set is the reason the URL plan is `/<exam-slug>/<page>/`.

| Exam | Keywords | All searches/mo | P1+P2 practice/tools (non-news) | P1+P2 info (non-news) | News searches | Best low-KD keywords |
|---|---:|---:|---:|---:|---:|---|
| SSC GD Constable (`/ssc-gd/`) | 142 | 28,89,490 | 1,07,710 | 3,14,180 | 14,70,200 | ssc gd age limit (33,100 · 16); ssc gd salary (22,200 · 18); ssc gd 2015 question paper with answer (12,100 · 19); ssc gd mock test (12,100 · 13) |
| SSC MTS (`/ssc-mts/`) | 47 | 13,52,710 | 4,810 | 6,81,100 | 4,45,700 | ssc mts (4,50,000 · 18); ssc mts 2023 cut off (4,400 · 17); ssc mts havaldar salary (3,600 · 18); what is ssc mts (1,900 · 15) |
| SSC CHSL (`/ssc-chsl/`) | 65 | 7,43,630 | 35,310 | 2,08,580 | 3,13,070 | ssc chsl age limit (9,900 · 16); ssc chsl exam pattern (8,100 · 18); ssc chsl previous year question paper (8,100 · 20); ssc chsl mock test (5,400 · 13) |
| SSC Selection Post (`/ssc-selection-post/`) | 30 | 2,45,410 | 1,410 | 1,00,700 | 98,300 | ssc phase 12 mock test (390 · 10); ssc phase 11 mock test (320 · 10); ssc phase 9 mock test (320 · 11); ssc phase 12 mock test free (210 · 12) |
| SSC JE (`/ssc-je/`) | 13 | 1,86,590 | 0 | 1,00,590 | 36,500 | ssc junior engineer (49,500 · 20); ssc je salary (6,600 · 19); what is ssc je (590 · 11) |
| SSC Stenographer (`/ssc-steno/`) | 15 | 1,61,500 | 29,600 | 61,400 | 33,800 | ssc steno salary (18,100 · 19); ssc steno previous papers (14,800 · 20); what is ssc stenographer (1,000 · 18) |
| Delhi Police (SSC) (`/ssc-delhi-police/`) | 4 | 1,10,500 | 0 | 0 | 83,400 | — |
| SSC CPO (`/ssc-cpo/`) | 13 | 1,10,500 | 0 | 1,04,700 | 2,900 | ssc cpo age limit (9,900 · 17); ssc cpo eligibility (8,100 · 18); ssc cpo exam pattern (6,600 · 20); ssc cpo qualification (2,900 · 20) |

**Recommendation:**
1. **SSC GD Constable next.** It has the biggest low-KD practice demand of any SSC exam: "ssc gd mock test" (12,100 · KD 13), "ssc gd mock test 2026" (6,600 · KD 9), plus ~25 more mock/online-test keywords at KD 5–17. Its info pages also have big volume ("ssc gd age limit" 33,100 · KD 16, "ssc gd salary" 22,200 · KD 18). The syllabus is 10th-level GK, maths, reasoning and English/Hindi, so the CGL bank needs easier questions plus a Hindi translation.
2. **SSC CHSL second.** About 70% of its syllabus overlaps with CGL Tier 1, so the bank is largely reusable. Low-KD mocks: "free ssc chsl mock test" (1,600 · KD 10), "ssc chsl mock test" (5,400 · KD 13). The typing tool already covers "ssc chsl typing test" (4,400 · KD 7).
3. **SSC MTS third.** "ssc mts" is 450,000/mo at KD 18 (as a hub keyword) and "what is ssc mts" is KD 15. The exam is easy, the audience is huge, and it reuses the GD-level bank.
4. CPO, JE, Steno and Selection Post later. Each needs subject content we don't have (JE = engineering; Steno = shorthand).

## 7. Mixed-intent keywords — check Google first

These look like ours but also match 10th-board "SSC" (Maharashtra/AP/Telangana/Bangladesh). Open Google India in incognito. Target the keyword only if most top results are Staff Selection Commission pages.

| Keyword | Searches/mo | KD |
|---|---:|---:|
| ssc old question paper | 27,100 | 11 |
| ssc previous question paper | 27,100 | 32 |
| ssc exam model question paper | 18,100 | 35 |
| ssc paper solution | 14,800 | 29 |
| ssc toppers solved papers | 12,100 | 28 |
| ssc question paper in hindi | 9,900 | 27 |
| ssc question | 8,100 | 26 |
| ssc exam paper | 6,600 | 30 |
| ssc exam sample paper | 6,600 | 28 |
| ssc model paper in hindi | 6,600 | 19 |
| ssc math questions with answer | 4,400 | 27 |
| ssc maths syllabus | 4,400 | 23 |
| ssc question paper | 3,600 | 29 |
| ssc exam questions and answers | 2,400 | 25 |
| ssc questions and answers | 2,400 | 23 |
| ssc important questions | 1,000 | 22 |
| ssc maths exam | 880 | 22 |
| ssc exam question | 720 | 31 |
| ssc mathematics | 590 | 27 |
| ssc mcq | 480 | 19 |
| ssc ka question | 480 | 16 |
| ssc question answer | 480 | 21 |
| ssc related questions | 320 | 30 |
| ssc ke question | 260 | 23 |
| ssc mcq question | 260 | 19 |

## 8. What we removed and why

| Why removed | Keywords | Searches/mo |
|---|---:|---:|
| Off-topic (10th-board "SSC" — Maharashtra/AP/Telangana/Bangladesh) | 302 | 48,42,150 |
| Old year (2024) — time-bound, no future value | 85 | 18,56,220 |
| Official-site / regional-office / state-commission navigational | 50 | 11,75,520 |
| Last cycle (2025) — time-bound | 39 | 10,25,800 |
| Off-topic (cricket / Sri Lanka SSC) | 10 | 8,54,790 |
| Old year (2023) — time-bound, no future value | 81 | 7,09,320 |
| Old year (2022) — time-bound, no future value | 50 | 4,72,390 |
| Leak / gossip news (avoid) | 3 | 3,38,000 |
| Off-topic (a different "SSC" / unrelated) | 32 | 3,29,250 |
| Ambiguous generic "SSC result/year" (mostly 10th-board searches) | 26 | 2,56,120 |
| Old year (2021) — time-bound, no future value | 34 | 2,23,950 |
| Competitor / brand / YouTuber name (navigational) | 79 | 1,80,100 |
| Off-topic (board-exam maths papers, years 2017–2020) | 13 | 1,18,180 |
| Navigational to a job-portal brand (sarkariresult) | 8 | 72,400 |
| Old year (2018) — time-bound, no future value | 5 | 31,400 |
| Local coaching intent (another city) | 3 | 13,900 |
| Old year (2025) — yearly exam list, time-bound | 2 | 13,500 |
| Old year (2019) — time-bound, no future value | 1 | 12,100 |
| Different exam (Bihar Police — not SSC) | 1 | 8,100 |
| Other language script (Telugu) | 1 | 5,400 |
| Old year (2020) — time-bound, no future value | 1 | 2,900 |
| Vague / daily query (no stable page) | 3 | 1,070 |

**Main lesson:** about 300 of the exported "SSC" keywords were really about the 10th-class board (Maharashtra SSC results, AP/TS hall tickets, Bangladesh SSC maths). Future exports should use negative keywords: `-board -maharashtra -10th -result -hall ticket -bangla`.

## 9. Content gaps found while mapping (fix before indexing those pages)

- **No Hindi in the SSC bank** (0 of 1,709 Tier-1 questions). Hindi searches ("ssc cgl mock test in hindi", "ssc cgl syllabus in hindi", "ssc math question in hindi") have no matching content yet.
- **Empty topics:** average, time & work, simple interest, data interpretation (Maths); venn diagram (Reasoning); direct-indirect, fill in the blanks, cloze test, reading comprehension (English); static GK has only 2 questions. "average questions for ssc" alone is 6,600/mo.
- **Tier 2:** only Maths has questions (265). Reasoning, English, GA and Computer are empty, so build no Tier 2 mocks yet.
- **PYQ metadata:** questions carry the year (2023/2024) but not the shift/date. People search for shift-wise papers, and 2025 papers are missing ("ssc cgl question paper 2025" 6,600 · KD 27).
