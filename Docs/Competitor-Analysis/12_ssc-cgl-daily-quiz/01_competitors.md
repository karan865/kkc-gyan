# Competitor & SERP Analysis: `/ssc-cgl/daily-quiz/`

- **Primary India SERP Query Tested:** `ssc cgl practice quiz` (`google.co.in`, `gl=in&hl=en`)
- **Total Mapped Keywords:** 4
- **Re-reviewed:** 2026-12-04 by Claude (manual review of every fetched competitor page; Antigravity's keyword table and SBMM data kept as-is)

## 1. Our page today (`/ssc-cgl/daily-quiz/`, built from `dist/` on 2026-12-04)

- **Title:** `SSC CGL Daily Quiz (4 December 2026): 10 Questions` (50 chars)
- **Meta description:** Practise the SSC CGL Daily Quiz (2026-12-04) with 10 fresh questions, instant answers, explanations, and daily streak tracking. (127 chars)
- **Main-content words:** 964 (Antigravity's count included the header and footer, so it was higher) | **Tables:** 0 | **JSON-LD:** Organization, WebSite, BreadcrumbList | **Last updated shown:** 2026-12-04

**What the page has today:** an interactive 10-question daily quiz (rotates daily, same URL), a collapsed "View All 10 Questions & Explanations" block with the answers in the HTML, a print button, and links to the last 14 days. **Gaps:** the title/H1 never says "practice quiz" (27,100/mo, KD 13, the page's main keyword), and there's no subject-wise or topic-wise quiz choice (most of the SERP is quiz *collections*). Reasoning questions with apostrophes render as `\'` on days they appear (G2).

## 2. Mapped Keywords (from `INDEX_PLAN_keyword-targeted-pages.md`)

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl practice quiz | 27,100 | 13 | P1 |  |
| 2 | combined graduate level examination daily quiz | 2,900 | 15 | P1 |  |
| 3 | ssc cgl quiz | 1,300 | 25 | P2 |  |
| 4 | ssc cgl daily quiz | 210 | 17 | P1 |  |

## 3. India SERP Top 10 — re-checked (query: `ssc cgl practice quiz`)

Re-fetched on 2026-12-04 with a plain HTTP client. "Words" counts the main body text after removing nav/header/footer. JS-heavy pages show a low count here even when the real page is long; those are marked (JS app) or reviewed from the SERP snippet. Login/paid columns count sign-in, register, price and "unlock" prompts in the HTML.

| # | Domain | URL | Words | Login prompts | Paid upsell | Hindi text | Schema FAQ |
|---:|---|---|---:|:---:|:---:|:---:|:---:|
| 1 | `pendulumedu.com` | https://pendulumedu.com/quiz/ssc/ssc-cgl | not fetched (ERR) | — | — | — | — |
| 2 | `testbook.com` | https://testbook.com/ssc-cgl/test-series | 4,623 | Yes | Heavy | Little | FAQPage |
| 3 | `majhinaukri.in` | https://majhinaukri.in/mock-test/ssc-cgl/ | not fetched (403) | — | — | — | — |
| 4 | `testwill.in` | https://www.testwill.in/mock-test/ssc-cgl | 527 | Yes | Some | No | FAQPage |
| 5 | `modelexam.in` | https://modelexam.in/ssc-exams/ | 535 | Light | Heavy | No | — |
| 6 | `shanmugamiasacademy.in` | https://www.shanmugamiasacademy.in/ssc-exam-quiz | 932 | Light | Heavy | No | — |
| 7 | `oliveboard.in` | https://www.oliveboard.in/ssc-cgl-practice-quiz/ | 4,605 | Yes | No | Little | FAQPage |
| 8 | `play.google.com` | https://play.google.com/store/apps/details?id=com.ssccgl.prepapp&hl=en_IN | 852 | Light | No | Yes | — |
| 9 | `freeprep.in` | https://www.freeprep.in/ | not fetched (429) | — | — | — | — |
| 10 | `mocktestzone.in` | https://www.mocktestzone.in/ssc-mock-tests | 7,036 | Yes | Some | No | FAQPage |

## 4. Competitor review (manual, 2026-12-04)

**SERP intent:** mixed. About half are **test-series/quiz collections** (Testbook, Testwill, ModelExam, MockTestZone), and half are **quiz pages or articles** (Oliveboard "SSC CGL Practice Quiz", Shanmugam chapter-wise sets, Pendulum quiz list). Searchers want *many short quizzes by subject/topic*, free, with answers. Two DR-2/DR-12 sites are in the top 5.

### #1 pendulumedu.com/quiz/ssc/ssc-cgl (fetch error)
- From the SERP snippet: a list of SSC CGL quizzes by subject and date, free with sign-in. **Take:** a dated archive + subject filters.

### #2 testbook.com/ssc-cgl/test-series (DR 75)
- **Pros:** Has a "Practice Free SSC CGL Quiz" section inside the test-series page; huge counts.
- **Cons:** It's a mock-series page, not a quiz page. Login to attempt. Ranks on authority.

### #3 majhinaukri.in/mock-test/ssc-cgl/ (blocked, 403)
- From the SERP: a free SSC CGL mock/quiz page on a job-news site. Authority-driven; nothing to copy.

### #4 testwill.in/mock-test/ssc-cgl (DR 2)
- **Pros:** Topic Booster + sectional + full-length grouped by Tier. A new, weak domain ranking on structure.
- **Cons:** Login and upsell; little text.

### #5 modelexam.in/ssc-exams/ (DR 12)
- **Pros:** "Try 30 free demo questions per subject": four subject blocks (Reasoning, GA, Quant, English), a pattern table and an exam overview.
- **Cons:** Premium (1,780+ questions) is pushed hard; Product schema.
- **Take:** four clear subject blocks with a question count each.

### #6 shanmugamiasacademy.in/ssc-exam-quiz
- **Pros:** "Free chapter-wise practice for SSC CGL 2026 (Tier I + Tier II). Every question shows the correct answer with a one-line explanation." Subject counts: Quant 80 sets, Reasoning 66, English 59, GA 83. **Very close to what we can build.**
- **Cons:** Coaching upsell (15 price mentions); thin per-set pages.
- **Take:** subject → chapter → 10-question set structure, with set counts shown.

### #7 oliveboard.in/ssc-cgl-practice-quiz/ (DR 52)
- **Pros:** Exact-match title "SSC CGL Practice Quiz 2026". Sample questions on the page, "Why attempt", pattern table, author box.
- **Cons:** "Download to solve" pushes the app/sign-up; FAQ schema broken (unparsed).
- **Take:** exact-match title + sample questions in the HTML (we already have them) + an author/reviewer line.

### #8 play.google.com (SSC CGL PYQ & Mock Test app, 1K+ downloads)
- An app result; shows Google wants "practice anywhere". Our PWA install link covers this.

### #9 freeprep.in (blocked, 429)
- Known from earlier checks: free no-login quizzes and mocks, DR 0, < 1 year old.

### #10 mocktestzone.in/ssc-mock-tests (DR 9)
- **Pros:** 199 topic-wise tests with difficulty filters.
- **Cons:** Login-heavy; mock-series page.

## 5. What we must add (from this SERP)

1. **Put "SSC CGL Practice Quiz" in the title and H1** (exact match). Keep the date, which really changes daily.
2. **Subject-wise practice quizzes block** under today's quiz: Maths, Reasoning, English, GK, each with a question count, linking to the sectional mock and practice page (both indexed).
3. **Topic-wise 10-question quizzes list** (largest topics, counts), linking to the existing app topic sets.
4. Keep the interactive quiz first and the answers in the collapsed block. We already do this better than Oliveboard (no app download needed).
5. Fix the escape bug in the questions (G2).
6. Keep the 14-day archive (a freshness signal that is real).

### Corrections to Antigravity's first version
- Antigravity's own advice here (exact keyword in title/H1 + topic links) was right; kept.
- Its "FAQ schema" suggestion is not allowed (NEVER_DO #22), and "Hindi toggle" isn't possible for SSC (G9).
- Testbook is not "thin"; the earlier fetch failed (it's 4,623 words).

## 6. SBMM SERP Signals (`ssc cgl practice quiz`)

- **SBMM Verdict:** **Easy win** — 2 sites in the top 10 are under DR 20 (weakest DR 2). Good content can compete here.
- **Avg DR:** 43 | **Lowest DR:** 2 (`testwill.in`) | **Youngest Site:** 10m 25d (`freeprep.in`) | **Weak Sites:** 2 of 9 DR <= 20
- **SBMM KD:** 23/100 (India SV: 320/mo, CPC: $0.16, Comp: Low)
- **Rankability for KKC Gyan:** **Medium-High (Easy Win)** — `testwill.in` (DR 2), `modelexam.in` (DR 12), and 10m old `freeprep.in` are in Top 8.

| # | Domain | DR | DA | SS | Traffic | Ranking KWs | Weak? | Age |
|---:|---|---:|---:|---:|---:|---:|:---:|---|
| 1 | `pendulumedu.com` | 22 | 55 | 2 | 1.9K | 1.2K | No | 8y 1m |
| 2 | `testbook.com` | 75 | 51 | 3 | 574.5K | 608.9K | No | 22y 10m |
| 3 | `majhinaukri.in` | 40 | 26 | 1 | 30.3K | 589 | No | 12y 9m |
| 4 | `testwill.in` | 2 | 2 | 0 | 1 | 4 | WEAK | 1y 4m |
| 5 | `modelexam.in` | 12 | 14 | 1 | 95 | 167 | WEAK | 14y 10m |
| 6 | `shanmugamiasacademy.in` | — | — | — | — | — | No | 13y 6m |
| 7 | `oliveboard.in` | 52 | 69 | 4 | 2.2K | 3.8K | No | 14y 8m |
| 8 | `freeprep.in` | — | — | — | — | — | No | 10m 25d |
| 9 | `play.google.com` | 100 | 99 | 0 | 525.1M | 57.9M | No | 29y 2m |
