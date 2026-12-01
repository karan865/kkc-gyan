# S23 — Weekly "All-India Free Live Mock" with an anonymous leaderboard (optional)

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 3 · Depends on: S09 · Size: M · Optional: needs owner approval (Cloudflare D1)**

## Why

- A fixed weekly event gives students a reason to return on the same day, compare themselves with others, and share their rank.
- Large prep sites run "all-India mocks" for exactly this reason.
- Ours stays free, needs no login, and keeps personal data to a minimum.

## 👤 Owner inputs needed

- Approval for **Cloudflare D1** + Pages Functions (`OWNER_INPUTS.md` §C).
- The weekly schedule (default: Sunday 10:00–22:00 IST).
- Approval for Cloudflare **Turnstile** (bot protection; free, privacy-friendly).

## Read before coding

- `src/engine/mock.ts` (sessions, scoring; read only), `src/engine/blueprintVariants.ts` (S09), `src/site/lib/sets.ts`, `CbtExamIsland.tsx`, `MockResultIsland.tsx`
- Cloudflare D1, Pages Functions, Turnstile docs

## Design

- **Same paper for everyone in a week:** a fixed question set per exam/week, generated at build time:
  - set `live-<exam>-<YYYY-Www>`;
  - seed = exam + ISO week;
  - quotas from the full-mock blueprint.
- **Engine (additive, same rules as S09):** an optional `fixedQuestionIds` param in `startMockTest` that uses the given IDs in the blueprint's section order instead of random picks. The default path is unchanged. New tests.
- **Window:** the page shows a countdown before the start. During the window, "Start live mock" works. After it, the paper becomes a normal practice set and the leaderboard is frozen.
- **Submission** (after the user submits normally): the client POSTs to `/api/live/submit`:
  - `{ exam, week, score, correct, wrong, timeTakenSec, deviceId, nickname?, turnstileToken }`;
  - `deviceId` = a random UUID stored in localStorage (no fingerprinting).
- **Server** `functions/api/live/submit.ts`:
  - verifies Turnstile;
  - validates ranges (score ≤ max, time ≥ a minimum plausible time);
  - **one attempt per deviceId per week**;
  - inserts into D1.
- **Leaderboard** `functions/api/live/leaderboard.ts?exam&week`:
  - returns the top 100 (nickname or "Aspirant #1234"), total participants, and the user's percentile (if `deviceId` is passed);
  - cached 60 s.
- **D1 schema:**
  ```sql
  CREATE TABLE live_attempts (
    id TEXT PRIMARY KEY, exam TEXT NOT NULL, week TEXT NOT NULL, device_id TEXT NOT NULL,
    nickname TEXT, score REAL NOT NULL, correct INTEGER, wrong INTEGER, time_sec INTEGER,
    created_at TEXT NOT NULL, UNIQUE(exam, week, device_id));
  CREATE INDEX idx_live_rank ON live_attempts(exam, week, score DESC, time_sec ASC);
  ```
- **Privacy:** no names, emails or IPs stored. The nickname is optional and filtered for abuse (simple blocklist). Rows are deleted after 26 weeks (scheduled cleanup or a manual SQL note). Update `/privacy-policy/`.

## Pages

| URL | Content |
|---|---|
| `/live-mock/` | what it is, schedule, rules, countdown, current week's exams, last week's toppers (top 10) |
| `/<exam>/live-mock/` | the exam's weekly paper start, rules, leaderboard island |

- Indexable hub pages with static text.
- The leaderboard is an island (`client:visible`) fetching the API.

## Tasks

1. 👤 Owner creates the D1 database and binds it to the Pages project. Give exact `wrangler` / dashboard steps. Turnstile site key + secret go in env vars.
2. Weekly set generation + the engine `fixedQuestionIds` param + tests.
3. Functions (submit, leaderboard) with validation, Turnstile, the unique constraint and caching.
4. Pages + islands (countdown, start, after-submit rank card with share, from S19).
5. Abuse tests:
   - double submit;
   - impossible score;
   - a too-fast time;
   - a missing Turnstile token.
6. Dashboard card "This Sunday's live mock".

## Do NOT

- No login, no PII, no fingerprinting. No changes to existing mock behaviour.

## Acceptance criteria (tick here)

- [ ] Owner approval + D1/Turnstile set up.
- [ ] Weekly fixed paper works; engine change is additive with tests; old tests pass.
- [ ] Submit + leaderboard APIs validated; abuse tests pass; one attempt per device per week.
- [ ] Pages live; privacy policy updated; check / test / build / seo:check / links:check pass. Screenshots.

## Report back

Rules §15 format.
