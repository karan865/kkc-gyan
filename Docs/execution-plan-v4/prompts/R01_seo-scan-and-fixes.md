# R01 — SEO scan + fixes (regressions, internal linking, snippets, structured data, missing pages)

> For the coding agent. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` and `Docs/execution-plan-v4/README.md` first.
> **Depends on: V3 S01–S25 · Size: M**

## Why

The review on 2026-12-02 found three problems:

- Old links are back.
- The home page doesn't link to most of the new pages.
- Many search snippets (title/description) are weak.

Google finds and ranks pages through internal links and good snippets, so these fixes come before anything else.

## Tasks

### 1. Regression: legacy links (must be zero)

The home page and the dashboard link to redirect stubs again:

- `src/pages/index.astro`: `/exam/ssc-cgl/`, `/exam/jpsc/`, `/mock`, `/home`
- `src/site/components/DashboardIsland.tsx`: `/exam/${slug}/#syllabus`, `/mock`
- `src/site/components/AllExamsView.tsx`: `/exam/${slug}/`

Replace **every** hard-coded internal link with `src/site/lib/routes.ts` helpers.

Then add a guard script `scripts/check-legacy-links.mjs` (run inside `links:check`) that **fails** if any file in `dist/` (other than the stub pages themselves) links to:

- `/home`, `/practice`, `/topics`, `/difficulty`, `/result`, `/revision`, `/plan`, `/performance`, `/bookmarks`, `/settings`;
- `/mock`, `/mock/*`;
- `/exam/*`.

Also check every link target ends with `/`.

### 2. Internal linking from the home page and hubs

The home page must link (static HTML) to the main entry pages of each live exam, so Google discovers and values them:

- hub, syllabus, mock-test, previous-year-papers, practice, daily-quiz;
- plus `/tools/typing-test/`, `/tools/photo-signature-resizer/`, `/questions/`, `/jharkhand-gk/`, `/mock-test/cbt-exam-demo/`.

Use clean sections ("Start with your exam", "Free tools", "Practice by topic"). Every exam hub links to all its child pages (check `examPagesFor()`).

The footer gets columns:

- **Exams:** one line per live exam → hub;
- **Practice:** mock tests, daily quiz, PYQs, question bank;
- **Tools:** typing test, photo resizer, marks calculator only when indexable;
- **About:** about, contact, privacy, terms, disclaimer.

**Rule:** no link to noindex pages from nav, home or footer (use `examPagesFor()` / the gates).

### 3. Titles and descriptions

`seo:check` warns on 105 descriptions shorter than 120 chars and 28 titles longer than 60 chars. Fix all of them:

- **Titles:** ≤ 60 chars, main keyword first (from the keyword page plans in `Docs/Keyword-research/filtered-keywords/`). Drop the brand suffix when it doesn't fit.
- **Descriptions:** 120–155 chars, with the main keyword, one benefit ("free", "with answers", "no login") and a call to action.
- **Templated pages** (PYQ year/subject pages, topic pages, `/q/` pages): improve the templates so every generated page passes. For `/q/` pages, use the first ~110 chars of the explanation, cleaned.

After the fix, `seo:check` should print 0 warnings (or explain each remaining one).

### 4. Structured data (only types Google still uses)

- **Hubs and list pages:** `ItemList` of child links (exam hubs, `/questions/`, `/mock-test/`, `/exams/`).
- **`/q/` pages:** keep breadcrumbs. Do **not** add FAQPage/QAPage.
- **Organization:** add `logo` and `sameAs` (social links only when set in `BRAND`). Remove duplicate `Organization` / `WebSite` blocks if a page emits them twice.
- Validate 5 sample pages with a JSON-LD parse test in vitest (structure only).

### 5. Missing or weak content (only where it adds value)

- **Exam hubs:** add a "What's new on this page" / "Last updated" summary and a short FAQ (verified facts only), if not already present.
- **Topic concept notes in `/questions/*`:** the notes are generic, e.g. the geometry note has no formulas. For maths topics, add the key formulas and 2 worked examples per indexable topic. Original text only.
- **`/ssc-cgl/previous-year-papers/` and `/jpsc/previous-year-papers/`:** add a "How to use PYQs" section (≥ 150 words, original).
- **404 page:** add links to exam hubs, the daily quiz and the search.
- **Social sharing:** add a per-section OG image (exam hubs, tools, daily quiz) generated from `scripts/og/og-template.html`. Default stays `og-image.png`.

### 6. Re-verify

Run `check`, `test`, `build`, `seo:check`, `links:check` (with the legacy-link guard). Report:

- the indexable URL count;
- warnings before → after;
- the list of pages that gained internal links from home/footer.

## Acceptance criteria

- [x] Zero legacy/redirect links in `dist/`; guard script added to `links:check`.
- [x] Home page + footer link to every live exam's main pages and the tools; no links to noindex pages.
- [ ] `seo:check`: 0 errors, 0 warnings (or each remaining warning justified).
- [x] `ItemList` on hubs/lists; no duplicate Organization/WebSite; JSON-LD test added.
- [ ] Maths topic notes have formulas + examples; PYQ "how to use" sections; better 404; section OG images.
- [x] All checks green; screenshots of the home page (desktop + mobile).
