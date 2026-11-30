# 02 — Data Migration: Rebuilding the Question Bank as Static JSON

> MongoDB can **not** be used as the source of questions or topics (see `01_APP_ANALYSIS.md §9`). Everything below is built from **local files** that are already in the repo.

---

## 1. Strategy

1. **Copy** all raw source files into `Astro-App/data-src/` (so the web app repo is self-contained and Cloudflare can build it without `../backend`).
2. Write **one Node script** `Astro-App/scripts/build-data.mjs` (plain ESM, no TS runtime needed; `tsx` is fine if you prefer TS) that parses every source, normalises it, maps it onto the canonical hierarchy, de-duplicates, validates and writes `Astro-App/public/data/**`.
3. Run it via `npm run build:data`, and also as `prebuild` so `npm run build` always regenerates data.
4. Commit `data-src/`. `public/data/` may be committed too (makes Cloudflare builds faster and diffs reviewable). Pick one and write it in the checklist notes.

## 2. Source inventory (verified 2026-11-30)

| ID | Source path (repo root) | Copy to `data-src/` | Format | Count | Exam → subject |
|---|---|---|---|---|---|
| S1 | `backend/content/questions/{quant,reasoning,english,general_awareness}/*.json` | `ssc/tier1/<folder>/<topic>.json` | JSON array: `{questionText, options[4], correctAnswerIndex 0-3, explanation, difficulty, questionType, year, exam}` | **1,643** (quant 417, reasoning 415, english 425, GA 386) | SSC Tier-1 (see §4.1) |
| S2 | `backend/src/services/questionsData.ts` | `ssc/tier1/seed-questionsData.ts` | TS arrays `PROFIT_LOSS_QUESTIONS`, `REASONING_ANALOGY_QUESTIONS`, `ENGLISH_QUESTIONS`, `GENERAL_AWARENESS_QUESTIONS` with `optionA..D`, `correctAnswer`, `explanation`, `difficulty` | 86 | SSC Tier-1 (mostly duplicates of S1 — de-dup) |
| S3 | `backend/docs/question_papers/new questions.md` | `ssc/tier2/maths-tier2.md` | Markdown: `#### Q<n>. text` / `- **(A)** opt` … / `**Answer:** (A) …` / `**Explanation:** …` (multi-line, **contains LaTeX `$…$`**) | **265** | SSC Tier-2 `ssc-t2-maths` |
| S4 | `backend/content/jpsc/paper1/*.json` (identical data also in `backend/src/content/jpsc/paper1/*Data.ts` — use the JSON) | `jpsc/paper1-legacy/*.json` | JSON: `{subjectSlug (legacy), topicSlug (legacy), questionText, options[4], correctAnswerIndex, explanation, difficulty, questionType, sourceType, year}` | **600** | JPSC Prelims GS-I (map, §4.3) |
| S5 | `backend/src/content/jpsc/paper2/paper2Data.ts` | `jpsc/paper2-legacy/paper2Data.ts` | TS array `PAPER_2_QUESTIONS`: `{subjectSlug (legacy), topicSlug, questionText, optionA..D, correctAnswer, explanation, difficulty, …}` | **103** | JPSC Prelims GS-II (map, §4.4) |
| S6 | `backend/jpsc questions/history of india/1. ancient india/jpsc_history_ancient_india_batch1.md` | `jpsc/history/ancient-1.md` | Markdown: `## Question N` / `**English:**` / `**Hindi:**` / `- A. …` / `**Correct Answer:** A` / `**Difficulty:**` / `**Question Type:**` (no explanation) — parser exists in `backend/src/scripts/importJpscHistory.ts` | 100 | GS-I History → Ancient |
| S7 | the other 8 files in `backend/jpsc questions/history of india/**` (`*_batch2.md`, `*_batch3.md`, medieval 1–3, modern 1–3) | `jpsc/history/<period>-<n>.json` | **JSON array despite `.md` extension**: full bilingual `{questionText, questionText_hi, optionA..D, optionA_hi..D_hi, correctAnswer, explanation, explanation_hi, difficulty, questionType}` | 800 | GS-I History → Ancient/Medieval/Modern by folder |
| S8 | `backend/jpsc questions/jharkhand GK/1.md … 10.md` | `jpsc/jharkhand-gk/<n>.md` | Markdown: `## Q<n>. English text` / `**हिंदी:** …` / `**A.** English / हिंदी` … / `**Correct Answer:** A` / `**Explanation (English):**` / `**व्याख्या (हिंदी):**` / `**Difficulty:**` | **1,000** | GS-I `prelims-gs1-jharkhand` |
| H1 | `Astro-App/Docs/reference/hierarchy-snapshot.json` | `hierarchy/snapshot.json` | exams, stages, papers, active subjects (from MongoDB) | 2 / 4 / 15 / 59 | hierarchy |
| H2 | `backend/content/subjects.json`, `backend/content/topics.json` | `hierarchy/ssc-tier1-*.json` | SSC Tier-1 subjects & 40 topics (with `aliases`) | 4 / 40 | hierarchy |
| H3 | `backend/src/scripts/seedFullJPSCPDF.ts` | `hierarchy/seedFullJPSCPDF.ts` | `upsertSubject(...)` / `upsertTopic(...)` calls = canonical JPSC subjects + topics (+ questionCount/marks) | – | hierarchy |
| H4 | `backend/src/scripts/seedMainsAndStages.ts` | `hierarchy/seedMainsAndStages.ts` | SSC Tier-2 subjects (no topics) | 5 | hierarchy |

Expected raw total ≈ **4,600** questions before de-duplication. Not usable (no answers): `backend/docs/question_papers/1_…4_*_Questions.md` (2,387 SSC questions exported earlier **without** answers) — ignore, but log in the report how many of those stems are missing from S1 (informational only).

Hindi availability: S6/S7/S8 are bilingual; S1–S5 are English only (the UI already falls back to English when `_hi` fields are missing).

## 3. Canonical hierarchy (`public/data/hierarchy.json`)

Build it from H1–H4:

- **Exams**: `ssc-cgl`, `jpsc` (from snapshot; keep `name`, `slug`, `order`, `icon`).
- **Stages**: from snapshot (`tier-1`, `tier-2`, `prelims`, `mains` with `order`).
- **Papers**: keep only papers referenced by an included subject or by a mock blueprint: `tier-1`, `tier-2-paper-1`, `gs-1`, `gs-2`, `mains-paper-1`, `mains-paper-2`, `mains-paper-5`, `mains-paper-6` (+ scoring, durationMinutes, totalQuestions, order).
- **Subjects**: all `isActive` subjects of the snapshot, **with one rename**: snapshot has `jpsc-history` (active, paper `gs-1`) while H3 and the mobile `SUBJECT_METAS` use **`prelims-gs1-history`** ⇒ emit `prelims-gs1-history`. Keep `name, slug, order, description, questionCount, marks, marksPerQuestion, totalMarks, marksSpecifiedByPDF, questionCountSpecifiedByPDF`.
- **Topics**:
  - SSC Tier-1: the 40 topics of `topics.json` (slug, name, order, aliases).
  - SSC Tier-2: `ssc-t2-maths` gets topics from S3 batch/section headings: `t2-algebra` (Algebra), `t2-geometry-mensuration` (Geometry & Mensuration), `t2-arithmetic` (Arithmetic), `t2-trigonometry` (Trigonometry & Heights and Distances), `t2-number-system` (Number System & Simplification), `t2-profit-loss` (Profit, Loss & Discount), `t2-time-speed-distance` (Time, Speed & Distance). Every other Tier-2 subject gets one topic `<subjectSlug>-all` named "All Topics".
  - JPSC: every `upsertTopic(subjectVar._id, …, '<slug>', '<name>', order, meta)` in H3 (parse with a regex over the file text, resolving `subjectVar` to the slug of its `upsertSubject` line). Keep `questionCount/marks/qSpec/mSpec` meta → `questionCount`, `marks`, `questionCountSpecifiedByPDF`, `marksSpecifiedByPDF`.
  - Any included subject that ends up with zero topics gets `<subjectSlug>-all` "All Topics".

**IDs on the web**: use slugs as IDs. `subject._id = subject.slug`, `topic._id = topic.slug` (prefix topic slugs with the subject slug if a collision occurs — log it). The mobile screens only pass IDs around, so slugs work everywhere.

Populated shape on output (same shape the mobile `Subject`/`Topic` types expect):

```jsonc
// hierarchy.json
{
  "version": "2026-11-30T00:00:00Z",           // build timestamp
  "exams":  [{ "_id": "ssc-cgl", "slug": "ssc-cgl", "name": "SSC CGL", "icon": "🏆", "order": 1 }],
  "stages": [{ "_id": "tier-1", "examId": "ssc-cgl", "slug": "tier-1", "name": "...", "order": 1 }],
  "papers": [{ "_id": "tier-1", "examId": "ssc-cgl", "stageId": "tier-1", "slug": "tier-1", "name": "Tier 1 - Objective",
               "order": 1, "durationMinutes": 60, "totalQuestions": 100,
               "scoring": { "correctMarks": 2, "wrongMarks": 0.5, "unansweredMarks": 0 } }],   // store |wrongMarks|
  "subjects": [{ "_id": "quantitative-aptitude", "slug": "quantitative-aptitude", "name": "Quantitative Aptitude",
                 "order": 1, "isActive": true,
                 "examId":  { "_id": "ssc-cgl", "name": "SSC CGL", "slug": "ssc-cgl", "icon": "🏆", "shortName": "SSC" },
                 "stageId": { "_id": "tier-1", "name": "Tier 1", "slug": "tier-1", "order": 1 },
                 "paperId": { "_id": "tier-1", "name": "Tier 1 - Objective", "slug": "tier-1", "order": 1 },
                 "totalQuestions": 417, "questionCount": 25, "marks": 50, "...": "..." }],
  "topics": [{ "_id": "percentage", "subjectId": "quantitative-aptitude", "slug": "percentage", "name": "Percentage",
               "order": 1, "isActive": true, "totalQuestions": 13, "questionCount": null, "marks": null,
               "questionCountSpecifiedByPDF": false, "marksSpecifiedByPDF": false,
               "difficultyCounts": { "Easy": 5, "Medium": 6, "Hard": 2 } }]
}
```

`examId/stageId/paperId` on subjects are **populated objects** because `SubjectsScreen` reads `s.examId.slug`, `s.stageId.slug`, `s.paperId.slug/name/order`.

## 4. Mapping rules

### 4.1 SSC Tier-1 (S1, S2)

| Folder | Subject slug |
|---|---|
| `quant` | `quantitative-aptitude` |
| `reasoning` | `reasoning` |
| `english` | `english` |
| `general_awareness` | `general-awareness` |

Topic slug = file name without `.json` (all match `topics.json`; resolve via `aliases` if needed). Options: `options[i]` → `optionA..D`; `correctAnswer = "ABCD"[correctAnswerIndex]`.

S2 mapping: `PROFIT_LOSS_QUESTIONS` → `quantitative-aptitude/profit_loss`; `REASONING_ANALOGY_QUESTIONS` → `reasoning/analogy`; `ENGLISH_QUESTIONS` → keyword-classify (synonym/antonym → `synonyms_antonyms`, idiom/phrase → `idioms_phrases`, "one word" → `one_word_substitution`, voice → `active_passive`, error → `error_spotting`, else `sentence_improvement`); `GENERAL_AWARENESS_QUESTIONS` → keyword-classify (`polity`, `history`, `geography`, `economics`, `general_science`, else `static_gk`). Most S2 items duplicate S1 and disappear in de-dup.

### 4.2 SSC Tier-2 (S3)

Subject `ssc-t2-maths`. Topic from the nearest preceding `### 🔹 Section …` heading (Batch 1 only) or the `## 📘 Batch N: …` heading (Batches 2–7):

| Heading contains | Topic |
|---|---|
| Algebra / Polynomial | `t2-algebra` |
| Geometry / Mensuration | `t2-geometry-mensuration` |
| Arithmetic | `t2-arithmetic` |
| Trigonometry | `t2-trigonometry` |
| Number System / Simplification | `t2-number-system` |
| Profit / Loss / Discount | `t2-profit-loss` |
| Time, Speed | `t2-time-speed-distance` |

`difficulty` is not given ⇒ `"Medium"`. `**Answer:** (A) 2525` ⇒ `correctAnswer: "A"`. Explanation = all text after `**Explanation:**` until the next `---` or `####`, keep line breaks (`\n`). Keep LaTeX as is and set `"hasMath": true` on the question if the stem/options/explanation contain `$` (the UI renders it with KaTeX, `05_SCREENS_UI_SPEC.md §3`).

### 4.3 JPSC GS-I (S4, S6, S7, S8)

S4 legacy subject/topic → canonical:

| Legacy `subjectSlug / topicSlug` | Canonical subject / topic |
|---|---|
| `jpsc-history / ancient-india` | `prelims-gs1-history / prelims-gs1-hist-ancient` |
| `jpsc-history / medieval-india` | `prelims-gs1-history / prelims-gs1-hist-medieval` |
| `jpsc-history / modern-india` | `prelims-gs1-history / prelims-gs1-hist-modern` |
| `jpsc-geography / general-physical-geography` | `prelims-gs1-geography / prelims-gs1-geo-physical` |
| `jpsc-geography / economic-social-geography` | `prelims-gs1-geography / prelims-gs1-geo-economic` |
| `jpsc-polity / indian-constitution` | `prelims-gs1-polity / prelims-gs1-pol-const` |
| `jpsc-polity / public-administration` | `prelims-gs1-polity / prelims-gs1-pol-pubad` |
| `jpsc-polity / panchayati-raj` | `prelims-gs1-polity / prelims-gs1-pol-decentralization` |
| `jpsc-economy / basic-economy` | `prelims-gs1-economy / prelims-gs1-eco-basics` |
| `jpsc-economy / sustainable-development` | `prelims-gs1-economy / prelims-gs1-eco-sustainable` |
| `jpsc-economy / economic-reforms` | `prelims-gs1-economy / prelims-gs1-eco-reforms` |
| `jpsc-science / general-science` | `prelims-gs1-science / prelims-gs1-sci-general` |
| `jpsc-science / agriculture-science` | `prelims-gs1-science / prelims-gs1-sci-agri` |
| `jpsc-science / information-technology` | `prelims-gs1-science / prelims-gs1-sci-ict` |
| `jpsc-jharkhand / *` | `prelims-gs1-jharkhand / prelims-gs1-jh-gk` |
| `jpsc-current-affairs / *` | `prelims-gs1-current / prelims-gs1-cur-latest` |
| `jpsc-miscellaneous / human-rights` | `prelims-gs1-misc / prelims-gs1-misc-hr` |
| `jpsc-miscellaneous / environment-biodiversity` | `prelims-gs1-misc / prelims-gs1-misc-env` |
| `jpsc-miscellaneous / disaster-management` | `prelims-gs1-misc / prelims-gs1-misc-disaster` |
| `jpsc-miscellaneous / sports-urbanization-misc` | `prelims-gs1-misc / prelims-gs1-misc-sports` |

S6 + S7 (History of India, bilingual): folder `1. ancient india` → `prelims-gs1-hist-ancient`, `2. medival india` → `prelims-gs1-hist-medieval`, `3. modern india` → `prelims-gs1-hist-modern`; subject `prelims-gs1-history`. S6 has no explanation ⇒ explanation = `"Correct answer: <option text>"` and `explanation_hi` from `**Correct Option (Hindi):**` (`"सही उत्तर: …"`).

S8 (Jharkhand GK, bilingual) → `prelims-gs1-jharkhand / prelims-gs1-jh-gk`. Options are `English / हिंदी` — split on the **last** ` / ` into `optionX` and `optionX_hi` (if no ` / `, Hindi = English). Stem: English from the `## Q<n>.` heading line, Hindi from `**हिंदी:**`.

### 4.4 JPSC GS-II (S5)

| Legacy `subjectSlug / topicSlug` | Canonical subject / topic |
|---|---|
| `jpsc-p2-tribal-governance / munda-nagvanshi-governance` | `prelims-gs2-history / prelims-gs2-hist-munda` |
| `jpsc-p2-tribal-governance / munda-manki-dhoklo` | `prelims-gs2-history / prelims-gs2-hist-manki` |
| `jpsc-p2-tribal-governance / padha-panchayat-manjhi` | `prelims-gs2-history / prelims-gs2-hist-parha` |
| `jpsc-p2-movements-personalities / *` | `prelims-gs2-movement / prelims-gs2-mov-freedom` (`statehood-movement` → `prelims-gs2-mov-state`) |
| `jpsc-p2-land-laws / cnt-act-1908` | `prelims-gs2-land-laws / prelims-gs2-land-cnt` |
| `jpsc-p2-land-laws / spt-act-1949` | `prelims-gs2-land-laws / prelims-gs2-land-spt` |
| `jpsc-p2-geography-rivers / *` | `prelims-gs2-econ-dev / prelims-gs2-econ-dev-geo` |
| `jpsc-p2-minerals-industries / mineral-resources-mining` | `prelims-gs2-econ-dev / prelims-gs2-econ-dev-geo` |
| `jpsc-p2-minerals-industries / industrial-policies-plants` | `prelims-gs2-industries / prelims-gs2-indus-major` |
| `jpsc-p2-schemes-development / *` | `prelims-gs2-schemes / prelims-gs2-schemes-jh` |
| `jpsc-p2-forest-environment / forest-wildlife-sanctuaries` | `prelims-gs2-forest / prelims-gs2-forest-mgmt` |
| `jpsc-p2-forest-environment / environmental-issues-disaster` | `prelims-gs2-env / prelims-gs2-env-facts` |
| `jpsc-p2-culture-sports / folk-literature-dance-festivals` | `prelims-gs2-folk / prelims-gs2-folk-arts` |
| `jpsc-p2-culture-sports / sports-stadiums` | `prelims-gs2-sports / prelims-gs2-sports-jh` |
| `jpsc-p2-culture-sports / famous-personalities-awards` | `prelims-gs2-current / prelims-gs2-curr-jh` |

Verify every target slug exists in the parsed H3 topics; the script must **fail loudly** on any unmapped legacy slug.

## 5. Normalised question record

```ts
interface WebQuestion {
  _id: string;              // stable id: "q_" + first 12 hex of sha1(subjectSlug + "|" + normalise(questionText))
  examId: string;           // "ssc-cgl" | "jpsc"
  stageId: string;          // stage slug
  paperId: string;          // paper slug
  subjectId: string;        // subject slug
  topicId: string;          // topic slug
  questionText: string;  questionText_hi?: string;
  optionA: string; optionB: string; optionC: string; optionD: string;
  optionA_hi?: string; optionB_hi?: string; optionC_hi?: string; optionD_hi?: string;
  correctAnswer: "A" | "B" | "C" | "D";
  explanation: string;   explanation_hi?: string;
  difficulty: "Easy" | "Medium" | "Hard";   // normalise case: "easy" → "Easy"
  questionType?: string; year?: number; hasMath?: boolean;
}
```

- **Stable IDs are mandatory**: user progress in the browser is keyed by `_id`, so rebuilding data must not change IDs. Never use array index or random UUIDs.
- `normalise()` = lowercase, collapse whitespace, strip punctuation.
- Drop `_hi` fields that are empty strings.

## 6. De-duplication & validation (script must enforce)

1. Key = `subjectId + normalise(questionText)`. Keep the record with more fields (prefer bilingual / with explanation). Count duplicates removed per source.
2. Every question: non-empty stem, 4 non-empty **distinct** options, `correctAnswer ∈ A–D`, valid difficulty, explanation non-empty (fallback per §4.3), resolvable subject + topic.
3. Invalid records → excluded and listed in the report (do not crash, except for unmapped legacy slugs).
4. Mock feasibility check: SSC Tier-1 subjects ≥ 25 each; GS-I/GS-II pools vs blueprint quotas (`04_LOCAL_ENGINE_SPEC.md §7`) — print a table; warnings only.

## 7. Output files (`public/data/`)

```
public/data/
├── hierarchy.json                     ~50 KB: exams, stages, papers, subjects (+totalQuestions), topics (+totalQuestions, difficultyCounts)
├── manifest.json                      { version, builtAt, totalQuestions, perSubject: { [subjectSlug]: { count, file, hash } } }
└── questions/
    ├── quantitative-aptitude.json     WebQuestion[] (one file per subject that has questions)
    ├── reasoning.json
    ├── ...
    └── prelims-gs2-schemes.json
```

- One file per subject keeps each fetch small (largest will be `prelims-gs1-jharkhand` ≈ 1,060 bilingual Qs ≈ 1.5 MB raw, ~250 KB brotli). Cloudflare compresses automatically.
- Minify JSON (no pretty print). Cloudflare Pages limit is 25 MiB per file — far below.
- Use `manifest.version`/`hash` for cache busting (`?v=<hash>`).

Also write `Astro-App/data-src/BUILD_REPORT.md` on every run: per-source parsed/valid/invalid/duplicates, per-subject and per-topic counts, difficulty distribution, Hindi coverage, mock feasibility table.

## 8. Expected result (approximate — verify and record real numbers)

| Exam / subject group | Approx. questions |
|---|---|
| SSC Tier-1 (4 subjects) | ~1,640–1,730 |
| SSC Tier-2 Maths | 265 |
| JPSC GS-I History | ~990 (90 legacy + 900 bilingual, minus dups) |
| JPSC GS-I Jharkhand | ~1,060 |
| JPSC GS-I other 6 subjects | ~420 |
| JPSC GS-II | ~103 |
| SSC Tier-2 others, JPSC Mains | 0 (subjects still shown, like the mobile app) |
| **Total** | **≈ 4,500** |

## 9. Adding new questions later

Drop a new file into `data-src/` following any of the supported formats (or the simplest one: S7-style JSON with `subjectSlug` + `topicSlug` fields added), run `npm run build:data`, check `BUILD_REPORT.md`, commit, push → Cloudflare redeploys. Document this in `Astro-App/README.md` (task in Stage 9).
