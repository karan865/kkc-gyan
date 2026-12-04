# Competitor & SERP Analysis: `/questions/`

- **Primary India SERP Query Tested:** `ssc practice set` (`google.co.in`, `gl=in&hl=en`)
- **Total Mapped Keywords:** 2
- **Re-reviewed:** 2026-12-04 by Claude (manual review of every fetched competitor page; Antigravity's keyword table and SBMM data kept as-is)

## 1. Our page today (`/questions/`, built from `dist/` on 2026-12-04)

- **Title:** `SSC Practice Sets and Topic Questions | KKC Gyan` (48 chars)
- **Meta description:** Browse SSC and JPSC practice questions by subject, then open topic sets with answers, explanation notes, bank counts, and direct links to focused practice. (155 chars)
- **Main-content words:** 501 (Antigravity's count included the header and footer, so it was higher) | **Tables:** 0 | **JSON-LD:** Organization, WebSite, BreadcrumbList, ItemList | **Last updated shown:** not shown

**What the page has today:** a topic directory: 3 topic pages with notes (Geometry 92, Profit & Loss 73, Trigonometry 63), then "All practice topics by subject" with counts, opening 10-question sets in the app. **Bugs:** the topic list shows **duplicate topic names**: `Algebra (65)` and `Algebra (50)`, `Time, Speed & Distance (40)` twice, `Geometry (92)` + `Geometry & Mensuration (50)`, `Number System (40)` + `Number System & Simplification (40)`. These come from mixing Tier 1 and Tier 2 maths banks without labels, so users can't tell them apart. The title says "SSC Practice Sets" while the page mixes SSC and JPSC topics.

## 2. Mapped Keywords (from `INDEX_PLAN_keyword-targeted-pages.md`)

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc practice set | 720 | 21 | P2 |  |
| 2 | ssc practice | 320 | 16 | P1 |  |

## 3. India SERP Top 10 — re-checked (query: `ssc practice set`)

Re-fetched on 2026-12-04 with a plain HTTP client. "Words" counts the main body text after removing nav/header/footer. JS-heavy pages show a low count here even when the real page is long; those are marked (JS app) or reviewed from the SERP snippet. Login/paid columns count sign-in, register, price and "unlock" prompts in the HTML.

| # | Domain | URL | Words | Login prompts | Paid upsell | Hindi text | Schema FAQ |
|---:|---|---|---:|:---:|:---:|:---:|:---:|
| 1 | `testbook.com` | https://testbook.com/ssc-cgl/test-series | 4,623 | Yes | Heavy | Little | FAQPage |
| 2 | `scribd.com` | https://www.scribd.com/document/250660122/07-Practice-Set-SSC-CGL-TIER-I-pdf | 35 | No | No | No | — |
| 3 | `books.google.com` | https://books.google.com/books?id=QrctDwAAQBAJ&printsec=copyright | 123 (JS app) | Light | Some | No | — |
| 4 | `examsnet.com` | https://www.examsnet.com/exams/ssc-cgl-model-papers-online | 1,383 | Light | No | Yes | — |
| 5 | `flipkart.com` | https://www.flipkart.com/ssc-cgl-all-subject-practice-sets-40/p/itm1a9ac1fb46177 | 466 | Light | Heavy | No | — |
| 6 | `trickyssc.com` | https://trickyssc.com/ssc-cgl-quant-chapter-wise-test.html | 2,235 | Light | No | Yes | FAQPage |
| 7 | `rojgarwithankit.co.in` | https://rojgarwithankit.co.in/quiz-series | 70 | No | No | No | — |
| 8 | `adda247.com` | https://www.adda247.com/ssc-cgl/mock-test | 1,218 | Light | Heavy | No | FAQPage |
| 9 | `cracku.in` | https://cracku.in/ssc-practice-set | 2,167 | Yes | No | No | — |
| 10 | `oliveboard.in` | https://www.oliveboard.in/ssc-exams/ | 3,216 | Yes | Heavy | No | — |

## 4. Competitor review (manual, 2026-12-04)

**SERP intent:** "SSC practice set": downloadable/printable practice sets (books, PDFs, Scribd) and online practice-set lists (Testbook, Cracku daily sets, TrickySSC chapter tests, Examsnet model papers). Avg DR 48, but trickyssc (DR 0) and examsnet (DR 8) rank.

### #1 testbook.com/ssc-cgl/test-series (DR 75)
- Test series with free quizzes; authority. (Antigravity's "thin" verdict was wrong; it's 4,623 words.)

### #2 scribd.com, "07 Practice Set SSC CGL TIER-I pdf" (blocked)
- PDF practice set; print intent.

### #3 books.google.com, "25 Practice Sets SSC CGL Tier I Workbook" (Disha)
- Book intent. The phrase "practice set" = a numbered paper-like set.

### #4 examsnet.com, SSC CGL Model Papers Online (DR 8)
- **Pros:** Model papers for online practice, "667 PDFs · 2010 to 2026" (via ExamSiri), resume-test feature, Hindi.
- **Cons:** Cluttered; Quiz schema.

### #5 flipkart.com, "SSC CGL All Subject Practice Sets 40" (book)
- Commercial book intent.

### #6 trickyssc.com, SSC CGL Maths Questions Chapter Wise (DR 0)
- Chapter-wise practice tests with live counts; the strongest web competitor for "practice".

### #7 rojgarwithankit.co.in/quiz-series
- Quiz series list (SSC GD PYQ, CHSL mini mocks…); 70 words; brand-driven.

### #8 adda247.com/ssc-cgl/mock-test (DR 72)
- Mock series; free + paid.

### #9 cracku.in/ssc-practice-set
- **Pros:** "Daily quiz for SSC CGL online practice set": daily set tests with answers, 151 "start" buttons.
- **Cons:** Title still says **2021**; sign-in.

### #10 oliveboard.in/ssc-exams/ (DR 52)
- SSC exams hub; free mock CTA; login.

## 5. What we must add (from this SERP)

1. **Fix the duplicate topic names**: label Tier 2 topics ("Algebra (Tier 2)") or group them under "Maths: Tier 1" and "Maths: Tier 2". **P0 bug.**
2. **Split by exam**: an "SSC CGL topics" section and a "JPSC topics" section, so "SSC practice set" visitors see SSC first.
3. **"Practice set" unit**: link to the numbered SSC CGL Practice Sets on `/ssc-cgl/practice/` (page 18). Don't duplicate them here; this page stays the **topic directory** (different role, no cannibalisation).
4. **Topic set meta**: each topic shows count + explained count + "10 questions per set".
5. Title/H1: "SSC Practice Sets by Topic".

### Corrections to Antigravity's first version
- Testbook isn't thin (failed fetch then).
- It missed the **duplicate-topic bug** and the SSC/JPSC mixing.

## 6. SBMM SERP Signals (`ssc practice set`)

- **SBMM Verdict:** **Very easy win** — 4 sites in the top 10 are under DR 20. This keyword is wide open, good content can win here.
- **Avg DR:** 48 | **Lowest DR:** 0 (`trickyssc.com`) | **Youngest Site:** 8m 23d (`trickyssc.com`) | **Weak Sites:** 4 of 9 DR <= 20
- **SBMM Bar:** India SV: 4.4K/mo | CPC: $0.06 | Comp: Very Low | SBMM KD: 20/100
- **Rankability for KKC Gyan:** **High (Very Easy Win)** — `mocktestzone.in` (DR 9) is #1, `modelexam.in` (DR 12) is #2, `examsnet.com` (DR 8) is #5, and `trickyssc.com` (DR 0, 8m old) is #8!

| # | Domain | DR | DA | SS | Traffic | Ranking KWs | Weak? | Age |
|---:|---|---:|---:|---:|---:|---:|:---:|---|
| 1 | `mocktestzone.in` | 9 | 4 | 7 | 258 | 68 | WEAK | 1y 1m |
| 2 | `modelexam.in` | 12 | 14 | 1 | 95 | 167 | WEAK | 14y 10m |
| 3 | `testbook.com` | 75 | 51 | 3 | 574.5K | 608.9K | No | 22y 10m |
| 4 | `scribd.com` | 91 | 94 | 22 | 13.5M | 15M | No | 20y 2m |
| 5 | `examsnet.com` | 8 | 24 | 2 | 16 | 239 | WEAK | 7y 2m |
| 6 | `books.google.com` | 100 | 93 | 8 | 36.6M | 1.3M | No | 29y 2m |
| 7 | `thepracticetest.in` | 47 | 34 | 0 | 3 | 7 | No | 11y 9m |
| 8 | `trickyssc.com` | 0 | 2 | 0 | 1 | 9 | WEAK | 8m 23d |
| 9 | `flipkart.com` | 89 | 89 | 1 | 290.6K | 672.2K | No | 19y 5m |
