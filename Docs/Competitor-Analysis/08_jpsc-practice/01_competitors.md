# Competitor & SERP Analysis: `/jpsc/practice/`

- **Primary India SERP Query Tested:** `jpsc question` (`google.co.in`, `gl=in&hl=en`)
- **Total Mapped Keywords:** 1
- **Re-reviewed:** 2026-12-04 by Claude (manual review of every fetched competitor page; Antigravity's keyword table and SBMM data kept as-is)

## 1. Our page today (`/jpsc/practice/`, built from `dist/` on 2026-12-04)

- **Title:** `JPSC Practice Questions | KKC Gyan` (34 chars)
- **Meta description:** Practise 2486 JPSC questions across 8 subjects. Compare topic counts, check answers and read explanations when provided. (120 chars)
- **Main-content words:** 498 (Antigravity's count included the header and footer, so it was higher) | **Tables:** 0 | **JSON-LD:** Organization, WebSite, BreadcrumbList | **Last updated shown:** 2026-12-01

**What the page has today:** JPSC subject cards (8 subjects, 2,486 questions), sample questions with answers, mock CTA. **Gaps:** the keyword `jpsc question` (880, KD 23) is a **previous-year question paper** query: 7 of 10 results are official PYQ pages, PYQ PDFs or PYQ lists. We have **no verified JPSC PYQs**, so the page can't serve the main intent and must not pretend to (NEVER_DO #12). It also doesn't point users to the official papers, which is the honest thing to do.

## 2. Mapped Keywords (from `INDEX_PLAN_keyword-targeted-pages.md`)

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | jpsc question | 880 | 23 | P2 |  |

## 3. India SERP Top 10 — re-checked (query: `jpsc question`)

Re-fetched on 2026-12-04 with a plain HTTP client. "Words" counts the main body text after removing nav/header/footer. JS-heavy pages show a low count here even when the real page is long; those are marked (JS app) or reviewed from the SERP snippet. Login/paid columns count sign-in, register, price and "unlock" prompts in the HTML.

| # | Domain | URL | Words | Login prompts | Paid upsell | Hindi text | Schema FAQ |
|---:|---|---|---:|:---:|:---:|:---:|:---:|
| 1 | `jpsc.gov.in` | https://www.jpsc.gov.in/sam_question_paper.php | 766 | Light | No | No | — |
| 2 | `drishtiias.com` | https://www.drishtiias.com/free-downloads/state-pcs-previous-years-papers/jharkhand | 199 | Light | Some | Little | — |
| 3 | `cdn-images.prepp.in` | https://cdn-images.prepp.in/public/image/JPSC_Prelims_Paper_1_March_17_2024_Question_Paper_880f63dcca0ce150cce7745f822b82de.pdf | PDF file | No | Some | Little | — |
| 4 | `jharkhandijobs.com` | https://jharkhandijobs.com/all_pages/PYQs_JPSC_Exams_Prev_Yrs_Questions.aspx | 621 | Light | No | No | — |
| 5 | `testbook.com` | https://testbook.com/news/jpsc-question-paper-2026/ | 1,200 | No | No | Little | — |
| 6 | `jpsc.jharkhand.gov.in` | https://jpsc.jharkhand.gov.in/previous-papers | 0 | No | No | No | — |
| 7 | `scribd.com` | https://www.scribd.com/document/874074522/Jpsc-Question-Paper-General-Studies-1 | 35 | No | No | No | — |
| 8 | `amazon.in` | https://www.amazon.in/question-bank-for-jpsc/s?k=question+bank+for+jpsc | 1,554 | Light | Heavy | Little | — |
| 9 | `jpsc.gov.in` | https://www.jpsc.gov.in/ | 893 | Light | No | No | — |
| 10 | `testbook.com` | https://testbook.com/questions/jpsc-prelims-questions--65ba58e616caef2fefad5067 | 3,692 | No | Some | No | — |

## 4. Competitor review (manual, 2026-12-04)

**SERP intent:** "JPSC question" = question papers (prelims/mains, year-wise, PDF), plus some solved-question pages.

### #1 jpsc.gov.in/sam_question_paper.php (official, DR 64)
- **Pros:** The official "Previous Exam Question Paper" list. The authoritative source.
- **Cons:** A bare list of PDFs, no solutions, hard to use.
- **Take:** link it plainly ("Official JPSC previous papers").

### #2 drishtiias.com, JPSC Previous Year Papers (DR 75)
- **Pros:** Year-wise list (2025, 2023, 2021, 2016), e.g. "JPSC CCE Prelims 2025 (held 19 April 2026), Paper 1/2".
- **Cons:** PDF links only; app promo.

### #3 prepp.in PDF, JPSC Prelims Paper 1 (17 March 2024)
- A raw question-paper PDF ranking at #3. Strong PDF intent.

### #4 jharkhandijobs.com, JPSC PYQ papers (DR 0, 9 months)
- **Pros:** "Papers organised exam-wise, stage-wise and year-wise · 5 exams · 81 available": Civil Services, CDPO, ACF, Forest Range Officer. A small new site ranks because it organises the papers well.
- **Cons:** Just a list of downloads.

### #5 testbook.com/news/jpsc-question-paper-2026/ (DR 75)
- **Pros:** "Questions asked in GS I / GS II" with options (76 option patterns), highlights table, PDF link, FAQs.
- **Cons:** News format; upsell.

### #6 jpsc.jharkhand.gov.in/previous-papers (official new portal, JS)
- Official; ranks for navigation.

### #7 scribd.com (blocked) / #8 amazon.in (JPSC question bank books)
- PDF copies and books; commercial intent.

### #9 jpsc.gov.in (home)
- Official home.

### #10 testbook.com/questions/jpsc-prelims-questions (DR 75)
- **Pros:** Solved JPSC prelims questions with detailed solutions (3,692 words).
- **Cons:** Generic template; upsell.
- **Take:** solved, explained questions do rank on the "questions" side of the intent. We have 2,486 practice questions, many explained.

## 5. What we must add (from this SERP)

1. **An honest "Looking for JPSC previous year papers?" box** linking the official jpsc.gov.in previous-papers page (outbound links to official sources are allowed, MUST_DO D9).
2. **Clear labelling:** "These are practice questions written for this site, not previous-year questions" (already the policy; put it on this page).
3. **Explained-question focus:** show 20–30 explained questions grouped by subject (like SSC page 19).
4. **Long-term (owner decision):** build *verified* JPSC PYQ sets by matching questions to the official papers (with source + year + paper), so `hasVerifiedPyq('jpsc')` unlocks a real PYQ page. Only reproduce questions after the owner decides that reuse is acceptable; never upload third-party PDFs (NEVER_DO #29).
5. **Balance the bank:** Geography/Polity/Economy have 60 each vs History 986 and Jharkhand 948.

### Corrections to Antigravity's first version
- It treated this as a practice-question query. It's mainly a **PYQ-paper** query. We stay honest and link official papers, rather than labelling anything "PYQ".
- SBMM "moderate" holds only for the solved-questions part.

## 6. SBMM SERP Signals (`jpsc question`)

- **SBMM Verdict:** **Moderate** — 1 site in the top 10 is under DR 20 (DR 0). An opening exists, winnable with solid content.
- **Avg DR:** 58 | **Lowest DR:** 0 (`jharkhandijobs.com`) | **Youngest Site:** 9m 14d (`jharkhandijobs.com`) | **Weak Sites:** 1 of 6 DR <= 20
- **SBMM Bar:** India SV: 1K/mo | CPC: $0.49 | Comp: Medium | SBMM KD: 32/100
- **Rankability for KKC Gyan:** **Medium (Moderate)** — `jharkhandijobs.com` (DR 0, DA 4, 9m 14d old!) ranks #6 right alongside Drishti IAS & Testbook.

| # | Domain | DR | DA | SS | Traffic | Ranking KWs | Weak? | Age |
|---:|---|---:|---:|---:|---:|---:|:---:|---|
| 1 | `jpsc.gov.in` | 64 | 39 | 10 | 1.6K | 38 | No | 15y 3m |
| 2 | `drishtiias.com` | 75 | 51 | 1 | 29.7K | 40.3K | No | 13y 9m |
| 3 | `cdn-images.prepp.in` | 56 | 49 | 2 | 31.4K | 44.3K | No | 6y 8m |
| 4 | `testbook.com` | 75 | 51 | 3 | 574.5K | 608.9K | No | 22y 10m |
| 5 | `jpsc.jharkhand.gov.in` | 79 | 49 | 8 | 11.7K | 5.6K | No | 22y 3m |
| 6 | `jharkhandijobs.com` | 0 | 4 | 2 | — | 7 | WEAK | 9m 14d |
| 7 | `jpsc.gov.in` | 64 | 39 | 10 | 1.6K | 38 | No | 15y 3m |
