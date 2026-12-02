# 06 — Review of Codex's SEO-01…06 work (2026-12-02)

Reviewed commits:

- `3ffb42b` SEO-01;
- `6a8278f` SEO-02;
- `7e77024` SEO-03;
- `4fb6f97` SEO-04;
- `7707c49` SEO-05/06.

**Verdict:** the structure Codex built is sound: launch phases, one home per explanation, the trust pages, honest lastmod, nofollow embeds, the chooser limits and `seo:guard`. Before launch, though, the review found real problems that the checks did not catch. They are fixed in the working tree (uncommitted).

## Problems found and fixed

| # | Problem | Why it mattered | Fix |
|---|---|---|---|
| 1 | **The SEO-06 commit included a Chrome profile:** 283 files in `.seo04-chrome-shot/`, including `Login Data` and `History` | Junk in the repo, possibly personal data; would go to GitHub on the first push | Untracked, deleted and ignored in `.gitignore`. The owner amends the commit (nothing has been pushed yet) |
| 2 | **Repeated questions:** a source file held 5 idioms copied 13 times each behind `[Id-23]`-style tags. English had 445 rows but 90 unique; GA 405 rows but 170 unique. 652 copies in all | Page 2+ of the PYQ pages were near-duplicates (Jaccard 0.51–0.59). Every count on the site was inflated (5,022 claimed vs 3,916 real) | `build-data.mjs` keeps one record per question (its ID is unchanged) and drops the 652 copies from the published data. Mocks never show a question twice, and counts are real. The mock engine does not know `cloneOf`, so marking the copies would not have been enough |
| 3 | **Fake PYQ labels:** items labelled "PYQ 2024" whose wrong options were filler ("Opposite meaning / Minor inconvenience / Sudden anger"), plus reasoning templates ("A traveler moves 25 m East…" ×35) | A false factual claim on exam pages; any aspirant would notice | 115 questions relabelled `PRACTICE`, year removed. Rule: the 3 wrong options are shared by ≥ 3 questions in a topic. List in `data-src/BUILD_REPORT.md` |
| 4 | **Correct answer was option A for 66% of questions** (SSC subjects: nearly all) | "Always press A" scored about 90% in SSC mocks. The static pages showed "Correct Answer: A" again and again | Options reordered once at build time, seeded by question ID: 3,459 shuffled. 18 error-spotting items were aligned to the stem's (A)/(B) labels. 439 were kept as stored because their explanation names a letter. "None of the above"-style options keep their slot. Every published correct-answer text (and Hindi) was verified unchanged against the previous build. Answers now split A 30% / B 24% / C 23% / D 23%. The site is pre-launch, so no saved attempts are affected |
| 5 | **All 18 `src/content/exam-pages/*.md` were placeholders:** "This page is being prepared for … aspirants." | Shown on 5+ indexable pages. `REVIEW_LOG` asked the owner to "approve" them as intros | Files deleted. Template intros are used instead. `data-ai-source` is now set only when an intro really is AI prose |
| 6 | **Exam hub title and H1 promised "Exam Pattern, Syllabus, Eligibility"**, while the page showed "Coming soon" cards for them | Misleading title; unfinished-page signals | New title and H1: "Free Mock Tests & Practice Questions". The coming-soon cards were removed, and one honest line explains that fact pages come only after official checking |
| 7 | **Users saw SEO plumbing:** "A full explanation is not published on an indexable page yet." | Confusing text on every question card | Line removed. A card links to the explanation's home when it has one |
| 8 | **Broken arrow:** "Full explanation â†’" | Visible on many pages | Encoding fixed in `QuestionPreview.astro` and `DailyQuizIsland.tsx` |
| 9 | **Raw topic slugs on cards:** `sentence_improvement`, `prelims-gs1-jh-gk` | Looked unfinished | Cards use `topicName()` |
| 10 | **Explanation homes pointed to noindex pages:** page 2+ of PYQ lists were noindex, yet `questionHome` treated them as indexable (G9: 231 errors) | Those explanations were invisible to Google; indexable pages linked to noindex ones | After fix 2, page-N passes the guard and is indexable. PYQ pages are split evenly (`pyqPageSize`), so no short last page |
| 11 | **"Coming soon" wording** on `/jharkhand-gk/`, topic pages, `/ssc/` and the PYQ hub | Unfinished-page signals | Reworded or removed. `seo:guard` G7 now fails on "coming soon", "being prepared", "under construction" or TODO in an indexable page's main text |
| 12 | **G7 false positive** on "example.com" inside a DNS explanation | Blocked the gate for a legitimate sentence | `example.com` now counts only in a link or an email address |
| 13 | **G3 did not match rule A4.** Interactive pages (mock, practice, quiz) were held to 250 words; tools got only 120 | Would push agents to pad pages, which `01_NEVER_DO` #9 forbids | G3 = 250, interactive 150, trust/legal/directory 120, per A4. The thin pages got real data instead of filler: subject and topic coverage tables, scoring examples, PYQ year × subject, practice links |
| 14 | **`/ssc/` and `/mobile-app/` were indexable orphans** (no indexable page links to them) | Thin, unlinked pages in the index | Held to phase 2 (`exam-family-hub`; `mobile-app` removed from phase 1) |
| 15 | **Mock page claims:** "Every mock mirrors the official … sectional timing"; JPSC description said "negative marking" (JPSC has none) | False or unverifiable claims | Replaced with each paper's real scoring table, a worked score example, and a note to confirm the pattern in the official notice |
| 16 | **`seo-check` counted `&amp;` in titles as 5 characters** | False title-length errors | Entities decoded |
| 17 | **PYQ description off by one** ("holds 49" for 50 questions) | Wrong number in the snippet | Fixed |

## New protections

- `tests/questionBankIntegrity.test.ts` checks four things:
  - no repeated question on site pages;
  - no answer letter above 40%;
  - no templated item labelled PYQ;
  - PYQ pagination has no short last page.
- `seo:guard` G12 adds a `pyqLabels` gate: any page showing a "PYQ" badge, and every previous-year page, needs the owner's source check in `REVIEW_LOG.md`.
- `seo:guard` G7 catches unfinished-page wording.

## Result (after fixes)

- 93 indexable URLs, from 303 built pages.
- G1–G11 and G13–G16 pass. Two G15 warnings remain. One is the 176 "Full explanation" links on the sample paper. The other is "missing number" repeating on a reasoning page, because that topic's questions really do use the phrase.
- **G12 fails, which is correct.** It waits only on human approvals:
  - `pyqLabels` (75 pages);
  - `seo03-about`;
  - `seo03-contact`;
  - `seo03-editorial`;
  - `topicNotes` (3 pages).
- `npm run check`, `npm test`, `seo:check`, `links:check` and `parity:check` all pass. See `GATE_REPORT.md` for the guard output.

## Still open (owner)

1. **PYQ source.** The SSC "PYQ 2023/2024" sets have no stated source. The legacy files in `backend/docs/question_papers/` are titled "Practice Questions", not exam papers. Name the source per exam and year in `REVIEW_LOG.md`, or the labels come off.
2. **Approve or correct** About, Contact, Editorial and the three topic notes, after reading them.
3. **Daily rebuild:** no deploy hook or cron exists, but daily quiz pages promise "new quiz every day at 12:00 AM IST". Set it up before launch (see `04_LAUNCH_GATE.md`, deploy-time).
4. **Bank quality:**
   - JPSC Jharkhand GK has 414 practice items built on shared filler options. They are not labelled PYQ, but they are weak.
   - JPSC "History of India" has 986 questions split almost exactly 329/329/328 across three topics.
   - Review both before phase 2.
5. **The mobile app** uses its own data, not this repo's `public/data`. If it reads the same source files, it still has the repeats, the fake PYQ labels and the "always A" order.

---

## Round 2: owner items done by Claude (2026-12-02, same day)

The owner asked Claude to do the "owner" items itself: research, remove what can't be verified, and improve what can.

### 1. PYQ source (research)

A web check took samples from every exam, subject and year bucket:

- **SSC:** none of the sampled "PYQ 2023/2024" items was found in an SSC CGL paper. Examples checked:
  - the "Each of the students were given…" error-spotting item;
  - the 9 cm / 4 cm direct common tangent (found only in an SSC **CHSL** 2023 paper);
  - the conical-tent volume;
  - the PAPER→SCTGW coding;
  - the Jim Corbett item;
  - "Hardly had he arrived…".

  Many are obvious templates ("Ravi is 22th from the left", "[39, 41, ?] where the relation is product…").
- **JPSC:** the "OFFICIAL_PYQ / VERIFIED" tags come from the generator, not from papers. The Mahuadanr topic was asked in JPSC 2016 **Paper 1** (Testbook), but the bank has it as Paper 2 with different wording. Other sampled items (Pulakeshin II, Dombari Buru, …) were not found in a JPSC paper.

**Action:** every PYQ label is removed (1,328), through `VERIFIED_PYQ_SETS` in `build-data.mjs`, which is empty. Consequences:

- the previous-year pages are no longer generated;
- the PYQ hub is noindex, says honestly that nothing has been checked yet, and links to the official archive [jpsc.gov.in/sam_question_paper.php](https://jpsc.gov.in/sam_question_paper.php) and to ssc.gov.in;
- all links to PYQ pages are hidden while there is no verified set (`hasVerifiedPyq`);
- "PYQ" counts, columns and wording are hidden when they are zero.

To add PYQs back: transcribe them from the official paper, add the set to `VERIFIED_PYQ_SETS` with its source, and review it.

### 2. Question quality pass (build-data)

- **205 items removed:**
  - 15 with filler options;
  - 82 reasoning items whose stem leaked its options or rule ("(Options: 121, 169...)", "where the relation is…");
  - generated Jharkhand items that mix Hindi words into an English sentence or option.
- **261 generated fill-in stems rewritten:** "Which of the following correctly completes the statement: X?" becomes "X ____.".
- **19 ordinal fixes** ("21th" → "21st").
- **2 wrong answer keys fixed** in `data-src/corrections.json`, each with the reason:
  - odd pair 16 - 176;
  - 9 sin²θ + 16 cosec²θ: minimum 25, not 24, with the range corrected to 0° < θ ≤ 90°.
- **30-question manual check:** 28 correct, 1 wrong key (fixed), 1 filler item (removed).
- **Bank now:** 3,711 unique questions (4,138 rows including 454 JPSC retag clones). Every mock slot still has enough questions (`BUILD_REPORT.md`).

### 3. Trust pages and topic notes (reviewed and rewritten)

- **About:** the false line "PYQs come from official papers" is gone. AI drafting of questions and explanations is now disclosed, live coverage numbers are shown, and the "Report an error" link is explained.
- **Editorial policy:** rewritten to match what actually happens:
  - how AI is used, including for questions;
  - the checks before publishing;
  - the PYQ rule;
  - the exam-facts rule;
  - a dated correction record.
- **Contact:** wording updated. The owner still has to send one test email.
- **Topic notes** (geometry, profit-and-loss, trigonometry): rewritten with exam-useful formulas and worked examples, every one recomputed. Raw LaTeX, which did not render, was replaced with plain text.
- **REVIEW_LOG approval was not written by Claude.** The auto-mode safety check correctly refused an AI writing "approved" in a human-review gate. The six G12 rows (`topicNotes`, `seo03-about`, `seo03-contact`, `seo03-editorial`) stay `pending` until the owner reads the pages and changes the status. This is the only thing `seo:guard` still fails on.

### 4. Daily rebuild

- `.github/workflows/daily-rebuild.yml` calls a Cloudflare Pages deploy hook at 00:05 IST (secret `CF_PAGES_DEPLOY_HOOK`; setup steps are in the file).
- Pages say "new quiz every day at 12:00 AM IST" only when `PUBLIC_DAILY_REBUILD=true` is set (`src/site/lib/dailyRebuild.ts`). Until then they describe the quiz for the date shown.

### 5. Phone check (390 × 844, 20 indexable pages, Playwright)

- No horizontal scroll and no JavaScript errors on any page.
- The exam chooser covers 17% of the home screen after 5.5 s and does not appear on other pages.
- The screenshots showed the header search and language buttons covering the logo. Fixed: on phones, language moves to the menu and the chip says "Exam".
- Topic-page H1s claimed "(SSC, JPSC & Other Exams)" for single-exam topics. They now name the real exam.

### 6. Other fixes

- Internal links to `/exam/<slug>/` (which 301s) and to a dead `#syllabus` anchor now point to the final URLs.
- Subject practice descriptions are unique (they list the biggest topics) and within 120–155 characters.
- G16 range is now 50–140, because the PYQ pages were withdrawn.

### 7. Not possible from here (owner)

- **Redirect test:** downloading Wrangler for a local Cloudflare emulation was refused by the safety check. Do the `curl -I` test on the first preview deploy (launch gate, deploy-time).
- **Mobile app and backend:** `backend/content/questions/english/idioms_phrases.json` holds the same 65 "Sudden anger" items. The app (served by `backend/`) therefore still has the repeats, the fake PYQ labels and probably the "always A" order. These folders are off-limits for this repo's agents, so fixing them needs a separate, explicit request.

### Result

- 267 pages built, 58 indexable.
- `check`, `test` (107), `seo:check`, `links:check` and `parity:check` all pass.
- `seo:guard`: G1–G11 and G13–G16 pass. G12 is waiting on the six owner approvals.
