# S14 — Phase 1 launch: full QA, deploy, Search Console, analytics, baseline

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 1 · Depends on: S01–S13 · Size: M · Several 👤 owner steps**

## Why

Phase 1 is complete when Google can crawl the new site at the real domain and we can measure results. This stage:

- catches everything broken before launch (links, SEO tags, performance, accessibility, facts);
- deploys;
- connects Google Search Console + Bing;
- records a baseline.

## 👤 Owner inputs needed

- Cloudflare + DNS access, GitHub (if Git integration).
- Search Console verification.
- The analytics decision (`OWNER_INPUTS.md` §A).

Follow `Docs/06_DEPLOYMENT_CLOUDFLARE.md` for the deployment basics.

## Read before coding

- `Docs/06_DEPLOYMENT_CLOUDFLARE.md`, `public/_headers`, `public/_redirects`, `public/robots.txt`, `astro.config.mjs`
- `Docs/execution-plan/PROGRESS.md` (Facts to verify: everything open there must be visible in the launch report)

## Tasks

### 1. Link checker: `scripts/check-links.mjs` + `npm run links:check`

- Crawl `dist/` HTML.
- For every `<a href>` that is internal: the target path exists in `dist/` (strip the query/hash; `/app/*` paths must exist as pages).
- Also check `<link rel=canonical>`, `alternate` and sitemap URLs.
- Report broken links with the source page. Exit 1 on errors.

### 2. Full QA pass (fix everything found)

| Area | How | Pass mark |
|---|---|---|
| SEO lint | `npm run seo:check` | 0 errors |
| Links | `npm run links:check` | 0 broken |
| Sitemap | open `dist/sitemap-0.xml` | only indexable pages; count matches the expected number per page type; no `/app/`, no archives, no stubs |
| Robots | `dist/robots.txt` | only `Disallow: /app/` + sitemap line with the real domain |
| Redirects | test every legacy URL (S02 list + `/exam/<slug>/`) in preview | lands on the right page with the query kept |
| Performance | Lighthouse (mobile) on: home, `/ssc-cgl/`, `/ssc-cgl/syllabus/`, a PYQ year-subject page, `/ssc-cgl/daily-quiz/`, `/tools/typing-test/ssc-cgl/` | Performance ≥ 90, SEO = 100, Accessibility ≥ 95, Best Practices ≥ 95 |
| Core Web Vitals (lab) | Lighthouse | LCP < 2.5 s, CLS < 0.1, TBT < 200 ms |
| Visual | every page type at 1440/390, light/dark | no overflow, no broken layout |
| No-JS | disable JavaScript; open each content page type | H1, text, tables, questions visible |
| Structured data | paste 3 URLs into Google's Rich Results Test / Schema validator (owner or browser tool) | no errors (Breadcrumb, Organization) |
| App journeys | repeat the S02 smoke test on the production build | all pass |
| Facts | every indexable page uses only verified facts | the Facts-to-verify list matches noindex pages |

### 3. Trust and policy refresh

- If analytics is enabled, update `/privacy-policy/`: Cloudflare Web Analytics is cookieless, collects no personal data, aggregate page views only.
- Check `/about/` and `/contact/` show real details (no placeholders).

### 4. Analytics (only if the owner said yes)

- Cloudflare Web Analytics: the owner creates the site in the Cloudflare dashboard and gives the token.
- Set `BRAND.analyticsToken`. `SiteLayout` injects the beacon script only when the token is set, `defer`, on all pages except `/app/mock/test/` (keep the exam screen clean).
- No other trackers.

### 5. 👤 Deploy + domain

1. Give the owner the exact steps from `Docs/06_DEPLOYMENT_CLOUDFLARE.md`:
   - GitHub repo + Cloudflare Pages Git integration (preferred), or direct upload;
   - build command `npm run build`, output `dist`, Node 22 via `.nvmrc`.
2. Custom domain in Cloudflare Pages, HTTPS on.
3. Redirect `www` → apex (or the reverse; one canonical host), as a Cloudflare redirect rule.
4. After the deploy, verify on the live domain:
   - `/_redirects` rules work (`/exam/ssc-cgl/` → `/ssc-cgl/`);
   - `_headers` are applied;
   - `sitemap-index.xml` and `robots.txt` are reachable;
   - no mixed content.

### 6. 👤 Search Console + Bing

1. Owner adds a **Domain property** in Google Search Console (DNS TXT record in Cloudflare).
   - Alternatively a URL-prefix property with the `google-site-verification` meta (`BRAND.googleSiteVerification`).
2. Submit `https://<domain>/sitemap-index.xml`.
3. URL-inspect and "Request indexing" for the 15 most important URLs:
   - home, both hubs, both syllabus pages;
   - `/ssc-cgl/mock-test/`, `/ssc-cgl/daily-quiz/`;
   - typing test, photo resizer;
   - PYQ hubs, practice hubs, `/mock-test/`, `/daily-quiz/`.
4. Bing Webmaster Tools: import from Search Console, submit the sitemap.
5. Optional: generate an IndexNow key file and a small `scripts/indexnow.mjs` that pings changed URLs after a deploy. Document it; don't run it automatically without the owner.

### 7. Baseline + tracking set-up

- PROGRESS.md "Indexing snapshot": first row (date, submitted URLs, indexed = 0 or as shown).
- Export the **P1 keyword list** for rank tracking:
  - `Docs/execution-plan/tracking/p1-keywords.csv`: `keyword, volume, kd, url` from `filtered-keywords/*/00_*ALL-kept.csv` where `priority == P1` **and** the target URL exists on the site now;
  - give the owner the steps to load it into Semrush Position Tracking (India, mobile).
- Add a monthly "SEO review" checklist to `Docs/execution-plan/tracking/MONTHLY_REVIEW.md`:
  - GSC coverage errors, top queries, pages with impressions but low CTR (rewrite titles), pages "crawled — not indexed" (improve or noindex), new keyword ideas from GSC queries;
  - facts refresh (any exam notification since last month?).

## Do NOT

- Do not request indexing for noindex pages.
- No analytics without the owner's yes.

## Acceptance criteria (tick here)

- [ ] `links:check` script added; links, seo:check, check, test and build all green.
- [ ] Lighthouse targets met on the 6 pages (scores in the report) or the gaps explained with a fix plan.
- [ ] No-JS check passed for every content page type.
- [ ] Deployed on the real domain with HTTPS; one canonical host; redirects + headers verified live.
- [ ] Search Console + Bing verified; sitemap submitted; 15 URLs requested.
- [ ] Analytics per the owner's decision; privacy policy updated accordingly.
- [ ] Baseline row + `tracking/p1-keywords.csv` + `tracking/MONTHLY_REVIEW.md` created.

## Report back

Rules §15 format + Lighthouse table + live URLs list + open Facts-to-verify count.
