# Website Architecture & Traffic Plan

_Prepared 1 Dec 2026. Based on 2,206 Semrush keywords (India), the current Astro codebase, and web research (sources at the end)._
_Keyword details per page: `filtered-keywords/` (README + SSC / JPSC / COMMON page plans)._

> **Assumption:** "KD 1" in the brief is read as **domain authority ≈ 1** (a brand-new domain). KD itself is a keyword metric; every keyword below has its own KD.

---

## 0. Seedha jawab (TL;DR)

1. **Best option: Hybrid.** Practice/test platform stays at the core. Around it go evergreen info pages (syllabus, pattern, eligibility, cut-off, salary) and free tools (typing test, photo resizer). A platform with only tests gets little search traffic, and a site with only info pages gets hit by Google's AI Overviews and has no repeat users. Both together win. Proof is in §2 and §3.
2. **Biggest problem today: Google can barely see the site.** The practice, topic and mock pages are client-only with `?query` URLs, `robots.txt` blocks `/practice`, and the sitemap has about 6 URLs. Without fixing this, nothing else counts (§1).
3. **Build first (Phase 1):** clean static URLs (`/ssc-cgl/syllabus/`, `/ssc-cgl/mock-test/` …), the SSC CGL + JPSC page sets, a **typing test tool**, a **photo/signature resizer**, a **daily quiz**, **sectional tests**, **PYQ pages**, and a **CBT demo**. Together these cover ~3.3 lakh/month of low-KD practice searches and ~55k/month of tool searches (KD median 8).
4. **The info pages need our own data**: topic → practice links with question counts, topic weightage from our PYQ bank, and "your mock score vs past cut-offs". A plain copy of a syllabus will not rank against Testbook or Adda247.
5. **Future exams have even bigger demand** than the current ones: 17.8 lakh/month of P1+P2 non-news searches vs ~8.7 lakh for today's exams (CGL + JPSC + shared pages). Order: **SSC GD → SSC CHSL → SSC MTS**. On the Jharkhand side: **JPSC CDPO → JSSC CGL / Jharkhand Police**, which reuse our Jharkhand GK bank. Make the URLs and data config-driven now so a new exam = config + questions.
6. **Change/delete:** rename the brand "SSC CGL Practice" to something exam-neutral, set the real domain (it is `YOUR-DOMAIN.in` in the config today), move app screens under `/app/` (noindex), keep empty "coming soon" pages out of Google, and make no year-wise duplicate pages.
7. **Don't do now:** a sarkari-job alert / news portal (needs a daily newsroom, and very strong domains own it), or thousands of auto-generated question pages (Google's scaled-content policy).
8. **Expectation:** a new domain usually takes **4–9 months** to get meaningful Google traffic. Telegram/WhatsApp/YouTube Shorts bring the first users meanwhile (§7).

---

## 1. Where the site stands today (audit, 1 Dec 2026)

| # | Finding | Why it matters | Fix |
|---|---|---|---|
| 1 | Practice, topics, difficulty and mock flows are React islands driven by query strings (`/practice?subjectId=…&topicId=…`, `/topics?subjectId=…`) | Google indexes URLs, not app state. Today **no topic or subject page exists as an indexable URL** | Static landing pages per exam/subject/topic, with the app opening from them (§4) |
| 2 | `public/robots.txt` has `Disallow: /practice`, `/result`, `/mock/test`… | Right for app screens, but `/practice` also blocks **any future `/practice/...` content page** | Move app screens under `/app/` and disallow only `/app/` |
| 3 | Sitemap filter keeps only home, `/exams/`, `/exam/*`, `/mock/` (≈ 6 URLs) | Google has almost nothing to rank | Sitemap = every Zone-1 page (§4.6) |
| 4 | `/exams` renders its list with `client:only` | Crawlers get an empty list | Render server-side (Astro) and hydrate only what is interactive |
| 5 | `astro.config.mjs` → `site: 'https://YOUR-DOMAIN.in'` | Canonicals, sitemap and OG URLs point to a placeholder | Set the real domain before any launch |
| 6 | Brand everywhere is **"SSC CGL Practice"** (header, footer, PWA name, OG site name) | The site already has JPSC and will add many exams. The brand caps the site and confuses users and Google | Exam-neutral brand + domain (§6) |
| 7 | JSON-LD only on the home page | No breadcrumbs or other structured data on inner pages | Add BreadcrumbList + Organization site-wide, ItemList on hubs (§4.9) |
| 8 | Content inventory: **4,568 questions**, explanations on most, SSC CGL PYQs tagged 2023/2024, JPSC PYQs 2016/2021/2024, Hindi on 41% (almost all JPSC) | Strong base for practice pages | Gaps: **0 Hindi in SSC**, several empty topics, Tier 2 mostly empty, JPSC Paper 2 thin, no 2025/2026 papers |
| 9 | Strengths: real CBT engine, free with no login, offline-capable PWA, bilingual JPSC, a mobile-app codebase in the repo (`mobile/`) | These are features rivals charge for or gate behind login, and they make good landing-page hooks | Put them in titles and copy ("free", "no registration", "real exam interface") |

---

## 2. What the keyword data says

After filtering (method in `filtered-keywords/README.md`), the 1,099 kept keywords split like this. Figures cover the **exams we have today plus shared pages** (SSC CGL, JPSC, SSC-wide, all-exam pages):

| Page type | P1 (KD ≤ 20) | P1 + P2 (KD ≤ 29) | All kept | Median KD | Share of keywords with KD ≤ 20 |
|---|---:|---:|---:|---:|---:|
| **Practice & mock tests** | 1.69 lakh/mo | **3.31 lakh/mo** | 4.46 lakh/mo | **19** | **58%** |
| **Evergreen info** (syllabus, pattern, eligibility, cut-off, salary…) | 1.49 lakh/mo | **4.85 lakh/mo** | 25.2 lakh/mo | 26 | 24% |
| **Tools** (typing test, photo resizer) | 0.55 lakh/mo | 0.55 lakh/mo | 0.55 lakh/mo | **8** | 95% |
| **Updates / news** (dates, admit card, result) | 0.80 lakh/mo | 6.48 lakh/mo | 15.3 lakh/mo | 29 | 9% |
| **Future exams** (GD, CHSL, MTS, CPO, JE, Steno, JPSC CDPO…) | — | **17.8 lakh/mo** (non-news) | 59 lakh/mo | — | — |

What this means:

1. **Practice keywords are the most winnable:** 58% have KD ≤ 20, and our product already exists for them. Examples: "ssc cgl practice quiz" 27,100 · KD 13; "ssc cgl mock test" 12,100 · KD 15; "reasoning mock test" 5,400 · KD 10.
2. **Info keywords carry the most volume** (25 lakh/mo) but are harder (median KD 26). A few are surprisingly open: "ssc cgl syllabus 2026" 33,100 · KD 8; "ssc cgl qualification" 27,100 · KD 20; "ssc cgl cut off 2024" 14,800 · KD 19. **A test-only site would leave this whole pool to competitors.**
3. **Tools are the easiest wins in the entire export:** "ssc cgl typing test" 12,100 · KD 7; "ssc typing test" 9,900 · KD 10; "ssc sign resize" 8,100 · KD 5; "ssc signature resize" 6,600 · KD 5; "ssc photo resize" 3,600 · KD 4.
4. **News is big but not for us yet.** It needs same-day updates, and the official site plus large news portals hold the top spots.
5. **Hindi matters:** 48 kept keywords (2.2 lakh/mo) are Hindi typed in Roman letters ("ssc cgl kya hai", "jpsc syllabus in hindi"). JPSC searchers are Hindi-first.
6. **The future exams are the bigger prize.** The architecture has to make adding an exam cheap.

> **Caveat on KD:** Semrush shows low KD for almost every Indian exam keyword. Use it to rank options against each other. Before writing a page, check the live Google India top 10. If small or new sites appear there, go ahead.

---

## 3. The big decision: test platform only, info pages only, or both?

### The options

| | **A. Test platform only** | **B. Info / news portal only** | **C. Hybrid: practice-first + evergreen info + tools** ✅ | **D. Hybrid + daily news & job alerts** |
|---|---|---|---|---|
| What it is | Mocks, practice, PYQ; minimal text | Syllabus, dates, admit card, results, job alerts | Practice is the core. Each exam gets info pages and tools that feed into practice | C plus a newsroom (exam news, vacancy alerts, sarkari-result style) |
| Search traffic | **Low**: only ~4.5 lakh/mo of practice demand exists for current exams | **High volume**, but most of it is hard or news | **High**: practice + info + tools ≈ 30 lakh/mo addressable, ~8.7 lakh at KD ≤ 29 | Highest volume potential |
| Winnable for a new domain? | Yes (low KD) | Mostly no (KD + freshness + E-E-A-T) | Yes, start with P1 practice/tools/info, grow into P3 | News part: no, not for 12+ months |
| AI Overview risk | Very low (a quiz can't be answered by a summary) | **High**: AI Overviews show on ~36% of informational queries | Medium; the info pages are protected by the tools and data on them | High for the news/info part |
| Repeat visits / loyalty | **High** (daily practice, streaks, plan) | Low (read once, leave) | **High**: info brings users in, practice keeps them | Medium |
| Backlinks it attracts | Few | Some | **Tools + data pages attract links naturally** | Some |
| Ongoing work | Questions only | Constant writing + updates | Moderate: evergreen pages updated 2–4×/year | **Heavy daily work** |
| Fits "free platform where students practise daily" | Yes | No | **Yes** | Partly |
| Examples | — | Job portals | Testbook, Adda247, PW: exam pages + mock tests + typing test / rank predictor | Large ed-tech + news sites |

### Recommendation: **C (Hybrid) now. Later, only a light slice of D** (exam calendar + one evergreen "updates" page per exam, no job alerts).

**Why C:**

1. **Demand split:** for current exams, practice has 3.3 lakh/mo at KD ≤ 29 and info has 4.9 lakh. Dropping either side throws away half the reachable traffic.
2. **AI Overviews change the maths for info pages.** Studies in 2025–26 found AI Overviews on about 36% of informational queries but only 5–8% of commercial/transactional ones. When an Overview is present, position-1 click-through drops by around 58% (Ahrefs), and users click a result about half as often (Pew). Pure info pages are a shrinking channel. Practice pages and tools keep their clicks, because nobody can "take a mock test" inside a summary.
3. **Info pages are the entrance, practice is the home.** A student searching "ssc cgl syllabus 2026" lands on a syllabus page where every topic links to its practice set with a question count. That turns a one-time reader into a daily user. A test-only site never meets this student.
4. **Topical authority.** Google ranks sites that cover a topic fully. An exam cluster (hub + syllabus + pattern + eligibility + mocks + PYQs + quiz) is one strong signal. A lone mock page is not.
5. **The big players already do this.** Testbook has exam pages plus a typing-test page and rank predictors; PW has a typing-test page; Adda247 has syllabus pages plus mock tests. Small new sites such as `onlineresult.in`, `docset.in` and `sscphotoresize.vercel.app` show up for tool searches like SSC photo resize and typing test, which shows a young domain can win the tool layer.
6. **Practice-first keeps the promise of the product:** a free daily practice platform, with information as a service around it, not the other way round.

**Why not D now:** admit card, result and vacancy keywords are huge (15 lakh/mo for current exams), but they need same-day publishing, and the official site plus large news domains own them. Job-alert portals are a separate business with very strong incumbents. Start with an **evergreen URL per exam** (`/ssc-cgl/notification/`, `/ssc-cgl/admit-card/` …) updated each cycle in Phase 3, and see if they rank.

### The rule that makes info pages work: "Information + Action"

Every info page must carry something only we can offer:

| Info page | Our unique element |
|---|---|
| Syllabus | Each topic → practice link + question count; **topic weightage computed from our PYQ bank** |
| Exam pattern | "Take a free mock in this exact pattern" (pattern data shared with the mock engine) |
| Eligibility | Age calculator for the official cut-off date |
| Cut-off | "Compare your mock score with past cut-offs" |
| Salary | In-hand salary calculator (pay level + DA + HRA city) |
| How to apply | Photo/signature resizer with the exact exam preset |
| Preparation | 3/6-month plan that opens our Study Plan feature |

---

## 4. Recommended architecture

### 4.1 Three zones

| Zone | What | Indexing | Built how |
|---|---|---|---|
| **1. Content (public)** | Exam hubs, info pages, mock/PYQ/quiz landing pages, shared question bank, tools | **index**, in sitemap | Static HTML from Astro at build time. React islands only for interactive parts |
| **2. App** | Practice session, mock runner, results, review, dashboard, plan, revision, bookmarks, settings | **noindex** + `Disallow: /app/` | Existing React islands, moved under `/app/` |
| **3. Data** | `exams/*.json` config (stages, papers, pattern, eligibility, dates, presets) + question bank JSON | — | One config per exam **generates all Zone-1 pages** for that exam |

### 4.2 URL map

```
/                                   Home (all exams, start practising)
/exams/                             Directory of every exam (server-rendered)

/ssc/                               SSC commission hub: what is SSC, all SSC exams, calendar
/ssc/exam-calendar/                 Same URL every year
/jpsc/                              JPSC Civil Services hub (+ list of other JPSC exams)

/<exam>/                            Exam hub: ssc-cgl, jpsc, later ssc-gd, ssc-chsl, ssc-mts, jpsc-cdpo, jssc-cgl …
/<exam>/syllabus/                   (+ /hi/<exam>/syllabus/ Hindi version)
/<exam>/exam-pattern/
/<exam>/eligibility/                (#physical-medical section where relevant)
/<exam>/salary/
/<exam>/cut-off/
/<exam>/preparation/
/<exam>/books/
/<exam>/how-to-apply/
/<exam>/mock-test/                  Full mocks list (free, no login)
/<exam>/mock-test/tier-2/           When content exists
/<exam>/mock-test/<subject>/        Sectional tests: maths, reasoning, english, general-awareness
/<exam>/previous-year-papers/       PYQ hub (+ /<year>/ pages when we have that year)
/<exam>/practice/                   Exam view of the question bank
/<exam>/practice/<subject>/         Subject page with sample PYQs in HTML
/<exam>/daily-quiz/
/<exam>/notification/ · /admit-card/ · /answer-key/ · /result/   Phase 3 evergreen update pages

/questions/                         Shared question bank (all exams)
/questions/<subject>/               e.g. /questions/reasoning/
/questions/<topic>/                 e.g. /questions/percentage/, /questions/blood-relations/
/jharkhand-gk/  · /jharkhand-gk/<topic>/   Shared by JPSC, JSSC, Jharkhand Police, CDPO

/mock-test/                         All-exams mock directory
/mock-test/<subject>/               Exam-neutral sectional tests ("reasoning mock test")
/mock-test/cbt-exam-demo/           Real CBT interface demo
/daily-quiz/                        Today's quiz across exams

/tools/typing-test/                 + /ssc-cgl/ (DEST), /ssc-chsl/, later /hindi/
/tools/photo-signature-resizer/     + /ssc/, /jpsc/ presets
/tools/age-calculator/ · /tools/salary-calculator/ (later)
/current-affairs/                   Phase 3
/mobile-app/                        Get the app (PWA install + Play Store link once published)

/app/…                              Zone 2 (noindex): /app/practice, /app/mock/test, /app/result, /app/dashboard,
                                    /app/plan, /app/revision, /app/bookmarks, /app/settings
/hi/…                               Hindi mirror of selected Zone-1 pages
```

Old URLs (`/exam/ssc-cgl/`, `/home`, `/practice?…`, `/mock/…`) get **301 redirects** in `public/_redirects`.

### 4.3 Why the exam slug sits at the top level

| Option | Pros | Cons |
|---|---|---|
| **`/ssc-cgl/syllabus/`** ✅ | Short; the exam name is in the URL exactly as people search it; every exam gets the same pattern; works for any commission | Commission grouping lives on hub pages, not in the path |
| `/exam/ssc-cgl/syllabus/` (today) | Already exists | Extra word with no search value; longer |
| `/ssc/cgl/syllabus/` | Groups by commission | Breaks for exams named after a state or organisation; "cgl" alone is ambiguous (JSSC CGL); deeper paths |

### 4.4 The shared question bank (built for many exams)

- Questions are tagged by **subject → topic** (exam-neutral), plus `examIds[]`, `year`, `shift`, `language`, `difficulty`, `questionType`.
- **`/questions/<topic>/`** is the canonical topic page (e.g. percentage questions for all exams). It lists which exams the topic matters for.
- **`/<exam>/practice/<subject>/`** is the exam view: only that exam's PYQs and weightage. It is a different set of questions, so it is not a duplicate.
- A new exam reuses topics automatically. SSC GD/CHSL/MTS reuse Maths/Reasoning/English/GK, and JSSC/Jharkhand Police reuse `/jharkhand-gk/`.
- **Duplicate guard:** a topic page goes live only with **≥ 30 questions and ≥ 10 rendered with explanations**. Below that, it stays noindex.

### 4.5 Internal linking rules

1. Hub ↔ every child page (both directions).
2. Every info page → at least one practice/test page (the "Action" rule in §3).
3. Syllabus topic rows → `/questions/<topic>/` and `/<exam>/practice/<subject>/`.
4. Every practice/test landing page → the next step (sectional → full mock → PYQ → daily quiz).
5. Breadcrumbs on every Zone-1 page.
6. Related exams cross-link: CGL ↔ CHSL ↔ MTS share topics; JPSC ↔ JSSC ↔ CDPO share Jharkhand GK.
7. The home page links to every exam hub and every tool.

### 4.6 Indexing matrix

| Page type | Index? | In sitemap? | Notes |
|---|---|---|---|
| Hubs, info pages, mock/PYQ/quiz landing pages, tools | ✅ | ✅ | Static HTML, self-canonical |
| `/questions/<topic>/` with ≥ 30 questions | ✅ | ✅ | Below the threshold: noindex |
| Exams/subjects marked "coming soon" (0 questions) | ❌ | ❌ | Show in UI without links, or as noindex placeholders |
| Daily-quiz archive older than 30 days | ❌ | ❌ | Keep the hub page indexed; it changes daily |
| `/app/*` (sessions, results, dashboard…) | ❌ | ❌ | `noindex` + `Disallow: /app/` |
| Hindi mirror pages | ✅ | ✅ | `hreflang="hi"` / `"en"` pairs |

### 4.7 Adding a new exam (config-driven checklist)

1. Add `data-src/exams/<slug>.json`: stages, papers, pattern, eligibility, posts and salary, cut-off history, dates, tool presets.
2. Tag questions with the new `examId` (reuse existing topics) and add exam-specific ones.
3. The build generates the hub, syllabus, pattern, eligibility, salary, cut-off, mock-test, sectional, PYQ, practice and daily-quiz pages.
4. Add presets to the typing test and resizer if the exam needs them.
5. Link the exam from its commission hub (`/ssc/`, `/jpsc/` …) and `/exams/`.
6. Pages for parts with too little content stay noindex until filled (§4.6).

### 4.8 Hindi strategy

- **JPSC is Hindi-first.** Give its syllabus, pattern, eligibility, PYQ and Jharkhand GK pages full Hindi versions early (Phase 1–2).
- **SSC:** translate the question bank (CGL is a bilingual exam) and add Hindi versions of syllabus, pattern and eligibility. Hindi keywords here are often easier ("ssc full form in hindi" 5,400 · KD 10, "ssc gd syllabus in hindi" 5,400 · KD 19).
- Use separate URLs (`/hi/...`), not a JavaScript toggle, so Google can index both. Add `hreflang` pairs and keep the in-page language toggle for users.

### 4.9 Technical SEO must-haves

- Real domain in `astro.config.mjs`; Search Console + Bing Webmaster verified; sitemap submitted.
- Unique `<title>`, meta description and H1 per page. Titles carry the main keyword and the year when relevant ("SSC CGL Syllabus 2026 …") but **URLs never carry the year**.
- Structured data:
  - BreadcrumbList + Organization site-wide; ItemList on hubs.
  - **Practice-problem markup has been removed from Google Search (Jan 2026) and FAQ rich results reportedly ended (May 2026)**, so don't build around them.
  - Education Q&A (Quiz) markup is reported as still supported for education topics. Verify in Search Central before relying on it.
- Performance: static HTML is fast already. Keep islands small and lazy-load the CBT engine only inside `/app/`.
- "Last updated" date on every info page; refresh pages each exam cycle (same URL).
- Optional: IndexNow for Bing/Yandex on every deploy.

### 4.10 What not to build

- One page per year (`/ssc-cgl-syllabus-2025/`, `/ssc-cgl-syllabus-2026/`): keep one URL and update it.
- Thousands of auto-generated question pages. Google's scaled-content-abuse policy targets many pages made mainly to rank. If question pages come later, publish only ones with a real explanation, start small, and watch indexing.
- Pages about competitor brands, leak gossip, or other states' commissions (§8 in the SSC plan lists what was removed).

---

## 5. What to add (features), in priority order

| # | Feature | Why (evidence) | Effort | Phase |
|---:|---|---|:-:|:-:|
| 1 | **Static SEO landing pages** for every exam page, practice and mock entry (Zone 1) | Without them nothing ranks (§1) | M | 0–1 |
| 2 | **Typing test tool**: SSC CGL DEST (~2,000 key depressions / 15 min) + CHSL preset; error % per category; rules explained | 16 keywords, ~37k/mo, KD 6–21 | S–M | 1 |
| 3 | **Photo & signature resizer** (client-side, exam presets) | ~22.7k/mo at KD 4–5; needed every form season; earns links | S | 1 |
| 4 | **Daily quiz** (10 Q/day, date-seeded, daily rebuild) | "ssc cgl practice quiz" 27,100 · KD 13, quiz cluster ~33k/mo; brings users back daily | S | 1 |
| 5 | **Sectional tests** (one subject, timed) | English, reasoning, GK and maths test keywords at KD 5–18; SSC reportedly moved to sectional timing in 2026 | S | 1 |
| 6 | **PYQ papers** by year (and shift when known), test or read mode | "ssc cgl pyq" 14,800 · KD 22; "jpsc previous year question paper" 1,900 · KD 27 | M | 1 |
| 7 | **Printable / PDF version** of any set, mock or syllabus | Many "pdf" keywords ("ssc cgl mock test free pdf" 880 · KD 7, "ssc cgl syllabus 2026 pdf" 2,900 · KD 14) | S | 1 |
| 8 | **Syllabus pages with topic → practice links and PYQ weightage** | Turns the biggest info keyword set into product entry points | M | 1 |
| 9 | **CBT exam demo page** | We already own the interface; "online exam demo test" 1,000 · KD 17, "cbt exam practice" 480 · KD 12 | S | 1 |
| 10 | **Cut-off history + "your mock vs cut-off"** | "ssc cgl cut off 2024" 14,800 · KD 19; unique comparison | S | 1 |
| 11 | **Hindi**: translate the SSC bank, add `/hi/` pages | 2.2 lakh/mo of Hindi queries; JPSC audience is Hindi-first | L | 2 |
| 12 | **Age/eligibility + salary calculators** | "ssc cgl age limit" 40,500 · KD 23; "ssc cgl salary per month" 6,600 · KD 22 | S | 2 |
| 13 | **Shared `/questions/<topic>/` bank + fill empty topics** (average, time & work, SI, DI, cloze, RC…) | "average questions for ssc" 6,600 · KD 23; reuse for every new exam | M | 2 |
| 14 | **Jharkhand GK hub** (`/jharkhand-gk/`), plus re-tagging the 1,056 Jharkhand GK questions into JPSC Paper 2 topics | Our strongest original content; serves 4 Jharkhand exams | M | 2 |
| 15 | **Exam calendar pages** (SSC, JPSC) | "ssc calendar 2026" 90,500; changes only 3–4×/year, so low maintenance | S | 2 |
| 16 | **Share-your-result card** (image for WhatsApp/Telegram) | Free word-of-mouth from every finished mock | S | 2 |
| 17 | **Next exams:** SSC GD → CHSL → MTS; JPSC CDPO → JSSC CGL / Jharkhand Police | §2: future exams = 17.8 lakh/mo P1+P2. GD 2027 exam reportedly Jan–Mar 2027 | L each | 2–3 |
| 18 | **Marks calculator / rank predictor** from the official response-sheet link (Cloudflare Worker) | People search competitor tools by name ("rankiq ssc gd" 9,900, "rankmitra ssc gd" 8,100); ties into the answer-key pages | M | 3 |
| 19 | **Weekly all-India free live mock** with an anonymous leaderboard (Worker + KV/D1) | Retention, social sharing, a reason to come back on a fixed day | M | 3 |
| 20 | **Current affairs** (monthly MCQs) | Needs an owner and regular writing | M | 3 |
| 21 | **Evergreen update pages** (notification / admit card / result / answer key per exam) | Large volume; try once the domain has authority | S each + ongoing | 3 |
| 22 | **Selective question pages** (only questions with full explanations; start with ~300) | Long-tail "question text" searches; watch for scaled-content risk | M | 3 |
| 23 | **Optional sync** (sign-in only to back up progress across devices) | Progress today lives in one browser; a cleared browser loses streaks and plans. Keep it optional, never required | M | 3 |

---

## 6. What to change or remove

| Change | Why |
|---|---|
| **Rename the brand** from "SSC CGL Practice" to an exam-neutral name and **buy the real domain** before launch | The brand already covers JPSC and will cover many exams; renaming later wastes earned links and brand searches. Pick something short, easy in Hindi and English, without "SSC" in it |
| Replace `YOUR-DOMAIN.in` in `astro.config.mjs` and `robots.txt` | Canonicals, sitemap and OG links are wrong until then |
| Move app screens to **`/app/...`**, add 301s from the old URLs | Clean split between indexable content and the app (§4.1) |
| Render `/exams` and every list **server-side** | Client-only lists are invisible to crawlers |
| Keep **empty subjects/topics** (JPSC Mains 0 Qs, empty SSC topics) **out of the index** | Thin pages pull the whole site's quality down |
| Don't index Tier 2 mocks until Reasoning/English/GA/Computer exist | A "Tier 2 mock" with only maths disappoints users |
| Don't create year-wise duplicate URLs | Same URL every cycle collects authority over the years |
| Drop any plan to target competitor names, leak news or other commissions | Off-intent traffic; low value; brand risk |
| Mark "coming soon" items clearly with **no links** | Avoids crawl paths to empty pages |
| Update the W2 architecture spec (routes) if this plan is accepted | Today's W2 routes are the query-param app routes; the new URL map replaces them |

---

## 7. Traffic beyond Google (first users while SEO matures)

| Channel | What to do | Why |
|---|---|---|
| **Telegram channel** (+ WhatsApp channel) | Post the daily quiz link, one hard question with solution, and weekly mock reminders | Exam aspirants spend a lot of time on Telegram; it builds a direct audience Google can't take away |
| **YouTube Shorts / Instagram Reels** | One question + 30-second solution per day → link to the daily quiz | Cheap to make from our explained questions; also creates brand searches |
| **Answer communities** (Quora, exam forums) | Helpful answers that link to a specific practice set or tool, never spam | Referral traffic + some links |
| **Free tools as link bait** | Typing test, resizer and calculators are what coaching blogs and college pages link to | Links are the main thing a new domain lacks |
| **Embeddable daily-quiz widget** | A small script coaching sites can embed, with a credit link | Natural backlinks at scale |
| **PWA install prompt** (+ Play Store app once published) | Promote "practice offline" on result pages | Turns visitors into daily users |
| **Share cards** | Mock result image with the site name | Every share is free promotion |

---

## 8. Roadmap and what to expect

| Phase | When | Build | Done when |
|---|---|---|---|
| **0. Foundation** | Weeks 0–2 | Brand + domain; `/app/` move + redirects; robots/sitemap; server-render lists; exam config schema; page templates | Search Console shows the new sitemap read; no indexable page is client-only |
| **1. Core** | Weeks 2–8 | SSC CGL + JPSC page sets (hub, syllabus EN/HI, pattern, eligibility, cut-off, mock-test, sectional, PYQ, practice, daily quiz); typing test; resizer; CBT demo; PDF export | ~60–80 quality URLs indexed |
| **2. Depth** | Months 2–4 | Salary, preparation, books, how-to-apply; `/questions/` topic bank + filled gaps; Jharkhand GK hub; SSC Hindi; calculators; calendar pages; share cards; Telegram/Shorts routine | P1 keywords start reaching page 1–2 |
| **3. Scale** | Months 4–9 | SSC GD → CHSL → MTS; JPSC CDPO → JSSC CGL; marks calculator; live weekly mock; evergreen update pages; selective question pages | Steady month-on-month growth; returning-user share rising |

**Honest expectations:** no plan can promise traffic numbers for a new domain. Typically, months 1–3 bring indexing and long-tail impressions, months 3–6 the first P1 rankings (tools and low-KD practice pages usually first), and growth compounds after 6–12 months if pages keep improving and links build up.

**KPIs to track monthly:**

| KPI | Source |
|---|---|
| Indexed pages vs submitted | Search Console |
| Impressions and clicks by page type (practice / info / tools / updates) | Search Console + page-type mapping from the CSVs |
| P1 keywords in the top 10 / top 3 | Semrush position tracking (use the `priority = P1` rows) |
| Returning users %, practice sessions per user, mocks completed | Analytics |
| Tool uses (typing tests, resized photos) | Analytics events |
| Telegram subscribers, brand searches | Telegram, Search Console |

---

## 9. Risks and how we handle them

| Risk | Handling |
|---|---|
| Info pages lose clicks to AI Overviews | Keep the "Information + Action" rule; lean on tools, practice and our own data |
| Thin or duplicate pages (empty topics, year duplicates, auto question pages) | Indexing thresholds (§4.6); one URL per intent; start question pages small |
| Wrong facts on eligibility/dates/cut-offs (YMYL-like for students) | Always link the official notice; show "last updated"; check every exam cycle |
| Competitors outrank us on head terms ("ssc cgl", "jpsc") | Expected; those are P3. Win the long tail first, and the head terms follow topical authority |
| Content gaps (no SSC Hindi, empty topics, missing 2025/2026 papers) | Gap lists in the SSC and JPSC page plans; fill before indexing those pages |
| Progress stored only in the browser | Optional sync later (feature 23) |
| Volumes/KD are estimates | Re-check top targets in Semrush and the live SERP before building; track real Search Console data |

---

## 10. Sources

**Google policy & structured data**

- Google Search Central — *Simplifying the search results page* (June 2025): https://developers.google.com/search/blog/2025/06/simplifying-search-results
- Google Search Central — *Update on our efforts to simplify the search results page* (Nov 2025): https://developers.google.com/search/blog/2025/11/update-on-our-efforts
- Google Search Central — Documentation changelog (practice-problem docs removed): https://developers.google.com/search/updates
- Search Engine Land — Google removing practice problems and other features: https://searchengineland.com/google-to-remove-more-search-features-including-practice-problems-nutrition-facts-nearby-offers-and-more-464255
- PPC Land — FAQ rich results removed (May 2026 report): https://ppc.land/google-kills-faq-rich-results-what-seos-saw-coming-since-2019/
- Hirebalzac — rich results still supported in 2026 (Education Q&A): https://hirebalzac.ai/google-rich-results-structured-data/
- TechCrunch — Google's March 2024 spam policies (scaled content abuse): https://techcrunch.com/2024/03/05/google-takes-aim-at-seo-optimized-junk-pages-and-spam-with-new-search-update
- Digital Applied — auditing programmatic pages under the scaled-content policy: https://www.digitalapplied.com/blog/programmatic-pages-audit-scaled-content-policy

**AI Overviews & clicks**

- Seer Interactive — AIO impact on Google CTR, 2026 update: https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update
- Kallos Labs — AI Overviews click-through rate, 2026 data compared (summarises Ahrefs and Pew): https://kalloslabs.com/blog/ai-overviews-click-through-rates-2026
- arXiv — Click behaviour on SERPs with AI Overviews: https://arxiv.org/pdf/2608.04831

**Exam calendars (reported; verify on ssc.gov.in / jpsc.gov.in)**

- Testbook — SSC new calendar 2026–27: https://testbook.com/news/ssc-new-exam-calendar-2026-27-out/
- Xylem Learning — SSC exam calendar 2026–27: https://xylemlearning.com/ssc-exam-calendar-2026-27/
- CCS UPSC — JPSC exam calendar 2026 / 14th JPSC: https://ccsupsc.com/jpsc-releases-exam-calendar-2026-civil-services-prelims-scheduled-for-8-march-2026/
- Adda247 — JPSC Civil Services 2026 dates: https://www.adda247.com/exams/jharkhand/jpsc-civil-services-2026/
- Examatlas — SSC CGL 2026 sectional timing: https://examatlas.com/blogs/ssc-cgl-2026-new-changes

**Competitor and tool examples**

- Testbook — SSC CGL typing test: https://www.testbook.com/ssc-cgl-exam/typing-test
- Testbook — SSC GD rank predictor: https://testbook.com/ssc-gd-constable/rank-predictor
- PW — SSC CGL typing test: https://www.pw.live/ssc/exams/ssc-cgl-typing-test
- Adda247 — SSC CGL syllabus and exam pattern: https://www.adda247.com/jobs/ssc-cgl-syllabus-and-exam-pattern-2026/
- Adda247 — SSC CGL mock test: https://www.adda247.com/ssc-cgl/mock-test
- onlineresult.in — exam photo resizer (SSC preset): https://www.onlineresult.in/tools/exam-photo-resizer?preset=ssc
- docset.in — SSC CGL photo/signature resize: https://docset.in/resize/ssc-cgl
- sscphotoresize.vercel.app — SSC photo & signature resizer: https://sscphotoresize.vercel.app/
- AdityaTyping — SSC CGL DEST simulator: https://aditya-typing-cloud.pages.dev/tests/ssc-cgl-typing-test/about
- AglaSem News — RankIQ SSC GD normalised marks: https://news.aglasem.com/rankiq-ssc-gd-shows-normalised-marks-with-answer-key/

**Our own data**

- Semrush keyword exports: `Docs/Keyword-research/all Exported keywords/` (snapshot 7 Nov 2026, India database)
- Filtered results and page plans: `Docs/Keyword-research/filtered-keywords/`
- Question bank stats: `data-src/BUILD_REPORT.md`, `public/data/hierarchy.json`, `public/data/questions/*.json`

---

## Appendix A — Build order for Antigravity (short checklist)

**Phase 0**
- [ ] Brand + domain decided; update `astro.config.mjs` `site`, header/footer/PWA/OG names
- [ ] Move app screens to `/app/*`; add 301s in `public/_redirects`; `robots.txt` → `Disallow: /app/` only
- [ ] Exam config schema `data-src/exams/<slug>.json` (pattern, eligibility, posts/salary, cut-offs, dates, tool presets); reuse `paperConfig.ts`
- [ ] Zone-1 page templates (hub, info, mock landing, sectional, PYQ, practice-subject, quiz, tool) with breadcrumbs + JSON-LD
- [ ] Server-render `/exams` and all lists; sitemap includes every Zone-1 page; noindex rules from §4.6

**Phase 1**
- [ ] `/ssc-cgl/*` and `/jpsc/*` page sets (EN; JPSC syllabus also `/hi/`)
- [ ] `/tools/typing-test/` (+ `ssc-cgl`, `ssc-chsl` presets) and `/tools/photo-signature-resizer/` (+ `ssc`, `jpsc`)
- [ ] `/<exam>/daily-quiz/` + daily rebuild hook
- [ ] `/mock-test/cbt-exam-demo/`, `/mock-test/<subject>/`
- [ ] PDF/print view for sets, mocks and syllabus

**Phase 2**
- [ ] `/questions/<topic>/` bank (≥ 30 questions per indexed topic); fill empty topics
- [ ] `/jharkhand-gk/`; re-tag Jharkhand GK into JPSC Paper 2 topics
- [ ] SSC Hindi translation + `/hi/` mirrors with hreflang
- [ ] Calculators, calendar pages, share cards

Detailed keyword → page mapping for each item: `filtered-keywords/SSC/SSC_PAGE_PLAN.md`, `filtered-keywords/JPSC/JPSC_PAGE_PLAN.md`, `filtered-keywords/COMMON/COMMON_PAGE_PLAN.md`.
