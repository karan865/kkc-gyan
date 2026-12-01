# S24 — Current affairs (monthly MCQ sets with sources)

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first (§7: no invented facts).
> **Phase 3 · Depends on: S15 · Size: M + monthly editorial work**

## Why

- "ssc current affairs" is 2,900/mo at KD 22, and current affairs are part of every GA paper.
- It is also the section that goes wrong fastest. Only start when someone owns it every month.

## 👤 Owner inputs needed

- Who writes or approves the monthly set (`OWNER_INPUTS.md` §C).
- Each month, a **list of news items with source links** (official press releases, PIB, government sites, reputable newspapers). Antigravity only drafts from that list. It never invents events.

## Read before coding

- `scripts/build-data.mjs` (S9 generated parser from S15), `src/site/lib/bank.ts`, `src/site/content/*`, `src/site/lib/dailyQuiz.ts` (S10)
- Existing JPSC `CURRENT_AFFAIRS` questions in `public/data/questions/prelims-gs1-current.json` (check whether they carry dates; they are mostly undated)

## Tasks

### 1. Data format

`data-src/current-affairs/<YYYY-MM>.json`, items:

```json
{ "month": "2026-11", "category": "Economy|Polity|Awards|Sports|Science|International|Jharkhand|Schemes|Defence|Environment",
  "questionText": "…", "optionA": "…", "optionB": "…", "optionC": "…", "optionD": "…", "correctAnswer": "C",
  "explanation": "… (2–4 lines of context)", "sourceUrl": "https://…", "sourceTitle": "…",
  "examTags": ["ssc-cgl", "jpsc"], "questionType": "CURRENT_AFFAIRS", "reviewedOn": null,
  "questionText_hi": "…", "explanation_hi": "…" }
```

- **Every item needs a `sourceUrl`.** QA fails without one.
- `examTags` decides which exam pages and daily quizzes may use the item. Jharkhand items → JPSC/JSSC.
- Subject/topic mapping: SSC → `general-awareness` with a new topic `current-affairs` (add it to the hierarchy additively); JPSC → `prelims-gs1-current`.

### 2. Workflow

1. The owner sends the monthly news list.
2. Draft 50–100 MCQs (balanced categories; Hindi fields for JPSC-tagged items).
3. Run `scripts/qa-generated.mjs`, extended with: `sourceUrl` required, the month matches the file, no future dates.
4. 👤 Review file `data-src/current-affairs/_review/<YYYY-MM>.md`. Apply fixes and set `reviewedOn`.
5. The build includes only reviewed items (extend parser S9 or add S10-CA).

### 3. Pages

| URL | Content |
|---|---|
| `/current-affairs/` | hub: the latest month first, category filters (static anchors), archive of months, links to exam GA practice |
| `/current-affairs/<YYYY-MM>/` | H1 "Current Affairs November 2026 — 75 MCQs with Answers (SSC, JPSC)": questions grouped by category, answers in `<details>`, sources listed under each explanation, print button (S13), "Practise this month" set |
| `/hi/current-affairs/<YYYY-MM>/` | Hindi version when the Hindi fields are complete (S17) |

- Gates: ≥ 40 reviewed items in the month.
- Months older than 18 months: keep them, but drop them from the hub's main list (archive section only).

### 4. Daily quiz integration

- `dailyQuiz.ts` may add 2 current-affairs items from the last 60 days for exams in `examTags` (deterministic).
- Update its tests.

## Do NOT

- No item without a source. No undated "recent" claims. No copying full articles: write your own short context and link the source.

## Acceptance criteria (tick here)

- [ ] Owner/editor named; data format + QA (source required) + review workflow.
- [ ] First reviewed month built; hub + month page (+ Hindi if complete) live with gates.
- [ ] Daily quiz integration + tests.
- [ ] check / test / build / seo:check / links:check pass. Screenshots.

## Report back

Rules §15 format.
