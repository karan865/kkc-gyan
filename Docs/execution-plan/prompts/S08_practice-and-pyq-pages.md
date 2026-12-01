# S08 — Practice hub, subject practice pages, Previous Year Question (PYQ) pages

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 1 · Depends on: S05 · Size: L**

## Why

Today Google cannot see a single practice page: practice lives behind query strings in the app. These static pages show **real questions with answers and explanations in HTML**, so Google can index them, and each one opens the app for practice.

Keywords this stage targets:

| Keyword | Searches/mo | KD |
|---|---:|---:|
| "ssc cgl pyq" | 14,800 | 22 |
| "ssc cgl questions" | 6,600 | 18 |
| "ssc cgl question paper" | 5,400 | 17 |
| "ssc cgl general awareness questions" | 2,900 | 18 |
| "ssc cgl maths" | 9,900 | 28 |
| "cgl practice set" | 720 | 11 |
| "jpsc previous year question paper" | 1,900 | 27 |
| "jpsc mains question paper" | 1,300 | 19 |

## 👤 Owner inputs needed

None for building. Optional: if the owner has shift/date metadata or the 2025 SSC CGL / 14th JPSC (2026) papers, they can be added later (see Task 5).

## Read before coding

- Keyword plans:
  - `SSC/SSC_PAGE_PLAN.md` blocks `/ssc-cgl/practice/…` and `/ssc-cgl/previous-year-papers/…`;
  - `JPSC/JPSC_PAGE_PLAN.md` blocks `/jpsc/practice/` and `/jpsc/previous-year-papers/…`;
  - CSVs `SSC/01_ssc-cgl_practice-mock-pyq.csv` and `JPSC/01_jpsc_practice-pyq.csv`.
- `src/site/lib/bank.ts`, `src/site/lib/sets.ts`, `src/site/content/*` (QuestionPreview etc.), `src/site/seo/indexing.ts`, `src/data/exams/*`
- Data facts:
  - SSC CGL Tier 1 PYQs are tagged with year 2023/2024 only (no shift/date);
  - Tier 2 maths has no year;
  - JPSC PYQs are tagged 2016/2021/2024;
  - `questionType` values include `PYQ`, `PYQ_INSPIRED`, `PRACTICE`, `CURRENT_AFFAIRS` and several JPSC style labels. **Only `PYQ` counts as previous-year.**

## Pages

| URL | File | Main keyword | Gate (index only if) |
|---|---|---|---|
| `/<exam>/practice/` | `src/pages/[exam]/practice/index.astro` | "ssc cgl questions" / "jpsc question" | exam live, ≥ 250 words |
| `/<exam>/practice/<subject>/` | `src/pages/[exam]/practice/[subject].astro` | e.g. "ssc cgl maths questions", "ssc cgl general awareness questions" | subject ≥ 30 questions and ≥ 10 explained |
| `/<exam>/previous-year-papers/` | `src/pages/[exam]/previous-year-papers/index.astro` | "ssc cgl previous year question paper" / "jpsc previous year question paper" | ≥ 1 year qualifies |
| `/<exam>/previous-year-papers/<year>/` | `.../[year]/index.astro` | "ssc cgl question paper 2024" | ≥ 1 subject with ≥ 20 PYQs that year |
| `/<exam>/previous-year-papers/<year>/<subject>/` (+ `/2/`, `/3/` … 50 per page) | `.../[year]/[subject]/[...page].astro` using Astro `paginate()` | "ssc cgl 2024 maths questions" | ≥ 20 PYQs; pages after the first: index, but only page 1 is linked from hubs |

Subject URL slugs: use friendly slugs (`maths`, `reasoning`, `english`, `general-awareness`, `tier-2-maths` for SSC; `history`, `geography`, `polity`, `economy`, `science`, `jharkhand-gk`, `current-affairs`, `general-awareness` … for JPSC).

- Map them to hierarchy subject slugs in one table: `src/data/exams/subjectSlugs.ts`, with a test that every mapping exists.
- The hierarchy slugs stay unchanged inside the app.

## Tasks

### 1. Practice hub `/<exam>/practice/`

- H1 "SSC CGL Practice Questions — Topic-wise with Answers (Free)".
- Intro (prose `practice.md`).
- Per stage → subject card:
  - question count, PYQ count, topics with questions;
  - "Open subject" → subject page;
  - "Quick 10" → `routes.app.practice({ topicId: <top topic> })` or the sample set.
- "Practice sets" row: buttons for sample sets of 10/25 questions per subject (sets from S04 registry).
- "From previous years": 6 PYQ previews (`QuestionPreviewList`, mixed subjects) + "Practise these".
- Related: syllabus, PYQ hub, mock tests, daily quiz.

### 2. Subject page `/<exam>/practice/<subject>/`

- H1 e.g. "SSC CGL General Awareness Questions with Answers (PYQ + Practice)".
- Intro (2–4 original sentences per subject; store in prose `practice-<subject>.md` or the config).
- `StatPills`: total questions, PYQs, topics, Hindi available (yes/no).
- **Topics table:** topic → questions → PYQs → difficulty split → "Practise" (`routes.app.practice({ topicId })`). Only topics with > 0 questions are linked; empty topics show "Coming soon".
- **10 sample questions** (`bank.getSample({exam, subject, explainedOnly: true}, 10, seed)`, PYQs preferred) as `QuestionPreviewList` with collapsible explanations + "Practise these 10" (`set=sample-<exam>-<subject>`).
- Links: sectional test (S09; "Coming soon" until then), PYQ by year for this subject, syllabus anchor.

### 3. PYQ hub `/<exam>/previous-year-papers/`

- H1 "SSC CGL Previous Year Question Papers — PYQs with Answers & Explanations".
- **Be honest:** our questions are grouped by year and subject, not by official shift papers. Say in one line: "Questions from SSC CGL 2023–2024 exams, grouped by year and subject, with answers and explanations." Never call a set "Official Question Paper (Shift …)".
- Year cards from `bank.getPyqYears(exam)`: total + per-subject counts → year page.
- "Topic-wise PYQs": per subject, top topics by PYQ count → practice.
- 6 sample PYQ previews.
- Mains (JPSC): a section explaining Mains is descriptive, with "Mains papers + model answers: coming soon". No fake content.

### 4. Year and year-subject pages

- **Year page:**
  - per subject: count, first 5 previews, "Read all" → year-subject page;
  - "Attempt as a test" → set `pyq-<exam>-<year>-<subject>-1` (25 questions per set; list all chunks: Set 1, Set 2 …).
- **Year-subject pages:**
  - 50 questions per page with answers/explanations in `<details>`;
  - pagination links (`rel="prev"`/`rel="next"` anchors, visible pager);
  - each page canonical to itself;
  - "Attempt these as a test" → the matching 25-question sets.
- Year comes from the bank only. If the keyword plan lists a year we don't have (e.g. 2019, 2025), **don't create the page**. Add the year to PROGRESS → Facts to verify as a "content gap".

### 5. Optional metadata pass-through (data pipeline, additive)

In `scripts/build-data.mjs`, pass through two optional fields if a source provides them:

- `shift` (string, e.g. "2024-09-10 S2");
- `paperRef` (string).

Strip them when undefined, as today. No source has them yet; this only prepares the pipeline. Do not change any existing parsing. Rebuild and diff `public/data/questions/*.json` to prove nothing else changed.

### 6. Navigation and links

- Header "Practice" → `/<activeExam>/practice/` (static page). Keep the app subject views reachable from there.
- Hub "Start practising" cards and the syllabus "Practise" buttons stay as they are.
- `examPagesFor()` registers practice, the PYQ hub and the subject pages.
- Sitemap and `seo:check` must stay green. Expect many new URLs; check the count in the report.

### 7. Performance

Pages with 50 questions can get large. Keep HTML lean:

- no islands per question;
- one tiny shared script only if needed;
- KaTeX CSS loaded only on pages that contain maths.

Target: each page < 300 KB HTML. Report the largest.

## Do NOT

- No fake shift labels, no "official paper" wording, no generated questions labelled PYQ.
- Do not duplicate the same question on two indexable pages of the **same type** (a question may appear on its subject page sample **and** its year page; that's fine).

## Acceptance criteria (tick here)

- [ ] Practice hub, subject pages, PYQ hub, year pages and paginated year-subject pages generated for both exams. Gates applied (list noindex pages + reasons).
- [ ] Questions render correctly in HTML (incl. maths and Hindi where available). Explanations are collapsible. "Report an error" link present.
- [ ] Every "Practise / Attempt" button opens a working set in the app (tested 5 random sets).
- [ ] Honest PYQ wording everywhere (screenshot of the PYQ hub intro).
- [ ] Optional `shift`/`paperRef` pass-through added with zero diff in existing data.
- [ ] Header "Practice" goes to the static practice hub. `seo:check` passes. Largest page size reported.
- [ ] check / test / build pass. Screenshots (desktop + mobile).

## Report back

Rules §15 format. Include the number of new indexable URLs per page type.
