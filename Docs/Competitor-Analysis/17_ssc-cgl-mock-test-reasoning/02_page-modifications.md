# Page Modification Plan: `/ssc-cgl/mock-test/reasoning/`

- **Target keywords:** `ssc cgl reasoning mock test` (880, KD 10), `ssc cgl reasoning mock test free` (390, KD 12), `reasoning mock test for ssc cgl` (170, KD 8), `cgl reasoning mock test` (140, KD 6). SBMM: very easy win (avg DR 22).
- **Priority:** P1.
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (G1, G2, G3, G6, G8, G13).
- **Files:** `src/pages/[exam]/mock-test/[subject].astro`, `src/data/exams/pageTitles.ts`, `public/data/questions/reasoning.json`, `src/engine/mock.ts`, `src/content/exam-pages/ssc-cgl/mock-test-reasoning.md`.

---

## 1. Title, H1, meta

| Field | Now | New |
|---|---|---|
| title | `SSC CGL reasoning Mock Test \| KKC Gyan` | `SSC CGL Reasoning Mock Test Free: 25 Qs in 15 Minutes` (52 chars) |
| H1 | `SSC CGL General Intelligence & Reasoning Mock Test — 25 Questions, 15 Minutes (Free)` | `SSC CGL Reasoning Mock Test: General Intelligence, 25 Questions in 15 Minutes` |
| meta | `Try a free SSC CGL General Intelligence & Reasoning mock…` | `Free SSC CGL reasoning mock test: 25 questions in 15 minutes on analogy, series, coding-decoding, blood relations and more. Numbered sets, answer review, no login.` (≤155; update the topic list after G3) |

## 2. Bank work

1. **G2:** replace `\\'` with `'` across `reasoning.json` (all 119 cases are in this file). Add the unit test.
2. **G2:** keep 10–15 of the 45 "In a row of students, …" ranking questions, 15 of the 50 "Find the missing term in…" series, and 15 of the 43 "Select the related word/number from…" analogies. Replace the removed ones with varied originals.
3. **G2:** re-solve all 30 `direction_sense` records and fix wrong keys.
4. **G3:** add at least 15 original records each for `classification` (now 1), `syllogism`, `venn_diagram`, `mathematical_operations`, `word_order` (dictionary order), `missing_number`. Figure-based types (mirror, paper folding, embedded figures) come later, with images + alt text.

## 3. Page sections (final order)

1. H1 + intro.
2. **Start card + marking box**: `25 Qs · 15 min · +2 / −0.5 · 50 marks · auto-submits at 15:00 · No login`.
3. **Numbered Reasoning Tests 1…10 (new)**: deterministic, non-overlapping sets (page-13 set builder, `section=reasoning&set=n`).
4. **Topic list with practice links**: existing table + `Practise (10 Qs) →` column to the app topic set.
5. **Unique guidance note (G13):** `mock-test-reasoning.md`, 120–200 words. Outline: which reasoning types are quick (analogy, classification, coding) vs slow (blood relations chains, seating), so do the quick ones first in 15 minutes; one trick per slow type (draw a family tree with +/− for gender; for direction, sketch N-E-S-W before reading); skip rule for −0.5.
6. **Sample questions**: question + options only (G6), seed different from `/ssc-cgl/practice/reasoning/`.
7. **Explore More**: `/ssc-cgl/practice/reasoning/` ("SSC CGL reasoning practice set with answers"), the other 3 sectional mocks, `/ssc-cgl/mock-test/`, `/ssc-cgl/daily-quiz/`.

## 4. Do NOT

- No "PYQ / shift-wise" labels. No attempt counters (G12). No FAQ block. No Quiz/FAQPage schema.

## 5. Acceptance checks

- [ ] New title/H1/meta.
- [ ] `grep "\\\\'" public/data/questions/reasoning.json` → no output; unit test added.
- [ ] Classification ≥ 15 records; ≥ 4 new topic ids present.
- [ ] Reasoning Test 1–10 work and don't overlap.
- [ ] REVIEW_LOG + CHANGELOG + full verification (G11).
