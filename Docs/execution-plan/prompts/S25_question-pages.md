# S25 — Selective single-question pages `/q/<slug>/` (start small, measure, expand)

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 3 · Depends on: S15 (S14 Search Console data) · Size: M**

## Why

- Students often paste a question's text into Google. Single-question pages with a real explanation can catch that long tail.
- Thousands of thin auto-pages risk Google's **scaled content abuse** policy (plan §4.10, §9).
- So: only the best questions, a small first batch, then measure in Search Console before expanding.

## 👤 Owner inputs needed

None to build. The owner decides whether to expand after the 4-week review (Task 5).

## Read before coding

- `src/site/lib/bank.ts` (`isExplained`, `cloneOf`), `src/site/content/QuestionPreview.astro`, `src/site/seo/indexing.ts`, `integrations/html-sitemap.mjs`
- Cloudflare Pages limit: 20,000 files per deployment (`Docs/06_DEPLOYMENT_CLOUDFLARE.md`). Count current `dist/` files first.

## Selection rules (all must pass)

1. Not a clone (`cloneOf` empty) and not generated (`source` doesn't start with `GEN`), **or** generated but reviewed with a full worked solution.
2. Explanation ≥ **200 characters**, and it explains the method (maths/reasoning) or gives context (GK). Answer-only explanations like "The correct answer is option (A): 8." are excluded.
3. A PYQ, or the topic has an indexable topic page (S15).
4. The question text is ≥ 60 characters and unique (normalised stem).
5. First batch: **300 questions**, spread across topics, PYQs first.

Put the logic in `src/site/lib/questionPages.ts` with tests (each rule).

## Pages

`/q/<slug>/` from `src/pages/q/[slug].astro`.

- **Slug:** the first 8–10 meaningful words of the question (transliterated if Hindi-only), kebab-case, + `-` + the last 6 characters of the `_id`. Stable across builds.
- **H1** = the question text (truncate at ~110 chars with an ellipsis; full text in the body).
- `<title>` = a short version + " — Answer & Explanation".
- **Body:**
  - the question;
  - options;
  - the **answer shown** (the searcher wants it), plus "Explanation";
  - a source line ("SSC CGL 2024 PYQ" or "Practice question");
  - the topic chip → topic page;
  - "Practise 10 similar questions" (topic set);
  - 3 related questions (same topic, links);
  - "Report an error".
- **No Quiz/QAPage schema** unless you verify in Google Search Central that the Education Q&A markup applies to single questions and is still supported. Record what you checked.
- Canonical self. Separate sitemap: `sitemap-questions.xml` (extend the integration), referenced from `sitemap-index.xml`.
- Linking:
  - topic pages link to their question pages ("All solved questions" list, paginated if > 50);
  - PYQ year pages link each question to its page when one exists.

## Tasks

1. Selection module + tests.
2. Template + slug generator (+ collision test).
3. Sitemap split + links from topic/PYQ pages.
4. Build. Report the file count (must stay well under 20,000) and the HTML size per page.
5. **Measure (4 weeks after deploy):** add a section to `tracking/MONTHLY_REVIEW.md`: from GSC "Pages" filtered by `/q/`, record indexed vs "Crawled — currently not indexed" vs "Discovered — not indexed", and impressions/clicks.
   - **Expand** by +300 only if ≥ 60% are indexed and impressions are growing.
   - **Stop** (and noindex the weakest) if > 50% are "crawled — not indexed".

## Do NOT

- No pages for answer-only explanations. No bulk generation beyond the batch size. No duplicate pages for clones.

## Acceptance criteria (tick here)

- [x] Selection rules + tests; 300 pages generated; slugs stable and unique.
- [ ] Question sitemap + internal links from topic/PYQ pages.
- [x] File count and page sizes reported; under limits.
- [ ] Measurement section added to `MONTHLY_REVIEW.md` with expand/stop rules.
- [x] check / test / build / seo:check / links:check pass. Screenshots of 2 question pages.

## Report back

Rules §15 format.
