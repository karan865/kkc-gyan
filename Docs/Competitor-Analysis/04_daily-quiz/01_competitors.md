# Competitor & SERP Analysis: `/daily-quiz/`

- **Primary India SERP Query Tested:** `ssc quiz` (`google.co.in`, `gl=in&hl=en`)
- **Total Mapped Keywords:** 1
- **Re-reviewed:** 2026-12-04 by Claude (manual review of every fetched competitor page; Antigravity's keyword table and SBMM data kept as-is)

## 1. Our page today (`/daily-quiz/`, built from `dist/` on 2026-12-04)

- **Title:** `Daily Quiz (2026-12-04): SSC CGL & JPSC | KKC Gyan` (50 chars)
- **Meta description:** Practise the free 10-question Daily Quiz (2026-12-04) for SSC CGL and JPSC with instant answers, explanations, and daily streak tracking. (137 chars)
- **Main-content words:** 358 (Antigravity's count included the header and footer, so it was higher) | **Tables:** 0 | **JSON-LD:** Organization, WebSite, BreadcrumbList, ItemList | **Last updated shown:** 2026-12-04

**What the page has today:** a hub that previews today's SSC CGL and JPSC daily quizzes (3 questions each **with answers shown**) and links to each exam's quiz. Title uses an ISO date (`Daily Quiz (2026-12-04)`). **Gaps:** the main keyword is `ssc quiz`, but the page splits attention 50/50 with JPSC, never says "SSC quiz" in the title, and offers no SSC subject quizzes (the SERP's #1, #3, #6, #9 are all *collections of SSC quizzes by subject*). The 3 preview questions per exam with answers duplicate the exam quiz pages (G6). Reasoning previews can show `\'` (G2).

## 2. Mapped Keywords (from `INDEX_PLAN_keyword-targeted-pages.md`)

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc quiz | 880 | 12 | P1 |  |

## 3. India SERP Top 10 — re-checked (query: `ssc quiz`)

Re-fetched on 2026-12-04 with a plain HTTP client. "Words" counts the main body text after removing nav/header/footer. JS-heavy pages show a low count here even when the real page is long; those are marked (JS app) or reviewed from the SERP snippet. Login/paid columns count sign-in, register, price and "unlock" prompts in the HTML.

| # | Domain | URL | Words | Login prompts | Paid upsell | Hindi text | Schema FAQ |
|---:|---|---|---:|:---:|:---:|:---:|:---:|
| 1 | `sscgkquiz.in` | https://sscgkquiz.in/ | 1,209 | Yes | No | Yes | FAQPage |
| 2 | `pendulumedu.com` | https://pendulumedu.com/quiz/ssc | not fetched (ERR) | — | — | — | — |
| 3 | `parmaracademy.in` | https://www.parmaracademy.in/quiz | 84 | Light | No | No | — |
| 4 | `community.sscquiz.in` | https://community.sscquiz.in/ | 235 | Yes | No | Yes | — |
| 5 | `oliveboard.in` | https://www.oliveboard.in/blog/free-quizzes-for-ssc-exams/ | 1,112 | No | No | No | — |
| 6 | `play.google.com` | https://play.google.com/store/apps/details?id=vocab.lalrajivsscenglish.com.englishquiz&hl=en_IN | 543 | Light | No | No | — |
| 7 | `shanmugamiasacademy.in` | https://www.shanmugamiasacademy.in/ssc-exam-quiz | 932 | Light | Heavy | No | — |
| 8 | `testranking.in` | https://testranking.in/free-content/tests/ | 0 | Light | No | No | — |
| 9 | `crazygktrick.com` | https://www.crazygktrick.com/quiz/ssc-chsl-mock-test | 548 | Light | No | No | — |
| 10 | `testbook.com` | https://testbook.com/free-live-tests-and-quizzes | 2,990 | Yes | Heavy | No | FAQPage |

## 4. Competitor review (manual, 2026-12-04)

**SERP intent:** "give me SSC quizzes": GK quizzes and subject-wise daily quiz lists, free, quick to start. Mixed formats: quiz portals, a forum, a Play-store app, blog roundups.

### #1 sscgkquiz.in (9 months old)
- **Pros:** "Free GK MCQs for SSC CGL, Railway & Bank. **No Login Required!**" in the first line. Topic chips (Current affairs, Static GK, History, Polity, Geography, Science…). Bilingual. "Top 5 most repeated GK questions" teaser.
- **Cons:** Over-promises ("India's premier", "AI pattern based", "score 45+ out of 50"); FAQPage schema; Hinglish headings mixed in. We must not copy the claims.
- **Take:** "No login" + topic chips in the first screen.

### #2 pendulumedu.com/quiz/ssc (fetch error)
- From the SERP: a dated list of SSC quizzes by subject. **Take:** dated archive + subject filter.

### #3 parmaracademy.in/quiz (DR 14)
- **Pros:** Four daily quiz streams (Reasoning, English, GK, Maths) with numbered quizzes ("MATH QUIZ-67 · Attempt Free").
- **Cons:** 84 words, login to attempt. Ranks only because the structure matches the query.
- **Take:** separate **subject-wise daily streams** for SSC.

### #4 community.sscquiz.in
- A Q&A forum (Hindi/English threads). Ranks on the exact-match domain. Nothing to copy.

### #5 oliveboard.in/blog/free-quizzes-for-ssc-exams/ (DR 52)
- **Pros:** A roundup of subject-wise quizzes + PDFs, "SSC quiz questions in Hindi", PYP quizzes, topic tables (6 tables).
- **Cons:** Blog listicle that mostly pushes sign-ups; author byline only.

### #6 Play Store, "SSC English Quiz" (10L+ downloads)
- App intent exists; our PWA install banner covers it.

### #7 shanmugamiasacademy.in/ssc-exam-quiz
- **Pros:** Chapter-wise sets with counts (Quant 80, Reasoning 66, English 59, GA 83). Answer + one-line explanation each.
- **Cons:** Coaching upsell.

### #8 testranking.in/free-content/tests/ (DR 12)
- JS-only page (0 words in HTML). Ranks on domain; likely unstable.

### #9 crazygktrick.com/quiz/ssc-chsl-mock-test (DR 35)
- **Pros:** "Each set has about 25 questions from history, polity, geography, economy, art & culture, science, computer and current affairs, in Hindi and English, with answers" (a clear unit description). 25 sets listed.
- **Cons:** Only GK; very short page.

### #10 testbook.com/free-live-tests-and-quizzes (DR 75)
- **Pros:** Daily free live quizzes for all exams; All-India rank.
- **Cons:** Sign-up required; generic for all exams.

## 5. What we must add (from this SERP)

1. **"SSC quiz" in the title/H1**, SSC first, JPSC second.
2. **SSC subject-wise quiz block** (Maths, Reasoning, English, GK) with counts and links to the indexed SSC CGL practice/sectional pages.
3. **Human date** in the title instead of `2026-12-04`.
4. **Preview without answers:** show 2 questions per exam with no answer (the answers live on the exam quiz page), so this hub isn't a duplicate (G6).
5. Keep **"No login"** visible near the start buttons (we're already login-free).

### Corrections to Antigravity's first version
- It treated this page as a strong match. In reality the SERP wants **SSC-only** quizzes, so this hub needs an SSC-first layout to compete.
- FAQ/Hindi suggestions removed (NEVER_DO #22, G9).

## 6. SBMM SERP Signals (`ssc quiz`)

- **SBMM Verdict:** **Easy win** — 2 sites in the top 10 are under DR 20 (weakest DR 12). Good content can compete here.
- **Avg DR:** 39 | **Lowest DR:** 12 (`testranking.in`) | **Youngest Site:** 9m 29d (`sscgkquiz.in`) | **Weak Sites:** 2 of 9 DR <= 20
- **SBMM KD:** 51/100
- **Rankability for KKC Gyan:** **Medium-High (Easy Win)** — `sscgkquiz.in` (9m old) ranks #1, `parmaracademy.in` (DR 14) ranks #3, `testranking.in` (DR 12) ranks #5.

| # | Domain | DR | DA | SS | Traffic | Ranking KWs | Weak? | Age |
|---:|---|---:|---:|---:|---:|---:|:---:|---|
| 1 | `sscgkquiz.in` | — | — | — | — | — | No | 9m 29d |
| 2 | `pendulumedu.com` | 22 | 55 | 2 | 1.9K | 1.2K | No | 8y 1m |
| 3 | `parmaracademy.in` | 14 | 1 | 7 | 1.8K | 19 | WEAK | 4y 3m |
| 4 | `community.sscquiz.in` | — | — | — | — | — | No | 1y 11m |
| 5 | `testranking.in` | 12 | 14 | 7 | 160 | 210 | WEAK | 2y |
| 6 | `play.google.com` | 100 | 99 | 0 | 525.1M | 57.9M | No | 29y 2m |
| 7 | `shanmugamiasacademy.in` | — | — | — | — | — | No | 13y 6m |
| 8 | `oliveboard.in` | 52 | 69 | 4 | 2.2K | 3.8K | No | 14y 8m |
| 9 | `crazygktrick.com` | 35 | 14 | 6 | 73 | 219 | No | 9y 3m |
