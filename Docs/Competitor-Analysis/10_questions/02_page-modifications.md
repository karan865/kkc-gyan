# Page Modification Plan: `/questions/`

- **Target keywords:** `ssc practice set` (720, KD 21), `ssc practice` (320, KD 16).
- **Role:** topic directory (topic-wise practice sets). `/ssc-cgl/practice/` (page 18) owns the "SSC CGL practice set" (numbered sets) role, so don't duplicate those here.
- **Priority:** **P0 for the duplicate-topic bug**, the rest P2.
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (G2, G6, G8, G11).
- **File:** `src/pages/questions/index.astro` (title ~L10–11, list ~L38) and whatever builds the topic list (`publicTopics()` / topic stats).

---

## 1. Fix the duplicate topics (P0)

Today the Maths list shows `Algebra (65)`, `Algebra (50)`, `Time, Speed & Distance (40)` twice, `Geometry` + `Geometry & Mensuration`, `Number System` + `Number System & Simplification`, `Trigonometry` + `Trigonometry & Heights and Distances`. The second item of each pair is the **Tier 2 Maths** bank (`ssc-t2-maths.json`, topic ids `t2-*`).

- Group the SSC list as **"Maths (Tier 1)"** and **"Maths (Tier 2)"**, or suffix Tier 2 names with " (Tier 2)".
- Add a unit test: within one rendered group, no two topic labels are equal.

## 2. Title, H1, meta

| Field | Now | New |
|---|---|---|
| title | `SSC Practice Sets and Topic Questions \| KKC Gyan` | `SSC Practice Sets by Topic: Free Questions with Answers` (54) |
| H1 | `SSC Practice Sets and Topic Questions` | `SSC Practice Sets by Topic (with Answers)` |
| meta | `Browse SSC and JPSC practice questions by subject…` | `Free SSC practice sets by topic: 10-question sets for every SSC CGL maths, reasoning, English and GK topic, plus JPSC topics. Answers and explanations, no login.` |

## 3. Page sections (final order)

1. H1 + intro: keep the honest line "Question counts describe this bank and do not predict an exam paper".
2. **SSC CGL topics (first):** groups Maths (Tier 1), Maths (Tier 2), Reasoning, English, GK. Each topic: `name · {n} questions · {e} explained` → 10-question set. Topics with their own note page keep that link (held pages are allowed).
3. **Numbered practice sets pointer (new, one line + link):** `Want a full 100-question practice set? See SSC CGL Practice Sets 1–N` → `/ssc-cgl/practice/`.
4. **JPSC topics (second):** the JPSC subjects in their own section.
5. **How to use these practice sets**: keep, trimmed.
6. Links: `/ssc-cgl/practice/`, `/ssc-cgl/mock-test/`, `/jpsc/practice/`, `/daily-quiz/`.

## 4. Do NOT

- Don't copy the numbered sets from page 18 here (one primary home, G6).
- No PYQ wording. No FAQ block.

## 5. Acceptance checks

- [ ] No duplicate topic label inside any group in `dist/questions/index.html` (unit test).
- [ ] SSC section first, JPSC second.
- [ ] Title/H1/meta updated; links resolve.
- [ ] Full verification (G11) + CHANGELOG.
