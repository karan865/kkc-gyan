# SEO-06 — Launch verification, owner sign-off, post-launch monitoring

> For the coding agent + 👤 owner. Read `Docs/seo-safety/04_LAUNCH_GATE.md` first. **Do not deploy or push without the owner's explicit go.**

## Before launch (agent)

1. Run the full chain and paste the results into `Docs/seo-safety/GATE_REPORT.md`:
   ```
   npm run check && npm test && npm run build && npm run seo:check && npm run links:check && npm run parity:check && npm run seo:guard
   ```
2. Fill the automated part of `04_LAUNCH_GATE.md` Part 1 with evidence.
3. Produce `Docs/seo-safety/PHASE1_URLS.md`: the sitemap URL list grouped by page type, with each page's title + description. The owner reads it.
4. List every human item still open: About owner data, contact email, `REVIEW_LOG.md` pending rows, the 20-page phone spot-check, the 30-question answer spot-check.

**STOP** here and send the report.

## 👤 Owner sign-off

- Complete the human items. When every box is ✅, say "launch approved" in chat.

## Deploy-time verification (agent, after the owner's go and the first preview deploy)

1. `curl -I` each legacy URL with a query string on the preview URL → `301` to the new URL with the query kept.
2. Canonical host redirect works; `robots.txt` and `sitemap-index.xml` are correct on the live host.
3. Lighthouse mobile on 6 key pages (CLS < 0.1, Perf ≥ 90, SEO 100). Add PageSpeed Insights links to `GATE_REPORT.md`.
4. Only then does the owner add Search Console (Domain property), submits the sitemap, and requests indexing for ≤ 15 top pages.

## Monitoring setup (agent)

1. Create `Docs/seo-safety/MONITORING.md`:
   - weekly table (weeks 1–8): manual actions, indexed vs submitted, top "not indexed" reasons, impressions/clicks (28 days), CWV, changes deployed;
   - the trigger→action table from `04_LAUNCH_GATE.md` Part 3.
2. Phase switch procedure:
   - to move to phase 2/3: change `LAUNCH_PHASE`, rebuild, run the full chain;
   - check G16's new expected range and review the newly indexable URLs;
   - add a CHANGELOG row; deploy; record the date in MONITORING.
3. Batch procedure for `/q/` pages (phase 3): 50 at a time; record the batch date. After 3 weeks, if < 60% are indexed, noindex that batch's weakest pages and stop adding.

## Acceptance

- [ ] `GATE_REPORT.md` and `PHASE1_URLS.md` produced; open human items listed; agent stopped for owner sign-off.
- [ ] After the owner's go: deploy-time checks recorded; `MONITORING.md` created with the phase and batch procedures.
