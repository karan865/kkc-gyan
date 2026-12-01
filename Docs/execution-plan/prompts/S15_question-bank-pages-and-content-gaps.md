# S15 — Shared question bank pages `/questions/<topic>/` + filling empty topics safely

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first (§7 on questions).
> **Phase 2 · Depends on: S14 · Size: L · 👤 owner review of generated questions**

## Why

Two goals:

1. **Exam-neutral topic pages** (plan §4.4), e.g. `/questions/percentage/`. They rank for topic searches ("average questions for ssc" is 6,600/mo, KD 23) and every future exam (CHSL, MTS, GD…) reuses them, so new exams start with content.
2. **Fill the empty topics** the plan found:
   - Maths: average, time & work, simple interest, data interpretation;
   - Reasoning: venn diagram;
   - English: direct-indirect, fill in the blanks, cloze test, reading comprehension;
   - GA: static GK (only 2 questions);
   - SSC Tier 2: reasoning / English / GA / computer;
   - several JPSC GS1 sub-topics.

   Done **without** putting wrong answers in front of students.

## 👤 Owner inputs needed

- Approval to add generated practice questions after review (`OWNER_INPUTS.md` §C).
- **The owner reviews every batch** before it goes into the bank (Task 4).

## Read before coding

- `public/data/hierarchy.json` (topic slugs and counts), `src/site/lib/bank.ts`, `src/site/seo/indexing.ts`, `src/site/content/*`
- `scripts/build-data.mjs`: source parsers S1–S8 and the record validation. You will add **S9** for generated questions.
- Keyword plan: `SSC/SSC_PAGE_PLAN.md` §4 (`/questions/…` blocks); README "Research next" topic seeds

## Part A — Topic pages

### 1. Public topic catalogue: `src/data/topics.ts`

Map each hierarchy topic slug to a public slug, names and subject group. Use clean URL slugs, for example:

| Hierarchy slug | Public slug |
|---|---|
| `percentage` | `percentage` |
| `profit_loss` | `profit-and-loss` |
| `time_speed_distance` | `time-speed-distance` |
| `number_system` | `number-system` |
| `coding_decoding` | `coding-decoding` |
| `blood_relations` | `blood-relations` |
| `one_word_substitution` | `one-word-substitution` |
| `synonyms_antonyms` | `synonyms-antonyms` |
| `polity` | `indian-polity` |
| `history` | `indian-history-gk` |
| `prelims-gs1-hist-ancient` | `ancient-indian-history` |

Rules:

- Merge topics that are the same concept across exams into one public topic (e.g. SSC `polity` + JPSC `prelims-gs1-pol-const` → `indian-polity`) with a `sources: string[]` list.
- **Leave out Jharkhand topics.** They go to `/jharkhand-gk/` in S16.
- Subject hubs: `maths`, `reasoning`, `english`, `general-awareness`, `indian-history`, `indian-geography`, `indian-economy`, `general-science`.
- Test: every mapped hierarchy slug exists; public slugs are unique; no slug collides with reserved words.

### 2. Pages

| URL | File |
|---|---|
| `/questions/` | `src/pages/questions/index.astro` |
| `/questions/<subject-hub>/` and `/questions/<topic>/` | one route file `src/pages/questions/[slug].astro` |

The subject hubs and topics share the `/questions/` namespace. Generate both from that single route file: its `getStaticPaths()` returns hubs + topics with a `kind` prop and **throws at build time if any slug clashes**. The file renders a hub layout or a topic layout depending on `kind`.

**Topic page content:**

1. H1 "<Topic> Questions with Answers & Explanations (SSC, JPSC & Other Exams)" — main keyword "<topic> questions".
2. Short original concept note:
   - Maths: 150–300 words of concept + key formulas, e.g. average = sum/count with 2 worked examples;
   - English/Reasoning: rules + tips;
   - GK: what is asked.

   Store it in `src/content/topics/<slug>.md` (new collection `topicNotes`).
3. `StatPills`: questions, PYQs, exams that ask it (from the merged sources), difficulty split.
4. **15 questions** (PYQ + explained first) via `QuestionPreviewList`, plus "Practise 10 more" / "Practise 25" (set or `routes.app.practice({ topicId })`).
5. "Asked in": exam chips → each exam's subject practice page.
6. Related topics (same subject hub) and links to exam syllabus rows.

**Gate** (S03 thresholds): ≥ 30 questions **and** ≥ 10 explained. Otherwise:

- noindex;
- left out of the sitemap;
- listed on hubs as "Coming soon" without a link.

### 3. Links into topic pages

- S06 syllabus rows: add a "Learn & practise" link to the topic page when indexable.
- S08 subject pages: topic names link to topic pages.
- Footer: link `/questions/`.

## Part B — Filling content gaps (safe workflow)

### 4. Generation workflow (strict)

1. **Plan.** Write `data-src/generated/PLAN.md`: per empty/thin topic, target count (≥ 40 per topic; Tier 2 sections enough for 2 full Tier 2 mocks), difficulty mix (40% Easy, 40% Medium, 20% Hard), exam level.
2. **Maths = template generators, not free text.** For numeric topics, write small generator functions in `scripts/generators/<topic>.mjs` that:
   - create the question from random parameters;
   - **compute** the correct answer in code;
   - build three plausible wrong options (common-mistake formulas);
   - write a step-by-step explanation from the same numbers.

   Topics: average, simple interest, compound interest, time & work, percentage, ratio, DI tables with computed answers.

   This guarantees correct answers. Seed the RNG; never emit duplicate stems.
3. **English / Reasoning / GK = drafted text + review.**
   - Draft questions in the same JSON shape.
   - **Static GK:** every item needs a `sourceNote` (where the fact can be checked, e.g. an official site) so the reviewer can verify it.
   - **No current affairs here** (S24 handles that).
4. **Output format.** `data-src/generated/<subjectSlug>/<topicSlug>.json`, each item:
   ```json
   { "subjectSlug": "quantitative-aptitude", "topicSlug": "average", "questionText": "…",
     "optionA": "…", "optionB": "…", "optionC": "…", "optionD": "…", "correctAnswer": "B",
     "explanation": "step-by-step …", "difficulty": "Medium", "questionType": "PRACTICE",
     "source": "GEN-2026-12", "sourceNote": "", "reviewedOn": null }
   ```
5. **Automatic QA.** `scripts/qa-generated.mjs` must pass before review:
   - 4 distinct options;
   - answer in A–D;
   - explanation ≥ 60 chars;
   - no duplicate stem vs the existing bank (reuse `normaliseText` from `build-data.mjs`);
   - numbers in the explanation's final answer match the correct option (maths);
   - no "PYQ" anywhere;
   - Hindi fields absent or complete.
6. **👤 Owner review.**
   - Generate `data-src/generated/_review/<topic>.md`: a numbered table of question → options → answer → explanation.
   - The owner marks rejects or edits in that file, or replies in chat.
   - Apply the edits, then set `reviewedOn: "YYYY-MM-DD"` for approved items.
   - **Only items with `reviewedOn` are built.**
7. **Pipeline.**
   - Add parser **S9** in `scripts/build-data.mjs`: read `data-src/generated/**/*.json`, include items where `reviewedOn` is set, `questionType: 'PRACTICE'`.
   - Keep `source` in the record (new optional field `source`; strip when absent).
   - BUILD_REPORT shows an S9 row.
   - The existing S1–S8 output must be byte-identical (diff the question files before/after, excluding new S9 records).

### 5. After content lands

- Rebuild: topic counts update, more topic pages pass their gates automatically, empty syllabus rows become practice links.
- Tier 2 mocks: only when every Tier 2 section has ≥ 2× its quota, add the Tier 2 page (S09 note) and the blueprint (that is an engine additive change; ask the owner, follow S09's pattern).

## Do NOT

- Never label generated questions as PYQ. Never publish unreviewed questions.
- Don't paraphrase questions from coaching sites or books. Write new ones.
- No Jharkhand topics here (S16).

## Acceptance criteria (tick here)

- [x] `src/data/topics.ts` + test; `/questions/`, subject hubs and topic pages generated; gates applied — ✅ 2026-12-01 (70 topic/hub routes: indexable hubs `english`, `general-awareness`, `general-science`, `indian-economy`, `indian-geography`, `indian-history`, `maths`, `reasoning`; indexable topics `geometry` 92/83 explained, `profit-and-loss` 73/25, `trigonometry` 63/62; 59 topics noindex for coverage or missing curated note).
- [x] Syllabus and subject pages link to indexable topic pages — ✅ 2026-12-01 (`links:check`, 0 broken).
- [x] `data-src/generated/PLAN.md`, generators for numeric topics, `qa-generated.mjs`, review files — ✅ 2026-12-01 (280 drafts pass QA; 5–6 templates/topic, 16/16/8 difficulty mix, and independent 10/10 random answer checks/topic).
- [!] Owner-approved batches built via parser S9 (counts per topic in the report). Existing S1–S8 build-data hash is unchanged (`c7c81d47fa89`). — ⚠️ 2026-12-01 (regenerated batch awaits owner review; no parser or generated bank records added).
- [!] check / test / build / seo:check / links:check pass. Screenshots of 2 topic pages + the `/questions/` hub. — ⚠️ 2026-12-01 (all automated checks pass; browser screenshots unavailable; open `/questions/`, `/questions/geometry/`, and `/questions/profit-and-loss/` with `npx astro preview`).

## Report back

Rules §15 format + table: topic → before → after → indexable?
