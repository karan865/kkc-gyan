# R04 — Exam Focus on the home page and shared hubs, plus the "other exam" banner

> For the coding agent. Read the V3 rules + `Docs/execution-plan-v4/README.md` first.
> **Depends on: R03 · Size: M**

## Why

Shared pages list every exam: home, `/exams/`, `/mock-test/`, `/daily-quiz/`, `/questions/`, `/tools/`, `/current-affairs/`, `/jharkhand-gk/`. With focus set, they should feel like "my exam's site", while Google still sees the full page.

## Tasks

### 1. Progressive filtering on shared pages

For each shared page, add `data-exam-scope` to exam-specific blocks and cards:

| Page | Exam-specific blocks |
|---|---|
| home | exam sections, practice-by-subject, mock cards |
| `/exams/` | exam cards |
| `/mock-test/` | exam mock cards |
| `/daily-quiz/` | exam quiz cards |
| `/questions/` | topic cards: a topic may list several exams (`data-exam-scope="ssc-cgl jpsc"`) |
| `/tools/` | presets (typing: ssc-cgl/ssc-chsl; photo: ssc/jpsc) |
| `/current-affairs/` | items by `examTags` |
| `/jharkhand-gk/` | `jpsc` (+ future jssc) |

- Each page shows a slim bar when focus is set: "Showing SSC CGL · Show all exams" (clears focus for this view only, or permanently; choose one and document it).
- **Never hide the H1, intro or the main explanatory text.** Only lists and cards. The page must remain meaningful when filtered: if filtering leaves a list empty, show "Nothing for SSC CGL here yet — see all".

### 2. Home page for a focused student

With focus set, the home page puts the focused exam's blocks first and hides the other exams' blocks:

- continue practice;
- today's quiz;
- mocks;
- weak topics (if data);
- syllabus/PYQ links.

Do this with CSS `order` + scope, not by re-rendering. The static HTML keeps the generic order, so crawlers see all exams.

### 3. "Other exam" banner on exam pages

- When focus = SSC CGL and the student opens `/jpsc/...` (e.g. from Google), show a small dismissible banner at the top: "This page is for JPSC. You're preparing for SSC CGL — [Go to SSC CGL] · [Switch to JPSC]".
- **The page content stays fully visible. No redirect.**

### 4. Links inside shared pages

Cards keep their real `href`s (static).

## Acceptance criteria

- [ ] Every shared page has scoped blocks; focus filters lists/cards only; the H1/intro/text are always visible; empty states handled.
- [ ] Home page reorders and filters for the focused exam via CSS; the static HTML is unchanged.
- [ ] Other-exam banner on exam pages; no redirect; dismissible.
- [ ] No CLS from filtering: Lighthouse CLS < 0.1 on the home page with focus set.
- [ ] Checks green; screenshots for 3 shared pages: focus SSC / focus JPSC / all.
