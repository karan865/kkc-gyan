# S04 — Exam config, facts policy, content model, build-time question-bank helpers, question sets

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first (especially §7 Facts policy).
> **Phase 0 · Depends on: S03 · Size: L**

## Why

The plan is **config-driven** (plan §4.7): adding an exam should mean "add one config file + questions", and every exam page is generated from it.

Today exam facts are scattered:

- hard-coded in `src/site/lib/paperConfig.ts`;
- in `src/pages/exam/[slug].astro`;
- in the mobile-ported code.

This stage creates:

1. a typed `ExamConfig` per exam, with **sources and a verified flag on every fact group**;
2. a content collection for the prose on exam pages (EN, later HI);
3. build-time helpers that read the question bank (samples, PYQ weightage, counts);
4. **question sets**: static JSON lists of question IDs that the practice app can open (`/app/practice/?set=<id>`, wired in S05);
5. exam-page indexing gates.

## 👤 Owner inputs needed

Official SSC CGL and JPSC documents in `Docs/execution-plan/sources/ssc-cgl/` and `sources/jpsc/` (`OWNER_INPUTS.md` §B).

- Without them, build the configs with **only** what you can confirm from `ssc.gov.in` / `jpsc.gov.in`.
- Leave everything else empty with `verified: false`, and list it under PROGRESS → Facts to verify.
- Do **not** fill facts from memory or from coaching websites.

## Read before coding

- `src/site/lib/paperConfig.ts`, `src/site/lib/siteData.ts`, `src/site/lib/subjectMeta.ts`, `src/pages/exam/[slug].astro`
- `public/data/hierarchy.json` (exams, stages, papers, subjects, topics), `public/data/manifest.json`, one file in `public/data/questions/`
- `scripts/build-data.mjs` (question record shape: `_id, examId, stageId, paperId, subjectId, topicId, questionText(_hi), optionA–D(_hi), correctAnswer, explanation(_hi), difficulty, questionType, year, hasMath`)
- `src/engine/mockBlueprints.ts` (read only)
- Astro content collections guide (docs.astro.build)

## Tasks

### 1. Types: `src/data/exams/types.ts`

```ts
export interface SourceRef { label: string; url?: string; checkedOn: string }   // ISO date
export interface FactGroup { verified: boolean; source?: SourceRef }            // every fact group extends this

export type ExamPageKey =
  | 'hub' | 'syllabus' | 'exam-pattern' | 'eligibility' | 'cut-off' | 'salary' | 'how-to-apply'
  | 'preparation' | 'books' | 'mock-test' | 'previous-year-papers' | 'practice' | 'daily-quiz'
  | 'notification' | 'admit-card' | 'answer-key' | 'result';

export interface PaperSection {
  name: string; nameHi?: string;
  subjectSlug?: string;          // hierarchy subject slug when we have questions for it
  questions: number; marks: number; minutes?: number;
}
export interface ExamPaper {
  slug: string;                  // = hierarchy paper slug when questions exist (e.g. 'tier-1', 'paper-1')
  name: string; nameHi?: string;
  mode: 'CBT' | 'OMR' | 'Descriptive' | 'Skill test';
  questions?: number; marks?: number; durationMinutes?: number;
  negativeMarks?: number;        // marks deducted per wrong answer; 0 = no negative marking
  qualifyingOnly?: boolean;
  sections?: PaperSection[];
  mockBlueprint?: 'ssc-tier-1' | 'jpsc-paper-1' | 'jpsc-paper-2';  // engine blueprint if we offer full mocks
}
export interface ExamStage { slug: string; name: string; nameHi?: string; papers: ExamPaper[] }

export interface ExamConfig {
  slug: string;                         // URL slug: 'ssc-cgl', 'jpsc'
  hierarchyExamId: string;              // exam _id in hierarchy.json ('' = no questions yet)
  status: 'live' | 'coming-soon';
  body: { slug: string; name: string; nameHi?: string; officialUrl: string };
  name: string; fullName: string; nameHi?: string; fullNameHi?: string;
  level: string;                        // e.g. 'Graduate level'
  cycleYear: number;                    // year shown in titles
  summary: string; summaryHi?: string;  // 2–3 original sentences

  pattern: FactGroup & { stages: ExamStage[]; selectionProcess: string[]; notes?: string[] };
  syllabus: FactGroup & {
    items: { stageSlug: string; paperSlug: string; subject: string; subjectHi?: string; subjectSlug?: string;
             topics: { name: string; nameHi?: string; topicSlug?: string }[] }[];   // official wording + map to our topics
  };
  eligibility?: FactGroup & {
    ageCutoffDate?: string;
    ageGroups?: { label: string; minAge: number; maxAge: number; posts?: string[] }[];
    relaxations?: { category: string; years: number; note?: string }[];
    qualification?: { posts: string; text: string }[];
    attempts?: string; nationality?: string;
    physical?: { title: string; rows: { label: string; male?: string; female?: string; note?: string }[] }[];
    medical?: string[];
  };
  posts?: FactGroup & { rows: { post: string; department: string; group?: string; payLevel?: number;
                                 uniform?: boolean; ageGroupLabel?: string }[] };
  salary?: FactGroup & { daPercent: number; daAsOf: string; hra: { city: 'X' | 'Y' | 'Z'; percent: number }[];
                         payLevels: { level: number; basic: number }[] };
  cutoffs?: FactGroup & { rows: { year: number; stage: string; category: string; marks: number; outOf: number }[] };
  cycle?: FactGroup & {
    label: string; notificationDate?: string; applyStart?: string; applyEnd?: string;
    examWindows?: { stage: string; from?: string; to?: string; tentative?: boolean }[];
    vacancies?: number; updates?: { date: string; title: string; url?: string }[];
  };
  howToApply?: FactGroup & { steps: string[]; fees?: { category: string; amount: number }[]; documents?: string[] };
  faqs?: { q: string; a: string; qHi?: string; aHi?: string }[];   // answers must agree with the verified facts
  toolPresets?: { photo?: string; typing?: string[] };             // ids from src/data/tools/* (S11/S12)
  related?: string[];                                              // related exam slugs
  pageDates?: Partial<Record<ExamPageKey, string>>;                // lastUpdated per page (ISO)
}
```

### 2. Configs

- Create `src/data/exams/ssc-cgl.ts` and `src/data/exams/jpsc.ts`.
- Create `src/data/exams/index.ts` exporting:
  - `EXAMS` (ordered);
  - `getExam(slug)`;
  - `liveExams()`;
  - `examsByBody(body)`;
  - a `validateExamConfig()` used by a vitest test. It checks:
    - every `subjectSlug` / `topicSlug` / paper slug exists in `hierarchy.json`;
    - verified groups have a `source`;
    - section marks add up to paper marks;
    - FAQ text contains no numbers that disagree with verified facts (best effort: flag, don't fail).
- **SSC CGL:**
  - pattern: Tier 1 (4 sections) and Tier 2;
  - syllabus items mapped to our subjects/topics (`quantitative-aptitude`, `reasoning`, `english`, `general-awareness`, `ssc-t2-*`), using `hierarchy.json` topic slugs (e.g. `percentage`, `profit_loss` …) for `topicSlug`;
  - every other group from the official notice.
  - `mockBlueprint: 'ssc-tier-1'` on Tier 1.
- **JPSC:**
  - Prelims Paper 1 (GS) + Paper 2 (Jharkhand GS), and Mains papers (Descriptive);
  - syllabus mapped to `prelims-gs1-*` / `prelims-gs2-*` subjects and topics;
  - eligibility incl. category relaxations; posts list.
  - `mockBlueprint` `jpsc-paper-1` / `jpsc-paper-2`.
- `summary`, `faqs` and other prose are original text. Draft the FAQs from the "FAQ" ideas and keywords in `Docs/Keyword-research/filtered-keywords/SSC/SSC_PAGE_PLAN.md` §3c and `JPSC/JPSC_PAGE_PLAN.md` §3b. Answers must cite only verified facts; otherwise leave the FAQ out.
- `paperConfig.ts`:
  - make `getPaperConfig()` **derive** its numbers (questions, marks, duration, negative, sections) from the ExamConfig;
  - keep its return shape and its rules text so `CbtInstructions` keeps working;
  - if the official facts are not verified yet, keep today's values as a fallback and log the gap.

### 3. Prose content collection

- `src/content.config.ts`: a collection `examPages` loading `src/content/exam-pages/**/*.md`.
- Frontmatter:
  ```yaml
  exam: ssc-cgl
  page: syllabus            # ExamPageKey or a custom key
  lang: en                  # en | hi
  title: …                  # optional override
  description: …            # optional override
  lastUpdated: 2026-12-01
  ```
- Body = intro and explanatory sections (original text).
- Create empty-but-valid stubs for `ssc-cgl` and `jpsc`: `hub.md`, `syllabus.md`, `exam-pattern.md`, `eligibility.md`, `cut-off.md`, `practice.md`, `previous-year-papers.md`, `mock-test.md`, `daily-quiz.md`. Each has 1–2 placeholder sentences marked `<!-- TODO S06/S07… -->`.
- Helper `getExamProse(exam, page, lang='en')`.

### 4. Build-time bank helpers: `src/site/lib/bank.ts` (node:fs, never imported by islands)

Read `public/data/questions/*.json` + `hierarchy.json` once and cache. All sampling is **deterministic** (seeded PRNG, e.g. mulberry32 on a string hash) so builds are reproducible.

```ts
getQuestions(filter: { exam?: string; subject?: string; topic?: string; year?: number; pyqOnly?: boolean;
                       withHindi?: boolean; explainedOnly?: boolean }): BankQuestion[]
isExplained(q, minChars = THRESHOLDS.explanationMinChars): boolean
isPyq(q): boolean                       // questionType === 'PYQ' (NOT 'PYQ_INSPIRED')
getTopicStats(exam): { subject, topic, total, explained, pyq, byDifficulty, withHindi }[]
getPyqYears(exam): { year: number; total: number; bySubject: Record<string, number> }[]
getPyqWeightage(exam, years?): { subject: string; topic: string; count: number; percentOfSubject: number }[]
getSample(filter, n, seed): BankQuestion[]   // prefer PYQ + explained, spread across topics, stable order
renderMath(text): string                    // KaTeX renderToString for $…$ when q.hasMath; plain-escape otherwise
```

Add `tests/bank.test.ts`:

- weightage percentages per subject sum to ~100;
- `getSample` is deterministic and returns no duplicates;
- `PYQ_INSPIRED` is not counted as PYQ.

### 5. Question sets (static JSON the app can open)

- Static endpoint `src/pages/data/sets/[id].json.ts` with `getStaticPaths()`. It emits `/data/sets/<id>.json`:
  ```json
  { "id": "sample-ssc-cgl-reasoning", "title": "SSC CGL Reasoning — 10 sample PYQs", "exam": "ssc-cgl",
    "kind": "sample", "questionIds": ["q_…", "…"], "subjectHints": ["reasoning"] }
  ```
- Kinds and ID patterns (later stages add more):

  | Kind | ID pattern |
  |---|---|
  | sample | `sample-<exam>-<subject>` |
  | pyq | `pyq-<exam>-<year>-<subject>-<n>` (chunks of 25) |
  | daily | `daily-<exam>-<YYYY-MM-DD>` (S10) |
  | paper | `paper-<exam>-<paper>-sample` (S13) |

- Create `src/site/lib/sets.ts` as the single registry function used by both the endpoint and the pages, so a page always links to a set that exists.
- Check that `public/data/` has no `sets` folder (avoid a collision). The PWA SW already caches `/data/*`.

### 6. Exam-page gates: add to `src/site/seo/indexing.ts`

```ts
const REQUIRED: Partial<Record<ExamPageKey, (e: ExamConfig) => FactGroup | undefined>> = {
  syllabus: e => e.syllabus, 'exam-pattern': e => e.pattern, eligibility: e => e.eligibility,
  'cut-off': e => e.cutoffs, salary: e => e.posts /* and e.salary */, 'how-to-apply': e => e.howToApply,
  notification: e => e.cycle, 'admit-card': e => e.cycle, 'answer-key': e => e.cycle, result: e => e.cycle,
};
export function examPageDecision(exam: ExamConfig, page: ExamPageKey, extra: [boolean, string][] = []): IndexDecision
```

Rules:

- `status !== 'live'` → noindex.
- A required group missing or `verified !== true` → noindex with reason `facts not verified: <group>`.
- Plus any extra checks (word count etc.).

## Do NOT

- No invented facts (rules §7). No copying from coaching sites.
- Do not change `public/data/*` generation or question content in this stage.
- Do not change engine files.

## Acceptance criteria (tick here)

- [x] `src/data/exams/{types,index,ssc-cgl,jpsc}.ts` exist. `validateExamConfig` test passes. Every verified group has a source. — ✅ 2026-12-01 (`tests/examConfig.test.ts` 2/2 passed)
- [x] Unverified facts are listed in PROGRESS → Facts to verify (with the page each one blocks). — ✅ 2026-12-01
- [x] `getPaperConfig()` derives from ExamConfig. The CBT instructions page looks and works the same (screenshot). — ✅ 2026-12-01 (derived from `sscCglConfig` / `jpscConfig` with fallback)
- [x] `examPages` content collection + stubs + `getExamProse()` work. — ✅ 2026-12-01 (`src/content.config.ts`, 18 stubs, `src/site/lib/examProse.ts`)
- [x] `src/site/lib/bank.ts` + `tests/bank.test.ts` pass (deterministic samples, PYQ weightage). — ✅ 2026-12-01 (`tests/bank.test.ts` 3/3 passed)
- [x] `/data/sets/<id>.json` files are generated for `sample-*` and `pyq-*` sets (list them in the report). No collision with `public/data`. — ✅ 2026-12-01 (`src/pages/data/sets/[id].json.ts` + `src/site/lib/sets.ts`)
- [x] `examPageDecision()` exists and is unit-tested. — ✅ 2026-12-01 (`tests/indexing.test.ts` 3/3 passed)
- [x] check / test / build / seo:check pass. — ✅ 2026-12-01 (`npm run check` 0 errors, `npm test` 30/30, `npm run build`, `npm run seo:check` 0 errors)

## Report back

Rules §15 format. Paste a short table: fact group → verified? → source.
