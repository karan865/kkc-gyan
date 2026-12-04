# Page Modification Plan: `/ssc-cgl/practice/maths/`

- **Target keywords (7):** `ssc cgl maths` (9,900, KD 28), `cgl maths questions` (880, KD 24), `ssc cgl maths questions` (720, KD 23), `ssc cgl mathematics practice set` (320, KD 25), `ssc cgl math practice set` (260, KD 20), `ssc cgl maths practice questions` (210, KD 15), `cgl math practice set` (170, KD 20).
- **Priority:** P1 (after G1/G2; the 30-question template change is shared with 19/21).
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (G1, G2, G3, G6, G13).
- **Files:** `src/pages/[exam]/practice/[subject].astro`, `src/data/exams/pageTitles.ts`, `public/data/questions/quantitative-aptitude.json`, `src/content/exam-pages/ssc-cgl/practice-maths.md`.

---

## 1. Title, H1, meta

| Field | Now | New |
|---|---|---|
| title | `SSC CGL maths Questions \| KKC Gyan` | `SSC CGL Maths Questions with Solutions: Free Practice Set` (57 chars) |
| H1 | `SSC CGL Quantitative Aptitude (Maths) Practice Questions with Answers` | `SSC CGL Maths Questions with Solutions (Quantitative Aptitude)` |
| meta | auto formula (good) | keep; it reads `424 practice questions, 248 with worked explanations. Topics: Geometry, Profit & Loss, Algebra and more.` The explained count rises as you add explanations. |

## 2. Content changes

1. **30 explained questions grouped by chapter** (shared template change, see page 19 §2.1). For maths, show up to 4 per chapter so more chapters appear.
2. **Write explanations** for unexplained records (176 today). Do the 6 largest chapters first: geometry, profit_loss, algebra, trigonometry, number_system, time_speed_distance. Each: the method in 2–5 steps, no copied text. Log in REVIEW_LOG.
3. **G2:** convert `sqrt(…)` (47) and LaTeX (8 records) to readable symbols.
4. **G3:** add DI, Average, Time & Work, SI/CI, Mixture (≥ 20 each). The topic table grows automatically.
5. **Practice sets (new, small):** a row `Maths Practice Set 1 … N` (25 Qs each = the same deterministic sets as the maths sectional tests on page 16) with `Print / Save as PDF` and `Attempt online (15 min)`. This serves "maths practice set" keywords without new duplicate HTML.
6. **Unique guidance note (G13):** `practice-maths.md`, 120–200 words. Outline: start with arithmetic chapters (percentage → profit & loss → SI/CI → time-speed-distance) because later chapters reuse them; learn the standard algebra identities and trig values table once; for geometry, memorise the triangle/circle results in our topic notes; revise by redoing wrong questions after 2 days. Link the existing topic notes (`/questions/geometry/` etc. are held pages, allowed by guard).

## 3. Page sections (final order)

1. H1 + intro + stat chips (fix the "Hindi" chip, G9).
2. Topic/chapter table (keep; add "Read note" where a note exists).
3. **30 questions by chapter** + PDF formats.
4. Maths Practice Sets 1…N (PDF / online).
5. Guidance note (G13).
6. Practise in exam mode → `/ssc-cgl/mock-test/maths/`.
7. Explore More: `/ssc-cgl/practice/`, `/ssc-cgl/practice/reasoning/`, `/ssc-cgl/practice/general-awareness/`, `/ssc-cgl/mock-test/`.

## 4. Do NOT

- No chapter "weightage %" or "questions asked per chapter" claims (no verified PYQ data).
- No YouTube embeds to chase the video intent. No FAQ block / schema. No Hindi claim.

## 5. Acceptance checks

- [ ] Title/H1 updated.
- [ ] 30 explained questions, ≥ 6 chapters visible; no `sqrt(` or `\frac` in `dist/ssc-cgl/practice/maths/index.html`.
- [ ] Explained count in the meta > 248 after the explanation work.
- [ ] Practice-set PDF n == online maths set n (shared test).
- [ ] REVIEW_LOG, CHANGELOG, full verification (G11).
