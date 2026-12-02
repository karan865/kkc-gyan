# SEO-05 — `npm run seo:guard`: automated enforcement of NEVER_DO / MUST_DO

> For the coding agent. Read `Docs/seo-safety/01_NEVER_DO.md` and `02_MUST_DO.md` first.

## Goal

The existing checks (`seo:check`, `links:check`, `parity:check`) missed every risk in the audit. Build one guard that **fails the build** on them, so no future agent or stage can reintroduce them.

## Task

Write `scripts/seo-guard.mjs` (runs on `dist/`, no network) and add `"seo:guard": "node scripts/seo-guard.mjs"` to `package.json`. Also append it to the documented verification chain in `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` §10 and `Docs/seo-safety/02_MUST_DO.md` §F.

## Checks (ERROR fails the build; WARN only reports)

Indexable = in the sitemap and no robots noindex. Main text = `<main>` minus scripts, styles and nav.

| ID | Check | Level |
|---|---|---|
| G1 | **Boilerplate share:** for each page type (`kkc-page-type` meta), 8-word shingles present on > 50% of that type's pages count as template. Share > 0.40 on any indexable page | ERROR |
| G2 | **Near-duplicates:** any two indexable pages with shingle Jaccard ≥ 0.50 (print the pairs) | ERROR |
| G3 | **Thin** (rule A4): unique main words < 250. Interactive types (`exam-mock`, `exam-sectional`, `common-mock-hub`, `practice-hub`, `subject-practice`, `daily-quiz*`, `tool-*`) need ≥ 150. `trust`, `editorial`, `home` and `exams` need ≥ 120. *(Corrected 2026-12-02: the first version gave tools 120 and interactive pages 250, which did not match A4.)* | ERROR |
| G4 | **Duplicate full explanations:** the same explanation text (normalised, ≥ 120 chars) fully present on ≥ 2 indexable pages | ERROR |
| G5 | **Phase:** an indexable page whose type is not allowed by `LAUNCH_PHASE` | ERROR |
| G6 | **Claims lint** (SEO-03 list) in title, description or main text | ERROR |
| G7 | **Placeholders:** "to be confirmed", "TBD", "lorem", "placeholder", "example.com", or an empty `mailto:` anywhere in `dist/` | ERROR |
| G8 | **Schema:** any `@type` outside {Organization, WebSite, BreadcrumbList, ItemList, ListItem, Person, EducationalOrganization}; any JSON-LD naming something not visible on the page (spot-check: ItemList URLs must be links present in the page) | ERROR |
| G9 | **Links:** indexable page linking to a noindex page (except `/app/*`); canonical not self/indexable; hreflang target not indexable or not reciprocal | ERROR |
| G10 | **lastmod:** every sitemap `<lastmod>` must equal the page's `last-updated` meta; none may equal today's date unless the meta says so | ERROR |
| G11 | **Embeds:** any link inside `/embed/*` without `nofollow`; keyword-rich anchors (more than the brand name) | ERROR |
| G12 | **Review log:** an indexable page containing `data-ai-source` keys whose `REVIEW_LOG.md` status is not `approved` | ERROR |
| G13 | **Popups:** source check that `ExamChooserSheet` max height ≤ 30vh and the referrer rule exists; no `position:fixed` element covering > 30% of the viewport in static HTML on indexable pages | ERROR |
| G14 | **History:** `pushState`/`replaceState` outside the allow-list (exam screen) | ERROR |
| G15 | **Keyword repetition:** any 2–3-word phrase making up > 3% of a page's main words with more than 12 repeats (prints the page + phrase) | WARN (ERROR if > 5%) |
| G16 | **Sitemap size:** indexable count outside the expected range for the current phase (phase 1: 80–140) | WARN |

## Output

- A readable report: a summary table per check, then details.
- Exit code 1 on any ERROR.
- Write `Docs/seo-safety/GATE_REPORT.md` with the latest run (date, commit, counts, failures).

## Tests

`tests/seoGuard.test.ts` with tiny fixture HTML files proving each check catches its case and passes a clean case.

## Acceptance

- [ ] `npm run seo:guard` implements G1–G16 with tests; it is in the verification chain docs.
- [ ] On the current build after SEO-01 to SEO-04: 0 ERRORs (fix the pages, never weaken the thresholds); WARNs explained in `GATE_REPORT.md`.
- [ ] Commit `seo(SEO-05): seo:guard enforcement`.
