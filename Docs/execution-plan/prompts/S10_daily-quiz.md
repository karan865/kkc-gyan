# S10 — Daily quiz (10 new questions every day) + daily rebuild

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 1 · Depends on: S08 (S09 recommended) · Size: M**

## Why

- "ssc cgl practice quiz" is 27,100/mo at **KD 13**; the whole quiz cluster is ~33k/mo.
- A daily quiz is also the best habit loop: a reason to come back every day, and the content we share on Telegram/WhatsApp (S19).
- The page content really changes every day, so Google sees a fresh page.

## 👤 Owner inputs needed

- Approval + setup for the **daily rebuild** (`OWNER_INPUTS.md` §C). Build the feature first; the deploy-hook part (Task 6) needs the owner.

## Read before coding

- Keyword plans:
  - `SSC/SSC_PAGE_PLAN.md` block `/ssc-cgl/daily-quiz/` + SSC-wide `/daily-quiz/`;
  - CSV rows with `page = daily-quiz`.
- `src/site/lib/bank.ts`, `src/site/lib/sets.ts`, `src/site/content/QuestionPreview*.astro`
- `src/engine/practice.ts` (`evaluateAnswer`), `src/mobile/services/api/practiceApi.ts`
- `Docs/06_DEPLOYMENT_CLOUDFLARE.md` (deploy method), `public/_headers`

## Pages

| URL | Main keyword | Notes |
|---|---|---|
| `/ssc-cgl/daily-quiz/` | ssc cgl practice quiz / ssc cgl daily quiz | today's 10 questions |
| `/jpsc/daily-quiz/` | jpsc daily quiz | today's 10 questions (bilingual where available) |
| `/daily-quiz/` | ssc quiz / daily quiz for govt exams | links to today's quiz of every live exam + 3 sample questions from each |
| `/<exam>/daily-quiz/<YYYY-MM-DD>/` | archive | last 14 days only, **noindex**, linked as "Previous quizzes" |

## Tasks

### 1. Deterministic, stateless daily selection: `src/site/lib/dailyQuiz.ts` (build-time)

- "Today" = the build date in **Asia/Kolkata**.
- For each exam:
  1. Take the pool = explained questions (`isExplained`) of the exam's Tier 1 / Prelims subjects (exclude `CURRENT_AFFAIRS` older than 12 months if dated; exclude JPSC Mains).
  2. Shuffle the pool **once** with a fixed seed (`daily-<exam>-v1`).
  3. Day *n* (days since 2026-01-01) takes items `[n*10 % len … +10)`, wrapping around. Balance subjects: interleave subject buckets before slicing, so each day has a mix.
- This gives no repeats until the pool is exhausted and needs no stored state.
- Expose `getDailyQuiz(exam, date)` → `{ date, questions[10], setId: 'daily-<exam>-<date>' }`. Register the daily sets in `sets.ts` for today + the last 14 days.
- Tests (`tests/dailyQuiz.test.ts`):
  - the same date always gives the same 10;
  - consecutive days don't overlap;
  - every question appears once per cycle;
  - IST date boundary handled (23:59 vs 00:01 IST).

### 2. Quiz page `/<exam>/daily-quiz/`

1. H1 "SSC CGL Daily Quiz — 1 December 2026 (10 Questions with Answers)". Title ≤ 65 chars with the date. `lastUpdated` = today.
2. Short intro + "New quiz every day at 12:00 AM IST".
3. **Static HTML:** 10 questions with options; each answer + explanation inside `<details>` (works without JS and is crawlable).
4. **Island** `DailyQuizIsland.tsx` (`client:visible`) progressively enhances the same markup:
   - click an option → lock it, show correct/incorrect + explanation;
   - record the attempt with `practiceApi.answerQuestion` (→ `evaluateAnswer`), so stats and revision update.
   - **Score card** at the end: "7/10 — better than yesterday".
   - **Daily streak:** localStorage key `dq:streak:<exam>` = `{ lastDate, count }`, plus `dq:done:<exam>:<date>`. If already done today, show the score and answers directly.
   - Buttons:
     - "Practise these 10 again" → `routes.app.practice({ set })`;
     - "Share" (`navigator.share` → fallback copy link). S19 adds image cards.
   - Language toggle EN/HI for JPSC questions with `_hi` fields.
5. "Previous quizzes" list (last 14 days → archive pages).
6. CTA: full mock, sectional tests, practice by topic.
7. Related links.

### 3. Archive pages

- `/<exam>/daily-quiz/<date>/` for the last 14 days: same template, `noindex`, canonical to itself, not in the sitemap.
- Older dates are not generated (keeps the file count small).

### 4. `/daily-quiz/` hub

- Today's quiz cards for every live exam (date, subject mix, "Start") + 3 sample questions each.
- Indexable. Changes daily.

### 5. Links and nav

- Header: add "Daily Quiz" (or put it under Practice), pointing to `/<activeExam>/daily-quiz/`.
- Dashboard: "Today's quiz" card → the quiz page (use routes).
- Hubs, subnav and the practice hub link it. `examPagesFor()` registers it.

### 6. 👤 Daily rebuild (needs the owner)

The quiz changes only when the site is rebuilt. Offer the owner two options and implement the chosen one:

- **A. GitHub Actions + Cloudflare deploy hook** (if the repo is on GitHub with Cloudflare Git integration):
  1. Owner creates a Deploy Hook in Cloudflare Pages → Settings → Builds → Deploy hooks.
  2. Owner adds it as the repo secret `CF_DEPLOY_HOOK`.
  3. Add `.github/workflows/daily-rebuild.yml`: cron `35 18 * * *` (00:05 IST), runs `curl -fsS -X POST "$CF_DEPLOY_HOOK"`.
- **B. Cloudflare Worker cron** (no GitHub): a tiny Worker with a `scheduled` handler that POSTs the deploy hook. Include its code in `ops/daily-rebuild-worker/` and give the owner the `wrangler` steps.

Note: Cloudflare Pages free plan = 500 builds/month; daily = ~30. Document the choice in the Decisions log.

### 7. Cache headers

Make sure `/<exam>/daily-quiz/` HTML is not cached for long. Add to `public/_headers`:

```
/*/daily-quiz/*
  Cache-Control: public, max-age=300, must-revalidate
/daily-quiz/*
  Cache-Control: public, max-age=300, must-revalidate
```

Check Cloudflare's `_headers` docs for how splats (`*`) match path segments. If a mid-path splat like `/*/daily-quiz/*` is not supported, list each exam path explicitly (`/ssc-cgl/daily-quiz/*`, `/jpsc/daily-quiz/*` …) and generate those lines from `liveExams()` at build time.

Also check that the PWA service worker does not serve yesterday's quiz from cache. Use network-first for these paths, or exclude them from precache.

## Do NOT

- No client-side-only quiz content (crawlers must see the questions).
- No new storage keys in the engine. Use the `dq:` keys in plain localStorage from the island.

## Acceptance criteria (tick here)

- [ ] `dailyQuiz.ts` deterministic selection + tests pass.
- [ ] `/ssc-cgl/daily-quiz/`, `/jpsc/daily-quiz/`, `/daily-quiz/` generated. Questions are visible in view-source. The island works (answer, explanation, score, streak, already-done state).
- [ ] Attempts from the quiz show up in performance/revision (screenshot).
- [ ] Archive pages (14 days) are noindex and not in the sitemap.
- [ ] Cache headers + SW behaviour verified (no stale quiz after a rebuild).
- [ ] Daily rebuild option chosen and implemented (or `[!]` waiting for the owner, with exact steps given).
- [ ] check / test / build / seo:check pass. Screenshots (desktop + mobile, before/after answering).

## Report back

Rules §15 format.
