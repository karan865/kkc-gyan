# Page Modification Plan: `/jpsc/`

- **Target keywords (reachable):** `jpsc full form` (18,100, KD 32), `jharkhand psc` / `jpsc jharkhand` (8,100 each, KD 36), `jpsc exam` (2,900), `jpsc ka full form` (2,400, Hindi), `jharkhand public service commission` (2,400), `jpsc kya hai` (590, Hindi), `jpsc full form in hindi` (590). **Not now:** `jpsc` (3,01,000, official + news SERP).
- **Priority:** P3 (after the SSC pages).
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (G7, G8, G9, G10).
- **Files:** `src/pages/[exam]/index.astro` (shared with `/ssc-cgl/`), `src/data/exams/jpsc.ts`.

---

## 1. Title, H1, meta

| Field | Now | New |
|---|---|---|
| title | `JPSC 2026: Free Mock Tests & Practice Questions \| KKC Gyan` | `JPSC Full Form, Exam & Free Mock Tests (Hindi + English)` (55 chars) |
| H1 | `JPSC 2026: Free Mock Tests & Practice Questions` | `JPSC (Jharkhand Public Service Commission): Free Mock Tests & Practice` |
| meta | `JPSC Combined Civil Services Examination (2026) preparation: 2,486 practice questions across 8 subjects, 1,784 with Hindi text, plus timed CBT mocks.` | `JPSC full form: Jharkhand Public Service Commission. Free JPSC prelims mock tests and 2,486 practice questions (1,784 in Hindi + English). No login.` (≤155) |

*Year:* the old title has "2026" because of `cycleYear`; but `jpsc.ts cycle.verified` is false and the label is just "JPSC Combined Civil Services". Dropping the year is safer (NEVER_DO #14). Only add a year back when a verified cycle exists.

## 2. New / changed blocks

1. **Full-form lines** under the intro:
   - `JPSC full form: Jharkhand Public Service Commission.`
   - `JPSC का फुल फॉर्म: झारखंड लोक सेवा आयोग।` (render with `lang="hi"` on the element; get it checked by a Hindi reader and log it in REVIEW_LOG)
2. **"At a glance" table:** set `Full Name` → `Jharkhand Public Service Commission (JPSC)`; add a row `Main exam: JPSC Combined Civil Services Examination (Prelims, Mains, Interview)` **only with a jpsc.gov.in source + checked-on date**.
3. **"What is JPSC?" (new, 2–3 sentences, human-written, REVIEW_LOG):** base it on the existing intro ("selects officers for state administrative, police, finance, and allied services in Jharkhand"), plus one sentence on the stages with an official link. A matching Hindi version (`JPSC क्या है?`) is optional and only with native review.
4. **Subject table:** keep, and add a note under it: `History and Jharkhand GK have the most questions on this site; Geography, Polity and Economy are smaller (60 each) and are being expanded.` Honest, and it sets a to-do: grow those 3 banks to ≥ 200 each with checked questions.
5. **Mock format:** keep the "format our mock uses" wording until `pattern.verified` is true.
6. **Short FAQ (max 4), only after G7 approval:** What is the full form of JPSC? / JPSC का फुल फॉर्म क्या है? / Are the JPSC mock tests free? / Are questions available in Hindi? (yes, for 1,784 questions)

## 3. Links (G8)

`/jpsc/practice/`, `/daily-quiz/`, `/mock-test/`, `/exams/`. (The JPSC mock/daily-quiz subpages are held/noindex; keep linking them from the "Start" block, which the guard allows for held pages.)

## 4. Do NOT

- No news about court cases/results (NEVER_DO #10, #13).
- No "official" wording, logo or look-alike design (NEVER_DO #16).
- No machine-translated Hindi without review (NEVER_DO #6). No FAQPage schema.

## 5. Acceptance checks

- [ ] Title/H1/meta updated; full-form lines visible above the fold; the Hindi line has `lang="hi"`.
- [ ] "Full Name" row = Jharkhand Public Service Commission.
- [ ] REVIEW_LOG has the Hindi line + "What is JPSC" text with reviewer.
- [ ] `/ssc-cgl/` hub unaffected (shared template).
- [ ] Full verification (G11) + CHANGELOG.
