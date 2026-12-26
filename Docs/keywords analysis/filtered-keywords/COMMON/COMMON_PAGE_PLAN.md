# COMMON — exam-neutral keywords (all exams)

These came from the SSC export but name **no exam** ("mock test", "reasoning mock test", "cbt mock test", "online exam demo"). They belong to pages that serve every exam, so they keep working as exams are added.

File: `01_common_all-exam-pages.csv` (73 keywords).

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

## Pages

| # | URL | Page | Phase | KW | P1 searches | P1+P2 searches | All searches |
|---:|---|---|:-:|---:|---:|---:|---:|
| 1 | `/exams/` | Exam hub (overview) | 1 | 1 | 170 | 170 | 170 |
| 2 | `/mock-test/` | Full mock tests (free, no login) | 1 | 40 | 550 | 65,190 | 92,360 |
| 3 | `/mock-test/english/` | Sectional test (one subject) — English | 1 | 3 | 660 | 660 | 660 |
| 4 | `/mock-test/general-awareness/` | Sectional test (one subject) — GK / GA | 1 | 5 | 1,070 | 1,070 | 1,070 |
| 5 | `/mock-test/maths/` | Sectional test (one subject) — Maths | 1 | 1 | 260 | 260 | 260 |
| 6 | `/mock-test/reasoning/` | Sectional test (one subject) — Reasoning | 1 | 8 | 9,830 | 9,830 | 9,830 |
| 7 | `/mock-test/cbt-exam-demo/` | CBT exam interface demo | 1 | 15 | 3,720 | 7,930 | 9,100 |

#### `/exams/` — Exam hub (overview)

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 170 · P2 0 · P3 0
- **Main keyword (title/H1):** "online government exam" — 170/mo, KD 15
- **Put on the page:**
  - Directory of every exam we cover: one card per exam (level, qualification, next exam date, free mocks, syllabus link)
  - Rendered as HTML (today the list is client-only, so Google sees an empty page)
  - "Coming soon" exams shown without links until their pages exist
- **Needs:** Exists as /exams (client-only list) — render it server-side.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| online government exam | 170 | 15 | P1 |

#### `/mock-test/` — Full mock tests (free, no login)

- **Build in:** Phase 1 · **Keywords:** 40 · **Searches/month:** P1 550 · P2 64,640 · P3 27,170
- **Main keyword (title/H1):** "mock test" — 60,500/mo, KD 29
- **Put on the page:**
  - List of full-length mocks (Tier 1 now, Tier 2 when content exists) with "Start" buttons
  - How our mock works: real CBT interface, timer, palette, result analysis
  - "No registration" stated clearly — searchers explicitly ask for "without registration"
  - Printable/PDF version of a mock (several "pdf" searches)
  - Links to sectional tests, PYQ papers, daily quiz
- **Needs:** Exists as /mock (client-only). Needs a static landing page with real text + test list in HTML.
- **Notes from the keywords:** wants PDF → offer a printable / downloadable version

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| live mock | 210 | 18 | P1 |
| free online test for competitive exams | 170 | 19 | P1 |
| new mock test | 170 | 20 | P1 |
| mock test | 60,500 | 29 | P2 |
| mock test free | 1,600 | 22 | P2 |
| mock test question | 720 | 24 | P2 |
| sectional mock test | 480 | 23 | P2 |
| exam mock test | 390 | 29 | P2 |
| online mcq exam | 260 | 23 | P2 |
| online set practice | 210 | 23 | P2 |
| mcq exam online | 170 | 28 | P2 |
| mock test pdf | 170 | 21 | P2 |
| … +28 more in the CSV | | | |

#### `/mock-test/english/` — Sectional test (one subject) — English

- **Build in:** Phase 1 · **Keywords:** 3 · **Searches/month:** P1 660 · P2 0 · P3 0
- **Main keyword (title/H1):** "english mock" — 260/mo, KD 20
- **Put on the page:**
  - 25-question, timed, one-subject test (matches the sectional timing SSC now uses)
  - Topic-wise mini tests
  - Answers + explanations after submit
- **Needs:** Bank already has enough for Maths, Reasoning, English, GA.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| english mock | 260 | 20 | P1 |
| english mock test for competitive exams | 260 | 15 | P1 |
| english sectional mock test | 140 | 18 | P1 |

#### `/mock-test/general-awareness/` — Sectional test (one subject) — GK / GA

- **Build in:** Phase 1 · **Keywords:** 5 · **Searches/month:** P1 1,070 · P2 0 · P3 0
- **Main keyword (title/H1):** "static gk mcq" — 320/mo, KD 10
- **Put on the page:**
  - 25-question, timed, one-subject test (matches the sectional timing SSC now uses)
  - Topic-wise mini tests
  - Answers + explanations after submit
- **Needs:** Bank already has enough for Maths, Reasoning, English, GA.
- **Notes from the keywords:** content gap: only 2 static-GK questions

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| static gk mcq | 320 | 10 | P1 |
| gs mock test | 260 | 12 | P1 |
| gk test series | 210 | 10 | P1 |
| gk gs practice set | 140 | 15 | P1 |
| gs mcq | 140 | 17 | P1 |

#### `/mock-test/maths/` — Sectional test (one subject) — Maths

- **Build in:** Phase 1 · **Keywords:** 1 · **Searches/month:** P1 260 · P2 0 · P3 0
- **Main keyword (title/H1):** "maths mock" — 260/mo, KD 18
- **Put on the page:**
  - 25-question, timed, one-subject test (matches the sectional timing SSC now uses)
  - Topic-wise mini tests
  - Answers + explanations after submit
- **Needs:** Bank already has enough for Maths, Reasoning, English, GA.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| maths mock | 260 | 18 | P1 |

#### `/mock-test/reasoning/` — Sectional test (one subject) — Reasoning

- **Build in:** Phase 1 · **Keywords:** 8 · **Searches/month:** P1 9,830 · P2 0 · P3 0
- **Main keyword (title/H1):** "reasoning mock test" — 5,400/mo, KD 10
- **Put on the page:**
  - 25-question, timed, one-subject test (matches the sectional timing SSC now uses)
  - Topic-wise mini tests
  - Answers + explanations after submit
- **Needs:** Bank already has enough for Maths, Reasoning, English, GA.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| reasoning mock test | 5,400 | 10 | P1 |
| reasoning mock test free | 2,900 | 10 | P1 |
| reasoning free mock test | 320 | 8 | P1 |
| reasoning test series | 320 | 19 | P1 |
| reasoning questions mock test | 260 | 11 | P1 |
| free reasoning mock test | 210 | 6 | P1 |
| reasoning mock | 210 | 9 | P1 |
| reasoning mocks | 210 | 7 | P1 |

#### `/mock-test/cbt-exam-demo/` — CBT exam interface demo

- **Build in:** Phase 1 · **Keywords:** 15 · **Searches/month:** P1 3,720 · P2 4,210 · P3 1,170
- **Main keyword (title/H1):** "cbt mock test" — 1,600/mo, KD 23
- **Put on the page:**
  - Explain the real computer-based-test screen: palette colours, mark-for-review, timer, section switch
  - "Try the demo" with 10 questions in our exact CBT interface
  - Presets: SSC style, JPSC style
- **Needs:** We already have the CBT engine — this page is almost free to build.

| Keyword | Searches/mo | KD | Priority |
|---|---:|---:|---|
| online exam demo | 1,000 | 20 | P1 |
| online exam demo test | 1,000 | 17 | P1 |
| cbt test online | 590 | 20 | P1 |
| cbt exam practice | 480 | 12 | P1 |
| cbt practice test | 390 | 17 | P1 |
| computer based exam demo | 260 | 17 | P1 |
| cbt mock test | 1,600 | 23 | P2 |
| cbt test questions and answers | 1,600 | 21 | P2 |
| online cbt exam | 320 | 22 | P2 |
| demo test | 210 | 24 | P2 |
| mock demo | 170 | 23 | P2 |
| cbt demo exam | 170 | 23 | P2 |
| … +3 more in the CSV | | | |

### Note on "mock test" (60,500/mo · KD 29)

The head term is a long-term target for `/mock-test/` (an all-exams mock directory). It ranks only once the site has many exam hubs and links. The **quick wins** here are the subject tests: "reasoning mock test" (5,400 · KD 10), "reasoning mock test free" (2,900 · KD 10), "free reasoning mock test" (210 · KD 6). Add the CBT demo too, since we already own the interface ("online exam demo test" 1,000 · KD 17, "cbt exam practice" 480 · KD 12).
