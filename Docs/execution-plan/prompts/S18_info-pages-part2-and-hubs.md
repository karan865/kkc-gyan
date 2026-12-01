# S18 — Salary, How to apply, Preparation, Books pages + `/ssc/` hub, exam calendar, `/mobile-app/`

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 2 · Depends on: S07 (S12 for resizer links) · Size: M**

## Why

The remaining evergreen info pages and the commission-level hub.

**Exam info pages:**

| Keyword | Searches/mo | KD |
|---|---:|---:|
| "ssc cgl salary" | 18,100 | 30 |
| "ssc cgl posts list and salary" | 5,400 | 22 |
| "ssc cgl salary per month" | 6,600 | 22 |
| "ssc cgl preparation material" | 5,400 | 14 |
| "ssc cgl online coaching" | 2,900 | 7 |
| "ssc cgl books" | 9,900 | 26 |
| "ssc cgl registration" | 2,900 | 19 |

**SSC-wide pages:**

| Keyword | Searches/mo | KD |
|---|---:|---:|
| "ssc full form" | 165,000 | 35 |
| "ssc full form in hindi" | 5,400 | 10 |
| "ssc kya hai" | 9,900 | 30 |
| "ssc age limit" | 6,600 | 18 |
| "ssc calendar 2026" | 90,500 | 38 |

Preparation guides also need a real author (E-E-A-T).

## 👤 Owner inputs needed

- 7th CPC pay matrix, current DA %, HRA rates (official orders) and the posts list with pay levels from the notice.
- How-to-apply steps (official portal guide).
- **Author** name, short bio, photo for preparation pages.
- Play Store URL if the app is published (`OWNER_INPUTS.md` §A/§B).

## Read before coding

- Keyword plans:
  - `SSC/SSC_PAGE_PLAN.md` (`/ssc-cgl/salary/`, `/how-to-apply/`, `/preparation/`, `/books/`, §4 SSC-wide `/ssc/`, `/ssc/eligibility/`, `/ssc/salary/`, `/ssc/books/`, `/ssc/preparation/`, `/ssc/exam-calendar/`, `/mobile-app/`);
  - `JPSC/JPSC_PAGE_PLAN.md` (`/jpsc/salary/`, `/jpsc/how-to-apply/`, `/jpsc/preparation/`, `/jpsc/books/`, `/jpsc/notes/`, §4 other JPSC exams).
- `src/data/exams/*` (`posts`, `salary`, `howToApply`), `src/site/content/*`, `src/data/tools/photo.ts`

## Pages and tasks

### 1. `/<exam>/salary/`

- H1 "SSC CGL Salary 2026 — Post-wise In-hand Salary, Pay Level & Job Profile".
- **Posts table** (from `posts.rows`): post, department, group, pay level, uniform (yes/no).
- **In-hand estimate** per post, computed at build time from `salary` (basic of the pay level + DA% + HRA by city X/Y/Z − approximate NPS deduction if verified). Show the formula and "as of `daAsOf`".
- **Salary calculator island** `tools/SalaryCalculator.tsx` (`client:visible`): pick a post or pay level, a city class and optional TA → monthly breakdown table. Pure function `src/site/lib/salary.ts` + `tests/salary.test.ts`.
- Job profile + promotion path for the top 5 posts: original, short, verified statements only.
- Gate: `posts.verified && salary.verified`.

### 2. `/<exam>/how-to-apply/`

- Numbered steps (from `howToApply.steps`), fee table, documents list.
- **Photo & signature** section with the spec and a big button to the matching resizer preset (S12).
- Official links.
- Year-less URL; the H1 can say "How to Apply for SSC CGL 2026 — Step-by-Step Registration Guide".
- Gate: `howToApply.verified`.

### 3. `/<exam>/preparation/`

- H1 "How to Prepare for SSC CGL — Free Study Plan & Strategy (3 or 6 Months)".
- Sections:
  - **3-month and 6-month plans** as week-by-week tables. Each week links to real practice (topic sets, sectional tests, mocks, daily quiz) and to the app Study Plan (`routes.app.plan()`).
  - Subject-wise strategy (based on PYQ weightage from `bank.getPyqWeightage`).
  - First-attempt tips; daily routine.
  - "Is SSC CGL tough?" (honest, with numbers only if verified).
  - **"Free online coaching?"** — be honest: we offer a free self-study programme (plan + practice + mocks + revision), not video lectures.
- **Author box** (`AuthorBox.astro`) with name, bio, photo, "Reviewed on" date, and `Person` JSON-LD linked from the page.
- Prose: original, 1,200–2,000 words, `preparation.md`.

### 4. `/<exam>/books/`

- Subject-wise book list (title + author + one line why), plus a "free alternative on this site" link per subject.
- **No affiliate links unless the owner says so.** If they do, use `rel="sponsored nofollow"` and a disclosure line.
- Don't copy other sites' lists. Explain the selection criteria (official pattern coverage, PYQ coverage, edition recency).

### 5. JPSC extras

- `/jpsc/notes/`: index of Jharkhand GK notes (links to the S16 topic pages) + GS notes as they come. Target "jpsc notes" (210 · KD 17) and "jpsc notes pdf in hindi" (210 · KD 10, Hindi version via S17 + print button S13).
- `/jpsc/` hub: "Other exams conducted by JPSC" (CDPO, JET, APO, Assistant Professor, AE, FRO, Civil Judge) from `status: 'coming-soon'` configs. Each gets a minimal config (name, body, one-line summary, **no facts**). No links until live.

### 6. SSC commission hub `/ssc/`

- `src/pages/ssc/index.astro`.
- H1 "SSC (Staff Selection Commission) — Full Form, Exams List, Calendar & Free Mock Tests".
- What SSC is (full form EN + HI), what it recruits for.
- One line: "SSC also means the 10th-class Secondary School Certificate in some states" + an external link to a neutral explainer, or just the sentence. It catches confused visitors politely.
- **All SSC exams table** (CGL live; CHSL, MTS, GD, CPO, JE, Steno, Selection Post as `coming-soon` configs):
  - level, qualification (verified or "see notice");
  - link only for live exams.
- Links: `/ssc/mock-test/` (S09), `/ssc/exam-calendar/`, SSC-wide practice (`/questions/`).
- `/hi/ssc/` Hindi version (S17 infrastructure) for "ssc kya hai", "ssc full form in hindi".

### 7. SSC-wide info pages (only with verified, cross-exam data)

- `/ssc/eligibility/`: age limit + qualification comparison across SSC exams (rows from each exam config; unverified exams show "see notice").
- `/ssc/salary/`: pay level per exam/post group.
- `/ssc/preparation/` and `/ssc/books/`: short, linking to the exam-specific pages.
- Gates: indexable only when ≥ 2 exams have verified data. Until then noindex.

### 8. Exam calendar `/ssc/exam-calendar/` (+ `/jpsc/exam-calendar/`)

- Data: `src/data/calendars/ssc.ts`, `jpsc.ts` — rows `{ exam, notification?, applyBy?, examWindow?, status: 'tentative'|'confirmed'|'done', source, checkedOn }` from the official calendar.
- Page:
  - H1 "SSC Exam Calendar 2026-27 — Notification & Exam Dates (All Exams)";
  - table + a "Last updated" line;
  - the same URL every year.
- In the README of `src/data/calendars/`, write how the owner asks Antigravity to update a row (one line per change, with the official link).
- Gate: `source` present and `checkedOn` within 120 days; otherwise a noindex + "being updated" banner.

### 9. `/mobile-app/`

- "Get the app": install as an app (PWA instructions for Android Chrome and iOS Safari, with simple illustrations), offline practice, the same progress.
- Play Store button only if `BRAND.playStoreUrl` is set.
- Targets "ssc cgl preparation app", "best app for ssc cgl preparation", "ssc mock test app".

### 10. Register and link everything

- `examPagesFor()` for the new exam pages; hub "At a glance" links (salary, how to apply).
- Footer: `/ssc/`, calendars, `/mobile-app/`.
- `/exams/` lists live + coming-soon exams grouped by body.

## Do NOT

- No guessed salary/DA/HRA numbers. No affiliate links without approval. No invented author.

## Acceptance criteria (tick here)

- [ ] Salary (with calculator + tests), how-to-apply, preparation (with author box), books pages for SSC CGL and JPSC; gates applied.
- [ ] `/jpsc/notes/` and the "Other JPSC exams" section; coming-soon configs exist without facts.
- [ ] `/ssc/` hub (+ `/hi/ssc/` if S17 is done), SSC-wide pages with gates, both exam calendars with the update guide.
- [ ] `/mobile-app/` page.
- [ ] Links registered; check / test / build / seo:check / links:check pass. Screenshots (desktop + mobile).

## Report back

Rules §15 format.
