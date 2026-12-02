# 04 — Launch gate, phased indexing, monitoring

> **Rule:** kkcgyan.in is **not launched** (not deployed publicly, not submitted to Search Console) until every box in Part 1 is ✅. Ticks need evidence (command output, screenshot, file link).

## Part 1 — Go / no-go checklist

### Automated (Codex runs them; all must pass)

- [ ] `npm run check`: 0 errors, 0 warnings
- [ ] `npm test`: all pass
- [ ] `npm run build`: succeeds
- [ ] `npm run seo:check`: 0 errors, 0 warnings
- [ ] `npm run links:check`: 0 broken, 0 legacy
- [ ] `npm run parity:check`: identical HTML, nothing hidden without JS
- [ ] `npm run seo:guard` (SEO-05): 0 errors, covering:
  - no indexable page with boilerplate share > 0.40;
  - no near-duplicate pair ≥ 0.50;
  - no indexable page < 250 unique words; interactive pages (mock, practice, quiz, tool) ≥ 150; trust/legal/directory pages ≥ 120 (rule A4);
  - no repeated or templated question shown as PYQ, no unfinished-page wording ("coming soon", "being prepared");
  - no forbidden claims;
  - no forbidden schema;
  - no `lastmod` equal to the build date unless content changed;
  - embed links nofollow;
  - chooser ≤ 30vh;
  - no unreviewed AI text on indexable pages;
  - only phase-1 page types indexable.
- [ ] Sitemap URL count is within the expected phase-1 range (50–140; 58 on 2026-12-02 after the PYQ pages were withdrawn), and the list was reviewed by the owner.
- [ ] `tests/questionBankIntegrity.test.ts` passes: no repeated questions on site pages, no answer letter above 40%, no templated item labelled PYQ.

### Human (👤 owner, or Claude review with the owner)

- [ ] About page shows a **real** owner/organisation name, role and short background. No invented people.
- [ ] Contact email is real and works (send a test email).
- [ ] `/editorial-policy/` is accurate (sources, AI use, review process, corrections).
- [ ] `REVIEW_LOG.md`: every AI-written text on a phase-1 indexable page is reviewed. Covers:
  - topic notes;
  - page intros;
  - FAQs;
  - typing passages (if indexable);
  - Hindi text (if indexable).
- [ ] Spot-check 20 random indexable pages on a phone: does each one really help a student, with no popup in the way?
- [ ] Spot-check 30 random questions with explanations: answers correct, no "PYQ" label on practice questions.
- [x] **PYQ source**: resolved 2026-12-02. No source could be verified, so every PYQ label was removed (`VERIFIED_PYQ_SETS` is empty) and the previous-year pages were withdrawn. To bring PYQs back: transcribe them from the official paper, list the set with its source, and get the `pyqLabels` row reviewed. `seo:guard` fails on any page that shows a PYQ badge until that row is `approved`.
- [ ] No claim on the site the owner can't defend ("verified", "official", "every question bilingual", "guaranteed"…).
- [ ] No links from kkctools.com to kkcgyan.in in footers/templates, or the reverse. At most one contextual mention on an About page.

### Deploy-time (after the first preview deploy, before Search Console)

- [ ] Every legacy URL returns a **server 301** to its new URL with the query string kept (tested with `curl -I` on the preview URL). [Cloudflare Pages `_redirects` docs](https://developers.cloudflare.com/pages/configuration/redirects/) list query-parameter matching as unsupported and do not explicitly guarantee incoming query retention, so verify `curl -I "<preview>/practice?topicId=x"` on the first preview deploy and confirm the destination retains the query.
- [ ] One canonical host (apex or www); the other 301s to it.
- [ ] `robots.txt` and `sitemap-index.xml` are reachable and correct on the live host.
- [ ] Lighthouse mobile on 6 key pages: CLS < 0.1, Performance ≥ 90, SEO = 100. PageSpeed Insights shows no intrusive-interstitial issue.
- [ ] **Daily rebuild is live**: `.github/workflows/daily-rebuild.yml` plus the `CF_PAGES_DEPLOY_HOOK` secret, and `PUBLIC_DAILY_REBUILD=true` set only after it worked. Without the flag the pages already avoid the "every day" claim. (Cloudflare Pages deploy hook called by a scheduled job at about 00:05 IST) and has worked on 2 days in a row. Daily quiz pages and the embed say "new quiz every day at 12:00 AM IST" and carry the date in the title. Without the rebuild they would show a stale date. If no rebuild is set up, remove those claims and the date before launch.

## Part 2 — Phased indexing (controlled by `src/site/seo/launchPhase.ts`)

| Phase | When | Indexable page types | Go to next phase only if (Search Console) |
|---|---|---|---|
| **1** | Launch | home, `/exams/`, exam hubs, trust + editorial pages, mock landing + exam sectional + sample papers, practice hub + subject pages, PYQ hub + year + year-subject + its later pages (guard-passing), daily quiz, tool hubs/verified presets, guard-passing `/questions/<topic>/`, Jharkhand GK gate-passing pages | after ≥ 4 weeks: ≥ 70% of submitted URLs "Indexed"; impressions trending up; no manual action; no "Crawled – currently not indexed" spike |
| **2** | ≥ 4 weeks after launch | + verified fact pages (as official sources arrive), + Hindi pages that passed native review, + `/questions/<subject-hub>/` once they have real content, + `/ssc/` family hub and `/mobile-app/` once each has real content and an indexable inbound link | same criteria, another ≥ 4 weeks |
| **3** | ≥ 8 weeks after launch | + rebuilt `/q/` pages in batches of **50** (SEO-02 rules), one batch per 2–3 weeks | each batch: ≥ 60% indexed within 3 weeks; otherwise stop and noindex the batch's weakest pages |
| Later | — | new exams (S20), one at a time, each through the guard | — |

## Part 3 — Monitoring after launch

### Weekly (weeks 1–8), then monthly. Record in `Docs/execution-plan/PROGRESS.md` → Indexing snapshot.

1. GSC → **Security & Manual actions**: must say "No issues detected".
2. GSC → **Pages**: indexed vs not-indexed reasons, especially "Crawled – currently not indexed" and "Duplicate, Google chose different canonical".
3. GSC → **Performance**: impressions and clicks (28 days), top queries and pages.
4. GSC → **Core Web Vitals** and **HTTPS**: no "poor" URLs.
5. `Docs/seo-safety/CHANGELOG.md`: what changed this week.

### Triggers and what to do

| Signal | Action |
|---|---|
| Manual action appears | Stop all deploys. Read the reason, fix exactly that, file a reconsideration request with evidence |
| Impressions fall > 40% week-over-week for 2 weeks (not seasonal) | Freeze changes. Compare with the CHANGELOG dates; revert the most recent SEO-relevant change; check Google's Search Status Dashboard for a core/spam update. If an update: review the pages that dropped against `01_NEVER_DO.md`, improve or noindex the weakest page types (don't panic-delete) |
| > 30% of a page type is "Crawled – currently not indexed" after 4 weeks | Don't add new pages of that type. Improve them (unique content) or noindex them |
| "Duplicate, Google chose different canonical" on many pages | Merge or noindex the duplicates, fix internal links to point to the chosen page |
| A core update rolls out | No big changes during the rollout (~2 weeks). Measure after it completes |

**Never** respond to a drop by moving to a new domain or subdomain (Google: policy circumvention; prior quality signals follow).
