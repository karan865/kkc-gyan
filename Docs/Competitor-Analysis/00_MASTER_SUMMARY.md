# Master Competitor & India SERP Analysis (22 Indexed Pages)

- **First version:** Antigravity (Google India top-10 SERPs, SBMM DR/DA/age data, automated HTML checks).
- **Re-reviewed:** 2026-12-04 by Claude. Every SERP URL was re-fetched (145 of 156 fetched; 11 blocked or errored and judged from the SERP snippet), each competitor's pros/cons were reviewed by hand, our 22 pages were checked from `dist/`, and the SSC question bank was profiled.
- **How to use this folder:** read `00_IMPLEMENTATION_GUIDE.md` first (rules + global tasks G1–G13 + priority order). Then work page by page: each folder has `01_competitors.md` (SERP + pros/cons + what to add) and `02_page-modifications.md` (exact changes for Antigravity).

## 1. All 22 pages

| # | Page | Main query | Folder | Priority | Biggest change |
|---:|---|---|---|---|---|
| 1 | `/` | brand | [01_home](./01_home/) | **P0** (claims) / P3 | Remove the false "English, Hindi" claim for SSC + "official/exactly like" wording |
| 2 | `/about/` | brand | [02_about](./02_about/) | P3 | "Why it exists", reviewer line, `Person` schema, title without the doubled brand |
| 3 | `/contact/` | brand | [03_contact](./03_contact/) | P3 | Title, response time, link to the correction record |
| 4 | `/daily-quiz/` | `ssc quiz` | [04_daily-quiz](./04_daily-quiz/) | P2 | SSC-first layout, "SSC Quiz Today" title, subject quiz block, no answers on the hub |
| 5 | `/editorial-policy/` | brand | [05_editorial-policy](./05_editorial-policy/) | P3 | Sources list, reviewer line, keep the correction record current |
| 6 | `/exams/` | `online government exam` | [06_exams](./06_exams/) | **P0** (claim) / P3 | Remove the false "PYQ sets" claim; add a 2-exam comparison table |
| 7 | `/jpsc/` | `jpsc full form` | [07_jpsc](./07_jpsc/) | P3 | JPSC full-form lines (English + reviewed Hindi), fix the "Full Name" row |
| 8 | `/jpsc/practice/` | `jpsc question` | [08_jpsc-practice](./08_jpsc-practice/) | P3 | Honest link to official JPSC papers; 24 explained bilingual samples |
| 9 | `/mock-test/` | `mock test` | [09_mock-test](./09_mock-test/) | P2 | List every mock on the hub + CBT screen explainer |
| 10 | `/questions/` | `ssc practice set` | [10_questions](./10_questions/) | **P0** (bug) / P2 | Fix duplicate topic labels (Tier 1 vs Tier 2), SSC first |
| 11 | `/ssc-cgl/` | `cgl full form` | [11_ssc-cgl](./11_ssc-cgl/) | P2 | Full-form line + "What is SSC CGL?"; meta without "0 with Hindi text" |
| 12 | `/ssc-cgl/daily-quiz/` | `ssc cgl practice quiz` | [12_ssc-cgl-daily-quiz](./12_ssc-cgl-daily-quiz/) | **P0/P1** | "Practice Quiz" title/H1, subject + topic quiz blocks |
| 13 | `/ssc-cgl/mock-test/` | `ssc cgl mock test` | [13_ssc-cgl-mock-test](./13_ssc-cgl-mock-test/) | **P0/P1** | Fixed Mock 1…N sets (set builder), topic tests, model-paper PDF heading |
| 14 | `/ssc-cgl/mock-test/english/` | `ssc cgl english mock test` | [14_…-english](./14_ssc-cgl-mock-test-english/) | P1 | Title fix; add cloze/RC/fill-blanks/spelling/narration to the 75-question bank |
| 15 | `/ssc-cgl/mock-test/general-awareness/` | `ssc cgl gk quiz` | [15_…-general-awareness](./15_ssc-cgl-mock-test-general-awareness/) | P1 | "GK Quiz" title; balance the bank (51% polity today) |
| 16 | `/ssc-cgl/mock-test/maths/` | `ssc cgl maths mock test` | [16_…-maths](./16_ssc-cgl-mock-test-maths/) | P1 | Numbered sets, chapter-wise tests, add DI/Average/Time & Work |
| 17 | `/ssc-cgl/mock-test/reasoning/` | `ssc cgl reasoning mock test` | [17_…-reasoning](./17_ssc-cgl-mock-test-reasoning/) | P1 | Numbered sets; fix `\'`; widen topics (classification has 1 question) |
| 18 | `/ssc-cgl/practice/` | `ssc cgl questions` | [18_ssc-cgl-practice](./18_ssc-cgl-practice/) | P1 | Practice Set 1…N (online + PDF), 1 sample per subject |
| 19 | `/ssc-cgl/practice/general-awareness/` | `ssc cgl general awareness questions` | [19_…-general-awareness](./19_ssc-cgl-practice-general-awareness/) | P1 | 30 explained questions grouped by topic (template change) |
| 20 | `/ssc-cgl/practice/maths/` | `ssc cgl maths` | [20_…-maths](./20_ssc-cgl-practice-maths/) | P1 | 30 explained Qs by chapter, write 176 missing explanations, readable maths |
| 21 | `/ssc-cgl/practice/reasoning/` | `ssc cgl reasoning practice set` | [21_…-reasoning](./21_ssc-cgl-practice-reasoning/) | P1 | "Practice Set" unit (PDF + online) |
| 22 | `/tools/typing-test/` | `ssc typing test` | [22_tools-typing-test](./22_tools-typing-test/) | **P0** | Put a working typing test on the page; then verify official DEST/CHSL rules |

## 2. The most important findings (what changed after the re-review)

1. **`/tools/typing-test/` has no working tool on the indexed URL.** Both presets say "Preset unavailable", while the meta promises "20 passages, live WPM". This is misleading functionality (NEVER_DO #25, MUST_DO A4/A7). Fix first (G5).
2. **False claims are live:** the home page and the mock list say "English, Hindi" for SSC CGL (the SSC bank has 0 Hindi questions), and `/exams/` promises "PYQ sets" (none are verified). Home also says "official quotas", "exactly like exam day", "cover all topics".
3. **Visible template bugs:** lowercase titles on all 7 sectional/practice pages (`SSC CGL english Mock Test`); 119 `\'` escapes in `reasoning.json`; 168 of 265 Tier 2 maths records show raw LaTeX; duplicate topic labels on `/questions/`.
4. **Bank gaps are the real ranking gap, not word count.** English has 75 questions and no cloze/RC; GA is 51% polity with 45 templated items; reasoning has 7 topics (classification: 1 question); maths has no DI/Average/Time & Work. Competitors that rank on small domains (trickyssc DR 0, bookofexams DR 4, mcqorbit < 1 year) win with **numbered tests, chapter lists with counts, instant start and clear marking**.
5. **Only one full-length SSC mock.** Competitors list 4 to 2,900. A deterministic set builder (page 13) gives us Mock 1…N, numbered sectional tests, and printable practice sets from the same data, with no duplicate content.

## 3. Where Antigravity's first version was wrong (fixed in the page folders)

| Antigravity said | Reality / rule |
|---|---|
| Testbook test-series is "thin (11 words)" and similar JS/fetch failures were "thin content" | Fetch failures. Testbook's page is 4,623 words |
| Add FAQPage / Quiz / LearningResource / HowTo / AboutPage / ContactPage schema | Not allowed. Only Organization, WebSite, BreadcrumbList, ItemList, Person (NEVER_DO #22, MUST_DO D6) |
| Add 5–8 FAQs on every page | Max one short FAQ, only on hubs, approved in REVIEW_LOG (NEVER_DO #5, G7) |
| Write long-form content like TrickySSC (9,000 words) | No writing to word count (NEVER_DO #9); add real tests/questions instead |
| Add Hindi toggles / "bilingual" on SSC pages | SSC bank has 0 Hindi questions (NEVER_DO #11). Hindi is real only for JPSC (G9) |
| Typing test: "instant pass/fail verdict" | Only after official rules are verified (NEVER_DO #25) |
| "Easy win" for `ssc cgl`, `mock test` | Top results are official sites, Testbook, Wikipedia and multi-exam platforms; weak sites rank on news freshness or 100s of tests. Long-term terms; target full-form and long-tail first |
| Generic cons on every site ("English-only", "no PDF detected") | Replaced with manual pros/cons per page |
| SBMM tables | Kept as-is, but several were captured on a different day than the SERP table (different domains, e.g. typing test). Conclusions still hold where noted |

## 4. SBMM rankability matrix (Antigravity's data, kept; links updated)

| Folder | Target keyword | SBMM verdict | Avg DR | Lowest DR | Youngest site | Weak sites | Re-review note |
|---|---|---|---:|---|---|---|---|
| [22](./22_tools-typing-test/) | `ssc typing test` | **Very easy win** | 14 | 0 | 8m 2d | 6 of 10 DR ≤ 20 | True, once a working tool is on the page |
| [13](./13_ssc-cgl-mock-test/) | `ssc cgl mock test` | **Very easy win** | 19 | 0 | 5m 11d | 6 of 9 DR ≤ 20 | True |
| [17](./17_ssc-cgl-mock-test-reasoning/) | `ssc cgl reasoning mock test` | **Very easy win** | 22 | 0 | 9m 2d | 5 of 9 DR ≤ 20 | True |
| [16](./16_ssc-cgl-mock-test-maths/) | `ssc cgl maths mock test` | **Very easy win** | 36 | 0 | 8m 23d | 5 of 9 DR ≤ 20 | True |
| [10](./10_questions/) | `ssc practice set` | **Very easy win** | 48 | 0 | 8m 23d | 4 of 9 DR ≤ 20 | Book/PDF heavy SERP; moderate |
| [04](./04_daily-quiz/) | `ssc quiz` | **Easy win** | 39 | 12 | 9m 29d | 2 of 9 DR ≤ 20 | Needs SSC-first layout |
| [12](./12_ssc-cgl-daily-quiz/) | `ssc cgl practice quiz` | **Easy win** | 43 | 2 | 10m 25d | 2 of 9 DR ≤ 20 | True; top volume at KD 13 |
| [09](./09_mock-test/) | `mock test` | **Easy win** | 47 | 0 | 10m 25d | 2 of 9 DR ≤ 20 | Over-optimistic: generic multi-exam SERP |
| [15](./15_ssc-cgl-mock-test-general-awareness/) | `ssc cgl gk quiz` | **Easy win** | 47 | 4 | 9m 15d | 2 of 8 DR ≤ 20 | True |
| [18](./18_ssc-cgl-practice/) | `ssc cgl questions` | **Easy win** | 51 | 0 | 8m 23d | 2 of 9 DR ≤ 20 | PYQ-heavy SERP; win on practice sets |
| [19](./19_ssc-cgl-practice-general-awareness/) | `ssc cgl general awareness questions` | **Easy win** | 53 | 0 | 5m 20d | 2 of 8 DR ≤ 20 | True with 30 Qs on page |
| [11](./11_ssc-cgl/) | `ssc cgl` | **Easy win** | 55 | 3 | 8d | 2 of 7 DR ≤ 20 | **Wrong**: official + Testbook + Wikipedia; target full-form terms |
| [21](./21_ssc-cgl-practice-reasoning/) | `ssc cgl reasoning practice set` | **Easy win** | 59 | 0 | 8m 23d | 2 of 8 DR ≤ 20 | True (stale PDFs rank) |
| [20](./20_ssc-cgl-practice-maths/) | `ssc cgl maths` | **Moderate** | 52 | 0 | 8m 23d | 1 of 6 DR ≤ 20 | Mixed SERP with 3 videos |
| [06](./06_exams/) | `government exam` | **Moderate** | 55 | 17 | 2y 9m | 1 of 9 DR ≤ 20 | Hub role only |
| [06](./06_exams/) | `online government exam` | **Moderate** | 57 | 0 | 1y 10m | 1 of 9 DR ≤ 20 | Hub role only |
| [08](./08_jpsc-practice/) | `jpsc question` | **Moderate** | 58 | 0 | 9m 14d | 1 of 6 DR ≤ 20 | PYQ-paper intent; we have none verified |
| [14](./14_ssc-cgl-mock-test-english/) | `english quiz for ssc cgl` | **Very hard** | 67 | 22 | 8y 1m | 0 of 9 DR ≤ 20 | Target `ssc cgl english mock test` (KD 6) first |
| [07](./07_jpsc/) | `jpsc` | **Very hard** | 80 | 64 | 15y 3m | 0 of 3 DR ≤ 20 | True; target `jpsc full form` |

## 5. Data and method (for audit)

- SERP URLs came from each original report's top-10 table. Fetching used a plain HTTP client (no JS), so JS-only pages (ssc.gov.in, sathee, repeatermock, YouTube) show near-zero words and were judged from titles/snippets.
- Our page data came from the local build (`dist/`, 2026-12-04). Bank stats came from `public/data/questions/*.json`.
- Antigravity's original flat files were moved into the page folders as `01_competitors.md` (rewritten). Its mapped-keyword tables and SBMM sections are kept verbatim inside them.
