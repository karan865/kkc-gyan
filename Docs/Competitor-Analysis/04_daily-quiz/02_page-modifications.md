# Page Modification Plan: `/daily-quiz/`

- **Target keyword:** `ssc quiz` (880/mo, KD 12, P1). SBMM: easy win (avg DR 39).
- **Priority:** P2 (after pages 12, 13, 22 and the sectional pages).
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (G2, G6, G8, G10, G11).
- **File:** `src/pages/daily-quiz/index.astro` (title at lines ~28–30).

---

## 1. Title, H1, meta, intro

| Field | Now | New |
|---|---|---|
| title | `Daily Quiz (2026-12-04): SSC CGL & JPSC \| KKC Gyan` | `SSC Quiz Today (4 Dec 2026): Free Daily SSC CGL & JPSC Quiz` (58 chars) |
| H1 | `Daily Quiz for Govt Exams — 2026-12-04` | `Free SSC Quiz Today: Daily SSC CGL & JPSC Quiz (4 December 2026)` |
| meta | `Practise the free 10-question Daily Quiz (2026-12-04) for SSC CGL and JPSC…` | `Today's free SSC quiz: 10 SSC CGL questions from Maths, Reasoning, English and GK, plus a 10-question JPSC quiz. Answers and explanations. No login.` |
| intro | `A 10-question quiz for each exam, set for the date shown…` | `A new 10-question SSC CGL quiz and JPSC quiz every day. No login is needed. Pick a quiz, answer, then check the explanations; your streak is kept on this device.` |

Use the same `humanDate()`/`shortDate()` helpers as page 12 (move them to `src/site/lib/dates.ts` so both pages share them).

## 2. Layout changes

1. **SSC CGL card first and larger**, JPSC card second (keep both).
2. Each card shows **2 preview questions with options but no answers**, then the button `Start today's SSC CGL quiz →` (`/ssc-cgl/daily-quiz/`) / `Start today's JPSC quiz →`. Remove the "Correct Answer: …" lines from this hub (G6: answers live on the exam quiz page).
3. **New block: "SSC quizzes by subject"**: 4 links with counts from the bank:
   - `SSC CGL Maths quiz ({424} questions)` → `/ssc-cgl/practice/maths/`
   - `SSC CGL Reasoning quiz ({291})` → `/ssc-cgl/practice/reasoning/`
   - `SSC CGL English quiz ({75})` → `/ssc-cgl/mock-test/english/` (English has no indexed practice page)
   - `SSC CGL GK quiz ({170})` → `/ssc-cgl/practice/general-awareness/`
   - (counts read from the bank at build time; don't hard-code)
4. **Explore More**: link `/ssc-cgl/daily-quiz/`, `/jpsc/`, `/ssc-cgl/mock-test/`, `/questions/` (all indexed). Don't link `/current-affairs/` while it is noindex (G8).

## 3. Do NOT

- No answers on this hub (they're on the exam quiz pages).
- No "AI-pattern", "most repeated", "score 45+" type claims (NEVER_DO #11).
- No FAQ block (not a hub/info page in the FAQ sense, NEVER_DO #5). No Quiz/FAQPage schema.

## 4. Acceptance checks

- [ ] Title/H1 contain "SSC Quiz Today" and a human date (no `2026-12-04` in title/H1/meta).
- [ ] No "Correct Answer" string in `dist/daily-quiz/index.html`.
- [ ] Subject block renders with bank counts; links resolve.
- [ ] Full verification passes (G11); CHANGELOG line added.
