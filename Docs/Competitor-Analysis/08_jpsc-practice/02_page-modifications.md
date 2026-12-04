# Page Modification Plan: `/jpsc/practice/`

- **Target keyword:** `jpsc question` (880, KD 23, P2). Intent is mostly previous-year papers, which we can't honestly serve yet.
- **Priority:** P3.
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (G6, G8, G9, G11).
- **Files:** `src/pages/[exam]/practice/index.astro` (shared with `/ssc-cgl/practice/`, page 18), `src/data/exams/jpsc.ts`, JPSC bank files `public/data/questions/prelims-*.json`.

---

## 1. Title, H1, meta

| Field | Now | New |
|---|---|---|
| title | `JPSC Practice Questions \| KKC Gyan` | `JPSC Questions with Answers: Prelims Practice (Hindi + English)` (59 chars) |
| H1 | `JPSC Practice Questions — Topic-wise with Answers (Free)` | `JPSC Prelims Questions with Answers: Topic-wise Practice` |
| meta | `Practise 2486 JPSC questions across 8 subjects…` | `Free JPSC prelims practice: 2,486 questions with answers across History, Jharkhand GK, Geography, Polity and more; 1,784 in Hindi + English. No login.` (≤155) |

Use the per-exam title map so page 18 keeps its own title.

## 2. Page sections (final order)

1. H1 + intro: `Practice questions for JPSC Prelims (Paper I and Paper II), written for this site and checked before publishing. These are not previous-year questions.`
2. **"Looking for JPSC previous year papers?" box (new):** one sentence + a link to the official page `https://www.jpsc.gov.in/sam_question_paper.php` ("Official JPSC previous question papers on jpsc.gov.in"). `rel` stays normal (official source).
3. **Subjects**: keep the 8 cards (counts, Open subject, Quick 10). Add a **Hindi count per subject** where > 0 (format: "986 questions · {n} with Hindi", with `n` counted from the bank at build time).
4. **Sample questions (change):** show up to **24 explained questions, 3 per subject**, question + options + answer + explanation, Hindi text under English where the record has it (`lang="hi"`). This page is the primary home for these ids (G6); exclude them from `/daily-quiz/` previews.
5. **Ready for a full JPSC mock test?**: keep.
6. **Explore More**: `/jpsc/`, `/daily-quiz/`, `/mock-test/`, `/questions/`.

## 3. Bank work (P3, ongoing)

- Grow `prelims-gs1-geography`, `-polity`, `-economy` from 60 to ≥ 200 each (original, checked, bilingual only if a Hindi reviewer checks the Hindi).
- **Owner decision (record it in CHANGELOG):** whether to build verified PYQ records from official JPSC papers. If yes: each record gets `pyq: { year, paper, sourceUrl, checkedOn }`, it's matched by a human against the official PDF, and only then may it be labelled "PYQ" (NEVER_DO #12). Never upload third-party PDFs (NEVER_DO #29).

## 4. Do NOT

- No "PYQ", "previous year", "asked in JPSC 2024" labels on practice questions.
- No unreviewed machine-translated Hindi (NEVER_DO #6). No FAQ block. No FAQPage schema.

## 5. Acceptance checks

- [ ] New title/H1/meta; official-papers box with a working jpsc.gov.in link.
- [ ] 24 explained samples, 3 per subject, Hindi shown where present with `lang="hi"`.
- [ ] `/ssc-cgl/practice/` unaffected (shared template).
- [ ] `npm run links:check` passes (external link allowed); full verification (G11) + CHANGELOG.
