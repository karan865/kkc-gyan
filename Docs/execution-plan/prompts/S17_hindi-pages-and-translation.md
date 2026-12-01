# S17 — Hindi pages (`/hi/…`, hreflang) + Hindi for the SSC question bank

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 2 · Depends on: S16 · Size: L · 👤 translation spot-check**

## Why

- 48 kept keywords (~2.2 lakh/mo) are Hindi typed in Roman letters. Many are easier than their English twins:

  | Keyword | Searches/mo | KD |
  |---|---:|---:|
  | "ssc full form in hindi" | 5,400 | 10 |
  | "jpsc syllabus in hindi" | 1,300 | 16 |
  | "ssc gd syllabus in hindi" | 5,400 | 19 |
  | "ssc cgl syllabus in hindi" | 5,400 | 24 |
  | "ssc cgl mock test in hindi" | 480 | 12 |

- JPSC aspirants are Hindi-first.
- SSC CGL is a bilingual exam, but **our SSC bank has 0 Hindi questions**.
- Google indexes languages best on **separate URLs** with hreflang, not a JS toggle (plan §4.8).

## 👤 Owner inputs needed

- Approval for machine-assisted translation with spot-checks (`OWNER_INPUTS.md` §C).
- The owner (or a Hindi-medium aspirant they trust) spot-checks 5% of each translated batch.

## Read before coding

- `src/layouts/SiteLayout.astro` (`lang`, `alternates` from S03), `src/site/content/*` (`lang` prop), `src/content.config.ts` (prose `lang`)
- `src/mobile/context/LanguageContext.tsx`, `src/site/providers/PrefsProvider.tsx` (the app's existing language preference)
- `scripts/build-data.mjs` (`_hi` fields), `public/data/questions/*.json`
- Keyword CSVs: filter `lang` = `hi (Roman)` in `filtered-keywords/*/00_*ALL-kept.csv`

## Part A — Hindi page infrastructure

### 1. Routing

- Hindi pages live under `/hi/` with the **same slugs**: `/hi/jpsc/syllabus/`, `/hi/ssc-cgl/syllabus/`.
- Create route files under `src/pages/hi/…` that reuse the same page components with `lang="hi"`.
- Don't duplicate templates: refactor each page body into a component (e.g. `SyllabusPage.astro`) used by both the EN and HI routes.

### 2. UI strings

- `src/site/i18n/en.ts` and `src/site/i18n/hi.ts`: dictionaries for every template label ("Last updated", "Show answer & explanation", "Practise these", table headers …).
- A helper `t(lang, key)`. Use natural, exam-style Hindi:
  - "पिछले वर्ष के प्रश्न" for PYQ;
  - "मॉक टेस्ट";
  - "पाठ्यक्रम" (with "सिलेबस" in brackets where people search that word);
  - "पात्रता", "आयु सीमा".

### 3. hreflang + switcher

- Every page that has both versions outputs `alternates`: `en`, `hi`, `x-default` (= en). Both directions, absolute URLs.
- Pages without a Hindi version output no `hi` alternate.
- A language switcher in the content page header ("English | हिन्दी") links to the alternate URL. It is a plain link, not JS.
- When a user switches, also save the app language preference (existing PrefsProvider), so practice opens in Hindi.
- `<html lang="hi">` on Hindi pages. Devanagari font already loaded; check line-height/wrapping at 390 px.

### 4. Content for Hindi pages

- Prose: `<page>.hi.md` files (`examPages` and `topicNotes` with `lang: hi`). Write natural Hindi, not word-by-word translation. Keep exam terms people actually use.
- Config strings: use `nameHi`, `summaryHi`, `qHi`/`aHi`, `subjectHi` … from `ExamConfig`. Fill the missing ones.
- Questions on Hindi pages: show `_hi` fields. Pick only questions that **have** Hindi.
- Gate: `hindiMinQuestions` (20) for question-list pages, plus the same fact gates as English.

### 5. Which pages get Hindi now

| Group | Pages |
|---|---|
| JPSC | hub, syllabus, exam-pattern, eligibility, cut-off, PYQ hub + year pages, practice hub + subject pages, daily quiz, mock landing |
| Jharkhand GK | hub + topics (decide: separate `/hi/jharkhand-gk/…` pages **or** keep the bilingual block from S16; record the decision; recommended: separate Hindi pages with Hindi-only text, because search intent differs) |
| SSC | `/hi/ssc-cgl/` hub, syllabus, exam-pattern, eligibility; daily quiz + practice + mocks **after** Part B gives enough Hindi questions |
| SSC-wide | `/hi/ssc/` (built in S18; if S18 is not done yet, add it there) — "ssc kya hai", "ssc full form in hindi" |

## Part B — Hindi for the SSC bank

### 6. Translation overlays (additive pipeline)

- Overlay files: `data-src/translations/<subjectSlug>.hi.json` → `{ "<questionId>": { "questionText_hi": "…", "optionA_hi": "…", "optionB_hi": "…", "optionC_hi": "…", "optionD_hi": "…", "explanation_hi": "…", "status": "draft|reviewed" } }`.
- `build-data.mjs` merges **reviewed** overlays into the records (only when the record has no `_hi` yet). Report counts in BUILD_REPORT.

### 7. Translation workflow

1. **Glossary.** Write `data-src/translations/GLOSSARY.md`: SSC exam terminology as used in bilingual official papers (साधारण ब्याज, चक्रवृद्धि ब्याज, अनुपात, औसत, लाभ और हानि, समय और कार्य, कूट-लेखन, रक्त संबंध, दिशा ज्ञान, न्यायवाक्य, समानार्थी, विलोम …). The English subject (vocabulary, grammar) **is not translated**: English questions stay English. Only the instructions may be bilingual.
2. **Translate in batches of 50 per subject:** Quant → Reasoning → GA. Keep numbers, units, symbols, LaTeX, option order and names **exactly**.
3. **QA script** `scripts/qa-translations.mjs`:
   - every field present;
   - digits/numbers multiset equal between EN and HI;
   - LaTeX segments equal;
   - no Latin sentences left in HI except proper nouns/abbreviations;
   - option count 4.
4. **👤 Spot-check:** 5% sample in `data-src/translations/_review/<subject>-<batch>.md`. Apply fixes. Mark `status: reviewed`.
5. Rebuild. The app's existing language toggle now works for SSC questions too (check `PracticeIsland`, `CbtExamIsland`, review screens).

### 8. Turn on SSC Hindi pages

When a subject has ≥ 200 reviewed Hindi questions, enable its Hindi practice/subject pages and include Hindi in the daily quiz (bilingual toggle).

## Do NOT

- No JS-only language switching for content. No auto-redirect by browser language (it confuses Google). Show a small "हिन्दी में पढ़ें" suggestion instead.
- Don't translate English-language questions. Don't change English text.

## Acceptance criteria (tick here)

- [ ] `/hi/` routes reuse shared page components; i18n dictionaries; hreflang pairs valid both ways (sample check of 5 pages).
- [ ] JPSC Hindi pages (list above) generated with gates; switcher links work; `lang="hi"`.
- [ ] Jharkhand GK Hindi decision recorded and implemented.
- [ ] Translation overlay pipeline + QA script + glossary; ≥ 1 reviewed batch per SSC subject built (counts in the report).
- [ ] App language toggle shows Hindi for translated SSC questions (screenshot in practice + CBT).
- [ ] check / test / build / seo:check / links:check pass. Screenshots of 3 Hindi pages (desktop + mobile).

## Report back

Rules §15 format + translated counts per subject (draft / reviewed).
