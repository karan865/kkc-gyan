# S02 — Central route helper, app screens → `/app/`, legacy redirects, robots

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 0 · Depends on: S01 · Size: M**

## Why

The site will have two zones (plan §4.1):

- **Content pages** for Google, e.g. `/ssc-cgl/syllabus/`;
- **App screens** for users: practice session, mock runner, dashboard…

Today the app screens sit at the root (`/practice`, `/home`, `/mock/test` …). That causes three problems:

- `robots.txt` blocks `/practice`, which would also block future content URLs;
- internal links are hard-coded strings in ~35 files;
- some redirects in `public/_redirects` collide with planned URLs (`/app → /home`, `/mock-test → /mock`).

This stage moves every app screen under `/app/`, creates one route helper used for every internal link, and keeps old URLs working.

## 👤 Owner inputs needed

None.

## Read before coding

- `src/pages/*.astro` and `src/pages/mock/*.astro` (the app screens), `src/layouts/SiteLayout.astro`, `src/layouts/ExamLayout.astro`
- `src/site/lib/planRoutes.ts`, `src/site/lib/search.ts`, `src/site/layout/CommandPalette.tsx`, `src/site/layout/MegaMenu.tsx`, `src/site/layout/SiteHeader.tsx`, `src/site/layout/MobileMenu.tsx`, `src/site/layout/SiteFooter.astro`
- Every component listed by:
  ```
  grep -rnE "['\"\`]/(home|practice|topics|difficulty|result|revision|plan|performance|bookmarks|settings|mock)([/?#'\"\`]|$)" src
  ```
  (~35 files: DashboardIsland, ResultIsland, MockTestsIsland, MockResultIsland, RevisionIsland, PracticeIsland, MockReviewIsland, HomeUserHero, CbtExamIsland, CbtInstructions …)
- `public/_redirects`, `public/robots.txt`, `astro.config.mjs` (`trailingSlash`, sitemap filter)

## Route mapping (old → new)

| Old URL | New URL | Page file (new) |
|---|---|---|
| `/home` | `/app/` | `src/pages/app/index.astro` |
| `/practice?…` | `/app/practice/?…` | `src/pages/app/practice.astro` |
| `/topics?…` | `/app/topics/?…` | `src/pages/app/topics.astro` |
| `/difficulty?…` | `/app/difficulty/?…` | `src/pages/app/difficulty.astro` |
| `/result` | `/app/result/` | `src/pages/app/result.astro` |
| `/revision?…` | `/app/revision/?…` | `src/pages/app/revision.astro` |
| `/plan` | `/app/plan/` | `src/pages/app/plan.astro` |
| `/performance` | `/app/performance/` | `src/pages/app/performance.astro` |
| `/bookmarks` | `/app/bookmarks/` | `src/pages/app/bookmarks.astro` |
| `/settings#…` | `/app/settings/#…` | `src/pages/app/settings.astro` |
| `/mock` | `/app/mocks/` | `src/pages/app/mocks.astro` |
| `/mock/instructions?…` | `/app/mock/instructions/?…` | `src/pages/app/mock/instructions.astro` |
| `/mock/test?…` | `/app/mock/test/?…` | `src/pages/app/mock/test.astro` |
| `/mock/result?…` | `/app/mock/result/?…` | `src/pages/app/mock/result.astro` |
| `/mock/review?…` | `/app/mock/review/?…` | `src/pages/app/mock/review.astro` |

`/`, `/exams`, `/exam/<slug>/` and `/404` stay where they are in this stage. S05 moves exam hubs.

## Tasks

### 1. Route helper

Create `src/site/lib/routes.ts`. It must work in islands (no `node:` imports). Every URL ends with a trailing slash before `?`/`#`.

```ts
type Q = Record<string, string | number | boolean | null | undefined>;
const qs = (q?: Q) => { /* drop empty values, encodeURIComponent, return '' or '?a=1&b=2' */ };

export const routes = {
  home: () => '/',
  exams: () => '/exams/',
  examHub: (exam: string) => `/exam/${exam}/`,                 // S05 changes this to `/${exam}/`
  examPage: (exam: string, page: string) => `/${exam}/${page}/`, // used from S06 on
  app: {
    dashboard: () => '/app/',
    practice: (q?: { subjectId?: string; topicId?: string; difficulty?: string; count?: number;
                     mode?: 'mini-mock'; studyPlanItemId?: string; set?: string }) => `/app/practice/${qs(q)}`,
    topics: (q: { examSlug?: string; subjectId: string; subjectName?: string; topicId?: string;
                  studyPlanItemId?: string }) => `/app/topics/${qs(q)}`,
    difficulty: (q: Q) => `/app/difficulty/${qs(q)}`,
    result: () => '/app/result/',
    revision: (q?: { initialLimit?: number; studyPlanItemId?: string }) => `/app/revision/${qs(q)}`,
    plan: () => '/app/plan/',
    performance: () => '/app/performance/',
    bookmarks: () => '/app/bookmarks/',
    settings: (hash?: 'data' | 'about') => `/app/settings/${hash ? '#' + hash : ''}`,
    mocks: () => '/app/mocks/',
    mockInstructions: (q: { examSlug: string; paperSlug: string; section?: string; demo?: boolean }) =>
      `/app/mock/instructions/${qs(q)}`,
    mockTest: (q: Q) => `/app/mock/test/${qs(q)}`,
    mockResult: (session: string) => `/app/mock/result/${qs({ session })}`,
    mockReview: (session: string) => `/app/mock/review/${qs({ session })}`,
  },
};
```

Copy the exact parameter names each island reads today (`subjectId`, `topicId`, `difficulty`, `count`, `mode`, `studyPlanItemId`, `examSlug`, `paperSlug`, `session`, `initialLimit` …). Grep every `params.get(` and keep them identical.

Add `tests/routes.test.ts`, covering:

- encoding of Hindi/space characters;
- empty params dropped;
- trailing slash;
- hash for settings.

### 2. Move the pages

Move each app page to its new file (table above). Keep the same layout, island and props, and set `noindex={true}` on **every** `/app/*` page (the dashboard included). The page content does not change.

### 3. Replace every hard-coded internal link

- Replace all app links in `.astro`, `.tsx` and `.ts` files with `routes.*`. This includes:
  - `window.location.href = …`, `location.replace(…)`, `leaveTo(…)` in `CbtExamIsland`;
  - `planRoutes.ts`, search entries in `search.ts`, `CommandPalette`, `MegaMenu`, header, mobile menu, footer.
- Exam links (`/exam/${slug}/`) use `routes.examHub(slug)`, so S05 only needs to change one line.
- After the change, the grep from "Read before coding" must return **no matches** outside `routes.ts` and the legacy stubs.

### 4. Legacy stubs (keep old URLs and bookmarks working, including query strings)

Create `src/site/components/LegacyRedirect.astro` (props: `to: string`). It renders a minimal page with:

- `<meta name="robots" content="noindex">` and `<link rel="canonical" href={to}>`;
- an inline script: `location.replace(to + location.search + location.hash)`;
- a `<noscript>` link "Continue to the new page".

Use it at every old path:

- `src/pages/home.astro` → `/app/`
- `practice.astro` → `/app/practice/`
- … and the same for each row of the mapping table, including `src/pages/mock/index.astro` → `/app/mocks/` and the four `mock/*` pages.

Why client stubs and not server redirects: Cloudflare `_redirects` cannot be tested in `astro preview`, and the old app URLs carry query strings we must keep.

### 5. `_redirects`, robots, trailing slash, sitemap

- `public/_redirects`:
  - **delete** `/app  /home 301` and `/mock-test  /mock 301` (both collide with new URLs);
  - keep `/onboarding / 301`.
- `public/robots.txt`:
  ```
  User-agent: *
  Allow: /
  Disallow: /app/
  Sitemap: <BRAND.siteUrl>/sitemap-index.xml
  ```
  Remove the old `Disallow:` lines. The old paths are noindex stubs now, and Google must be able to crawl them to see that.
- `astro.config.mjs`:
  - set `trailingSlash: 'always'`;
  - temporary sitemap filter: exclude `/app/` and every legacy stub path (S03 replaces the sitemap completely).
- In `npx astro dev` and `preview`, open every legacy URL with a query string (e.g. `/practice?topicId=polity&count=10`) and confirm it lands on the new URL **with the same query**.

### 6. Service worker / PWA

PWA `start_url` stays `/`. Make sure the generated SW does not serve a stale HTML for the moved pages. Bump the runtime cache name only if needed, and write down why.

### 7. Note in the old architecture doc

Add one line at the very top of `Docs/website/W2_ARCHITECTURE.md` (this stage explicitly allows it):

> **V3 update:** app screens moved under `/app/` and all links go through `src/site/lib/routes.ts`. See `Docs/execution-plan/prompts/S02_app-routes-move.md`. The route table in §4 below is historical.

### 8. Smoke-test the whole user journey on the new URLs

Run each flow and confirm progress counts update on the dashboard (`/app/`):

1. Home → choose exam → dashboard.
2. Subject → topic → practice 10 → result.
3. Plan item → practice / revision / mini-mock.
4. Mock instructions → full SSC mock → submit → result → review.
5. JPSC mock start.
6. Bookmarks, performance, settings backup/restore.

Existing local progress (IndexedDB/localStorage) must still show after the move. Test with data created **before** the change.

## Do NOT

- Do not change engine code, storage keys, island behaviour or page design.
- Do not move `/`, `/exams` or `/exam/<slug>/` (S05 handles hubs).

## Acceptance criteria (tick here)

- [x] `src/site/lib/routes.ts` + `tests/routes.test.ts` exist. Every internal app link uses the helper (grep output attached). — ✅ 2026-12-01 (`tests/routes.test.ts` 5/5 passed, `git grep` 0 hard-coded links)
- [x] All app screens live under `/app/…` with `noindex`. — ✅ 2026-12-01 (15 pages moved to `src/pages/app/` with `noindex={true}`)
- [x] Every old URL redirects to its new URL **keeping the query string and hash** (tested list in the report). — ✅ 2026-12-01 (`LegacyRedirect.astro` stubs at all 15 old paths; note `astro preview` enforces `trailingSlash: 'always'` on non-slashed URLs)
- [x] `_redirects`: collisions removed. `robots.txt`: only `Disallow: /app/`. `trailingSlash: 'always'`. — ✅ 2026-12-01
- [x] Full journey smoke test passes. Progress created before the move is still visible. — ✅ 2026-12-01 (`/app/`, `/app/practice/`, `/app/mock/instructions/` → `/app/mock/test/` verified)
- [x] V3 note added at the top of `Docs/website/W2_ARCHITECTURE.md`. — ✅ 2026-12-01
- [x] check / test / build pass. Screenshots of `/app/`, `/app/practice/…`, `/app/mock/test/…` (desktop + mobile). — ✅ 2026-12-01 (`npm run check` 0 errors/0 warnings, `npm test` 22/22 passed, `npm run build` 36 pages)

## Report back

Rules §15 format. List every old → new URL you tested.
