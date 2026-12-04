# Page Modification Plan: `/ssc-cgl/practice/`

- **Target keywords:** `ssc cgl questions` (6,600, KD 18), `cgl practice set` (720, KD 11), `ssc cgl practice set` (590, KD 15), `ssc cgl practice questions` (590, KD 20), `ssc cgl questions and answers` (480, KD 16), `ssc cgl practice` (390, KD 12), `ssc cgl practice set pdf` (170, KD 10), `ssc cgl mcq` (170, KD 15).
- **Priority:** P1.
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (G2, G6, G8, G12).
- **Files:** `src/pages/[exam]/practice/index.astro` (title lines ~54–56; shared with JPSC → page 08), `src/site/lib/samplePaper.ts` / `routes.samplePaper` (PDF), the set builder from page 13.

---

## 1. Title, H1, meta

| Field | Now | New |
|---|---|---|
| title | `SSC CGL Practice Questions \| KKC Gyan` | `SSC CGL Questions with Answers: Free Practice Sets & MCQs` (56 chars) |
| H1 | `SSC CGL Practice Questions — Topic-wise with Answers (Free)` | `SSC CGL Practice Questions & Practice Sets with Answers` |
| meta | `Practise 1225 SSC CGL questions across 5 subjects…` | `Free SSC CGL practice questions with answers: {1,225} MCQs across Maths, Reasoning, English and GK, topic-wise sets, and printable practice sets (PDF). No login.` (format the number as `1,225`) |

The template is shared with `/jpsc/practice/` (page 08 has its own title). Use the G1 title map with a key per exam.

## 2. Page sections (final order)

1. H1 + intro: `Practice questions written for this site and checked before publishing, with an answer for every question and explanations for most. These are not previous-year papers.`
2. **Subjects**: keep the 5 cards (counts, "Open subject", "Quick 10"). Use the G1 short labels. The Tier 2 Maths card stays, but fix its LaTeX first (G2) or hide its "Quick 10" until fixed.
3. **SSC CGL Practice Sets (new):** cards `Practice Set 1 … N` (N = number of fixed Tier 1 sets from page 13, e.g. 3 today). Each card: `100 questions · 25 per subject · answers at the end` with two actions:
   - `Attempt online (60 min)` → same `set=n` instructions URL as page 13
   - `Print / Save as PDF` → `routes.samplePaper('ssc-cgl')` with a `set=n` option (extend `samplePaper.ts` so the PDF uses the same deterministic set)
   - The PDF options already exist on subject pages ("Questions only / Questions + answers / Answer key at end"); reuse that UI.
4. **Sample questions (change):** show **one** question per subject (4 total), question + options + correct answer, **no explanation**, each with `See all {subject} questions →` to its subject page (G6). Use ids that are *not* used as samples on the subject pages.
5. **How to practise (new, ~80 words, human-written, REVIEW_LOG):** topic set (10 Qs, instant feedback) → subject page (explanations) → sectional mock (25 Qs/15 min) → full mock (100 Qs/60 min). Link each step to an indexed page.
6. **Ready for a full SSC CGL mock test?**: keep.
7. **Explore More**: `/ssc-cgl/practice/maths/`, `/reasoning/`, `/general-awareness/`, `/ssc-cgl/mock-test/`, `/ssc-cgl/daily-quiz/`, `/questions/`.

## 3. Do NOT

- No "previous year", "PYQ", "asked in" wording (NEVER_DO #12).
- No Hindi claim (keyword `ssc cgl practice set in hindi` stays unserved, G9).
- No FAQ block. No FAQPage schema.

## 4. Acceptance checks

- [ ] New title/H1/meta (meta shows `1,225`).
- [ ] Practice Set cards: online link starts set n; PDF prints the **same** 100 questions as online set n (add a test comparing ids).
- [ ] Samples: exactly 4, no explanation text, no id overlap with subject-page samples.
- [ ] `/jpsc/practice/` still renders its own title (page 08).
- [ ] Full verification (G11) + CHANGELOG.
