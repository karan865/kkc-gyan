# S06 — Syllabus pages (topic → practice + PYQ weightage) and Exam Pattern pages

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 1 · Depends on: S05 · Size: M**

## Why

Syllabus and exam-pattern searches are the biggest **winnable** info keywords:

| Keyword | Searches/mo | KD |
|---|---:|---:|
| "ssc cgl syllabus 2026" | 33,100 | 8 |
| "ssc cgl syllabus" | 110,000 | 42 |
| "ssc cgl exam pattern" | 22,200 | 24 |
| "jpsc syllabus" | 9,900 | 30 |
| "jpsc exam pattern" | 1,000 | 17 |

A plain copy of the syllabus will not beat big sites. Ours wins with **unique value** (plan §3, "Information + Action"):

- every syllabus topic links to its practice and shows how many questions we have;
- topic weightage is computed from **our PYQ bank**.

## 👤 Owner inputs needed

- Verified syllabus and pattern facts (S04). Pages with unverified groups stay `noindex` automatically. Remind the owner in the report.

## Read before coding

- Keyword plans:
  - `SSC/SSC_PAGE_PLAN.md` blocks `/ssc-cgl/syllabus/` and `/ssc-cgl/exam-pattern/`;
  - `JPSC/JPSC_PAGE_PLAN.md` blocks `/jpsc/syllabus/` and `/jpsc/exam-pattern/`;
  - the CSV rows in `SSC/02_ssc-cgl_exam-info.csv` and `JPSC/02_jpsc_exam-info.csv`.
- `src/data/exams/*`, `src/site/lib/bank.ts`, `src/site/content/*`, `src/site/seo/indexing.ts`, `src/site/lib/paperConfig.ts`

## Pages

| URL | File | Main keyword (title/H1) | Secondary keywords to cover |
|---|---|---|---|
| `/ssc-cgl/syllabus/` | `src/pages/[exam]/syllabus.astro` | ssc cgl syllabus 2026 | ssc cgl syllabus, tier 1 syllabus, syllabus pdf, what is the syllabus of ssc cgl, english comprehension & writing ability (Tier 2 module), syllabus in hindi (link to `/hi/` later) |
| `/jpsc/syllabus/` | same file | jpsc syllabus 2026 | jpsc syllabus pdf, prelims syllabus, pt syllabus, mains syllabus, paper 1 syllabus, jharkhand pcs syllabus, civil services syllabus |
| `/ssc-cgl/exam-pattern/` | `src/pages/[exam]/exam-pattern.astro` | ssc cgl exam pattern | tier 1, tier 2 pattern, total marks, paper pattern, negative marking, interview?, calculator allowed?, descriptive paper (status), selection process, exam guidelines, new pattern |
| `/jpsc/exam-pattern/` | same file | jpsc exam pattern | prelims/mains structure, marks, time, qualifying papers |

Generate the pages through `getStaticPaths()` over `liveExams()`. Exams without a verified syllabus still get a page, but it is noindex (gate).

## Tasks

### 1. Syllabus page structure

1. `ContentShell`:
   - H1 e.g. "SSC CGL Syllabus 2026 — Tier 1 & Tier 2 Topics with Free Practice";
   - `<title>` "SSC CGL Syllabus 2026: Tier 1 & 2 Topic-wise (Free Practice)" (≤ 65 chars);
   - description with the main keyword + "topic-wise", "PDF", "practice".
2. Intro (prose `syllabus.md`, 80–150 words, original): what is asked, how stages differ, how to use this page.
3. `ExamSubnav`.
4. Quick overview table: stage → paper → subjects → questions/marks (from `pattern`).
5. For each stage → paper → subject, a table:

   | Topic (official wording) | Our practice questions | PYQ share (our bank) | Practise |
   |---|---|---|---|

   - **Our practice questions:** `bank.getTopicStats` count for the mapped `topicSlug`, or "—" if unmapped.
   - **PYQ share:** `bank.getPyqWeightage(exam)` → `percentOfSubject`, shown like "9%", with a tiny CSS bar. If the subject has < 20 PYQs, show "—" and no bar.
   - **Practise:** a button `routes.app.practice({ topicId })` when count > 0, else "Coming soon".
   - Caption: "PYQ share = share of previous-year questions in our bank for this subject (N questions, years Y1–Y2). Not an official weightage."
6. "Most asked topics" box: top 8 topics by PYQ count across subjects, each linked to practice.
7. JPSC specifics:
   - Prelims Paper 1 (GS) and Paper 2 (Jharkhand GS) tables;
   - **Mains** as a list of papers with marks, nature (descriptive/qualifying) and topic lists. No practice buttons for Mains (0 questions); say "Descriptive. Practice papers coming".
8. Download block:
   - "Print / Save as PDF" button (`window.print()` with a basic print stylesheet: hide header/footer/buttons, show tables);
   - S13 upgrades it.
   - Link to the official notice PDF (source URL).
9. `CtaPanel`: "Know the syllabus? Test yourself" → full mock (`routes.app.mockInstructions`; S09 changes this to the landing page), daily quiz (S10).
10. `FaqList` (syllabus FAQs from config: e.g. "Is the syllabus same for Tier 1 and Tier 2?", "Is there a Hindi syllabus?").
11. `RelatedLinks`: hub, exam pattern, eligibility, practice, previous papers.
12. `lastUpdated` from `pageDates.syllabus`; official source line.

### 2. Exam Pattern page structure

1. H1 "SSC CGL Exam Pattern 2026 — Tier 1 & Tier 2 Marks, Time, Negative Marking".
2. Intro (`exam-pattern.md`).
3. One table per stage/paper:
   - sections, questions, marks, time (per section when sectional);
   - negative marking per wrong answer;
   - mode (CBT/Descriptive);
   - qualifying-only flag.
4. "How marks are calculated" with a worked example computed **from config numbers** (e.g. 80 correct, 10 wrong → score).
5. Selection process list (`pattern.selectionProcess`).
6. Notes: normalisation, exam-day guidelines (only verified statements).
7. Short FAQ:
   - "Is there an interview?"
   - "Is a calculator allowed?"
   - "Is there a descriptive paper now?"
   - "Is there sectional timing?"
   Answer only from verified facts; otherwise omit.
8. `CtaPanel`: "Take a free mock in this exact pattern" → mock.
9. Related links.
10. Make sure `getPaperConfig()` (CBT instructions) and this page read the same config, so the numbers can never disagree. Add a vitest test comparing them.

### 3. Register pages and the subnav

- Add `syllabus` and `exam-pattern` to `examPagesFor()` so the hub and subnav link them when indexable.
- Hub "Syllabus summary" links now go to `/<exam>/syllabus/`.

### 4. Content quality

- Prose: original, plain English, short paragraphs, 400–900 words per page in total (tables excluded).
- No keyword stuffing.
- Every number on the page comes from the config or the bank.

## Do NOT

- No invented facts. No copying official PDFs wholesale (summarise into tables; link the PDF).
- No separate URLs per year or per tier. Use anchors (`#tier-1`, `#tier-2`, `#prelims`, `#mains`) instead.

## Acceptance criteria (tick here)

- [ ] `/ssc-cgl/syllabus/`, `/jpsc/syllabus/`, `/ssc-cgl/exam-pattern/`, `/jpsc/exam-pattern/` are generated, static HTML and responsive.
- [ ] Syllabus topic rows show our question counts + PYQ share + working practice links. Unmapped topics are clearly marked.
- [ ] Pattern numbers and CBT instructions come from the same config (test added).
- [ ] Index decision correct: verified → indexable; unverified → noindex with reason (state which in the report).
- [ ] Hub + subnav link the new pages. `seo:check` passes.
- [ ] check / test / build pass. Screenshots of all four pages (desktop + mobile, light + dark).

## Report back

Rules §15 format. Include the top-8 "most asked topics" for each exam as computed.
