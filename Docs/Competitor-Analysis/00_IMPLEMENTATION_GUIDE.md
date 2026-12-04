# Implementation Guide for the 22 Indexed Pages (read this before any page folder)

Written 2026-12-04 by Claude for Antigravity (the coding agent that will make the changes).

Every page folder `NN_slug/` holds:

- `01_competitors.md`: the re-checked Google India top 10, with manual pros and cons for each competitor, what we must add, and Antigravity's keyword and SBMM data (kept unchanged).
- `02_page-modifications.md`: the exact changes for our page, including files, lines, new title/H1/meta, sections to add or remove, data fixes, acceptance checks.

This guide holds the **rules** and the **global tasks (G1–G12)** that several pages share. Do the global tasks once, not per page. Page files refer to them by ID.

---

## 1. Rules you must not break (from `Docs/seo-safety/`)

Antigravity's first reports recommended several things that break these rules. **Do not do any of the following, even if a competitor does it:**

| Do NOT | Rule | Why competitors get away with it / why we can't |
|---|---|---|
| Add `FAQPage`, `HowTo`, `QAPage`, `Quiz`, `LearningResource`, `Product`, `Course` JSON-LD | NEVER_DO #22, MUST_DO D6 (only Organization, WebSite, BreadcrumbList, ItemList, Person) | Google stopped showing FAQ/HowTo rich results for these sites. The markup gives no ranking benefit, and our seo tests fail on it. |
| Add a 5–8 question FAQ block on every page | NEVER_DO #5 | At most **one short FAQ, only on hub/info pages** (exam hub, `/ssc-cgl/mock-test/`), and only with answers backed by verified facts. FAQ text must be approved in `REVIEW_LOG.md` (`examFaqs` is still **pending**). |
| Pad pages to 2,000–9,000 words because TrickySSC/Testbook are long | NEVER_DO #9 | Long competitor pages are long because they list hundreds of real tests. Add **real things** (tests, tables, explained questions), not paragraphs. |
| Show "Hindi" toggles, "bilingual", "हिंदी में" on SSC pages | NEVER_DO #11 | The SSC bank has **0 Hindi questions**. Saying Hindi is a false claim. Hindi for SSC is a later project (G9). |
| Label anything "PYQ", "previous year", "asked in SSC CGL 2024 Shift 2" | NEVER_DO #12 | Only after matching against an official paper. We have **no verified SSC PYQs** today. |
| Write exam dates, vacancies, expected cut-offs, "official pattern" | NEVER_DO #13, MUST_DO A5 | `ssc-cgl.ts` has `pattern.verified: false`, `cutoffs.verified: false`, `cycle.verified: false`. Say "the format our mock uses" until G4 is done. |
| Show typing pass/fail ("Qualified"/"Not qualified") | NEVER_DO #25 | Only after the DEST/CHSL rules are verified from the official notice (G5). |
| Bump "Last updated" or the year in titles without a real content change | NEVER_DO #14, MUST_DO D4 | Change `lastUpdated` only on pages whose content you actually changed. |
| Copy questions, passages or explanations from Testbook/Adda/PDFs/Scribd | NEVER_DO #7, #29 | Write originals; human-check them. |
| Put the same question + explanation on several indexable pages | NEVER_DO #8 | One primary home per question (G6). |
| Link from an indexable page to a noindex page in nav/hubs | MUST_DO D8, `seo:guard` G9 | Keyword-held pages (`kkc-index-hold`) are allowed by the guard, but prefer linking the 22 indexed pages to each other. |
| Lower any threshold in `indexing.ts` / `seo-guard.mjs` | MUST_DO E5 | Improve the page instead. |

**What competitors do that we SHOULD copy (allowed):** start without login, show question count/time/marking above the fold, chapter-wise test lists with live counts, a "practise my mistakes" loop, a short marks/pattern table, a printable PDF, honest free-vs-paid copy, clear answer + explanation for every question.

---

## 2. Global tasks (do these first, in this order)

### G1. Fix lowercase titles on sectional and practice pages (shared template), **P0**

**Bug:** titles render as `SSC CGL english Mock Test | KKC Gyan`, `SSC CGL general awareness Questions | KKC Gyan`. The cause is `subjectEntry.urlSlug.replaceAll('-', ' ')`.

- `src/data/exams/subjectSlugs.ts`: add `titleLabel` to `SubjectSlugEntry` and fill it for every entry:
  - ssc-cgl: `maths`→`Maths`, `reasoning`→`Reasoning`, `english`→`English`, `general-awareness`→`GK (General Awareness)`, `tier-2-maths`→`Tier 2 Maths`
  - jpsc: `History`, `Geography`, `Polity`, `Economy`, `Science & Tech`, `Jharkhand GK`, `Current Affairs`, `General Awareness`
- `src/pages/[exam]/mock-test/[subject].astro` line ~53 and `src/pages/[exam]/practice/[subject].astro` line ~58: replace the `urlSlug.replaceAll` title with a **per-page title map** (below) and fall back to `titleLabel`.
- The exact new title for each indexed page is in its `02_page-modifications.md`. Put them in one map so each page keeps a distinct title. Example:

```ts
// src/data/exams/pageTitles.ts (new)
export const SUBJECT_PAGE_TITLES: Record<string, { title: string; h1?: string; description?: string }> = {
  'ssc-cgl/mock-test/english': { title: 'SSC CGL English Mock Test & Quiz: Free 25-Question Test', h1: '…', description: '…' },
  // one entry per indexed sectional/practice page, from each 02 file
};
```

- These templates also build JPSC pages (held by the keyword gate). The fallback must produce a proper-case title for them too.

### G2. Question-bank clean-up (affects every SSC page that shows sample questions), **P0**

Found in `public/data/questions/*.json` and visible in `dist/`:

1. **Escaped apostrophes:** 119 occurrences, **all in `public/data/questions/reasoning.json`**, stored as `\\'` and rendered as `\'` (e.g. `'Her mother\'s only daughter…'` on `/daily-quiz/` today). Fix it in the data (replace `\\'` with `'`) **and** add a unit test that fails if any `question/options/explanation` contains a backslash before a quote.
2. **Raw LaTeX:** **168 of 265** records in `ssc-t2-maths.json` use `$…$`, `\frac`, `\sqrt`, `\times` (203/116/69 occurrences), and 8 records in `quantitative-aptitude.json` do too. These show as raw code wherever they render. Either render at build time (KaTeX → static HTML, no client JS) or convert to plain text (`\frac{1}{x}` → `1/x`, `\sqrt{89}` → `√89`). Also convert the plain-ASCII `sqrt(…)` style in `quantitative-aptitude.json` (47 occurrences, e.g. the first sample on `/ssc-cgl/practice/maths/`: `sqrt(89)/2`) to `√89/2`.
3. **Templated GA questions:** **45 of 170** GA records start "Under the Constitution of India, …". Polity alone is 87 of 170 (51%). Keep the best 10–15 of the templated ones and rewrite or remove the rest; they read as mass-produced (NEVER_DO #1).
4. **Templated reasoning questions:** **45** "In a row of students, …" ranking records (numbers changed only), **50** "Find the missing term in…" series and **43** "Select the related word/number from…" analogies. Keep ~10–15 of each frame and replace the rest with real variety (see G3). Also re-check every **direction-sense** answer (30 records).
5. Add `reviewedBy`/`reviewedOn` to records you fix if the schema supports it, and log the batch in `Docs/seo-safety/REVIEW_LOG.md`.

### G3. Grow the SSC English and GA banks where the SERP demands it, **P1**

- **English (75 Qs, 6 topics) is the smallest bank** and powers 2 indexed pages. Competitors (cracku, civilserviceaspirants, practicemock, vocab24) cover: **Cloze test, Reading comprehension, Fill in the blanks, Spelling correction, Sentence rearrangement (para jumbles), Narration, Voice**, plus Synonyms/Antonyms/Idioms/One-word. Keyword `cloze test for ssc cgl` (720/mo) has **0 matching questions** today.
  - Add at least: 5 original cloze passages × 5 blanks, 5 RC passages × 5 Qs, 40 fill-in-the-blanks, 30 spelling, 30 sentence rearrangement, 20 narration. Original text only, human-checked, logged in REVIEW_LOG.
- **GA (170 Qs: polity 87, history 28, science 20, geography 18, economics 15, static GK 2):** balance it. Add Static GK topics that the SERP lists (gkseries, prepclever, sscgkquiz): national parks, dances/festivals, books & authors, awards, sports, important days, plus Physics/Chemistry/Biology split, Computer basics, more Geography and Economy. No current affairs with dates unless sourced. Aim: no topic above ~30% of the bank.
- **Reasoning (291 Qs, 7 topics; classification has just 1 question):** SSC CGL Tier 1 reasoning also asks syllogism, Venn diagrams, mathematical operations, missing number (figure/matrix), dictionary/word order, mirror & water image, paper folding/cutting, embedded figures, dice, and statement–conclusion. Add at least 15 original questions each for classification, syllogism, Venn, mathematical operations and word order (text-only types first). Figure-based types need images; add them later with proper alt text.
- **Maths (424 Qs, 10 topics):** no Data Interpretation, Average, Simple Interest, Time & Work, Pipes & Cisterns, Mixture/Alligation or Statistics; Compound Interest has 1 question and Ratio 6. Add DI (table-based first), Average, Time & Work, SI/CI, Mixture, 20+ each.
- After adding, the topic tables on pages 14–21 update automatically (they read the bank), and the number of fixed mock sets on page 13 grows.

### G4. Verify the SSC CGL 2026 pattern from the official notice, **P1**

- Download the SSC CGL 2026 notice from `ssc.gov.in` (do not use coaching sites). Check Tier I (sections, questions, marks, time, negative marking) and Tier II (Paper I modules, DEST, CBT details).
- In `src/data/exams/ssc-cgl.ts`, set `pattern.verified: true` **only if every number matches**, and add `source: { label: 'SSC CGL 2026 Notice', url: '<pdf url>', checkedOn: '<date>' }`.
- Until this is done, every page must call it "the format our mock uses", which is the current wording. After it's done, pages 11, 13–17 can show a small "Official Tier I pattern (source, checked on …)" table. Competitors all have this table, and it's the biggest trust gap on our mock pages.

### G5. Make the typing test page real, **P0** (page 22)

Today `/tools/typing-test/` is indexed and its meta says "20 exam-style passages, live WPM". But both presets say "Preset unavailable", so **there is no tool on the indexed page**. This breaks MUST_DO A4/A7 and NEVER_DO #25. Fix in two steps (details in `22_tools-typing-test/02_page-modifications.md`):

1. **Now:** embed the existing `TypingTest` component on the hub with a **"Free practice (not an official preset)"** config. It needs no official limits and no pass/fail. It shows WPM, key depressions, and error % (approx).
2. **Then:** verify the CGL DEST and CHSL rules from the official notices, fill `durationMinutes/targetKeyDepressions/targetWpm/errorRules/source`, and set `verified: true`. The preset pages then become indexable via `decide()` (they are also in `keywordGate.ts`).

### G6. One primary home per question (NEVER_DO #8), **P1**

The same samples appear on `/ssc-cgl/practice/`, `/ssc-cgl/practice/<subject>/`, `/ssc-cgl/mock-test/<subject>/`, `/questions/<topic>/` and the daily quiz. Rule:

- **Practice subject pages** (`/ssc-cgl/practice/<subject>/`) are the primary home: full question + answer + explanation.
- **Mock sectional pages** show **question + options only, no explanation** (answers after the attempt). Use a different seed so they are not the same 10 as the practice page.
- **Practice hub** (`/ssc-cgl/practice/`) shows 1 sample per subject, question + answer only, linking to the subject page.
- **Daily quiz** (`/ssc-cgl/daily-quiz/`) shows today's 10 with explanations in its collapsed block (its content rotates daily, so this is fine), but its picker must **exclude ids used as samples on the practice subject pages**. `/daily-quiz/` (hub) shows previews without answers.
- **`/questions/<topic>/` pages** (held/noindex today) also show explanations. While they're noindex there's no conflict. Before any of them becomes indexable, make them show different questions from the practice subject pages, or keep them noindex.
- Add a build-time check in `scripts/seo-guard.mjs`: the same question id must not appear **with an explanation** on more than one indexable page.

### G7. Short FAQ only where allowed, **P2**

- Allowed on: `/ssc-cgl/` (hub), `/jpsc/` (hub), `/ssc-cgl/mock-test/` (hub of mocks). Max **4** questions. Each answer is 1–3 sentences and uses only facts already on the page or verified with a source.
- Plain HTML (`<details>` or `<h3>` + `<p>`). **No FAQPage schema.**
- Before it renders: add the text to `src/data/exams/<exam>.ts → faqs`, review it, and change the `examFaqs` row in `REVIEW_LOG.md` from `pending` to `approved` with the reviewer and date. `seo:guard` G12 blocks unapproved `data-ai-source` keys.

### G8. Internal links between the 22 indexed pages, **P1**

Each page's 02 file lists its required links. **Only these 22 URLs are indexable today** (they are the whole of `dist/sitemap-0.xml`). Editorial links ("Explore More", related cards) should point to them:

`/`, `/about/`, `/contact/`, `/editorial-policy/`, `/exams/`, `/mock-test/`, `/questions/`, `/daily-quiz/`, `/ssc-cgl/`, `/ssc-cgl/daily-quiz/`, `/ssc-cgl/mock-test/`, `/ssc-cgl/mock-test/{english,general-awareness,maths,reasoning}/`, `/ssc-cgl/practice/`, `/ssc-cgl/practice/{general-awareness,maths,reasoning}/`, `/jpsc/`, `/jpsc/practice/`, `/tools/typing-test/`.

Note: `/questions/average/`, `/questions/maths/`, `/questions/general-awareness/`, `/current-affairs/`, `/mobile-app/`, `/ssc/…` are on the keyword allow-list but are **still noindex** (other gates fail), and they carry no `kkc-index-hold` meta. A link to them from an indexable page **fails `seo:guard` G9**, so don't add such links until those pages pass their gates. Held pages (with `kkc-index-hold`, e.g. `/questions/geometry/`) may be linked.

The graph:

- `/` → `/ssc-cgl/`, `/jpsc/`, `/ssc-cgl/mock-test/`, `/ssc-cgl/practice/`, `/ssc-cgl/daily-quiz/`, `/tools/typing-test/`, `/mock-test/`, `/questions/`
- `/ssc-cgl/` → all 4 sectional mocks, the 3 indexed practice subject pages, daily quiz, typing test, mock hub
- Each sectional mock ↔ its practice subject page (`/ssc-cgl/mock-test/maths/` ↔ `/ssc-cgl/practice/maths/`), plus links to the other 3 sectional mocks. English has no indexed practice page; link `/ssc-cgl/practice/` instead.
- Practice subject pages → their sectional mock + `/questions/` + `/ssc-cgl/daily-quiz/`
- Use descriptive anchors ("SSC CGL Maths sectional mock (25 Qs, 15 min)"), not "click here" and not keyword lists.

### G9. Hindi (do not fake it), **P3 / later**

- Remove any "Hindi" chip or toggle on SSC pages that shows a disabled Hindi option. `/ssc-cgl/practice/maths/` shows "English only Hindi" in its stat chips. Make it read **"English only (Hindi coming later)"** or remove the Hindi chip.
- Hindi keywords (`ssc cgl mock test in hindi`, `ssc cgl practice set in hindi`, `jpsc ka full form`) stay unserved until real Hindi questions exist. When they do: human-translated questions in the same records (`question_hi`), then a Hindi toggle on the same URL. **No `/hi/` duplicate pages** in phase 1.
- JPSC already has 1,784 records with Hindi text. JPSC pages may say "Hindi + English" where the record has both.

### G10. Freshness honesty, **P0 (ongoing)**

- Only pages whose visible content changed get a new `lastUpdated`. Daily quiz pages change daily by design; that's fine.
- Do not add "2027" to any title until the SSC CGL 2027 cycle exists on the site and `cycle.verified` is true.

### G11. Logging and verification (every change set)

1. `Docs/seo-safety/CHANGELOG.md`: one dated line per page changed (what and why).
2. `Docs/seo-safety/REVIEW_LOG.md`: any new prose (intros, notes, FAQ, question batches) with reviewer + date.
3. Run, in order, and fix every failure (never lower thresholds):

```
npm run check && npm test && npm run build && npm run seo:check && npm run links:check && npm run parity:check && npm run seo:guard
```

4. After the build, open `dist/<page>/index.html` and confirm the title, H1, meta, and that no `kkc-index-hold` meta exists on the 22 pages.

### G12. No fake social proof, **P0 (ongoing)**

Competitors show "81 attempts", "2544.2k users", "4.7★". We store attempts locally (no server), so we have no such numbers. **Do not invent them.** Use concrete product facts instead: "1,225 questions", "25 Qs · 15 min · +2/−0.5", "no login".

### G13. Unique guidance note per sectional/practice page (template pages), **P1**

Pages 14–21 come from 2 templates, so most of their text is shared. Competitors that rank (trickyssc, bookofexams, mocktestzone) carry a short **subject-specific** block: what the section asks, the common traps, how to use 15 minutes. Use the existing (empty) `examPages` collection:

1. Create one file per indexed page, e.g. `src/content/exam-pages/ssc-cgl/mock-test-english.md`:
   ```md
   ---
   exam: ssc-cgl
   page: mock-test/english
   lastUpdated: 2026-12-xx
   ---
   (120–200 words, human-written; outline in that page's 02 file)
   ```
2. In `src/pages/[exam]/mock-test/[subject].astro` and `practice/[subject].astro`: `const prose = await getExamProse(exam.slug, \`mock-test/${subjectEntry.urlSlug}\`)` (or `practice/…`) and render `prose` (via `render()`) under the topic table, inside `<section data-ai-source="examPageIntros">` if any AI drafting was used.
3. Before it goes live: add a row per file to `REVIEW_LOG.md` (`examPageIntros` row says "add a row review here before adding real intro files back") with reviewer + date.
4. Content rules: facts only from the page's own data or the verified pattern. No dates, no cut-offs, no "most asked" claims without proof. **Write for the student, not to a word count.**

---

## 3. Priority order (do it in this sequence)

| Step | Work | Pages | Why first |
|---|---|---|---|
| 1 | G5 step 1 (typing tool on hub) **or** temporarily remove `/tools/typing-test/` from `keywordGate.ts` until it works | 22 | Indexed page with no working tool = misleading functionality |
| 2 | G1 titles + G2 bank fixes | 14–21, 4, 12 | Visible bugs in titles and every sample question |
| 3 | Page 12 (`ssc cgl practice quiz` 27,100/mo, KD 13) and page 13 (69 keywords, 83,640/mo) | 12, 13 | Biggest volume at lowest KD |
| 4 | Sectional mocks + practice subject pages | 14–21 | SBMM "very easy / easy win" |
| 5 | G3 English/GA bank growth | 14, 15, 19 | Content gap (cloze, RC, static GK) |
| 6 | G4 official pattern verification | 11, 13–17 | Biggest trust gap vs competitors |
| 7 | Hubs: `/ssc-cgl/`, `/questions/`, `/daily-quiz/`, `/mock-test/`, `/exams/` | 4, 6, 9, 10, 11 | Mixed/generic SERPs, slower wins |
| 8 | JPSC pages | 7, 8 | Head term is official+news (very hard); practice page needs real PYQ |
| 9 | Brand/trust pages | 1, 2, 3, 5 | Small changes, no keyword targets |

## 4. Realistic expectations (so nobody pads pages to "force" rankings)

- **Very easy / easy** (DR-0 to DR-15 sites in the top 10): `ssc typing test`, `ssc cgl mock test`, sectional mocks, `ssc cgl practice quiz`, `ssc cgl questions`. A working tool and a clean page can reach the top 10 here.
- **Moderate:** `ssc cgl maths` (video/blog SERP), `online government exam` (mixed intent), `jpsc question` (PYQ intent; we have no verified PYQ).
- **Not realistic now:** `jpsc` (301K/mo; official sites + Wikipedia + news, avg DR 80), `ssc cgl` (450K/mo; ssc.gov.in + Testbook + Wikipedia), `mock test` (60.5K/mo; generic, all exams). These pages stay indexed for long-tail terms (`cgl full form`, `jpsc full form`, `free mock test ssc cgl`), not the head term.
