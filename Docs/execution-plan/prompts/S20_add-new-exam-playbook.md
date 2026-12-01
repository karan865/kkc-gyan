# S20 — Add a new exam (playbook) — SSC GD first, then SSC CHSL, SSC MTS, JPSC CDPO, JSSC CGL

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first (§4 Engine policy, §7 Facts).
> **Phase 3 · Depends on: S15–S18 · Size: L per exam · Run this stage once per exam** (pass the exam slug in the chat: "Execute S20 for `ssc-gd`").

## Why

Future exams have about twice the low-KD demand of today's exams (plan TL;DR #5). SSC GD alone has ~30 mock/test keywords at KD 5–17:

| Keyword | Searches/mo | KD |
|---|---:|---:|
| "ssc gd mock test" | 12,100 | 13 |
| "ssc gd mock test 2026" | 6,600 | 9 |
| "ssc gd age limit" | 33,100 | 16 |
| "ssc gd salary" | 22,200 | 18 |

The architecture is config-driven, so an exam = config + hierarchy + questions + blueprint. The templates generate every page.

Order and reasons (from `SSC/SSC_PAGE_PLAN.md` §6 and `JPSC/JPSC_PAGE_PLAN.md` §4):

| # | Exam | Slug | Why |
|---|---|---|---|
| 1 | SSC GD Constable | `ssc-gd` | biggest low-KD practice demand; 10th-level syllabus |
| 2 | SSC CHSL | `ssc-chsl` | ~70% Tier 1 overlap with CGL; typing preset already exists |
| 3 | SSC MTS | `ssc-mts` | huge audience ("ssc mts" 450k/mo, KD 18); reuses the GD-level bank |
| 4 | JPSC CDPO | `jpsc-cdpo` | "jpsc cdpo" 8,100 · KD 24; overlaps JPSC GS + Jharkhand GK |
| 5 | JSSC CGL | `jssc-cgl` | reuses `/jharkhand-gk/`; big Jharkhand audience (research its keywords first) |

## 👤 Owner inputs needed (per exam)

- The **official notification** in `sources/<slug>/`: scheme of exam, syllabus, eligibility, physical standards (GD/MTS-Havaldar), posts/pay, photo specs, typing rules (CHSL).
- Approval for the **additive engine change** (a new blueprint) in `OWNER_INPUTS.md` §C.
- Review of generated questions (S15 workflow).

For JSSC CGL, also a fresh Semrush export (the current one has only navigational JSSC keywords).

## Read before coding

- `src/data/exams/*` (S04 types), `src/site/lib/examPages.ts`, `src/site/seo/indexing.ts`
- `scripts/build-data.mjs` (`buildHierarchy`, parsers, clone logic from S16), `data-src/hierarchy/*`
- `src/engine/mockBlueprints.ts` + `src/engine/blueprintVariants.ts` (S09), `src/site/lib/paperConfig.ts`, `CbtInstructions.tsx`
- `src/data/tools/photo.ts`, `src/data/tools/typing.ts`, `src/data/topics.ts`
- The exam's rows in `filtered-keywords/SSC/06_ssc_future-exams_*.csv` or `JPSC/04_jpsc_other-exams_*.csv` (titles/H1 per page)

## Steps (do them in order, for the chosen exam)

### 1. Exam config

- `src/data/exams/<slug>.ts` with **verified** facts from the notice: pattern (stages, papers, sections, marks, time, negative marking), syllabus mapped to subjects/topics, eligibility (+ `physical` tables for GD/MTS Havaldar), posts/pay, cut-offs (if PDFs exist), FAQs.
- Status `coming-soon` until Step 6 passes; then `live`.
- Add to `EXAMS`. `validateExamConfig` test passes.

### 2. Hierarchy (additive)

- `data-src/hierarchy/exams/<slug>.json`: exam, stage(s), paper(s), subjects, topics.
  - Reuse the same **topic concepts** as `src/data/topics.ts` where possible, so `/questions/<topic>/` pages list this exam too.
  - Subject slugs are exam-prefixed (e.g. `ssc-gd-reasoning`) to avoid clashing with CGL subjects.
- `buildHierarchy()` reads `data-src/hierarchy/exams/*.json` additively. Existing exams' output must stay identical (diff proof).

### 3. Questions

- **(a) Reuse by cloning (S16 pattern).**
  - Write a mapping script `scripts/reuse/<slug>.mjs` that selects suitable existing questions (same concept topic, difficulty fit: GD/MTS → mostly `Easy`; CHSL → `Easy` + `Medium`).
  - Clone them into the new exam's subjects with `cloneOf`.
  - Review report + 👤 spot-check of 50 random picks.
- **(b) New questions** for gaps via the S15 workflow (generators for maths, drafted + reviewed text for the rest). GD/MTS need **Hindi** (S17 overlays), because these audiences are largely Hindi-medium.
- **(c) Targets before going live:**
  - each Tier 1/CBT subject ≥ 2× its mock quota;
  - ≥ 10 explained questions per indexable topic;
  - Hindi available for ≥ 50% (GD/MTS).
- Never label clones as PYQs of the new exam. A CGL PYQ stays "PYQ (SSC CGL 2024)". The badge must show the **source exam**: update `QuestionPreview` to show `PYQ · <source exam> <year>`.

### 4. Mock blueprint (additive engine change; needs approval)

- Add a new key (e.g. `'ssc-gd-cbt'`) to the `MockBlueprint` union and a new branch in `resolveMockBlueprint` selected by the new paper slug.
  - Existing branches must not change.
  - Sections/quotas/time/scoring from the **verified** config.
- `paperConfig` derives the instructions from the config (S04/S06 pattern).
- New tests in `tests/blueprints-<slug>.test.ts`. All old tests unchanged.
- Sectional variants (S09) work automatically through `toSectionalBlueprint`.

### 5. Tools

- Photo preset for the exam if its spec differs (S12).
- Typing preset if the exam has a skill test (CHSL: verify and switch on `ssc-chsl-en/hi` verdicts).
- GD/MTS (Havaldar): add a static "PET/PST standards" table to `/<slug>/eligibility/#physical-medical`. Optional small tool: "running time / pace calculator" (only if the standards are verified).

### 6. Pages (generated by templates; verify each)

- `/<slug>/`, syllabus, exam-pattern, eligibility (+ physical), cut-off (if data), salary, how-to-apply, preparation, mock-test (+ sectional, sample paper), practice (+ subjects), previous-year-papers (only if the exam's **own** PYQs exist), daily quiz, Hindi versions (S17) for GD/MTS.
- Use the main keywords from the exam's CSV rows for titles/H1s.
- Link the exam from `/ssc/` (or `/jpsc/`), `/exams/`, `/mock-test/`, `/ssc/mock-test/`, related exams on sibling hubs, and the matching `/questions/` and `/jharkhand-gk/` pages.
- Switch the config to `live` only when the gates pass and the mocks start.

### 7. Exam-specific notes

| Exam | Notes |
|---|---|
| **ssc-gd** | CBT sections (verify): reasoning, GK/GA, elementary maths, English/Hindi. Physical standards by gender/category/region (verify). Very Hindi-heavy audience: Hindi pages first-class. |
| **ssc-chsl** | Tier 1 like CGL (verify quotas); Tier 2 + skill test (typing/DEST); reuse CGL topics heavily. |
| **ssc-mts** | Session-wise papers (verify, incl. which session has negative marking); Havaldar PET/PST. |
| **jpsc-cdpo** | Verify scheme (GS + subject/Jharkhand papers); reuse JPSC GS + `/jharkhand-gk/`. |
| **jssc-cgl** | Language papers (qualifying) + GS with a large Jharkhand GK share (verify). Research keywords first; reuse `/jharkhand-gk/`. |

## Do NOT

- No facts without the official notice. No going live with empty sections. No PYQ labels on reused questions.
- No changes to existing blueprints or engine logic.

## Acceptance criteria (tick here; copy this block per exam into PROGRESS if useful)

- [ ] Config with verified facts (or noindex gates + Facts-to-verify rows).
- [ ] Hierarchy file + additive build; existing data unchanged (diff proof).
- [ ] Questions reused (spot-checked) + new reviewed questions; targets in Step 3(c) met (table in the report).
- [ ] New blueprint + tests (owner-approved); full mock + sectional run end-to-end.
- [ ] All pages generated, gates correct, linked from hubs/directories; Hindi pages where planned.
- [ ] check / test / build / seo:check / links:check pass. Screenshots of hub, mock landing, mock run, eligibility (desktop + mobile).

## Report back

Rules §15 format, titled "S20 — <slug>".
