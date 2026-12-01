# SEO-04 — Technical signals: redirects, lastmod, embeds, popups, history, hreflang

> For the coding agent. Read `Docs/seo-safety/01_NEVER_DO.md` (#14, #19, #21, #23, #24, #26), `02_MUST_DO.md` §C–D first.

## Tasks

### 1. Server 301s for every legacy URL (audit #13)

- In `public/_redirects`, add a 301 from each old path to its new path:
  - `/home` → `/app/`
  - `/practice` → `/app/practice/`
  - `/topics` → `/app/topics/`
  - `/difficulty` → `/app/difficulty/`
  - `/result` → `/app/result/`
  - `/revision` → `/app/revision/`
  - `/plan` → `/app/plan/`
  - `/performance` → `/app/performance/`
  - `/bookmarks` → `/app/bookmarks/`
  - `/settings` → `/app/settings/`
  - `/mock` → `/app/mocks/`
  - `/mock/instructions` → `/app/mock/instructions/`
  - `/mock/test` → `/app/mock/test/`
  - `/mock/result` → `/app/mock/result/`
  - `/mock/review` → `/app/mock/review/`
  - plus both slash variants of each
  - keep `/exam/:slug` → `/:slug/`
- Check the Cloudflare Pages `_redirects` docs for query-string behaviour. Document it, and add a note to `04_LAUNCH_GATE.md` that this must be verified with `curl -I "<preview>/practice?topicId=x"` on the first preview deploy.
- Legacy stub pages:
  - keep them only as a fallback for local preview;
  - remove the conflicting combination (`noindex` + canonical to another URL + JS redirect). Use `noindex` + a meta-refresh/JS redirect and **no** cross-URL canonical, or the reverse; pick one and justify it;
  - they must never appear in the sitemap.

### 2. Accurate dates (audit #14)

- `integrations/html-sitemap.mjs`: output `<lastmod>` **only** when the page has an explicit `last-updated` meta. Never fall back to the build date.
- Daily quiz pages may use their quiz date (a real daily change).
- Make sure no page computes `lastUpdated` from `new Date()` at build. Grep for `new Date()` in `src/pages` and `src/site/content`.
- Add a guard check (SEO-05): two consecutive builds on different days must produce the same `<lastmod>` for unchanged pages. Implement it as "lastmod must equal the page's declared date".

### 3. Embeds (audit #8)

- `/embed/*` credit links: `rel="nofollow noopener"`, anchor text = "KKC Gyan" (brand only, no keywords). Keep the UTM params.
- `/embed-quiz/` stays noindex (phase 3).
- Document in the embed page that the credit link is nofollow.

### 4. Exam chooser (audit #15)

In `ExamChooserSheet.tsx` + `getChooserDelayMs`:

- mobile max height **30vh**; desktop small corner card;
- do **not** show on the first page view when `document.referrer` is a search engine (google.*, bing.*, duckduckgo.*, yahoo.*, yandex.*); show from the 2nd page view;
- home page delay ≥ 4 s;
- never on `/app/mock/test/`.

Update the tests. Screenshot at 390×844 showing the main content still visible.

### 5. History guard (audit #16)

- Confirm the `pushState` leave-guard exists only in `CbtExamIsland` on `/app/mock/test/`. It must allow leaving after confirmation.
- Add a test or static check: `history.pushState`/`replaceState` may not appear in any component used on indexable pages, except allow-listed router-safe uses.

### 6. hreflang and canonical sanity

Guard checks:

- canonical always self (or an indexable target);
- never a canonical to a noindex or redirecting URL;
- hreflang targets must be indexable and reciprocal.

### 7. Other

- Cache headers unchanged.
- `robots.txt`: `Disallow: /app/` only.

### 8. Log

CHANGELOG row.

## Acceptance

- [ ] `_redirects` has 301s for all legacy paths; stubs have no conflicting signals; the preview-deploy verification step is written into the launch gate.
- [ ] `lastmod` only from declared dates; no `new Date()` page dates.
- [ ] Embed credit links nofollow + brand anchor.
- [ ] Chooser ≤ 30vh, not on the first search-landing view, home delay ≥ 4 s; tests updated; screenshot.
- [ ] History guard confined to the exam screen (check added).
- [ ] All checks green; commit `seo(SEO-04): 301s, honest lastmod, nofollow embeds, gentle chooser`.
