# Page Modification Plan: `/ssc-cgl/practice/general-awareness/`

- **Target keywords (9):** `ssc cgl general awareness questions` (2,900, KD 18), `general knowledge questions for ssc cgl` (1,300, KD 19), `general knowledge for ssc cgl` (1,300, KD 26), `gk for ssc cgl` (1,000, KD 22), `gk gs for ssc cgl` (880), `ssc cgl gk questions and answers` (590, KD 19), `cgl gk questions` (590), `ssc cgl gk questions` (480, KD 17), `ga questions for ssc cgl` (480).
- **Priority:** P1.
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (G1, G2, G3, G6, G8, G13).
- **Files:** `src/pages/[exam]/practice/[subject].astro` (title line ~58, sample line ~52), `src/data/exams/pageTitles.ts`, `public/data/questions/general-awareness.json`, `src/content/exam-pages/ssc-cgl/practice-general-awareness.md`.

---

## 1. Title, H1, meta

| Field | Now | New |
|---|---|---|
| title | `SSC CGL general awareness Questions \| KKC Gyan` | `SSC CGL GK Questions: General Awareness with Answers` (51 chars; brand won't fit, fine) |
| H1 | `SSC CGL General Awareness Practice Questions with Answers` | `SSC CGL General Awareness & GK Questions with Answers` |
| meta | current auto text (good) | keep the auto formula (`{170} practice questions, {167} with worked explanations. Topics: …`). It updates with the bank. |

## 2. Content changes

1. **More questions on the page:** change the sample from 10 to **30, grouped by topic** (up to 5 per topic, topics in bank-size order, each group under an `<h3>` with the topic name and a "Practise all {n} →" link). Each card: question, options, correct answer, explanation. Implementation: in `practice/[subject].astro`, replace `getSample(…, 10, '101')` with a per-topic sampler (explained-only, deterministic seed). Apply this to **all** practice subject pages (19, 20, 21) through the template.
2. These 30 become the page's own questions (G6). Make sure `/ssc-cgl/mock-test/general-awareness/` and `/ssc-cgl/practice/` exclude these ids from their samples.
3. **Bank work:** do G2 (cut templated polity) + G3 (static GK, science, geography, economy, computer) **before** expanding to 30, or the page will show 15 polity questions.
4. **Unique guidance note (G13):** `practice-general-awareness.md`, 120–200 words, outline:
   - what the GA section covers (history, polity, geography, economy, science, static GK, current affairs), with the honest line "our bank's split is shown in the table above"
   - static GK vs current affairs: static is answered in seconds; current affairs need a monthly revision habit
   - how to use this page: read 5 per topic → take the 25-Q GK test → revise wrong answers next day
5. **Sources line** under the note: `Facts in explanations are checked against NCERT textbooks and official government sources.` Add it only if true for the reviewed records; otherwise skip.

## 3. Page sections (final order)

1. H1 + intro + stat chips (fix the Hindi chip per G9: "English only" or remove "Hindi").
2. Topic table (keep).
3. **30 questions by topic** (new grouping) + "Download PDF" formats (keep).
4. Guidance note (G13).
5. Practise in exam mode → `/ssc-cgl/mock-test/general-awareness/` ("Take the 25-question SSC CGL GK quiz").
6. Explore More: `/ssc-cgl/practice/`, `/ssc-cgl/practice/maths/`, `/ssc-cgl/practice/reasoning/`, `/ssc-cgl/daily-quiz/`.

## 4. Do NOT

- No "most repeated" / "PYQ" claims; no current-affairs facts without a source.
- No FAQ block; no FAQPage schema; no Hindi claim.

## 5. Acceptance checks

- [ ] Title/H1 updated; no lowercase subject in the title.
- [ ] Page shows 30 explained questions grouped by ≥ 5 topics; polity ≤ 10 of them.
- [ ] No sample id shared with `/ssc-cgl/mock-test/general-awareness/` or `/ssc-cgl/practice/`.
- [ ] `seo:guard` passes uniqueness (A2/A3) for pages 19, 20, 21 after the template change.
- [ ] REVIEW_LOG (questions + note), CHANGELOG, full verification (G11).
