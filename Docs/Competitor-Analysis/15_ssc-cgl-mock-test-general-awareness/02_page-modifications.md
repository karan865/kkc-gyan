# Page Modification Plan: `/ssc-cgl/mock-test/general-awareness/`

- **Target keyword:** `ssc cgl gk quiz` (480/mo, KD 5, P1). SBMM: easy win (bookofexams DR 4 ranks #5).
- **Priority:** P1.
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (G1, G2, G3, G6, G8, G13).
- **Files:** `src/pages/[exam]/mock-test/[subject].astro`, `src/data/exams/pageTitles.ts` (G1), `public/data/questions/general-awareness.json`, `src/engine/mock.ts` (set builder from page 13), `src/content/exam-pages/ssc-cgl/mock-test-general-awareness.md` (G13).

---

## 1. Title, H1, meta

| Field | Now | New |
|---|---|---|
| title | `SSC CGL general awareness Mock Test \| KKC Gyan` | `SSC CGL GK Quiz: Free General Awareness Mock Test` (49 chars, brand fits: `… \| KKC Gyan`) |
| H1 | `SSC CGL General Awareness Mock Test — 25 Questions, 15 Minutes (Free)` | `SSC CGL GK Quiz: General Awareness Mock Test (25 Questions, 15 Minutes)` |
| meta | `Try a free SSC CGL General Awareness mock: 25 questions, 15 minutes…` | `Free SSC CGL GK quiz: timed 25-question General Awareness tests on polity, history, geography, science and economy, with answer review. No login.` (list topics in the real order of bank size after G3) |

## 2. Bank work (G2 + G3)

1. Cut the 45 "Under the Constitution of India, …" records to the best 10–15 (G2). Keep a list of removed ids in the CHANGELOG entry.
2. Add original, checked GA questions so no topic exceeds ~30%:
   - `static_gk` +40 (national parks, dances, festivals, books & authors, awards, sports, important days)
   - `general_science` +40 (split physics/chemistry/biology in `topicId` if the schema allows sub-topics, else keep one topic)
   - `geography` +30, `economics` +25, `history` +25, `computer` (new) +15
3. No current affairs with dates unless an official source is cited in the explanation.

## 3. Page sections (final order)

1. H1 + intro.
2. **Start card**: `25 questions · 15 minutes · +2 / −0.5 · No login · Start GK Test →` (random set).
3. **Numbered GK tests (new):** `GK Test 1 … GK Test N` cards, each `25 Qs · 15 min`, linking to the instructions URL with `section=general-awareness&set=n` (reuse the deterministic set builder from page 13, Section 2). N = floor(bank size / 25), capped at 10.
4. **Topic chips (new):** Polity, History, Geography, Science, Economy, Static GK, each with a count, opening the 10-question topic set in the app.
5. **Topics this test draws from**: keep the table.
6. **Unique guidance note (G13):** `mock-test-general-awareness.md`, 120–200 words. Outline: what our GA test mixes (from the table), why static GK is answered fast and should come first in 15 minutes, how to treat questions you don't know (−0.5 means skip unless you can eliminate 2 options), and a revision loop (wrong answers → topic quiz next day).
7. **Sample questions**: question + options only (G6), with a different seed from `/ssc-cgl/practice/general-awareness/`.
8. **Explore More**: `/ssc-cgl/practice/general-awareness/` (anchor: "SSC CGL GK questions with answers"), the other 3 sectional mocks, `/ssc-cgl/daily-quiz/`. (Not `/questions/general-awareness/` or `/current-affairs/`: both are noindex today, G8.)

## 4. Do NOT

- No "most repeated GK questions" or "score 45+" claims. No "PYQ" labels. No Hindi claim.
- No FAQ block. No Quiz/FAQPage schema.

## 5. Acceptance checks

- [ ] New title/H1/meta in `dist/ssc-cgl/mock-test/general-awareness/index.html`.
- [ ] Polity share ≤ 35% after the bank work (add a small script/test that prints the topic shares).
- [ ] GK Test 1…N links work; Test 1 is stable across runs; sets don't overlap (reuse page 13's unit test).
- [ ] Samples show no answers; no overlap with the practice page's samples.
- [ ] REVIEW_LOG (question batch + note), CHANGELOG, full verification (G11).
