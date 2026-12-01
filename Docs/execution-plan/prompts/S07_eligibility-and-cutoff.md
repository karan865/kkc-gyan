# S07 — Eligibility page (with age calculator) and Cut-off page (with "your mock vs cut-off")

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first (§7 Facts policy is critical here).
> **Phase 1 · Depends on: S06 · Size: M**

## Why

High-volume, low-KD informational keywords. Each page gets an interactive tool that only we offer.

**Eligibility:**

| Keyword | Searches/mo | KD |
|---|---:|---:|
| "ssc cgl age limit" | 40,500 | 23 |
| "ssc cgl qualification" | 27,100 | 20 |
| "ssc cgl age limit obc" | 4,400 | 17 |
| "age limit for ssc cgl" | 3,600 | 17 |
| "age limit for jpsc" | 1,900 | 17 |

**Cut-off:**

| Keyword | Searches/mo | KD |
|---|---:|---:|
| "ssc cgl cut off 2024" | 14,800 | 19 |
| "ssc cgl tier 1 cut off" | 6,600 | 17 |
| "jpsc pre cut off" | 480 | 17 |
| "jpsc prelims cut off 2020" | 320 | 13 |

## 👤 Owner inputs needed

- Official notice (age groups per post, cut-off date, relaxations, qualifications, attempts, physical/medical standards).
- **Official cut-off PDFs** for the last 4–6 years (`OWNER_INPUTS.md` §B).

Without them, the pages stay `noindex` (gate) and the report must say exactly what is missing.

## Read before coding

- Keyword plans:
  - `SSC/SSC_PAGE_PLAN.md` blocks `/ssc-cgl/eligibility/`, `#physical-medical`, `/ssc-cgl/cut-off/`;
  - `JPSC/JPSC_PAGE_PLAN.md` blocks `/jpsc/eligibility/`, `/jpsc/cut-off/`;
  - the CSV rows in `02_*_exam-info.csv`.
- `src/data/exams/*` (`eligibility`, `cutoffs`, `posts`), `src/site/content/*`, `src/site/seo/indexing.ts`
- Engine read API for mock history (read only): `src/engine/mock.ts`, `src/engine/storage.ts` (`getMockSessions`), `src/mobile/services/api/mockTestApi.ts`, `src/site/components/MockTestsIsland.tsx` (how history is read today)

## Pages

| URL | Main keyword | Secondary keywords |
|---|---|---|
| `/ssc-cgl/eligibility/` | ssc cgl age limit (H1 also says qualification) | qualification, eligibility criteria, age limit obc/general, how many attempts, can final year students apply, can 12th pass apply, physical test, medical test |
| `/jpsc/eligibility/` | jpsc age limit | age limit for general/obc/st, eligibility criteria, qualification |
| `/ssc-cgl/cut-off/` | ssc cgl cut off (H1: "SSC CGL Cut Off 2025, 2024, 2023 — Tier 1 & Tier 2, Category-wise") | cut off 2024/2025/2023, tier 1 cut off, sectional cut off?, expected cut off (only with a real basis) |
| `/jpsc/cut-off/` | jpsc cut off | pre cut off, prelims cut off by year/cycle, mains cut off, expected cutoff |

Files: `src/pages/[exam]/eligibility.astro` and `src/pages/[exam]/cut-off.astro`.

## Tasks

### 1. Eligibility page

1. `ContentShell`:
   - H1 "SSC CGL Age Limit & Eligibility 2026 — Post-wise Age, Qualification, Attempts";
   - `<title>` ≤ 65 chars, main keyword first.
2. Intro (prose `eligibility.md`).
3. **Age limit table**: age group → posts → min–max age → as on `ageCutoffDate`.
4. **Relaxation table**: category → years (+ notes).
5. **Qualification table**: posts → required qualification. Add a final-year students note only if the notice says so.
6. Attempts, nationality.
7. `#physical-medical` section: physical standards tables for posts that need them, plus a medical list. Hide the whole section if `eligibility.physical` is empty.
8. **Age calculator island**, `src/site/components/tools/AgeEligibility.tsx`, `client:visible`:
   - **Inputs:** date of birth (native date input), category (select from `relaxations`), optional "ex-serviceman / PwD" checkboxes only if the notice defines them.
   - **Output:**
     - exact age on `ageCutoffDate` (years, months, days);
     - for every age group: ✅ eligible / ❌ not eligible + "with relaxation up to X years";
     - the last date of birth that is still eligible.
   - Data passed as props from the config (no fetch).
   - Disclaimer: "Always confirm with the official notice."
   - Accessible: labels, `aria-live` result.
   - Add `tests/ageEligibility.test.ts` for the date maths (leap years, born exactly on the boundary date).
9. `CtaPanel`: eligible? "Start preparing free" → daily quiz / practice / mock.
10. FAQ from config (attempts, final year, 12th pass, OBC age) — verified answers only.
11. Related: syllabus, exam pattern, salary (S18), how to apply (S18).

### 2. Cut-off page

1. H1 "SSC CGL Cut Off — Tier 1 & Tier 2, Category-wise (Year-wise)". **One page for all years.** Don't create year pages.
2. Intro (prose `cut-off.md`): what cut-off means, normalisation, how to read the tables.
3. **Tables from `cutoffs.rows`**:
   - group by stage, then year (newest first);
   - columns = categories (UR, OBC, EWS, SC, ST, OH, HH, VH … exactly as in the official PDF), cells = marks / out of;
   - caption cites the source PDF.
   - Mobile: horizontally scrollable table **inside** its container (the page itself never scrolls sideways).
4. **Trend** (static): small inline SVG or CSS bars of the UR cut-off across years, generated at build time. No chart library on this page.
5. **"Your mock score vs past cut-offs"** island, `src/site/components/tools/MockVsCutoff.tsx`, `client:visible`:
   - Reads the user's completed mock sessions for this exam/paper from local storage via the existing read API (no engine changes): best and latest score.
   - User picks a category. Show the score vs the last 3 years' cut-off for that stage: "You are 12 marks above the 2024 UR cut-off".
   - With no mocks yet: "Take a free mock to compare" → mock link.
   - Caveat line: mock scores are not normalised; official cut-offs are post-normalisation.
6. **Expected cut-off section** only if `cutoffs` has an explicit verified expected row; otherwise no section at all (no guessing).
7. FAQ: "What is sectional cut-off?" etc. (verified only).
8. Related: exam pattern, mocks, eligibility.

### 3. Register and link

- Add both pages to `examPagesFor()`.
- Hub "At a glance" rows link to them.
- Gates (S04): eligibility needs `eligibility.verified`; cut-off needs `cutoffs.verified` **and** ≥ 2 years of rows.

## Do NOT

- No guessed numbers, no "expected" values without a source, no copying of other sites' cut-off tables. Use official PDFs only.
- Do not write to engine storage. Read only.

## Acceptance criteria (tick here)

- [ ] `/ssc-cgl/eligibility/`, `/jpsc/eligibility/`, `/ssc-cgl/cut-off/`, `/jpsc/cut-off/` generated, static HTML, responsive, dark mode OK.
- [ ] Age calculator works (tests pass, keyboard usable, results announced).
- [ ] Mock-vs-cut-off island shows the right state for: no mocks / one mock / several mocks (screenshots).
- [ ] Every number has a source. Missing facts are listed in PROGRESS → Facts to verify. Gates set noindex where facts are missing.
- [ ] Hub + subnav link the pages when indexable. `seo:check` passes.
- [ ] check / test / build pass. Screenshots (desktop + mobile).

## Report back

Rules §15 format. List which tables are filled and which are waiting for documents.
