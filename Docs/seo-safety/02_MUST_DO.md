# 02 — MUST DO (what every indexable page and every feature needs)

> **Seedhi baat:** sirf wahi page Google me jaaye jo apne aap me ek student ki poori madad kare. Saath me saaf likha ho ki site kaun chalata hai, content kaise banta hai, aur facts kahan se aaye.

## A. A page may be indexable only if ALL of these are true

| # | Gate | How it is checked |
|---|---|---|
| A1 | **Clear purpose**: it fully answers one real student need (practise a subject, read a year's PYQs, take a mock, use a tool, read a verified fact page) | Page-type review (owner + `04_LAUNCH_GATE.md`) |
| A2 | **Unique main content**: ≥ 60% of the `<main>` text is unique to the page, not template text shared with sibling pages | `npm run seo:guard` (boilerplate share ≤ 0.40) |
| A3 | **Not a near-duplicate** of any other indexable page: shingle Jaccard < 0.50 | `npm run seo:guard` |
| A4 | **Enough substance**: ≥ 250 words of unique main content, **or** a working interactive tool with ≥ 150 words of genuinely useful guidance | `npm run seo:guard` |
| A5 | **Facts verified**: every date, limit, fee, mark, salary or spec comes from an official source, cited on the page with a checked-on date | Existing gates in `src/site/seo/indexing.ts` |
| A6 | **Human-reviewed**: any AI-written prose on the page (notes, intro, FAQ, passages, Hindi text) is listed as approved in `Docs/seo-safety/REVIEW_LOG.md` | `npm run seo:guard` reads the log |
| A7 | **Honest claims**: title, description and body promise only what the page delivers | `npm run seo:guard` claims lint + review |
| A8 | **Allowed in the current launch phase** (`src/site/seo/launchPhase.ts`) | `decide()` includes the phase check |

If any gate fails, the page is `noindex, follow`, left out of the sitemap, and not linked from nav/hubs. That is already the policy; keep it.

## B. Who / How / Why — trust signals (Google's E-E-A-T, S2)

1. **About page:**
   - who runs KKC Gyan: a real person or organisation name, role, short background, why the site exists;
   - a link to the contact page.
   - No made-up team.
2. **Contact page:** a real, working email (not "to be confirmed").
3. **New page `/editorial-policy/`**, linked in the footer and from About. It covers:
   - where questions come from: PYQs from official papers vs practice questions written for the site;
   - how answers and explanations are checked;
   - **how AI is used** (drafting notes, translations and passages) and that a human reviews them before publishing;
   - how facts are verified (official notices, checked-on dates);
   - how to report an error, and how corrections are made.
4. **Reviewer line** on info pages (syllabus, eligibility, cut-off, salary, notes): "Reviewed by <name> on <date>". It renders only when a real reviewer exists in `REVIEW_LOG.md`.
5. **Sources on fact pages:** official PDF link + checked-on date (already in the configs; keep showing it).
6. **"Not affiliated with SSC/JPSC" disclaimer** on every page (already in the footer).

## C. Page experience

1. Core Web Vitals, measured on the live site (lab + field):
   - LCP < 2.5 s
   - INP < 200 ms
   - CLS < 0.1
2. Mobile-first: no horizontal scroll; tap targets ≥ 44 px; text readable without zoom.
3. Dialogs:
   - exam chooser ≤ 30% of the mobile viewport, dismissible, shown only after a real delay or on the 2nd page view;
   - **never** on the first page view from a search engine (`document.referrer` from google/bing/etc.);
   - never during the exam.
4. No ads now. If ads come later, they must never push the main content below the fold.

## D. Technical signals

1. **One URL per page:** self-canonical, trailing slash, one host (choose apex or www and 301 the other).
2. **Server 301s** for every old URL in `public/_redirects`, with query strings checked on a preview deploy. JS stub pages stay only as a fallback where a server redirect can't work. Stubs must not combine `noindex` + `canonical` + JS redirect.
3. **Sitemap:**
   - only indexable canonical URLs;
   - `<lastmod>` = the page's real last content change;
   - when unknown, **omit** `<lastmod>` (never the build date).
4. **`last-updated` meta / visible date:** set by hand, or computed from the content's git history. Never `new Date()` at build.
5. **hreflang:** reciprocal pairs **only when both versions are indexable**.
6. **Structured data:**
   - only Organization, WebSite, BreadcrumbList, ItemList, Person (real author);
   - must match the visible content;
   - validated in a test.
7. **Robots:** `Disallow: /app/` only. Never block CSS/JS. Never block pages that carry a noindex (Google must see the noindex).
8. **Internal links:** link only to indexable pages from nav, hubs and footer. Use descriptive anchors (not "click here", not keyword-stuffed).
9. **Outbound links:** to official sources only. User-generated or embed links get `rel="nofollow"` / `ugc`.
10. **Widget/embed:** `/embed/*` pages noindex; credit link `rel="nofollow"`, anchor = brand name.

## E. Growth rules (after launch)

1. **Phased indexing** (see `04_LAUNCH_GATE.md`): start with the strongest page types. Add the next type only when Search Console shows healthy indexing for the current set.
2. **One new page type at a time.** Every new type passes `seo:guard` and an owner review **before** it becomes indexable.
3. **No mass changes:** no bulk rewrites of titles or descriptions across hundreds of pages in one deploy unless they fix a real problem. Log every SEO-relevant change in `Docs/seo-safety/CHANGELOG.md` with the date, so an impressions drop can be traced to a change.
4. **Search Console is the source of truth.** Check it weekly for the first 8 weeks, then monthly.
5. **Never lower a gate threshold** in `indexing.ts` or `seo:guard` to make more pages indexable. Improve the pages instead.

## F. For every AI agent working on this repo

Before any task, read `01_NEVER_DO.md` and this file. After any task, run the full verification:

```
npm run check && npm test && npm run build && npm run seo:check && npm run links:check && npm run parity:check && npm run seo:guard
```

If you must break a rule to finish a task, stop and ask the owner. Never work around a check.

---

Sources: see `01_NEVER_DO.md` (S1–S8).
