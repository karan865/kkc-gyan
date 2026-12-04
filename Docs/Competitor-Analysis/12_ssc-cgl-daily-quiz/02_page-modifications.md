# Page Modification Plan: `/ssc-cgl/daily-quiz/`

- **Target keywords:** `ssc cgl practice quiz` (27,100/mo, KD 13), `combined graduate level examination daily quiz` (2,900, KD 15), `ssc cgl quiz` (1,300, KD 25), `ssc cgl daily quiz` (210, KD 17). SBMM: easy win (avg DR 43, two DR ≤ 12).
- **Priority:** **P0/P1.** The biggest single keyword at the lowest KD on the site.
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (rules, G2, G6, G8, G11).
- **File:** `src/pages/[exam]/daily-quiz/index.astro` (shared with JPSC; the title formula below works for both, but check the JPSC output).

---

## 1. Title, H1, meta, intro

| Field | Now | New |
|---|---|---|
| title | `SSC CGL Daily Quiz (4 December 2026): 10 Questions` | `${exam.name} Practice Quiz Today (${shortDate}): 10 Free Questions` → `SSC CGL Practice Quiz Today (4 Dec 2026): 10 Free Questions` (58 chars) |
| H1 | `SSC CGL Daily Quiz — 4 December 2026 (10 Questions with Answers)` | `SSC CGL Practice Quiz: Daily Quiz for ${todayLabel} (10 Questions with Answers)` |
| meta | `Practise the SSC CGL Daily Quiz (2026-12-04) with 10 fresh questions…` | `Free SSC CGL practice quiz for ${todayLabel}: 10 mixed questions from Maths, Reasoning, English and GK with answers. Plus subject-wise and topic-wise quizzes. No login.` (≤155; check JPSC output too) |
| intro (new, 1–2 lines) | — | `A new 10-question SSC Combined Graduate Level (CGL) practice quiz every day, mixed across the four Tier 1 subjects. Answer first, then open "Show answer" to check.` |

- Add `shortDate` = `4 Dec 2026` (en-IN, `month: 'short'`), next to the existing `humanDate`.
- The ISO date `2026-12-04` must not appear in the meta (use the human date).

## 2. Changes to the quiz block

1. **Keep** the interactive `DailyQuizIsland` first and the static "View All 10 Questions & Explanations" `<details>` below it (that's already right). Rename the summary from `View All 10 Questions & Explanations (Static Text)` to `Today's 10 questions with answers and explanations`; "(Static Text)" is developer wording.
2. **Escape bug:** fix at data level (G2). Reasoning questions with apostrophes (e.g. `Her mother\'s only daughter…`) render with a backslash on whichever day they are picked.
4. **Do not reuse** the 10 sample questions of `/ssc-cgl/practice/<subject>/` on the same day (G6). The daily seed already rotates, so just exclude ids used as practice-page samples.

## 3. New sections (in this order, below today's quiz)

1. **Subject-wise SSC CGL practice quizzes**: 4 cards (G1 short labels):
   - `Maths quiz` · `{424} questions in the bank` → `/ssc-cgl/practice/maths/`, plus a second link `25-Q timed test` → `/ssc-cgl/mock-test/maths/`
   - Same for Reasoning, English, GK (counts from the bank, not hard-coded).
2. **Topic-wise quizzes (10 questions each)**: the 12 largest SSC CGL topics with counts; each opens the existing 10-question topic set in the app. Source: `getTopicStats('ssc-cgl')`.
3. **Previous quizzes (last 14 days)**: keep. Those dated pages are noindex/held; per guard G9 they're allowed as held pages, but keep the list **below** the subject/topic blocks.
4. **Related links**: `/ssc-cgl/mock-test/`, `/ssc-cgl/practice/`, `/daily-quiz/`, `/ssc-cgl/`.

## 4. Remove / don't add

- No streak or "lakhs of users" claims beyond what the local streak feature actually does (G12).
- No FAQ block on this page (it's not a hub, NEVER_DO #5).
- No Quiz/FAQPage schema (NEVER_DO #22).

## 5. Acceptance checks

- [ ] `dist/ssc-cgl/daily-quiz/index.html` title contains "SSC CGL Practice Quiz Today" and the short date; H1 contains "Practice Quiz".
- [ ] The static answers block has the new summary text; `grep "\\\\'" public/data/questions/reasoning.json` returns nothing.
- [ ] Subject cards and topic list render with real counts; all links resolve (`npm run links:check`).
- [ ] `/jpsc/daily-quiz/` still builds with a sensible title ("JPSC Practice Quiz Today …").
- [ ] Full verification passes (G11); CHANGELOG line added.
