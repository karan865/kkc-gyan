# Page Modification Plan: `/ssc-cgl/practice/reasoning/`

- **Target keywords:** `ssc cgl reasoning practice set` (880, KD 21), `cgl reasoning questions` (260, KD 19), `cgl reasoning practice set` (140, KD 15).
- **Priority:** P1.
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (G1, G2, G3, G6, G13).
- **Files:** `src/pages/[exam]/practice/[subject].astro`, `src/data/exams/pageTitles.ts`, `public/data/questions/reasoning.json`, `src/content/exam-pages/ssc-cgl/practice-reasoning.md`.

---

## 1. Title, H1, meta

| Field | Now | New |
|---|---|---|
| title | `SSC CGL reasoning Questions \| KKC Gyan` | `SSC CGL Reasoning Practice Set: Free Questions with Answers` (58 chars) |
| H1 | `SSC CGL General Intelligence & Reasoning Practice Questions with Answers` | `SSC CGL Reasoning Practice Set & Questions with Answers` |
| meta | auto formula (good) | keep the auto formula (it lists the largest topics). |

## 2. Content changes

1. **Reasoning Practice Sets (new):** `Reasoning Practice Set 1 … N` (N = sets from page 17, up to 10). Each row: `25 questions · answers + explanations at the end` with `Print / Save as PDF` and `Attempt online (15 min)` (→ the page-17 `set=n` link). Put this block **right after the intro**, since it's the main intent.
2. **30 explained questions grouped by topic** (shared template change, page 19 §2.1).
3. **G2:** fix the 119 `\'` cases (all in `reasoning.json`); de-template ranking/series/analogy; re-check direction-sense keys.
4. **G3:** add classification, syllogism, Venn diagram, mathematical operations, word order, missing number (≥ 15 each).
5. **Unique guidance note (G13):** `practice-reasoning.md`, 120–200 words. Outline: how to use a practice set (untimed first, then timed); quick types vs slow types; one method per slow type (family tree notation, direction sketch, Venn for syllogism); review wrong answers by topic.

## 3. Page sections (final order)

1. H1 + intro + stat chips (fix the "Hindi" chip, G9).
2. **Reasoning Practice Sets 1…N** (new).
3. Topic table (keep).
4. 30 questions by topic + PDF formats.
5. Guidance note.
6. Practise in exam mode → `/ssc-cgl/mock-test/reasoning/`.
7. Explore More: `/ssc-cgl/practice/`, `/ssc-cgl/practice/maths/`, `/ssc-cgl/practice/general-awareness/`, `/ssc-cgl/daily-quiz/`.

## 4. Do NOT

- No "PYQ / shift" wording; no attempt counters; no FAQ block / schema; no Hindi claim.

## 5. Acceptance checks

- [ ] Title/H1 updated; Practice Sets block present with working PDF + online links.
- [ ] No `\'` in `dist/ssc-cgl/practice/reasoning/index.html`.
- [ ] ≥ 4 new topics in the table; classification ≥ 15.
- [ ] REVIEW_LOG, CHANGELOG, full verification (G11).
