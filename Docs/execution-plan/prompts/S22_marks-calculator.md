# S22 — Marks calculator from the official response sheet (offline upload first, URL fetch optional)

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 3 · Depends on: S21 · Size: M · Needs owner approval for the server part**

## Why

During answer-key season, candidates search for marks calculators **by competitor brand names**:

| Keyword | Searches/mo | KD |
|---|---:|---:|
| "rankiq ssc gd" | 9,900 | 18 |
| "rankmitra ssc gd" | 8,100 | 17 |
| "rank iq ssc gd" | 8,100 | 14 |

That proves the demand. A free, private calculator linked from `/<exam>/answer-key/` captures this traffic every cycle.

## 👤 Owner inputs needed

- 2–3 **saved response-sheet HTML files** per exam, with personal details removed (or replaced with dummy values), as test fixtures in `tests/fixtures/response-sheets/<exam>/`.
- Approval for a Cloudflare Pages Function that fetches response sheets from the official domain (`OWNER_INPUTS.md` §C).
  - Without approval, build **only** the upload mode (Task 2), which needs no server.
- The owner should also confirm that fetching from the official domain is acceptable under its terms.

## Read before coding

- `src/data/exams/*` (scoring per paper), `src/site/content/*`, `/<exam>/answer-key/` page (S21), `/<exam>/cut-off/` (S07)
- Cloudflare Pages Functions docs (if Task 3 is approved)

## Tasks

### 1. Parser (pure, tested): `src/site/lib/responseSheet/<exam>.ts`

- Input: the response-sheet HTML string.
- Output:
  ```ts
  { candidate?: { roll?: string }, sections: { name: string; questions: { id: string; chosen: 'A'|'B'|'C'|'D'|null; correct: 'A'|'B'|'C'|'D'|null; status: string }[] }[] }
  ```
- Use `DOMParser` in the browser; in tests use a light DOM (vitest `environment: 'happy-dom'` **only if** the owner allows the dev dependency; otherwise parse with regex-based extraction that works on the fixtures).
- Unknown format → a clear error "This response sheet format isn't supported yet".
- `tests/responseSheet.<exam>.test.ts` against every fixture. Expected totals are written by hand from the fixture.

### 2. Upload mode (no server)

- `/tools/marks-calculator/` hub + `/tools/marks-calculator/<exam>/` pages.
- Island:
  1. user saves the response sheet page as HTML (show the steps);
  2. uploads it;
  3. parsed locally → section-wise table (attempted, correct, wrong, unattempted, marks) using the **verified** scoring from the config;
  4. total + comparison with past cut-offs (S07 data) + the normalisation caveat.
- Nothing leaves the device. Say so.
- Page content:
  - H1 "SSC CGL Marks Calculator — Check Your Score from the Response Sheet";
  - how-to steps, marking scheme table, FAQ ("Is this official?" → no; "Normalised marks?" → explain).
- Gate: scoring verified + parser supports the current format (a fixture from the current cycle).

### 3. URL mode (only if approved)

- `functions/api/response-sheet.ts` (Cloudflare Pages Function):
  - POST `{ url }`;
  - **allow-list** the official hosts only (put the exact hostnames in config; reject everything else);
  - `fetch` with a 10 s timeout and a 2 MB size cap;
  - return `{ html }`;
  - no logging of URLs or contents; `Cache-Control: no-store`;
  - rate limit per IP, using Cloudflare's built-in tools (or a simple in-memory token bucket per isolate as a basic guard).
- The client parses the returned HTML with the same parser.
- If the official host blocks it, show the upload mode instead.
- Update `/privacy-policy/`: the URL is used once to fetch your response sheet and is not stored.
- `_headers` / `wrangler` notes in the Decisions log.

### 4. Link it

- `/<exam>/answer-key/` gets a "Calculate your marks" CTA during the answer-key window.
- `/tools/` hub card.

## Do NOT

- No storage of response sheets, roll numbers or URLs. No "rank prediction" numbers without a real statistical basis (show the cut-off comparison only).
- No competitor brand names in our copy.

## Acceptance criteria (tick here)

- [ ] Parser + fixture tests pass for each supported exam.
- [ ] Upload mode works offline with correct totals for every fixture.
- [ ] URL mode (if approved): allow-list enforced (test a disallowed host), no logs, rate limit, privacy policy updated.
- [ ] Pages + links live; check / test / build / seo:check / links:check pass. Screenshots.

## Report back

Rules §15 format.
