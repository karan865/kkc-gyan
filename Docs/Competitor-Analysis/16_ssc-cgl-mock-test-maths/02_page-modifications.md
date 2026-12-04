# Page Modification Plan: `/ssc-cgl/mock-test/maths/`

- **Target keyword:** `ssc cgl maths mock test` (260/mo, KD 13, P1). SBMM: very easy win (avg DR 36, 5 of 9 DR ≤ 20).
- **Priority:** P1.
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (G1, G2, G3, G6, G8, G13).
- **Files:** `src/pages/[exam]/mock-test/[subject].astro`, `src/data/exams/pageTitles.ts`, `public/data/questions/quantitative-aptitude.json`, `src/engine/mock.ts` (set builder from page 13), `src/content/exam-pages/ssc-cgl/mock-test-maths.md`.

---

## 1. Title, H1, meta

| Field | Now | New |
|---|---|---|
| title | `SSC CGL maths Mock Test \| KKC Gyan` | `SSC CGL Maths Mock Test: Free Quant Sectional (25 Qs)` (52 chars) |
| H1 | `SSC CGL Quantitative Aptitude (Maths) Mock Test — 25 Questions, 15 Minutes (Free)` | `SSC CGL Maths Mock Test: Quantitative Aptitude, 25 Questions in 15 Minutes` |
| meta | `Try a free SSC CGL Quantitative Aptitude (Maths) mock: 25 questions…` | `Free SSC CGL maths mock test: 25 quant questions in 15 minutes from geometry, algebra, trigonometry, profit & loss and more. Numbered sets, answer review, no login.` (≤155) |

## 2. Bank work

- **G2:** convert the 47 `sqrt(` occurrences and the 8 LaTeX records in `quantitative-aptitude.json` to readable text (`√89/2`).
- **G3:** add original, checked records for missing chapters, at least 20 each: `data_interpretation` (table/bar data written as an HTML table in the question; charts later), `average`, `time_work`, `simple_interest` (+ grow `compound_interest` from 1), `mixture_alligation`, `ratio_proportion` (+15), `percentage` (+15).
- Topic notes already exist for `average`, `data-interpretation`, `simple-interest`, `time-work`, `compound-interest`, `ratio-proportion`, `percentage` in `src/content/topics/`. Link them from the chapter list once questions exist.

## 3. Page sections (final order)

1. H1 + intro.
2. **Start card + marking box**: `25 Qs · 15 min · +2 / −0.5 · 50 marks · auto-submits at 15:00 · No login · Start Maths Test →`.
3. **Numbered Maths Tests (new):** `Maths Test 1 … 10` (deterministic sets, `section=quantitative-aptitude&set=n`; check which section key the blueprint uses). Each card: `25 Qs · 15 min`.
4. **Chapter-wise maths tests (new; replaces the plain "Topics" table or adds a column):** one row per topic: `Chapter · Questions · With explanation · Practise (10 Qs) →`. Sort by question count. Add a `Read the note` link where a topic note exists.
5. **Unique guidance note (G13):** `mock-test-maths.md`, 120–200 words. Outline: in 15 minutes ~36 seconds per question, so do arithmetic (percentage, profit, SI) first, then algebra identities, then geometry/trig; when to skip (long DI or 3-step geometry); 2 identities that solve many algebra questions (x + 1/x patterns, a³ + b³). Facts only, no "X questions come from geometry" claims.
6. **Sample questions**: question + options only (G6), different seed from `/ssc-cgl/practice/maths/`.
7. **Explore More**: `/ssc-cgl/practice/maths/` ("SSC CGL maths questions with solutions"), the other 3 sectional mocks, `/ssc-cgl/mock-test/`, `/questions/`. (Not `/questions/maths/` or `/questions/average/`: noindex today, G8.)

## 4. Do NOT

- No "PYQ" / "asked in 2025" labels; no "chapter weightage" numbers unless computed from verified PYQs (we have none).
- No attempt counters (G12). No FAQ block. No Quiz/FAQPage schema.

## 5. Acceptance checks

- [ ] New title/H1/meta; no lowercase "maths" title.
- [ ] Maths Test 1–10 links work and don't overlap (shared unit test).
- [ ] Chapter list shows all topics incl. new ones; links resolve; topic-note links only where the note exists.
- [ ] No `sqrt(` or `\frac` visible in `dist/ssc-cgl/mock-test/maths/index.html`.
- [ ] REVIEW_LOG + CHANGELOG + full verification (G11).
