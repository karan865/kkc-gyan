# Page Modification Plan: `/mock-test/`

- **Target keywords:** `mock test` (60,500, KD 29; long-term), `mock test free` (1,600, KD 22), `mock test question` (720, KD 24), plus long-tail `free online mock test` variants (KD 35–47).
- **Priority:** P2 (do after page 13 adds the Mock 1…N sets, then reuse them here).
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (G8, G12).
- **File:** `src/pages/mock-test/index.astro` (title ~L17–19).

---

## 1. Title, H1, meta

| Field | Now | New |
|---|---|---|
| title | `Free Online Mock Tests for SSC CGL & JPSC \| KKC Gyan` | `Free Online Mock Test: SSC CGL & JPSC CBT Mocks, No Login` (56) |
| H1 | `Free Online Mock Tests — Full-Length, Sectional & CBT Demo` | `Free Online Mock Tests: SSC CGL and JPSC (Full-Length & Sectional)` |
| meta | `Browse free online mock test pages for SSC CGL and JPSC…` | `Free online mock tests in a CBT exam screen: SSC CGL Tier 1 full mocks and sectional tests, JPSC Prelims Paper I and II. Score, answer review, no login.` |

The current H1 says "CBT Demo", but `/mock-test/cbt-exam-demo/` is not indexed. Don't promise it in the H1.

## 2. Page sections (final order)

1. H1 + intro: `Every mock below opens in a computer-based test screen with a question palette, section timer and Mark for Review. No account is needed; results stay on this device.`
2. **All mock tests (new, a real list):**
   - **SSC CGL**: `Tier 1 Mock 1 … N` (from page 13's set builder), `Random Tier 1 mock`, then the 4 sectionals (link to the indexed sectional pages). Each row: `100 Qs · 60 min · 200 marks · −0.5` or `25 Qs · 15 min`.
   - **JPSC**: `Prelims Paper I: General Studies` and `Paper II: Jharkhand Special` (`100 Qs · 120 min · 200 marks` as in our mock format; label it "our mock format" until `jpsc.ts pattern.verified`).
   - Use one data source (the exam configs) so this list and page 13 never disagree.
3. **How the CBT mock screen works (new, short):** 4 bullets (palette colours: answered / not answered / marked; Mark for Review; section timer and auto-submit; review after submit) + **one screenshot** of our CBT screen (`/public/img/cbt-screen.png`, width/height set, `loading="lazy"`, alt `KKC Gyan CBT mock test screen with question palette and timer`).
4. **Choose a mock that matches your goal**: keep (full vs sectional advice).
5. **Exam cards**: keep the 2 exam descriptions but shorten them; they now sit below the list.
6. Links: `/ssc-cgl/mock-test/`, `/jpsc/`, `/ssc-cgl/daily-quiz/`, `/questions/`, `/exams/`.

## 3. Do NOT

- No "exact TCS iON replica" or "real exam software" claims (NEVER_DO #11). Say "CBT-style".
- No attempt counts or "most attempted this week" (no server data, G12).
- No FAQ block / FAQPage / ItemList that doesn't match the visible list (an ItemList of the visible mocks is allowed).

## 4. Acceptance checks

- [ ] The list shows every mock with correct meta; all links resolve.
- [ ] Screenshot has width/height (no CLS) and alt text.
- [ ] Title/H1/meta updated; no "CBT Demo" promise.
- [ ] Full verification (G11) + CHANGELOG.
