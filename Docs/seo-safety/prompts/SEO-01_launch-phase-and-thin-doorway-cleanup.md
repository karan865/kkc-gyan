# SEO-01 — Launch phase control + remove thin/doorway pages from the index

> For the coding agent. Project root: `mrmatch-backlinks-files/`. Read first:
> `Docs/seo-safety/01_NEVER_DO.md`, `02_MUST_DO.md`, `03_AUDIT_2026-12-02.md`, `04_LAUNCH_GATE.md`, and `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md`.

## Goal

At launch, only ~90–120 strong pages are indexable (audit, "Expected indexable set"). Templated, near-duplicate and doorway-like pages stay built and usable, but are `noindex`, out of the sitemap, and not linked from indexable pages. Their types are switched on later through a single phase setting.

## Tasks

### 1. `src/site/seo/launchPhase.ts`

```ts
export type PageType =
  | 'home' | 'exams' | 'exam-hub' | 'trust' | 'editorial'
  | 'exam-mock' | 'exam-sectional' | 'sample-paper' | 'common-mock-hub' | 'common-sectional' | 'ssc-mock-hub'
  | 'practice-hub' | 'subject-practice' | 'pyq-hub' | 'pyq-year' | 'pyq-year-subject' | 'pyq-year-subject-page-n'
  | 'daily-quiz' | 'daily-quiz-hub' | 'tool-hub' | 'tool-preset'
  | 'questions-hub' | 'questions-subject-hub' | 'questions-topic' | 'q-page'
  | 'jharkhand-gk-hub' | 'jharkhand-gk-topic' | 'hindi' | 'books' | 'embed-info'
  | 'fact-page' | 'update-page' | 'marks-calculator' | 'current-affairs' | 'mobile-app' | 'notes';
export const LAUNCH_PHASE: 1 | 2 | 3 = 1;
export const PHASE_TYPES: Record<1 | 2 | 3, PageType[]> = { /* see 04_LAUNCH_GATE.md Part 2 */ };
export const phaseAllows = (t: PageType) => PHASE_TYPES[LAUNCH_PHASE].includes(t);
```

- **Phase 1 allows:** home, exams, exam-hub, trust, editorial, exam-mock, exam-sectional, sample-paper, common-mock-hub (`/mock-test/` only), practice-hub, subject-practice, pyq-hub, pyq-year, pyq-year-subject, pyq-year-subject-page-n (still subject to the guard), daily-quiz, daily-quiz-hub, tool-hub, tool-preset (still subject to the facts gate), questions-hub, questions-topic (still subject to SEO-02 uniqueness), jharkhand-gk-hub, jharkhand-gk-topic, fact-page (still subject to the facts gate), mobile-app.
- **Phase 2 adds:** hindi, questions-subject-hub, books, update-page, notes.
- **Phase 3 adds:** q-page, common-sectional, ssc-mock-hub, embed-info, current-affairs, marks-calculator. Each of these still has its own gates.

### 2. Wire it into every page

- Every page passes its `PageType` to the index decision: extend `decide()` / `examPageDecision()` with `[phaseAllows(type), 'not in launch phase']`.
- Grep all `src/pages/**` and give each page a type. Add a test that every built indexable page declares a type, e.g. via `<meta name="kkc-page-type">`, which `seo:guard` also reads.

### 3. Don't link noindex pages from indexable pages

- **`/mock-test/` hub:** subject cards link to the **exam** sectional pages (`/ssc-cgl/mock-test/<subject>/`), not to `/mock-test/<subject>/`.
- **Topic pages and PYQ pages:** while `q-page` is not allowed, don't render links to `/q/` pages.
- **`/questions/` hub and exam pages:** link subject hubs only when `questions-subject-hub` is allowed. Otherwise link the live topics directly.
- **Exam hubs, footer, home:** no links to books, Hindi, `/ssc/mock-test/` or `/embed-quiz/` while they are not allowed. The Hindi language switcher appears only when the Hindi twin is indexable.
- **hreflang:** emit en/hi alternates only when **both** pages are indexable (update `hindiTwinPath()` usage in `SiteLayout`).
- **App CTAs** (`/app/...`) are fine; they are noindex by design.

### 4. Sitemap

The HTML sitemap integration already skips noindex pages. Verify the new URL list (expected ~90–120) and paste it in the report grouped by type.

### 5. Log it

Add a row to `Docs/seo-safety/CHANGELOG.md` with the before/after indexable count.

## Acceptance

- [ ] `launchPhase.ts` exists; every page declares a type; a test enforces it.
- [ ] Phase 1 indexable set is ~90–120 URLs (list attached); the `/q/`, common sectional, `/ssc/mock-test/`, books, Hindi and `/embed-quiz/` pages are noindex and not in the sitemap.
- [ ] No indexable page links to a noindex page (`links:check` extended or guard check); hreflang only between indexable pairs.
- [ ] All checks green (`check`, `test`, `build`, `seo:check`, `links:check`, `parity:check`); CHANGELOG updated; commit `seo(SEO-01): launch phase + noindex templated/doorway pages`.
