# S03 — SEO foundation: head tags, JSON-LD, sitemap from real HTML, SEO lint, trust pages

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 0 · Depends on: S02 · Size: M**

## Why

Every later stage adds pages. This stage builds the machinery that makes each new page correct by default:

- one head component (title, description, canonical, robots, hreflang, OG);
- structured data;
- a sitemap generated from the **real built HTML**, so noindex pages are left out automatically;
- an **SEO lint** that fails when a page is broken;
- the trust pages Google and users expect (About, Contact, Privacy, Terms, Disclaimer).

It also fixes `/exams`, whose list is `client:only` today and therefore empty for crawlers.

## 👤 Owner inputs needed

- Contact email and organisation/owner name (`OWNER_INPUTS.md` §A). If `TBD`, use a clear placeholder and add a row to PROGRESS → Facts to verify.

## Read before coding

- `src/layouts/SiteLayout.astro`, `src/layouts/ExamLayout.astro`, `src/site/components/Breadcrumb.tsx`
- `astro.config.mjs` (sitemap integration), `src/pages/exams.astro`, `src/site/components/AllExamsView.tsx`, `src/site/lib/siteData.ts`
- `src/site/lib/brand.ts` (S01), `src/site/lib/routes.ts` (S02)

## Tasks

### 1. SEO props in `SiteLayout.astro`

Extend the props (keep current defaults working):

```ts
interface Props {
  title?: string;                 // final <title>; use titleWithBrand() at call sites
  description?: string;
  canonical?: string;             // default: BRAND.siteUrl + Astro.url.pathname (always trailing slash)
  noindex?: boolean;
  lang?: 'en' | 'hi';             // sets <html lang>, default 'en'
  alternates?: { hreflang: 'en' | 'hi' | 'x-default'; href: string }[];
  ogImage?: string;               // default /og-image.png
  ogType?: 'website' | 'article';
  breadcrumbs?: { label: string; href?: string }[];  // renders visible breadcrumb + BreadcrumbList JSON-LD
  jsonLd?: Record<string, unknown>[];                 // extra structured data blocks
  lastUpdated?: string;           // ISO date; renders <meta name="last-updated"> (read by the sitemap)
  preloadHierarchy?: boolean; activePage?: string; hideChrome?: boolean;  // existing
}
```

- Canonical always absolute and trailing-slashed. Pages with `noindex` still get a canonical.
- Output `<meta name="robots" content="noindex, follow">` for noindex. Today it is `noindex, nofollow`; we want link equity to flow through noindex pages.
- `google-site-verification` meta only when `BRAND.googleSiteVerification` is set.
- Site-wide JSON-LD on every page:
  - `Organization` (name, url, logo);
  - `WebSite` (name, url, inLanguage).
- Pages that pass `breadcrumbs` get one `BreadcrumbList` JSON-LD whose items match the visible breadcrumb exactly.
- Create `src/site/components/LastUpdated.astro`: "Last updated: 1 Dec 2026", Indian date format, `<time datetime>`.

### 2. Breadcrumb component

Use a static Astro breadcrumb (`src/site/components/Breadcrumbs.astro`) for content pages. Keep the React one only where an island needs it. It must be visible at 390 px (truncate the middle items) and accessible (`nav aria-label="Breadcrumb"`, `aria-current="page"`).

### 3. Indexing policy module (basic version; S04 adds exam gates)

Create `src/site/seo/indexing.ts`:

```ts
export const THRESHOLDS = {
  subjectMinQuestions: 30,
  topicMinQuestions: 30,
  topicMinExplained: 10,
  explanationMinChars: 60,
  pyqYearSubjectMin: 20,
  hindiMinQuestions: 20,
  minMainWords: 250,          // visible words in <main> for an indexable content page
};
export interface IndexDecision { index: boolean; reasons: string[] }
export const decide = (checks: [boolean, string][]): IndexDecision => …  // index only if all true; reasons = failed labels
```

Every content page computes an `IndexDecision` and passes `noindex={!decision.index}` to the layout. In development, also render `<!-- index: no — reasons -->` so reviewers can see why a page is noindex.

### 4. Sitemap generated from the built HTML

Replace `@astrojs/sitemap` with a small local integration, `integrations/html-sitemap.mjs`, using the `astro:build:done` hook:

- Walk `dist/**/index.html`.
- Include a page only if:
  - it has no `noindex` robots meta;
  - its canonical equals its own URL;
  - its path does not start with `/app/`.
- `<lastmod>` = the page's `last-updated` meta, else the build date.
- Write `dist/sitemap-0.xml` and `dist/sitemap-index.xml`. Split at 40,000 URLs.
- Keep the robots `Sitemap:` line pointing to `sitemap-index.xml`.

Remove the old sitemap filter and the `@astrojs/sitemap` dependency. Explain this in the Decisions log.

### 5. SEO lint: `scripts/seo-check.mjs` + `npm run seo:check`

Runs on `dist/` after a build. For every **indexable** page:

| Check | Fail if |
|---|---|
| `<title>` | missing, > 70 chars, or duplicated on another page |
| meta description | missing, < 70 or > 170 chars, or duplicated |
| H1 | count ≠ 1 |
| canonical | missing, not absolute, or not trailing-slashed |
| `<main>` visible text | < `minMainWords` words (catches client-only pages) |
| internal links | point to a URL that does not exist in `dist/` (ignore `/app/` links with query strings; check the path only) |
| JSON-LD | invalid JSON |
| `<html lang>` | missing |

Print a table, exit with code 1 on errors, and list warnings (title > 60, description < 120) without failing. Add the script to `package.json`. From now on, run it every stage.

### 6. Trust pages (static, indexable, short and honest)

| URL | Content |
|---|---|
| `/about/` | Who runs the site (owner/organisation), mission (free practice for every aspirant), how questions are sourced (PYQs + practice questions, explanations), how we keep facts updated (official notices, last-updated dates), contact link |
| `/contact/` | Email (`BRAND.contactEmail`), what to write about (wrong answer reports, suggestions), expected response time |
| `/privacy-policy/` | Progress is stored on the user's device (IndexedDB/localStorage); no account; tools process files on the device; analytics only if enabled (S14 updates this); no selling of data |
| `/terms/` | Free educational use, no guarantee of results, content accuracy disclaimer |
| `/disclaimer/` | Not affiliated with SSC/JPSC/any government body; always verify with the official notice |

- Link all five in the footer (new "About" column or the existing one).
- Move the old `/settings#about` footer link to `/about/`.
- Add a "Report an error" link on question explanations in a later stage (S05 component).

### 7. Server-render `/exams/`

- Rebuild `src/pages/exams.astro` so the exam cards are **static HTML** generated at build time from `siteData.ts`: name, short description, question count, link to the hub via `routes.examHub`.
- Keep `AllExamsView` only for the interactive bits (e.g. highlighting the active exam), hydrated with `client:visible`, or drop it if nothing interactive remains.
- Add breadcrumbs and an intro paragraph so the page passes `minMainWords`.

### 8. Apply to existing public pages

Pass correct `title`, `description`, `breadcrumbs` and `lastUpdated` for:

- `/`, `/exams/`, `/exam/<slug>/`;
- the five trust pages;
- `/404` (noindex).

Fix anything `seo:check` reports.

## Do NOT

- No FAQPage / HowTo / practice-problem schema.
- Do not index `/app/*`. Do not change page designs beyond adding breadcrumbs, intro text and last-updated lines.

## Acceptance criteria (tick here)

- [x] `SiteLayout` supports canonical, robots, lang, alternates, OG, breadcrumbs, JSON-LD and lastUpdated. Organization + WebSite JSON-LD on every page. — ✅ 2026-12-01 (`src/layouts/SiteLayout.astro`, `Breadcrumbs.astro`, `LastUpdated.astro`)
- [x] `src/site/seo/indexing.ts` exists with `THRESHOLDS` + `decide()`. Noindex now means `noindex, follow`. — ✅ 2026-12-01
- [x] Local HTML sitemap integration replaces `@astrojs/sitemap`. Sitemap lists only indexable pages (paste the URL list in the report). — ✅ 2026-12-01 (`integrations/html-sitemap.mjs`, 9 URLs in `dist/sitemap-0.xml`)
- [x] `npm run seo:check` exists and passes with 0 errors. — ✅ 2026-12-01 (`Checked 9 indexable page(s): 0 error(s), 1 warning(s)`)
- [x] `/about/`, `/contact/`, `/privacy-policy/`, `/terms/`, `/disclaimer/` live and linked in the footer. — ✅ 2026-12-01
- [x] `/exams/` shows exam cards in view-source (no JS needed). — ✅ 2026-12-01 (`src/pages/exams.astro` server-rendered)
- [x] check / test / build pass. Screenshots of `/exams/` and `/about/` (desktop + mobile). — ✅ 2026-12-01 (`npm run check` 0 errors/0 warnings, `npm test` 22/22, `npm run build` 41 pages)

## Report back

Rules §15 format. Include the `seo:check` output and the generated sitemap URL list.
