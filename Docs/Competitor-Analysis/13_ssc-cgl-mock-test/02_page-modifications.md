# Page Modification Plan: `/ssc-cgl/mock-test/`

- **Target keywords (69, 83,640/mo):** `ssc cgl mock test` (12,100, KD 15), `ssc cgl mock test free` (6,600, KD 12), `ssc cgl model question paper` (18,100, KD 35), `cgl test paper` (3,600, KD 19), `ssc cgl free mock test` (2,400, KD 12), `ssc cgl online mock test` (1,900, KD 8), `ssc cgl mock test free pdf` (880, KD 7), `…online free without registration` (880, KD 16), `ssc cgl tier 1 mock test` (720), `ssc cgl sectional mock test` (260, KD 5).
- **Priority:** **P0/P1.** Biggest keyword set at the lowest KD.
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (rules, G4, G6, G7, G8, G11, G12).
- **Files:** `src/pages/[exam]/mock-test/index.astro` (shared with JPSC, so guard SSC-only changes with `exam.slug === 'ssc-cgl'` or put the data in `ssc-cgl.ts`), `src/data/exams/ssc-cgl.ts`, `src/engine/mock.ts`, `src/engine/blueprintVariants.ts`, `src/site/lib/routes.ts`, the CBT app pages under `src/pages/app/mock/`.

---

## 1. Title, H1, meta, intro

| Field | Now | New |
|---|---|---|
| title | `SSC CGL Mock Test 2026 Free Online (CBT) \| KKC Gyan` | `SSC CGL Mock Test 2026: Free Online Tier 1 Test Series` (54 chars; the brand won't fit, which is fine) |
| H1 | `SSC CGL Mock Test 2026 — Free Full-Length & Sectional Mocks` | `SSC CGL Mock Test 2026: Free Full-Length, Sectional & Topic Tests` |
| meta | `Free SSC CGL 2026 mock tests: 1 full-length paper and 4 sectional tests…` | `Free SSC CGL mock tests online: {N} full-length Tier 1 mocks, 4 sectional tests and topic tests in a CBT interface. No registration. Model paper PDF with answers.` (≤155; `{N}` = real number of fixed sets) |
| intro | current auto text | `Attempt free SSC CGL Tier 1 mocks in a CBT-style screen: 100 questions, 60 minutes, +2/−0.5, with a topic-wise score and answer review at the end. No sign-up is needed; your attempts stay on this device.` |

Rules: the title keeps `2026` because `exam.cycleYear` is 2026 (don't change it, G10). Write "No registration" only because it is true.

## 2. New: fixed full-length mock sets (the biggest gap)

Today there is **one** full-length mock, built randomly from the blueprint. Competitors list 4 to 2,900 attempt-able mocks; a list of named tests is the main relevance signal in this SERP.

**Build `Mock 1 … Mock N` as fixed, non-overlapping sets**:

1. Add an optional `set?: number` to `routes.app.mockInstructions` and `mockTest` query params.
2. In `src/engine/mock.ts`, when `set` is given, build the paper **deterministically**: for each section, shuffle that section's eligible questions with a fixed seed (`ssc-cgl:tier-1:<subject>`), split them into blocks of the section quota (25), and take block `set-1`. This gives non-overlapping sets and the same set every time.
3. `N = floor(min(section bank size) / 25)`. Today English has 75 questions → **N = 3**. When G3 grows English to 300+, N grows automatically (cap it at 10 so the list stays reviewable).
4. On the page, under "Full-Length Mock Tests", render one card per set:
   - `SSC CGL Tier 1 Mock {n}` · `100 Qs · 60 min · 200 marks · −0.5 per wrong` · `Free · No login` · button `Start Mock {n}` → instructions URL with `set=n`.
   - Keep the current random mock as a final card: `Random Tier 1 mock (new questions each time)`.
5. Show the result screen's "attempted" badge per set from local storage if the app already stores sessions (nice to have, not required).

*Don't* call these "PYQ" or "previous year papers" (NEVER_DO #12).

## 3. Sections: final order on the page

1. **H1 + intro + "Last updated"** (update the date only because content changed).
2. **Full-Length Mock Tests**: Mock 1…N cards + random mock card (Section 2 above).
3. **Sectional Mock Tests**: keep the 4 cards (they link to the indexed sectional pages). Change each card's line to `25 Qs · 15 min · from {bank} questions in {topics} topics` (already similar) and use the new short labels (G1): Maths, Reasoning, English, GK.
4. **Topic-wise Tests** (new): a compact list of the 12 largest SSC CGL topics with question counts, each linking to its existing practice set in the app (`routes.app` practice link with topic). Data: `getTopicStats('ssc-cgl')` sorted by size. Heading: `SSC CGL Topic-wise Tests`.
5. **SSC CGL Model Question Paper (PDF with Answer Key)**: rename the current "SSC CGL Sample Paper (with Answer Key)" block. Text: `Print or save a 100-question model paper as PDF (questions only, or with the answer key at the end), then attempt it on paper in 60 minutes.` Keep `routes.samplePaper`. *Note:* call it "model paper", never "official".
6. **How each mock is scored**: keep the table + worked example. Add one row note: `Section timing: each Tier 1 section is 15 minutes in our mock`. After G4 is verified, retitle it `SSC CGL Tier 1 exam pattern (official, checked {date})` and add the source link.
7. **After the mock** (new, 3 bullets, ~50 words): topic-wise score, review every answer with explanation where available, "practise my mistakes" (link to the app's mistakes/revision page if it exists; check `routes.app`).
8. **Short FAQ (max 4, plain HTML)**, only after REVIEW_LOG approval (G7). Suggested questions, answers from page facts only:
   - Is the SSC CGL mock test free? (Yes, all mocks and PDFs, no login.)
   - How many questions are in an SSC CGL Tier 1 mock? (100 questions, 4 sections of 25, 60 minutes, as in our mock format.)
   - Is there negative marking? (−0.5 per wrong answer in our mock, +2 per correct.)
   - Can I download an SSC CGL mock test PDF? (Yes, the model paper link prints/saves as PDF with an answer key.)
9. **Related links**: `/ssc-cgl/`, `/ssc-cgl/practice/`, `/ssc-cgl/daily-quiz/`, `/tools/typing-test/`, `/mock-test/`.

## 4. Remove / change

- Keep the line "This is the format our mock uses. Check the official Staff Selection Commission (SSC) notice…" until G4 is done; then replace it with the sourced pattern table.
- Do not add Tier 2 full mocks until the Tier 2 Paper I pattern is verified (G4) and the `ssc-t2-maths` LaTeX issue (G2) is fixed.

## 5. Do NOT

- No FAQPage/Quiz/Course/Product schema. ItemList for the mock list is allowed if it matches visible cards.
- No "attempted by X students", ranks, or All-India percentile (we have no server data, G12).
- No "Hindi available" (G9). No "expected cut-off" (NEVER_DO #13).
- No new paragraphs just to look longer; every new block is a list of real tests or a fact table.

## 6. Acceptance checks

- [ ] `dist/ssc-cgl/mock-test/index.html`: new title/H1/meta; N ≥ 3 "Tier 1 Mock n" cards with working `set=n` links.
- [ ] Starting Mock 1 twice gives the same 100 questions; Mock 1 and Mock 2 share no question id (add a unit test in `tests/` for the set builder).
- [ ] Topic-wise list shows real counts and links resolve.
- [ ] FAQ renders only if `examFaqs` is approved in REVIEW_LOG; no FAQPage JSON-LD anywhere.
- [ ] Full verification command passes (G11); CHANGELOG entry added.
