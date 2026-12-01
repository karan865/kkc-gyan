# SEO-02 — De-duplicate questions, make templated pages genuinely unique

> For the coding agent. Read `Docs/seo-safety/01_NEVER_DO.md`, `02_MUST_DO.md`, `03_AUDIT_2026-12-02.md` first.

## Goal

Fix audit findings #1, #2, #3 and #17, so that `/q/`, `/questions/*` and the other templated pages can later pass `seo:guard`:

- boilerplate ≤ 0.40;
- no near-duplicate pair ≥ 0.50;
- each question has one primary indexable home.

**Do not change question IDs or answers.**

## Tasks

### 1. One primary home per question

Write `src/site/lib/questionHome.ts`. The primary home is:

- the PYQ year-subject page for PYQs;
- else the indexable `/questions/<topic>/` page;
- else the `/q/` page once phase 3 allows it.

On every **other** page that previews the question:

- show the question, the options and the correct answer;
- replace the full explanation with a one-line "Full explanation →" link to the primary home (when it is indexable).

Never show the same full explanation on more than one indexable page. Add a test.

### 2. `/q/` selection v2 (for phase 3; implement now, pages stay noindex)

In `src/site/lib/questionPages.ts`:

- explanation ≥ 300 chars, not answer-only, not a clone (`cloneOf`), not generated (unless reviewed);
- **near-duplicate facts removed:** compute shingle Jaccard on (question + correct option + explanation) between candidates; for any pair ≥ 0.45 keep only the best one;
- Jharkhand GK style variants ("JPSC-style", "Reverse association", "Statement-Based", "Contextual" …) of one fact count as duplicates;
- prefer PYQs; spread across topics; cap 50 pages per batch (`Q_BATCH = 1`, batch size 50).

### 3. `/q/` template trimmed to unique content

- The main content is: question, options, answer, explanation, source line, topic link, one "practise similar" button, max 3 related links.
- Remove the generic paragraphs repeated on every page. Target boilerplate share ≤ 0.35, measured by the guard.

### 4. `/questions/<topic>/` intros

- Replace the shared intro sentence(s) with a topic-specific intro generated from that topic's real data (question count, PYQ years, top sub-concepts) **plus** its note.
- No sentence of ≥ 6 words may appear on more than 2 topic pages (guard check).

### 5. `/questions/<subject-hub>/`

- One real hub intro per subject (what the subject covers in SSC/JPSC, how to use the topics).
- List only live topics as cards; show coming-soon topics as a single collapsed line ("12 more topics coming soon").
- The hub becomes indexable only in phase 2, and only if it passes the guard.

### 6. Exam-neutral sectional pages `/mock-test/<subject>/` (phase 3)

Either make them genuinely different (cross-exam subject page: which exams test this subject, topic-wise practice links across exams, a note on how the subject differs by exam) **or** delete them and 301 to `/ssc-cgl/mock-test/<subject>/`. Choose one and record it in PROGRESS Decisions. Recommended: 301 while only one exam exists.

### 7. PYQ page-n similarity

`/ssc-cgl/previous-year-papers/2024/english/2/` vs `/3/` (0.55–0.57) come from repeated instruction text. Collapse the repeated instructions into one line. If any page-n still fails the guard, set it to noindex (page 1 stays indexable).

### 8. Report

Before/after:

- boilerplate share per template;
- near-duplicate pair counts;
- how many questions are fully explained on ≥ 2 indexable pages (target 0).

## Acceptance

- [ ] Primary-home rule implemented and tested; no full explanation duplicated across indexable pages.
- [ ] `/q/` v2 selection: no candidate pair ≥ 0.45; template boilerplate ≤ 0.35 (pages stay noindex until phase 3).
- [ ] Topic intros unique; subject hubs rebuilt; common sectional decision applied.
- [ ] All checks green + `seo:guard` (once SEO-05 exists); CHANGELOG row; commit `seo(SEO-02): one home per question, unique templates`.
