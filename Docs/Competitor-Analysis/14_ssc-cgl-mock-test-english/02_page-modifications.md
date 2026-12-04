# Page Modification Plan: `/ssc-cgl/mock-test/english/`

- **Target keywords (9):** `english quiz for ssc cgl` (2,900, KD 17), `ssc cgl english mock test` (880, KD 6), `cloze test for ssc cgl` (720, KD 21, content gap), `ssc cgl english mock test free` (480), `english test for ssc cgl` (320, KD 10), `cgl english mock test` (210, KD 9), `english sectional test for ssc cgl` (140).
- **Priority:** P1 (after G1/G2). Bank growth (G3) is the real win here.
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (G1, G3, G6, G8, G13).
- **Files:** `src/pages/[exam]/mock-test/[subject].astro` (shared template), `src/data/exams/pageTitles.ts` (new, G1), `public/data/questions/english.json`, `src/content/exam-pages/ssc-cgl/mock-test-english.md` (new, G13).

---

## 1. Title, H1, meta (via the G1 title map)

| Field | Now | New |
|---|---|---|
| title | `SSC CGL english Mock Test \| KKC Gyan` | `SSC CGL English Mock Test & Quiz: Free 25-Question Test` (55 chars) |
| H1 | `SSC CGL English Comprehension Mock Test — 25 Questions, 15 Minutes (Free)` | `SSC CGL English Mock Test & Quiz: 25 Questions in 15 Minutes (Free)` |
| meta | `Try a free SSC CGL English Comprehension mock: 25 questions, 15 minutes…` | `Free SSC CGL English mock test: 25 questions in 15 minutes from idioms, error spotting, synonyms, one-word substitution and more. Answer review, no login.` (update the topic list once cloze/RC exist) |

## 2. Bank work (G3), the main task for this page

Add original, human-checked English questions to `english.json` (same record shape: `_id, examId, stageId, paperId, subjectId: 'english', topicId, questionText, optionA–D, correctAnswer, explanation, difficulty, questionType`):

| New `topicId` | Minimum | Notes |
|---|---:|---|
| `cloze_test` | 5 passages × 5 blanks = 25 | Each blank is one record; store the passage in a shared field (e.g. `passageId` + `passageText`) so the CBT shows the passage once. Check the CBT app supports passage display; if not, add it. |
| `reading_comprehension` | 5 passages × 5 = 25 | Same passage mechanism. Original passages only. |
| `fill_in_blanks` | 40 | Grammar + vocabulary. |
| `spelling` | 30 | "Select the correctly spelt word". |
| `sentence_rearrangement` | 30 | P-Q-R-S ordering. |
| `narration` | 20 | Direct ↔ indirect. |

Then the sectional test can draw a realistic mix. When the bank reaches ~300, the page-13 fixed mock sets grow automatically.

Log the batch in `REVIEW_LOG.md` (reviewer + date). No copying from cracku/testbook/PDFs (NEVER_DO #7).

## 3. Page sections (final order)

1. H1 + intro (keep the current intro; update the bank count automatically).
2. **Start card**: keep "25 questions · 15 minutes · CBT interface · {N} questions in bank · Start Sectional Test →". Add `· +2 / −0.5 · No login`.
   - Below it, **numbered English tests** `English Test 1 … N` (deterministic, non-overlapping sets via the page-13 set builder with `section=english&set=n`). N = floor(bank/25): 3 today, growing with the bank, capped at 10.
3. **Topics this test draws from**: keep the table (it updates with new topics). Add a 4th column **"Practise this topic"** linking to the app's 10-question topic set (instant feedback mode).
4. **Unique guidance note (G13, new):** file `src/content/exam-pages/ssc-cgl/mock-test-english.md`, 120–200 words, human-written. Outline:
   - what our English test mixes (vocabulary vs grammar vs passages, from the live topic table)
   - 3 common traps (subject–verb agreement with "neither/nor", idioms read literally, active/passive tense shifts) with one tiny example each
   - a 15-minute order: one-word/synonyms first (fast), error spotting next, passages last
5. **Sample questions**: keep **question + options only** (no answer/explanation) per G6 (answers live in the review after the attempt and on practice pages). Use a seed different from any practice page. Add **one cloze-passage sample** once `cloze_test` exists.
6. **Explore More** (G8): `/ssc-cgl/mock-test/` (all mocks), the other 3 sectional mocks (`maths`, `reasoning`, `general-awareness`), `/ssc-cgl/practice/`, `/ssc-cgl/daily-quiz/`.

## 4. Do NOT

- No "PYQ" or "asked in 2024" labels (NEVER_DO #12).
- No Hindi claim (G9). No FAQ block on this page. No Quiz/FAQPage schema.
- Don't pad the guidance note; 120–200 words is enough.

## 5. Acceptance checks

- [ ] Title is exactly the new string (no lowercase "english").
- [ ] `english.json` has the 6 new `topicId`s with at least the counts above; `npm test` passes (add a test that every English record has 4 options + a valid `correctAnswer`).
- [ ] Topic table shows the new topics and the "Practise this topic" links resolve.
- [ ] Samples show no answers/explanations; no sample id equals a sample id on `/ssc-cgl/practice/*`.
- [ ] REVIEW_LOG rows for the question batch and the guidance note; CHANGELOG line; full verification passes (G11).
