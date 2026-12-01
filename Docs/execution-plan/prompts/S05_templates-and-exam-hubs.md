# S05 — Shared content-page components, exam hubs at `/<exam>/`, practice "set" mode

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 0 · Depends on: S04 · Size: M**

## Why

Stages S06–S10 build dozens of content pages. They need the same building blocks:

- page header with breadcrumbs and last-updated date;
- fact tables, CTA panels, FAQ;
- static question previews with collapsible explanations;
- an exam sub-navigation.

This stage builds those once, moves the exam hubs from `/exam/<slug>/` to the planned URL `/<slug>/` (plan §4.2–4.3), and lets the practice app open any **question set** from S04 via `/app/practice/?set=<id>`. That last part is what turns every content page into an entry point to real practice.

## 👤 Owner inputs needed

None.

## Read before coding

- `src/pages/exam/[slug].astro` (current hub: header band, AnchorTabs, overview, syllabus, mocks, progress), `src/site/sections/*` (ExamHeaderBand, FactsTable, CtaBand, AnchorTabs), `src/site/components/ExamHeaderIsland.tsx`, `ExamProgressIsland.tsx`, `ExamRightRail.tsx`, `SubjectCard.tsx`, `SeriesCard.tsx`, `QuestionCard.tsx`, `ExplanationBox.tsx`, `RichText.tsx`
- `src/site/components/PracticeIsland.tsx`, `ResultIsland.tsx`, `src/mobile/services/api/practiceApi.ts`, `src/engine/data.ts` (`getQuestionsByIds`), `src/engine/practice.ts` (`evaluateAnswer`)
- `src/data/exams/*`, `src/site/lib/bank.ts`, `src/site/lib/sets.ts`, `src/site/seo/indexing.ts` (S04)
- Keyword plans: SSC CGL hub block (`SSC/SSC_PAGE_PLAN.md`, `/ssc-cgl/`), JPSC hub block (`JPSC/JPSC_PAGE_PLAN.md`, `/jpsc/`)

## Tasks

### 1. Content components (`src/site/content/`, all static `.astro` unless noted)

| Component | What it does |
|---|---|
| `ContentShell.astro` | Wraps `SiteLayout`. Props: `exam?`, `pageKey`, `title`, `description`, `h1`, `intro?` (HTML from prose), `breadcrumbs`, `decision: IndexDecision`, `lastUpdated`, `lang`, `alternates`. Renders the coloured page-header band, H1, intro, `LastUpdated`, an official-source line (when the page uses verified facts), and a dev-only comment with the index decision |
| `ExamSubnav.astro` | Horizontal, scrollable tabs of **real links**: Overview · Syllabus · Exam Pattern · Eligibility · Cut-off · Mock Tests · Previous Papers · Practice · Daily Quiz. Shows only pages that exist **and** are indexable for that exam (from a registry function `examPagesFor(exam)` in `src/site/lib/examPages.ts`, which later stages extend). Current page highlighted with `aria-current`. Replaces the anchor-based `AnchorTabs` on hubs |
| `FactTable.astro` | Caption + rows from config data. A "Source: …, checked on …" footnote when `verified` |
| `CtaPanel.astro` | The "Information + Action" block: title, one line, 1–3 buttons (e.g. "Take a free mock", "Practise this topic") |
| `FaqList.astro` | `<details>`/`<summary>` list from `exam.faqs`. **No FAQPage JSON-LD** |
| `RelatedLinks.astro` | Card list of internal links (hub ↔ children, related exams) |
| `QuestionPreview.astro` | One question rendered as HTML: number, text (KaTeX via `renderMath` for maths), options A–D, a "PYQ 2024" style badge only when `isPyq`, topic chip. Answer + explanation inside `<details><summary>Show answer & explanation</summary>`. A small "Report an error" mailto link (`BRAND.contactEmail`, subject includes the question `_id`). `lang` prop chooses `_hi` fields when present |
| `QuestionPreviewList.astro` | List of previews + footer CTA "Practise these N questions" → `routes.app.practice({ set })` |
| `StatPills.astro` | Small facts row (questions, PYQs, topics, Hindi available) |

All of them must work at 390 px, in dark mode, and with Hindi text (Noto Sans Devanagari is loaded).

### 2. Exam hub at `/<exam>/`

- Create `src/pages/[exam]/index.astro` with `getStaticPaths()` from `liveExams()`.
- Keep the visual design of the current hub (header band, coloured sections), restructured as a hub:
  1. `ContentShell`, H1 from the keyword plan, e.g. "SSC CGL 2026: Exam Pattern, Syllabus, Eligibility & Free Mock Tests" (use `cycleYear`; keep ≤ 65 chars in `<title>`; the H1 can be longer).
  2. Intro: what the exam is, full form, conducting body (from config + `hub.md` prose). This answers "ssc cgl kya hai", "cgl full form", "what is ssc cgl".
  3. `ExamSubnav`.
  4. "At a glance" `FactTable`: body, level, stages, papers (questions/marks/time/negative), eligibility summary, posts/salary range, next exam window. **Only verified rows**; unverified rows are hidden, not guessed.
  5. "Start practising": cards to mock tests, daily quiz, practice by subject (subjects with counts from `bank.getTopicStats`), previous papers. Link each card only if the target page exists (`examPagesFor`), otherwise "Coming soon".
  6. Syllabus summary: subjects → link to `/<exam>/practice/<subject>/` (built in S08; until then link `routes.app.topics`).
  7. Progress (existing `ExamProgressIsland`, `client:visible`).
  8. FAQ (`FaqList`, 6–12 items).
  9. Related exams + all child pages (`RelatedLinks`).
- Hub decision: indexable when the exam is live and `<main>` has ≥ 250 words.

### 3. Move the hubs and keep old links working

- `routes.examHub(slug)` → `/${slug}/` (one-line change; S02 made every link use it).
- Old `/exam/<slug>/`:
  - replace `src/pages/exam/[slug].astro` with a `LegacyRedirect` stub to `/<slug>/`;
  - add `public/_redirects` lines `/exam/:slug /:slug/ 301` and `/exam/:slug/ /:slug/ 301`;
  - change `src/pages/exam/index.astro` (client redirect for `/exam?slug=`) to go to `/<slug>/`, or to `/exams/` when no slug.
- Top-level dynamic `[exam]` routes must not shadow static pages (`/exams/`, `/about/` …). Astro prefers static routes, but add a test or build assertion that every exam slug is unique and not a reserved word (`app`, `exams`, `about`, `contact`, `tools`, `questions`, `mock-test`, `daily-quiz`, `hi`, `data`, `ssc`, `jharkhand-gk`, `current-affairs`, `mobile-app`, `privacy-policy`, `terms`, `disclaimer`, `embed`, `embed-quiz`, `live-mock`, `q`).
  - Note: `ssc` is reserved for the commission hub (S18). Exam slugs are like `ssc-cgl`.

### 4. Practice "set" mode in `PracticeIsland`

Add a branch when the URL has `?set=<id>`:

1. Fetch `/data/sets/<id>.json`, then `getQuestionsByIds(set.questionIds, set.subjectHints)`, preserving the set order.
2. Use the **existing** answer flow (`practiceApi.answerQuestion` → `evaluateAnswer`). Attempts, revision and streaks update as in normal practice.
3. Header title = `set.title`. Finishing writes the same `practice:last` payload, so `/app/result/` works unchanged. "Practise again" on the result page re-opens the same set.
4. Error states:
   - set not found → friendly message + link back;
   - question IDs missing (bank changed) → skip them; if none are left, show a message.
5. No engine changes.

Add a vitest test for any pure helper you extract (e.g. ordering + missing-ID handling).

### 5. Navigation

- Header "Exams" menu / MegaMenu and the footer exam links go to `/<slug>/`.
- Breadcrumb root for exam pages: Home › Exams › SSC CGL.

## Do NOT

- Do not create the child pages yet (S06–S10). Show non-existent pages as "Coming soon" without links.
- No FAQ schema. No `client:only` for hub content.

## Acceptance criteria (tick here)

- [ ] Content components exist and render in light/dark at 1440 and 390 px (screenshot of a test page or the hub).
- [ ] `/ssc-cgl/` and `/jpsc/` hubs are live, static HTML (view-source shows intro, facts, links), and pass `seo:check`.
- [ ] `/exam/ssc-cgl/` and `/exam/jpsc/` redirect to the new hubs (stub + `_redirects`). Every site link points to `/<slug>/`.
- [ ] Reserved-slug assertion in place.
- [ ] `/app/practice/?set=sample-ssc-cgl-reasoning` runs the set; results and stats update; set-not-found handled.
- [ ] check / test / build / seo:check pass. Screenshots: both hubs (desktop + mobile, light + dark), set practice run.

## Report back

Rules §15 format.
