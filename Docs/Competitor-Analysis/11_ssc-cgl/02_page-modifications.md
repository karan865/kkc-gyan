# Page Modification Plan: `/ssc-cgl/`

- **Target keywords (reachable now):** `cgl full form` (74,000, KD 31), `ssc cgl full form` (27,100, KD 30), `what is ssc cgl` (14,800, KD 30), `cgl exam` (60,500, KD 36). **Long-term:** `ssc cgl` (4,50,000, KD 49), `ssc cgl 2026` (90,500, KD 44).
- **Priority:** P2 (after mocks/practice), except the meta fix and full-form line (10 minutes, do with G1).
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (G4, G7, G8, G10, G11).
- **Files:** `src/pages/[exam]/index.astro` (title ~L116–118, FAQ ~L263; shared with `/jpsc/`), `src/data/exams/ssc-cgl.ts` (full name, faqs, pattern), `src/content/exam-pages/ssc-cgl/index.md` (optional intro, G13 rules).

---

## 1. Title, H1, meta

| Field | Now | New |
|---|---|---|
| title | `SSC CGL 2026: Free Mock Tests & Practice Questions` | `SSC CGL 2026: Full Form, Free Mock Tests & Practice Questions` (59 chars) |
| H1 | `SSC CGL 2026: Free Mock Tests & Practice Questions` | keep |
| meta | `SSC Combined Graduate Level Examination (2026) preparation: 1,225 practice questions across 5 subjects, 0 with Hindi text, plus timed CBT mocks.` | `SSC CGL (Staff Selection Commission – Combined Graduate Level) 2026: what the exam is, plus free mock tests and 1,225 practice questions. No login.` (≤155) |

For `/jpsc/` (same template) see page 07. Set the per-exam meta in `ssc-cgl.ts` / `jpsc.ts` (e.g. a `hubDescription` field), not by string formula. **Never print "0 with Hindi text"**: only show the Hindi count when > 0.

## 2. New / changed blocks (top of page, in this order)

1. **Full-form line** directly under the H1/intro: `SSC CGL full form: Staff Selection Commission – Combined Graduate Level (Examination).`
2. **"At a glance" table**: change the "Full Name" row to `Staff Selection Commission – Combined Graduate Level Examination (SSC CGL)`. Add rows (only with an `ssc.gov.in` source + checked-on date; else omit the row): `Who can apply: Graduates (see notice for age/eligibility)`, `Stages: Tier I and Tier II (computer-based)`, `Official website: ssc.gov.in`.
3. **"What is SSC CGL?" (new, 2–3 sentences, human-written, REVIEW_LOG):** the existing first paragraph ("recruits graduates for Group B and Group C posts across central government ministries and departments…") is a good base. Move it under this heading and add one sentence on the stages, linked to the official notice.
4. Keep: subject table, "Where to start", largest topics, progress, resources, official sources.
5. **Exam pattern table: only after G4.** `SSC CGL Tier I pattern (official, checked {date})`: sections × questions × marks × time, negative marking, source link. Until G4, keep the current "Mock format" section that says it's our mock's format.
6. **Short FAQ (max 4), only after G7 approval**, plain HTML, no schema:
   - What is the full form of SSC CGL?
   - What is the SSC CGL exam?
   - Are the SSC CGL mock tests on this site free? (yes, no login)
   - How many tiers does SSC CGL have? (only after G4 verification)

## 3. Links to add (G8)

In the "Start" area or resources: `/ssc-cgl/mock-test/` (and the 4 sectional mocks), `/ssc-cgl/practice/` (+ maths/reasoning/GA), `/ssc-cgl/daily-quiz/`, `/tools/typing-test/` ("SSC CGL typing test (DEST) practice", after page 22 Step 1 ships).

## 4. Do NOT

- No exam dates, vacancy numbers, result dates, "expected cut-off" (NEVER_DO #13; `cycle.verified`, `cutoffs.verified` are false).
- No "official website" wording about our site, no SSC logo (NEVER_DO #16).
- No FAQPage schema. No Hindi claim.

## 5. Acceptance checks

- [ ] Title has "Full Form"; meta has no "0 with Hindi text"; the full-form line is visible above the fold.
- [ ] "At a glance" rows show a source + checked-on date or are omitted.
- [ ] `/jpsc/` hub still renders correctly (shared template).
- [ ] FAQ renders only if approved; no FAQPage JSON-LD.
- [ ] Full verification (G11) + CHANGELOG.
