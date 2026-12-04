# Competitor & SERP Analysis: `/tools/typing-test/`

- **Primary India SERP Query Tested:** `ssc typing test` (`google.co.in`, `gl=in&hl=en`)
- **Total Mapped Keywords:** 1
- **Re-reviewed:** 2026-12-04 by Claude (manual review of every fetched competitor page; Antigravity's keyword table and SBMM data kept as-is)

## 1. Our page today (`/tools/typing-test/`, built from `dist/` on 2026-12-04)

- **Title:** `SSC Typing Test Online Free: CGL DEST & CHSL Practice` (53 chars)
- **Meta description:** Practise SSC CGL DEST and SSC CHSL typing tests online for free with 20 exam-style passages, live WPM, key depressions, and error % calculation. (144 chars)
- **Main-content words:** 261 (Antigravity's count included the header and footer, so it was higher) | **Tables:** 0 | **JSON-LD:** Organization, WebSite, BreadcrumbList | **Last updated shown:** 2026-12-01

**Critical finding:** the page is indexed, but **no typing test works on it**. Both cards say "Preset unavailable until its official test rules are verified", while the title and meta promise "20 exam-style passages, live WPM, key depressions, and error % calculation". The working `TypingTest` component exists, but only on the preset pages (`/tools/typing-test/ssc-cgl/`, `/ssc-chsl/`), which are noindex because `verified: false`. Every top-10 competitor has a working test above the fold. Without one, this page cannot rank and it breaks NEVER_DO #25 and MUST_DO A4/A7.

## 2. Mapped Keywords (from `INDEX_PLAN_keyword-targeted-pages.md`)

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc typing test | 9,900 | 10 | P1 |  |

## 3. India SERP Top 10 — re-checked (query: `ssc typing test`)

Re-fetched on 2026-12-04 with a plain HTTP client. "Words" counts the main body text after removing nav/header/footer. JS-heavy pages show a low count here even when the real page is long; those are marked (JS app) or reviewed from the SERP snippet. Login/paid columns count sign-in, register, price and "unlock" prompts in the HTML.

| # | Domain | URL | Words | Login prompts | Paid upsell | Hindi text | Schema FAQ |
|---:|---|---|---:|:---:|:---:|:---:|:---:|
| 1 | `cgltyping.in` | https://cgltyping.in/ | 2,598 | Yes | No | Little | FAQPage |
| 2 | `freetypingclass.com` | https://freetypingclass.com/ssc-cgl-online-typing-test/ | 660 | No | No | No | — |
| 3 | `realmocks.com` | https://realmocks.com/typing | 3,172 | Yes | No | Little | FAQPage |
| 4 | `ssctypingtest.in` | https://www.ssctypingtest.in/ | 2,815 | No | No | No | FAQPage |
| 5 | `testranking.in` | https://testranking.in/typing-test/ | 36 | Light | No | No | — |
| 6 | `bookofexams.in` | https://www.bookofexams.in/tools/ssc-cgl-typing-test/ | 2,089 | Light | No | No | FAQPage |
| 7 | `wisegears.in` | https://wisegears.in/typing/exam | 201 | No | No | No | — |
| 8 | `typingtest.indgovtjobs.net` | https://typingtest.indgovtjobs.net/ | 753 | Yes | No | No | FAQPage |
| 9 | `typinghub.in` | https://typinghub.in/ | 2,189 | No | Some | Yes | — |
| 10 | `testmentor.in` | https://testmentor.in/ | 649 | No | Some | No | FAQPage |

## 4. Competitor review (manual, 2026-12-04)

**SERP intent:** 10 of 10 results are working typing-test tools. Searchers want to **start typing now**, then see WPM, key depressions and an SSC-style error result. Informational text is secondary and short.

### #1 cgltyping.in, "SSC CGL Typing Test 2026 (DEST), Free Online Practice"
- **Pros:** Positions itself against "generic WPM tests": the same 2,000-key-depression passage in 15 minutes that SSC uses in Tier 2. "DEST at a glance" box, a how-it-works list, and separate sections for CGL, CHSL, CPCT and NTPC. About 2,600 words, but every block is about the test.
- **Cons:** Uses HowTo + FAQPage schema (we can't and don't need to). Several "Everything about X" sections drift into general exam info.
- **Take for us:** an "at a glance" box with duration, passage size, backspace allowed and error counting, **with the official source and checked-on date** (G5).

### #2 freetypingclass.com/ssc-cgl-online-typing-test/
- **Pros:** Pure tool list: "SSC CGL Typing Test 1…N · 15 Minute · English/Hindi · Start Typing Test". Instant start, Hindi passages.
- **Cons:** Almost no explanation (660 words of table text), no error rules, no source. It ranks on tool intent alone, which shows how weak this SERP is.
- **Take for us:** list our 20 passages as start-able rows (passage name, length, start button).

### #3 realmocks.com/typing
- **Pros:** A whole typing suite: 64 lessons, 1/3/5-minute tests, weak-key drills, Hindi typing, a 60-day roadmap, "How SSC checks the typing test". Strong topical depth.
- **Cons:** Generic page (all exams), long, and the SSC part is one section among many.
- **Take for us:** a short "how SSC counts mistakes" section (only after verification) and a 7-day/30-minute practice routine.

### #4 ssctypingtest.in
- **Pros:** "100% Free · No Registration Required" in the first line. CGL 20 tests, CHSL 20 tests, NTPC. A "SSC Exam Typing Speed Requirements 2026" table. 70+ start buttons.
- **Cons:** Requirements table cites no official source. FAQPage schema.
- **Take for us:** the first screen states "Free · No login · Works on desktop keyboard", then the start button.

### #5 testranking.in/typing-test/
- **Pros:** Tells mobile users up front: "Open this on a laptop or desktop… on a phone the on-screen keyboard covers the passage". Honest UX.
- **Cons:** The page is basically empty without JS (36 words). It ranks on domain/brand.
- **Take for us:** the same honest mobile notice (we already advise a physical keyboard; make it visible near the start button).

### #6 bookofexams.in/tools/ssc-cgl-typing-test/
- **Pros:** The best informational block in the SERP: "DEST at a glance", "Normal vs higher DEST standard: which one applies to you?", "error limits by category", "How SSC counts mistakes", "DEST formulas: key depressions, speed and error %". 3 tables.
- **Cons:** No visible official source/checked-on date for the numbers. FAQPage schema. Site is 9 months old with DR 4, yet ranks #6 because the content answers the real questions.
- **Take for us:** the same 4 facts (duration, key depressions, error limits by category, how errors are counted), **sourced** from the official notice, plus a formula box we already have (`Error % = (Full + 0.5 × Half) / words × 100`).

### #7 wisegears.in/typing/exam
- **Pros:** Multi-exam selector (RRB NTPC, CGL, CHSL, DSSSB, BSF HCM) with passage count and rule per exam ("30 WPM in 10 min…").
- **Cons:** 200 words; thin. Rules not sourced.
- **Take for us:** nothing new beyond a clean exam selector.

### #8 typingtest.indgovtjobs.net
- **Pros:** "Exact TCS iON interface. Official SSC evaluation formula. Blind mode. No registration." "50 PYQ passages", 8 exam modes. Blind mode (hide typed text) is a real exam-like feature.
- **Cons:** "Exact TCS iON interface" and "official formula" are unverifiable claims (we must not copy that wording). FAQPage.
- **Take for us:** a **blind mode** toggle (hide the passage highlight/typed text) is cheap to add and is a genuine differentiator.

### #9 typinghub.in
- **Pros:** Hindi + English, court/police typing, a free typing certificate with QR verification, "Typing Test Specifications" table.
- **Cons:** Broad (all govt typing), so the SSC focus is diluted. Some upsell.
- **Take for us:** nothing to copy now (certificates need a backend).

### #10 testmentor.in
- **Pros:** Strong trust numbers ("30,00,000+ tests taken"), Hindi + English, exam-wise passages.
- **Cons:** Paid yearly pass pushed on the first screen. The numbers can't be checked.
- **Take for us:** honest copy: "free, no login, attempts saved only on your device". No usage numbers we can't prove (G12).

## 5. What we must add (from this SERP)

1. **A working test on this page, above the fold.** Non-negotiable; every competitor has one.
2. **"At a glance" facts for CGL DEST and CHSL** (duration, passage length / key depressions, backspace allowed, error limit by category, how errors count), from the **official SSC notice with a checked-on date**. Until verified: no numbers, only "check the official notice" plus the general-practice tool.
3. **Passage list** (20 passages) with start buttons, and a 1/2/5/10/15-minute duration choice.
4. **Result screen:** gross WPM, net WPM, key depressions, error % (approx), and a mistakes view. **No pass/fail until verified.**
5. **Blind mode** toggle, a desktop-keyboard notice, and a "No login · Free" line in the first screen.
6. **Short "how errors are counted" section**, which we already have (approximation). Keep it, plus a short daily practice routine.

### Corrections to Antigravity's first version
- The old report said to add an "**instant pass/fail verdict**". **Not allowed** until the rules are verified (NEVER_DO #25). After verification it becomes allowed, with the source shown.
- It recommended FAQ/HowTo schema. Not allowed (NEVER_DO #22).
- It counted our page as 383 words "with a typing tool". The real main content is 261 words and **no working tool** on this URL.
- The SBMM table (section 6) was captured on a different day than the SERP: its domains (testmentor, touchtyping, stenotest…) differ from today's top 10 (cgltyping, freetypingclass, realmocks…). The conclusion stays the same: avg DR ~14, most sites under DR 10, so this is a very easy keyword **once the page has a working tool**.

## 6. SBMM SERP Signals (DR / DA / Age / Traffic / Weak-Site Opportunity)

- **SBMM Verdict:** **Very easy win** (6 of 10 sites in Top 10 have DR <= 20)
- **Avg DR:** 14 | **Lowest DR:** 0 (`typetestpro.com`, `stenotest.com`, `examtyping.com`) | **Youngest Site:** 8m 2d (`examtyping.com`)
- **Rankability for KKC Gyan:** **High (Very Easy Win)** — Multiple <1 year old, DR 0–9, DA 2–4 domains are ranking in positions #1–#8.

| Pos | Domain | DR | DA | PA | SS | RD | Backlinks | Traffic | Age | DMCA | URL |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|
| 1 | `testmentor.in` | 5 | 3 | 20 | 1 | 19 | 45 | 40 | 3y 6m | Clean | https://testmentor.in/ |
| 2 | `touchtyping.online` | 3 | 3 | 22 | 8 | 24 | 30 | 59 | 2y 1m | Clean | https://www.touchtyping.online/tools/ssc-cgl-typing-test |
| 3 | `inspectorsprep.in` | — | — | — | — | — | — | — | 8m 24d | Clean | https://inspectorsprep.in/typing-simulator |
| 4 | `typingexam.in` | — | — | — | — | — | — | — | 10m 17d | Clean | https://typingexam.in/exam/ssc/ |
| 5 | `stenotest.com` | 0 | 3 | 29 | 12 | 75 | 78 | 127 | 1y 9m | Clean | https://stenotest.com/typing/ssc-cgl-typing-test |
| 6 | `typingwale.com` | 9 | 3 | 28 | 1 | 56 | 66 | — | 9m 19d | Clean | https://www.typingwale.com/live-typing-test |
| 7 | `typetestpro.com` | 0 | 2 | 28 | 0 | 62 | 62 | 16 | 1y 8m | Clean | https://typetestpro.com/ |
| 8 | `examtyping.com` | 0 | 4 | 26 | 7 | 47 | 63 | — | 8m 2d | Clean | https://www.examtyping.com/exam/ssc-chsl-cgl-english-typing-test |
| 9 | `ssc.gov.in` | 81 | 41 | 59 | 0 | 7057 | 1367324 | 2700 | 2y 9m | Clean | https://ssc.gov.in/for-candidates/script-evaluation |
| 10 | `multityping.in` | — | — | — | — | — | — | — | 11m 15d | Clean | https://multityping.in/test |
