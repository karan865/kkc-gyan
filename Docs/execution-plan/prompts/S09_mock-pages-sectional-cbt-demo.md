# S09 — Mock test landing pages, sectional tests, CBT exam demo (engine: additive only)

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first (§4 Engine policy).
> **Phase 1 · Depends on: S08 · Size: L**

## Why

Mock-test keywords are our core product and very winnable:

| Keyword | Searches/mo | KD |
|---|---:|---:|
| "ssc cgl mock test" | 12,100 | 15 |
| "ssc cgl mock test free" | 6,600 | 12 |
| "ssc free mock test" | 9,900 | 17 |
| "ssc mock test" | 8,100 | 15 |
| "reasoning mock test" | 5,400 | 10 |
| "english quiz for ssc cgl" | 2,900 | 17 |
| CBT demo cluster ("online exam demo test", "cbt mock test" …) | ~9,700 total | — |

Today mocks are only reachable through the client-side app (`/app/mocks/`), which Google can't index. This stage adds static landing pages and two new test types: **sectional tests** (one subject, timed) and a **CBT demo** (short test in our real interface).

## 👤 Owner inputs needed

**Approval** for the additive engine change (`OWNER_INPUTS.md` §C). Ask before touching `src/engine/` and quote this stage's "Engine change" section. If the owner says no, build the landing pages anyway, implement sectional tests as **timed practice sets** (set mode + countdown in `PracticeIsland`), and skip the demo's CBT features.

## Read before coding

- Keyword plans:
  - `SSC/SSC_PAGE_PLAN.md`: `/ssc-cgl/mock-test/`, `/ssc-cgl/mock-test/<subject>/`, SSC-wide `/ssc/mock-test/`;
  - `COMMON/COMMON_PAGE_PLAN.md`: `/mock-test/`, `/mock-test/<subject>/`, `/mock-test/cbt-exam-demo/`;
  - JPSC: no mock keywords in the export, but build `/jpsc/mock-test/` (see JPSC plan §3a).
- `src/engine/mockBlueprints.ts`, `src/engine/mock.ts` (`startMockTest`), `tests/mock.test.ts`
- `src/mobile/services/api/mockTestApi.ts`, `src/site/components/CbtInstructions.tsx`, `CbtExamIsland.tsx`, `MockTestsIsland.tsx`, `MockResultIsland.tsx`, `MockReviewIsland.tsx`, `DashboardIsland.tsx`, `PerformanceIsland.tsx`, `src/site/lib/paperConfig.ts`
- `src/site/components/PaletteButton.tsx` (legend rendering for the demo page)

## Engine change (additive; needs owner approval)

1. In `resolveMockBlueprint(hierarchy, params)` accept two **optional** params: `section?: string` (hierarchy subject slug) and `demo?: boolean`.
   - When **both are absent**, the existing code path runs exactly as today (no edits inside it).
   - When present, call new pure functions `toSectionalBlueprint(base, subjectSlug)` / `toDemoBlueprint(base)` defined in a **new file** `src/engine/blueprintVariants.ts`.
2. **Sectional:**
   - one section, the base section whose `subjectSlug` matches;
   - SSC: quota 25, minutes = that section's minutes (15);
   - JPSC subject tests: quota 25 (or the available count), 30 minutes, non-strict quota;
   - `testType: 'SECTIONAL'`;
   - scoring = base scoring;
   - `examTitle` like "SSC CGL Reasoning — Sectional Test".
3. **Demo:**
   - SSC base, every section quota 3, 3 minutes per section (12 questions);
   - `testType: 'DEMO'`, `examTitle` "CBT Exam Demo".
4. Extend the `startMockTest` params type with the two optional fields and pass them through. `mockTestApi.startMockTest` passes them through too.
5. **Where new types must not leak:**
   - `DEMO` sessions: hidden from mock history, "Mock #n" numbering, dashboard counts, performance trends and the study plan.
   - `SECTIONAL` sessions: shown in history with a "Sectional · Reasoning" badge, but excluded from full-mock numbering and full-mock score trends.
   - Do this filtering in the UI/API layer (`src/site/components/*`, `src/mobile/services/api/*`) by `testType`. If an engine aggregate must exclude them, add an optional filter parameter whose default keeps today's behaviour.
6. **Tests:** new `tests/blueprintVariants.test.ts`, covering:
   - variant shapes;
   - unknown section → clear error;
   - base untouched when params are absent (deep-equal to the old result);
   - a demo session excluded by the filter helpers.

   **All existing tests pass unchanged.**

## Pages

| URL | File | Main keyword | Content |
|---|---|---|---|
| `/ssc-cgl/mock-test/` | `src/pages/[exam]/mock-test/index.astro` | ssc cgl mock test (free) | full-mock list + sectional list + PYQ/quiz links |
| `/jpsc/mock-test/` | same | jpsc mock test | Paper 1 + Paper 2 full mocks + subject tests |
| `/<exam>/mock-test/<subject>/` | `.../mock-test/[subject].astro` | e.g. "ssc cgl english mock test", "ssc cgl reasoning mock test" | one sectional test landing per subject |
| `/ssc/mock-test/` | `src/pages/ssc/mock-test.astro` | ssc mock test / ssc free mock test | all SSC exams' mocks (CGL now; others "coming soon") |
| `/mock-test/` | `src/pages/mock-test/index.astro` | mock test / free mock test (long-term) | directory: every exam's mocks + subject tests + CBT demo |
| `/mock-test/<subject>/` | `src/pages/mock-test/[subject].astro` | "reasoning mock test", "english mock test for competitive exams", "gs mock test" | exam-neutral sectional landings for reasoning, english, maths, general-awareness, starting the SSC CGL sectional |
| `/mock-test/cbt-exam-demo/` | `src/pages/mock-test/cbt-exam-demo.astro` | online exam demo test / cbt mock test | explains the CBT screen + starts the demo |

**Do not** build `/ssc-cgl/mock-test/tier-2/` yet: Tier 2 banks are mostly empty (plan content gaps). Add it to `examPagesFor()` only when every Tier 2 section has enough questions.

## Tasks

### 1. Exam mock landing `/<exam>/mock-test/`

1. H1 "SSC CGL Mock Test 2026 — Free Full-Length Tier 1 Mocks (No Registration)".
2. Intro (prose `mock-test.md`): free, no login, real CBT interface, instant result + review, works offline (PWA).
3. **Full mocks:** a card per paper with a blueprint (from config: questions, marks, time, negative marking) + "Start free mock" → `routes.app.mockInstructions({examSlug, paperSlug})`. Below it, `MockTestsIsland` (`client:visible`) showing the user's past attempts for this exam (existing component, filtered).
4. **Sectional tests:** a card per subject → `/<exam>/mock-test/<subject>/`.
5. "How our mock works": 4 steps with the palette legend (static `PaletteButton` legend).
6. Links: PYQ papers, daily quiz, CBT demo, syllabus, exam pattern.
7. FAQ: free? registration? Hindi? same pattern as the real exam? result analysis? (verified/obvious answers only).
8. Gate: exam live + ≥ 250 words.

### 2. Sectional landing `/<exam>/mock-test/<subject>/`

- H1 "SSC CGL English Mock Test — 25 Questions, 15 Minutes (Free)".
- What's inside (topics covered, with counts), timing, marking.
- "Start sectional test" → `routes.app.mockInstructions({examSlug, paperSlug, section: subjectSlug})`.
- 5 sample questions (`QuestionPreviewList`).
- Links to the subject practice page and PYQs.
- The page for "gk/general-awareness" also targets "ssc cgl gk quiz".

### 3. Instructions + exam screens

- `CbtInstructions` reads `section` and `demo` from the URL and shows the matching title, counts, time and rules. Derive the text via a `getPaperConfig` variant; the full-mock path stays unchanged.
- `CbtExamIsland` passes them to `startMockTest`.
- Result and review pages work as-is (one section). Add the type badge.

### 4. CBT demo page

- H1 "Online CBT Exam Demo — Practise the Real Computer-Based Test Interface".
- Annotated static mock-up (HTML/CSS, not a screenshot) of the exam screen:
  - header timer, section tabs, question area, options;
  - Save & Next, Mark for Review, Clear, palette with legend colours;
  - each part numbered with a short explanation below.
- "Start the 12-question demo" → `routes.app.mockInstructions({examSlug:'ssc-cgl', paperSlug:'tier-1', demo:true})`.
- Keyboard shortcuts list (from `CbtExamIsland`: 1–4, C, M, arrows, F, P, ?).
- FAQ: what is CBT, how marking-for-review is evaluated (as in our instructions).

### 5. Directories

- `/mock-test/` and `/ssc/mock-test/`: static lists generated from `liveExams()` + configs, with intro text, links to every exam mock landing and sectional landing, and the CBT demo.
- Coming-soon exams (from S18/S20 configs) are listed without links.

### 6. Navigation

- Header "Mock tests" → `/<activeExam>/mock-test/`.
- Footer links to `/mock-test/` and the CBT demo.
- Dashboard and plan keep linking to the app routes.
- `examPagesFor()` registers `mock-test` (+ subjects).

## Do NOT

- Do not edit existing engine logic or tests. Additive only, behind optional params.
- Do not show DEMO sessions anywhere in stats.
- Do not build Tier 2 mocks.

## Acceptance criteria (tick here)

- [ ] Owner approval recorded in `OWNER_INPUTS.md` §C (or the fallback path is documented).
- [ ] `src/engine/blueprintVariants.ts` + `tests/blueprintVariants.test.ts`. Existing tests pass unchanged (paste the counts before/after).
- [ ] Sectional test runs end-to-end (start → submit → result → review) for 2 SSC subjects and 1 JPSC subject.
- [ ] Demo runs end-to-end and leaves no trace in history, numbering, dashboard or performance (screenshots before/after).
- [ ] All landing pages listed above are generated, static and responsive, and pass `seo:check`.
- [ ] Header/footer/subnav links updated.
- [ ] check / test / build pass. Screenshots (desktop + mobile).

## Report back

Rules §15 format. Include the before/after test counts.
