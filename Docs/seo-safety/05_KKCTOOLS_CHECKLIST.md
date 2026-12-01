# 05 — kkctools.com drop: how to check it (owner) and the lessons we apply here

I haven't seen kkctools.com's data, so the causes below are the **common patterns** behind drops in the November 2026 core update and the 2026 spam updates. Use the checklist to find which ones apply.

## Quick facts about November 2026

- **Core update:** Nov 10 → Nov 24, 2026. Most movement on Nov 13–14.
- **Who lost** (GSQi case studies): sites with thousands of programmatic / "commodity" pages, low-effort AI text and stacked AI FAQ/fluff blocks. Some lost ~80% visibility overnight.
- **Who gained:** forums and sites with original, expert or first-hand content and genuinely useful tools.
- **Next:** a December 2026 core update was pre-announced. Changes made now take weeks to months to be reflected.

## Checklist for kkctools.com (in Google Search Console)

1. **Manual actions:** Security & Manual actions → any message? If yes, that's the cause. Fix it and request reconsideration.
2. **Date of the drop:**
   - Performance report, last 6 months, compare the weeks.
   - Drop on Nov 12–14 → core update (site quality).
   - Drop on a spam-update date → spam policy (check the Search Status Dashboard).
3. **Which pages lost most:**
   - Performance → Pages, compare before/after.
   - Are they templated tool pages ("X to Y converter" × hundreds), AI-written articles, or near-duplicate pages?
4. **Index coverage:** Pages report → did "Crawled – currently not indexed" jump?
5. **Content check on the top-lost pages:**
   - Do they have long AI intros/FAQs around a small tool?
   - Copied or similar text across pages?
   - Thin tools that do what 100 other sites do with nothing extra?
6. **Ads/UX:** heavy ads above the tool, popups, slow pages (Core Web Vitals report).
7. **Links:** bought links, link exchanges, widget links or footer links to other sites (incl. kkcgyan.in).
8. **Trust:** a real About/Contact? Who runs the site?

### Recovery approach (opinion of the analysts; Google gives no recovery formula)

- Improve **site-wide** quality: remove or noindex the weakest templated pages, rewrite the top pages with real value, cut AI fluff, and improve UX.
- Expect results only at a later core update.
- Don't move to a new domain to escape.

## Lessons applied to kkcgyan.in

| Lesson | Where in this folder |
|---|---|
| Don't launch hundreds of templated pages at once | `04_LAUNCH_GATE.md` phases; `/q/` noindex at launch |
| No AI fluff/FAQ blocks, human review of AI text | `01_NEVER_DO.md` #4–5; `REVIEW_LOG.md` |
| Unique main content per page, no near-duplicates | `02_MUST_DO.md` §A; `seo:guard` |
| Real who/how/why | `02_MUST_DO.md` §B; SEO-03 |
| No cross-site footer links between the owner's sites | `01_NEVER_DO.md` #21 |
| Measure in Search Console, log every change | `04_LAUNCH_GATE.md` Part 3; `CHANGELOG.md` |

Sources:

- https://www.gsqi.com/marketing-blog/twas-the-core-before-core-google-november-2026-core-update-analysis-case-studies/
- https://rankmath.com/google-update/november-2026-core-update/
- https://developers.google.com/search/docs/essentials/spam-policies
- https://developers.google.com/search/docs/fundamentals/creating-helpful-content
