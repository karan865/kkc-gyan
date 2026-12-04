# Page Modification Plan: `/exams/`

- **Target keyword:** `online government exam` (170, KD 15). Role: navigation hub for our 2 exams.
- **Priority:** **P0 for the false claim** (5 minutes); the rest P3.
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (G8, G9, G11).
- **File:** `src/pages/exams.astro` (title ~L49–51).

---

## 1. Fix now (P0)

- Intro text: `Choose an examination to open its subject practice, PYQ sets and timed mock interfaces.` → `Choose an exam to open its subject practice, daily quiz and timed mock tests.` **Remove "PYQ sets"** (no verified PYQs exist; NEVER_DO #11/#12).
- Search the whole repo for other "PYQ" promises on indexable pages: `grep -rn "PYQ" src/pages src/site --include=*.astro`. Keep only text that is conditional on `hasVerifiedPyq()`.

## 2. Title, H1, meta

| Field | Now | New |
|---|---|---|
| title | `All Exams — Free Mock Tests & Syllabus \| KKC Gyan` | `Online Government Exam Practice: SSC CGL & JPSC \| KKC Gyan` (58) |
| H1 | `All Government Exams` | `Online Government Exam Practice: SSC CGL and JPSC` |
| meta | `Compare SSC CGL (Tier I & II) and JPSC Combined Civil Services: 3,711 practice questions…` | `Free online practice for two government exams, SSC CGL and JPSC: 3,711 questions, timed CBT mock tests and daily quizzes. Compare both exams. No login.` |

The old title promises "Syllabus", but the syllabus pages aren't indexed. Don't promise them.

## 3. Page sections

1. H1 + intro (fixed).
2. Exam cards: keep both.
3. **Compare the two exams (new table):**

| | SSC CGL | JPSC CCE |
|---|---|---|
| Conducted by | Staff Selection Commission (ssc.gov.in) | Jharkhand Public Service Commission (jpsc.gov.in) |
| Level | Graduate, central government Group B/C posts | Graduate, Jharkhand state civil services |
| Stages | Tier I, Tier II | Prelims, Mains, Interview |
| Our mocks | Tier 1 full-length + 4 sectional (25 Qs/15 min) | Prelims Paper I and Paper II |
| Questions on this site | 1,225 | 2,486 |
| Hindi on this site | Not yet | 1,784 questions |

   Rows "Level" and "Stages" need an official source link + checked-on date under the table (or remove those rows until checked). Numbers come from the bank at build time.
4. **How to use each exam hub**: keep, trimmed to the true features (difficulty filter, study plan, revision queue exist under `/app/`; keep them).
5. One-line scope note: `KKC Gyan covers SSC CGL and JPSC today. Other exams are added only when their question bank is ready.`
6. Links: `/ssc-cgl/`, `/jpsc/`, `/mock-test/`, `/daily-quiz/`, `/questions/`.

## 4. Do NOT

- No "Soon" cards for CHSL/JSSC/BPSC on this page (empty items, NEVER_DO #3).
- No exam dates/calendar (NEVER_DO #13). No FAQ block.

## 5. Acceptance checks

- [ ] No "PYQ" text on `dist/exams/index.html`.
- [ ] Comparison table renders with bank-driven numbers and an official source line.
- [ ] Full verification (G11) + CHANGELOG ("removed false PYQ claim").
