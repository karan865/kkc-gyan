# SEO-02 report — 2026-12-02

## Question explanation homes

- The resolver selects a qualifying PYQ year-subject page, then a qualifying topic page, then a selected `/q/` page.
- Question previews and sample-paper answer keys include the full explanation only at its primary indexable home. Other previews link to that URL when it is indexable.
- The interactive daily quiz omits duplicate explanation text from its page props and links to the primary explanation after an answer is selected.
- `/q/` stays noindex in phase 1. When it is the only explanation home, that page still carries the explanation, but it is not presented as an indexable home or linked as one.
- Audit baseline: 103 questions appeared on at least five indexable pages (maximum 83 appearances). The resolver now enforces one indexable explanation location per question, so questions fully explained on at least two indexable pages: **0**.

## `/q/` selection and boilerplate

| Measure | Before (SEO audit) | After (SEO-02) |
|---|---:|---:|
| Candidate pages | 300 | 17 |
| Near-duplicate pairs | 6,985 at Jaccard ≥ 0.50 | 0 of 136 possible pairs at Jaccard ≥ 0.45, covered by `questionPages.test.ts` |
| Shared template text | 58% | Not measured: `seo:guard` is introduced in SEO-05 |

Selection now excludes clones and generated items, requires explanations of at least 300 characters, normalizes listed Jharkhand style labels before comparing facts, prioritizes PYQs, spreads candidates by topic, and caps each batch at 50 pages.

`/q/` titles retain the complete question wording, and descriptions use the complete question, answer and topic data without automatic truncation or filler. These pages remain noindex in phase 1; curate page-specific snippets before making them indexable in a later phase.

## Topic and subject pages

- Topic intro text uses the page's question count, PYQ count and years, note headings, and a description of its sample. Subject hubs link only topics meeting publication checks and put remaining names in one collapsed “more topics coming soon” line.
- Audit baselines were 53% shared intro text across indexable topic pages and 25 near-duplicate pairs among subject hubs. Post-change boilerplate share and template-level near-duplicate counts are **not measured** because the SEO guard does not exist until SEO-05. Subject hubs remain noindex in phase 1.
- Common `/mock-test/{subject}/` routes were removed and receive 301 redirects to corresponding `/ssc-cgl/mock-test/{subject}/` routes.
- PYQ page 2 and later are noindex pending duplicate review; page 1 remains eligible under the existing thresholds.

## Checks

- `npm run check`: 0 errors, 0 warnings (114 hints)
- `npm test`: 97 tests passed
- `npm run build`: 318 pages built
- `npm run seo:check`: 84 indexable pages, 0 errors, 0 warnings
- `npm run links:check`: 12,283 internal links checked; 0 broken or legacy links
- `npm run parity:check`: 20 pages, identical static HTML
- `seo:guard` is not available until SEO-05. Lighthouse was not run for this prompt.
