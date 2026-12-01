# S16 — Jharkhand GK hub (`/jharkhand-gk/`) + filling JPSC Prelims Paper 2 by re-tagging

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 2 · Depends on: S15 · Size: M · 👤 owner spot-check**

## Why

Our strongest original content is **Jharkhand GK: 1,056 questions, 996 with Hindi**. Few sites have this much bilingual Jharkhand material, and four exams use it: JPSC, JSSC CGL, Jharkhand Police and JPSC CDPO. One strong `/jharkhand-gk/` cluster beats four thin copies (plan JPSC §5).

The problem today:

- The questions sit in **GS1 → "Jharkhand-Specific Awareness"** (one topic, `prelims-gs1-jh-gk`).
- **Prelims Paper 2 (all Jharkhand) is thin:** most GS2 sub-topics have 0–19 questions, so Paper 2 mocks and practice are weak.

## 👤 Owner inputs needed

- Spot-check 50 random re-tag decisions (Task 2).
- Optional: check Semrush volumes for the "Jharkhand GK" seeds listed in `filtered-keywords/README.md` → "Research next", so titles use the best phrasing.

## Read before coding

- `public/data/hierarchy.json`: GS2 subjects/topics (`prelims-gs2-history` → munda, nagvanshi, parha, manjhi, manki, dhoklo, jatiya; `prelims-gs2-movement`, `-identity`, `-folk`, `-literature`, `-educational`, `-sports`, `-land-laws` (cnt, spt, other), `-econ-dev`, `-industrial-policies`, `-industries`, `-schemes`, `-forest`, `-env`, `-disaster`, `-current`)
- `public/data/questions/prelims-gs1-jharkhand.json` (1,056 questions, many with `_hi`)
- `scripts/build-data.mjs` (dedup key = `subject|normalised stem`; record shape)
- `src/engine/mockBlueprints.ts` (read only: Paper 1 uses `prelims-gs1-jharkhand` as a section; Paper 2 uses GS2 subjects with non-strict quotas)
- `JPSC/JPSC_PAGE_PLAN.md` §5 and §7; `src/data/topics.ts` (S15)

## Decision: clone, don't move

- **Moving** questions out of GS1 would starve the Paper 1 mock section.
- **Cloning:** a question tagged to a GS2 topic gets a **clone record** in the GS2 subject. It has a new stable `_id` and `cloneOf: <originalId>`.
- The engine needs no change: Paper 2 mocks and GS2 practice just find more questions.

Trade-off (write it in the Decisions log): a student can meet the same question in a GS1 session and a GS2 session, tracked as two attempts. That is acceptable, because both papers really ask the same facts.

## Tasks

### 1. Classifier → mapping file

`scripts/retag/jharkhand-gs2.mjs` produces `data-src/jpsc/retag/jharkhand-gk-to-gs2.json`: `{ "<questionId>": "<gs2TopicSlug>" | null }`.

- **Step A, rules.** Keyword rules on the English + Hindi text, kept in the script with comments. Examples:
  - Munda/Manki/Parha/Manjhi/Dhoklo → the matching history topic;
  - CNT/Chotanagpur Tenancy → `prelims-gs2-land-cnt`; SPT/Santhal Pargana Tenancy → `prelims-gs2-land-spt`;
  - Birsa/Ulgulan/Tana Bhagat/Hul/Sido-Kanhu/Jharkhand Party/15 November 2000 → movement topics;
  - Sarhul/Karma/Chhau/Paika/Mandar/Nagpuri → folk;
  - Netarhat/Betla/Dalma/Hazaribagh sanctuary → forest/env;
  - coal/mica/iron ore/uranium/Jaduguda/HEC/Bokaro → industries;
  - scheme names → schemes;
  - Jaipal Singh/hockey/archery → sports;
  - BIT Mesra/IIT-ISM/XLRI → educational.
- **Step B, leftovers.** Classify by reading each question; you may use your own judgement as the model. Output `null` when unsure. A question may map to **one** GS2 topic only.
- **Review report** `data-src/jpsc/retag/REVIEW.md`:
  - counts per topic;
  - 50 random mappings (question text + assigned topic) for the 👤 owner spot-check;
  - the list of `null`s.
- The owner replies with corrections; apply them. **Don't build before the spot-check is done.**

### 2. Pipeline (additive)

- In `scripts/build-data.mjs`, after dedup: for each mapping with a topic, add a clone record:
  - `_id = 'q_' + sha1('clone|gs2|' + originalId).slice(0, 12)`;
  - `subjectId/topicId/stageId/paperId` of the GS2 topic;
  - all text fields copied;
  - `cloneOf: originalId`.
- Hierarchy counts update automatically.
- BUILD_REPORT gets a "Re-tag clones" line.
- Existing records unchanged (diff proof).

### 3. Bank helpers aware of clones

`bank.ts`:

- `getQuestions()` gets an option `dedupeClones` (default **true** for page rendering): when a page lists GS1 + GS2 together, show each question once.
- Topic stats count originals once.

### 4. Pages: `/jharkhand-gk/` cluster

- **Topic list** (GS2 sub-topics grouped into readable public topics, defined in `src/data/jharkhandTopics.ts`):
  - history-of-jharkhand (incl. tribal self-governance systems);
  - jharkhand-movement-and-freedom-fighters;
  - tribes-of-jharkhand;
  - folk-culture-festivals-and-dance;
  - literature-and-authors;
  - education-institutions;
  - sports;
  - land-laws-cnt-spt;
  - economy-and-development;
  - industries-and-minerals;
  - government-schemes;
  - forests-wildlife-and-environment;
  - disaster-management;
  - jharkhand-current-affairs (only if dated and recent).
- **`/jharkhand-gk/` hub:**
  - H1 "Jharkhand GK — 1000+ Questions with Answers (Hindi & English)", using the real count;
  - intro;
  - topic cards with counts;
  - 10 sample questions;
  - links to JPSC hub/practice/mocks;
  - "Used for: JPSC, JSSC CGL, Jharkhand Police, JPSC CDPO" — exam chips, linked only when that exam is live.
- **`/jharkhand-gk/<topic>/`:**
  - short original notes (200–400 words, `src/content/topics/jharkhand-<topic>.md`);
  - 15 questions via `QuestionPreviewList` (Hindi + English shown together **on this cluster only** as a compact bilingual block, since the audience reads both);
  - "Practise these" sets;
  - related topics.
  - Gate: ≥ 30 questions & ≥ 10 explained.
- The JPSC practice/syllabus pages link the matching Jharkhand GK topics. `examPagesFor('jpsc')` shows "Jharkhand GK" in the subnav.
- S17 decides whether the separate `/hi/jharkhand-gk/…` versions are needed. Note the choice there.

### 5. Paper 2 mock check

After the rebuild, start a JPSC Paper 2 mock and confirm it now fills all sections much better (screenshot of section counts, before/after).

## Do NOT

- Do not edit question text or answers. Do not move originals.
- No engine changes.

## Acceptance criteria (tick here)

- [x] Mapping file + REVIEW.md; owner spot-check done and corrections applied (record the date in `OWNER_INPUTS.md` §C or PROGRESS).
- [x] Clones built with stable IDs + `cloneOf`; existing records unchanged; BUILD_REPORT updated.
- [x] GS2 topic counts before → after table in the report; Paper 2 mock fills properly.
- [x] `/jharkhand-gk/` hub + topic pages generated with gates; linked from JPSC pages.
- [x] check / test / build / seo:check / links:check pass. Screenshots (hub + one topic page, desktop + mobile).

## Report back

Rules §15 format.
