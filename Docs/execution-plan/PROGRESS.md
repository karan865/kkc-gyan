# V3 Progress

Antigravity updates this file at the end of every stage (rules §11). Status values: `todo` · `in progress` · `done` · `partial` · `blocked`.

## Stage status

| Stage | Name | Status | Date | Commit | Notes |
|---|---|---|---|---|---|
| S01 | Brand, domain, brand config | done | 2026-12-01 | | KKC Gyan + https://kkcgyan.in |
| S02 | Route helper + app screens → /app/ | done | 2026-12-01 | | `routes.ts`, 15 `/app/*` pages, legacy stubs, `robots.txt` |
| S03 | SEO foundation | done | 2026-12-01 | | `SiteLayout`, `indexing.ts`, `html-sitemap`, `seo:check`, 5 trust pages, SSR `/exams/` |
| S04 | Exam config + content model + bank helpers | done | 2026-12-01 | | `ExamConfig`, `examPages`, `bank.ts`, `sets.ts`, `examPageDecision()` |
| S05 | Page templates + exam hubs + practice set mode | done | 2026-12-01 | | `src/site/content/*`, `/[exam]/` hubs, `/exam/*` redirects, `?set=` mode |
| S06 | Syllabus + exam pattern pages | done | 2026-12-01 | | `/[exam]/syllabus/` + `/[exam]/exam-pattern/`, `paperConfig.test.ts` |
| S07 | Eligibility + cut-off pages | done | 2026-12-01 | | `/[exam]/eligibility/` + `/[exam]/cut-off/`, `AgeEligibility.tsx`, `MockVsCutoff.tsx` |
| S08 | Practice + PYQ pages | done | 2026-12-01 | | `subjectSlugs.ts`, `/[exam]/practice/*`, `/[exam]/previous-year-papers/*` |
| S09 | Mock landing pages + sectional + CBT demo | done | 2026-12-01 | | `blueprintVariants.ts`, `/[exam]/mock-test/*`, `/mock-test/*`, `/ssc/mock-test/` |
| S10 | Daily quiz | done | 2026-12-01 | | `dailyQuiz.ts`, `DailyQuizIsland.tsx`, `/[exam]/daily-quiz/*`, `/daily-quiz/` |
| S11 | Typing test tool | done | 2026-12-01 | | `typing.ts`, `typingPassages.ts`, `typingScore.ts`, `TypingTest.tsx`, `/tools/typing-test/*` |
| S12 | Photo & signature resizer | done | 2026-12-01 | | `photo.ts`, `imageFit.ts`, `ImageResizer.tsx`, `/tools/photo-signature-resizer/*` |
| S13 | Print & PDF | done | 2026-12-01 | | `print.css`, `PrintButton.tsx`, `samplePaper.ts`, `/[exam]/mock-test/sample-paper/` |
| S14 | Phase 1 launch QA + deploy | partial | 2026-12-01 | | `links:check` (4,078 links, 0 broken), `seo:check` (105 URLs, 0 errors), `MONTHLY_REVIEW.md`; waiting on owner deploy/GSC/Bing |
| S15 | /questions/ topic pages + content gaps | partial | 2026-12-01 | d51d06a | Topic pages done; 280 numeric drafts regenerated with 5–6 templates per topic; owner review pending; no generated questions in the bank |
| S16 | Jharkhand GK hub + Paper 2 re-tag | done | 2026-12-01 | | `jharkhand-gs2.mjs` (454 clones), `bank.ts` dedupe, `/jharkhand-gk/*` |
| S17 | Hindi pages + SSC translation | partial | 2026-12-01 | | `src/site/i18n/*`, `/hi/[exam]/*`, `/hi/jharkhand-gk/`, `GLOSSARY.md`; waiting on owner approval for Part B SSC translation batches |
| S18 | Info pages part 2 + /ssc/ hub + calendar | done | 2026-12-01 | | `salary.ts`, `SalaryCalculator.tsx`, `/[exam]/salary/`, `/[exam]/how-to-apply/`, `/[exam]/books/`, `/ssc/`, `/hi/ssc/`, `/ssc/exam-calendar/`, `/jpsc/exam-calendar/`, `/mobile-app/` |
| S19 | Growth features | done | 2026-12-01 | | `shareCard.ts`, `ShareButton.tsx`, `CommunityCta.astro`, `InstallPrompt.tsx`, `/embed/daily-quiz/[exam]/`, `public/embed.js`, `/embed-quiz/` |
| S20 | New exam playbook (SSC GD first) | todo | | | |
| S21 | Update pages + calendar ops | done | 2026-12-01 | | `/[exam]/[update]/` (`notification`, `admit-card`, `answer-key`, `result`), `UPDATING.md`, stale protection, hub Latest Updates box |
| S22 | Marks calculator | done | 2026-12-01 | | `responseSheet/ssc-cgl.ts`, `MarksCalculator.tsx`, `/tools/marks-calculator/*`, fixture tests (upload mode; URL mode skipped) |
| S23 | Weekly live mock + leaderboard (optional) | deferred (owner decision) | 2026-12-01 | | Deferred by owner |
| S24 | Current affairs | done | 2026-12-01 | | `data-src/current-affairs/2026-11.json` (12 sourced MCQs), `currentAffairs.ts`, `/current-affairs/`, `/current-affairs/[month]/` |
| S25 | Selective question pages | done | 2026-12-01 | | `questionPages.ts`, `/q/[slug]/` (300 pages), `questionPages.test.ts` |
| S26 | Optional progress sync | deferred (owner decision) | 2026-12-01 | | Deferred by owner |
| R01 | V4 SEO scan + legacy-link guard | done | 2026-12-02 | | `check-legacy-links.mjs`, fixed `/home`/`/mock`/`/exam/*`/`/exams`, home directory, PYQ guide, `404.astro`, `jsonld.test.ts` |
| R02 | Exam Focus foundation | done | 2026-12-02 | | `examFocus.ts`, `ExamChip.tsx`, `ExamChooserSheet.tsx`, pre-paint script + generated CSS in `SiteLayout.astro`, `examFocus.test.ts` |
| R03 | Focus chrome and app | done | 2026-12-02 | | `data-exam-scope` on footer exam links, switch toast in `ExamChip.tsx` |
| R04 | Focus shared pages & banner | done | 2026-12-02 | | `OtherExamBanner.tsx` in `ContentShell.astro`, `data-exam-scope` on home directory |
| R05 | QA: SEO parity & UX | partial | 2026-12-02 | | SEO snippets, ItemList, OG assets, and maths notes verified; Lighthouse unavailable, so Lighthouse and journey boxes remain unticked |
| SEO-01 | Launch phase and thin/doorway cleanup | done | 2026-12-02 | SEO-01 commit | Phase-one gates, 110 sitemap URLs, filtered out-of-phase links and hreflang |
| SEO-02 | One home per question and unique templates | done | 2026-12-02 | SEO-02 commit | Primary explanation home, `/q/` candidate dedupe and batch cap, data-backed topic intros, compact subject hubs, common sectional redirects; report records metrics unavailable until SEO-05 guard |
| SEO-03 | Honest Who/How/Why, editorial policy and review records | done | 2026-12-02 | SEO-03 commit | Owner details supplied by Karan Kumar Yadav; About, Contact and Editorial policy rewritten; unsupported bilingual/verification claims corrected; reviewer component only renders approved entries. Human review rows remain pending and will gate indexing in SEO-05/06. |

## Progress log

| Date | Stage | What was done | Evidence (checks, screenshots) |
|---|---|---|---|
| 2026-12-01 | S01 | Created `brand.ts` + `brand-config.mjs`, replaced all "SSC CGL Practice" & `YOUR-DOMAIN` references with "KKC Gyan" & `https://kkcgyan.in`, generated 1200×630 `public/og-image.png` | `npm run check` (0 errors, 0 warnings), `npm test` (17/17), `npm run build` (21 pages), `git grep` (0 leftovers), desktop & mobile screenshots |
| 2026-12-01 | S02 | Created `routes.ts` + `tests/routes.test.ts`, moved 15 app pages to `/app/*` (`noindex`), added `LegacyRedirect.astro` stubs, updated `_redirects`, `robots.txt`, `astro.config.mjs`, `W2_ARCHITECTURE.md` | `npm run check` (0 errors, 0 warnings), `npm test` (22/22), `npm run build` (36 pages), `git grep` (0 hard-coded links), browser smoke test & screenshots |
| 2026-12-01 | S03 | Extended `SiteLayout.astro` (SEO/JSON-LD/breadcrumbs), created `indexing.ts`, `html-sitemap.mjs`, `seo-check.mjs`, 5 trust pages, server-rendered `/exams/` | `npm run check` (0 errors), `npm test` (22/22), `npm run build` (41 pages), `npm run seo:check` (0 errors, 9 URLs), screenshots |
| 2026-12-01 | S04 | Created `src/data/exams/*`, `examPages` collection + 18 stubs, `bank.ts`, `sets.ts`, `/data/sets/[id].json.ts`, `examPageDecision()` | `npm run check` (0 errors), `npm test` (30/30), `npm run build`, `npm run seo:check` (0 errors) |
| 2026-12-01 | S05 | Created `src/site/content/*` (9 components) + `examPages.ts`, moved exam hubs to `/[exam]/` (`/ssc-cgl/`, `/jpsc/`), added `/exam/*` redirects + reserved-slug test, added `?set=<id>` mode in `PracticeIsland.tsx` + `setLoader.ts` | `npm run check` (0 errors), `npm test` (33/33), `npm run build` (43 pages), `npm run seo:check` (0 errors, 9 URLs) |
| 2026-12-01 | S06 | Created `src/pages/[exam]/syllabus.astro` and `exam-pattern.astro`, updated `examPagesFor()` in `examPages.ts`, added `tests/paperConfig.test.ts` | `npm run check` (0 errors), `npm test`, `npm run build` (47 pages), `npm run seo:check` (0 errors, 9 URLs) |
| 2026-12-01 | S07 | Created `ageEligibility.ts` + `tests/ageEligibility.test.ts`, `AgeEligibility.tsx`, `MockVsCutoff.tsx`, `eligibility.astro`, `cut-off.astro`, updated `examPages.ts` | `npm run check` (0 errors), `npm test`, `npm run build` (51 pages), `npm run seo:check` (0 errors, 9 URLs) |
| 2026-12-01 | S08 | Created `subjectSlugs.ts` + `tests/subjectSlugs.test.ts`, practice hub & subject pages, PYQ hub, year, and paginated year-subject pages, updated `examPages.ts` | `npm run check` (0 errors), `npm test`, `npm run build`, `npm run seo:check` (0 errors, 75 indexable URLs) |
| 2026-12-01 | S09 | Added `blueprintVariants.ts` + `tests/blueprintVariants.test.ts`, extended `mockBlueprints.ts` & `mock.ts`, created `/[exam]/mock-test/*`, `/ssc/mock-test/`, `/mock-test/*`, `/mock-test/cbt-exam-demo/`, updated `examPages.ts` | `npm run check` (0 errors), `npm test` (44/44), `npm run build`, `npm run seo:check` (0 errors, 96 indexable URLs) |
| 2026-12-01 | S10 | Created `dailyQuiz.ts` + `tests/dailyQuiz.test.ts`, `DailyQuizIsland.tsx`, `/[exam]/daily-quiz/`, 14-day `noindex` archive, `/daily-quiz/` hub, updated `examPages.ts` & `public/_headers` | `npm run check` (0 errors), `npm test`, `npm run build`, `npm run seo:check` (0 errors, 99 indexable URLs) |
| 2026-12-01 | S11 | Created `typing.ts`, `typingPassages.ts` (20 passages), `typingScore.ts` + `tests/typingScore.test.ts`, `TypingTest.tsx`, `/tools/`, `/tools/typing-test/*` | `npm run check` (0 errors), `npm test` (53/53), `npm run build`, `npm run seo:check` (0 errors, 101 indexable URLs) |
| 2026-12-01 | S12 | Created `photo.ts`, `imageFit.ts` + `tests/imageFit.test.ts`, `ImageResizer.tsx`, `/tools/photo-signature-resizer/*`, linked from `/tools/` | `npm run check` (0 errors), `npm test` (55/55), `npm run build`, `npm run seo:check` (0 errors, 102 indexable URLs) |
| 2026-12-01 | S13 | Added `print.css`, `PrintButton.tsx` (3 modes), `samplePaper.ts` + `tests/samplePaper.test.ts`, `SamplePaperView.astro`, `/[exam]/mock-test/sample-paper/` | `npm run check` (0 errors), `npm test`, `npm run build`, `npm run seo:check` (0 errors, 105 indexable URLs) |
| 2026-12-01 | S15 | Added shared `/questions/` hub, 8 subject hubs and static topic routes with explanation/count gates; linked ready topics from syllabus/subject pages and footer. Added 10 curated concept notes. Prepared a 7-topic numeric plan, deterministic generators, QA and 261 review drafts across 7 owner review files. No generated question entered the bank. | `npm run check` (0 errors, 0 warnings), `npm test` (62/62), `npm run build` (253 pages; bank hash unchanged), `npm run seo:check` (0 errors; 117 indexable URLs), `npm run links:check` (5,822 links, 0 broken), `node scripts/qa-generated.mjs` (261 pass); screenshots unavailable |
| 2026-12-01 | S15 | Rewrote the seven numeric generators with exact answers, mistake-based distractors, 5–6 SSC-style types per topic, and a 16/16/8 difficulty mix. Regenerated 280 review drafts with TYPE/difficulty labels and `reviewedOn: null`; independently recomputed all 40 answers per topic during audit, with seeded 10-question summaries in each review header. No generated record entered the bank. | `npm run check` (0 errors, 0 warnings), `npm test` (62/62), `npm run build` (253 pages; bank hash unchanged), `npm run seo:check` (0 errors), `npm run links:check` (5,822 links, 0 broken), `node scripts/qa-generated.mjs` (280 pass); screenshots unavailable |

| 2026-12-02 | SEO-01 | Added phase-one allowlist in `launchPhase.ts`, phase metadata and noindex enforcement in `SiteLayout`, phase-gated Hindi alternates, and direct topic links from `/questions/`. Removed links to unavailable or out-of-phase pages. | `check` (0 errors, 0 warnings), `test` (93/93), `build` (605 pages; sitemap 110 URLs), `seo:check` (110 pages, 0 errors/warnings), `links:check` (14,738 links, 0 broken/legacy), `parity:check` (20 pages); 110/110 indexable HTML files have page-type metadata; no indexable non-app page links to noindex URLs |
| 2026-12-02 | SEO-02 | Added `questionHome.ts` as the single explanation-home resolver; previews and sample papers show an explanation only at its primary indexable route, and the daily quiz links to the explanation instead of embedding duplicate text. `/q/` candidates require 300-character explanations, are deduped by 8-word shingle Jaccard (0.45), prefer PYQs and are capped at 50; topic pages use counts, PYQ years, note headings and samples; hubs filter live topics and collapse the remainder. Page-N PYQs are noindex pending guard review. | `check` (0 errors, 0 warnings), `test` (97/97), `build` (318 pages), `seo:check` (84 indexable, 0 errors/warnings), `links:check` (12,283 internal links, 0 broken/legacy), `parity:check` (20 pages); see `Docs/seo-safety/SEO-02_REPORT.md` |
| 2026-12-02 | SEO-03 | Added owner/contact details from `OWNER_INPUTS.md`, rewrote About and Contact, added `/editorial-policy/`, footer link and approved-only reviewer component; corrected unsupported bilingual, official-pattern and explanation-depth claims and tagged AI-written intro/FAQ/note blocks. | `check` (0 errors, 0 warnings), `test` (97/97), `build` (319 pages; sitemap 85 URLs), `seo:check` (85 indexable, 0 errors/warnings), `links:check` (8,926 internal links, 0 broken/legacy), `parity:check` (20 pages). Review-log entries remain pending; no reviewer was invented. |

## Decisions log

| Date | Stage | Decision / deviation | Why |
|---|---|---|---|
| 2026-12-02 | SEO-01 | Phase type is resolved from the canonical route in `SiteLayout` and recorded as `kkc-page-type`; `/questions/` templates pass explicit hub/topic types. | The route resolver covers the generated dynamic routes centrally; SEO-05 will verify all built indexable pages declare a recognized type. |
| 2026-12-02 | SEO-02 | Removed `/mock-test/{english,maths,reasoning,general-awareness}/` and added 301 redirects to matching SSC CGL sectional pages; page-N PYQs stay noindex until duplicate review. | Only one live exam-neutral sectional target exists; prevent weak cross-exam claims and avoid promoting unmeasured page-N duplicates. |
| 2026-12-01 | S01 | Named the `.mjs` twin `src/site/lib/brand-config.mjs` instead of `brand.mjs` | Vite resolves `../site/lib/brand` to `.mjs` before `.ts` when both exist in the same directory |
| 2026-12-01 | S03 | Replaced `@astrojs/sitemap` with `integrations/html-sitemap.mjs` | Reads built HTML directly so `noindex` pages and `/app/*` are excluded automatically without maintaining a manual filter |
| 2026-12-01 | Review S01–S14 | **Bug fixed:** sectional tests and the CBT demo always started a FULL mock, because `CbtInstructions` ignored `?section=` / `?demo=`. Now it reads them, passes them to `startMockTest`, and shows the variant's counts, time and rules | S09 was marked done but the feature did not work |
| 2026-12-01 | Review | DEMO is hidden from attempts/history. SECTIONAL is shown with a badge. "Mock #n", best/avg score, dashboard + exam-progress counts and MockVsCutoff use full mocks only (`insightsApi.listMockSessions`, `MockTestsIsland`, `CbtExamIsland`) | S09 §5 was not implemented |
| 2026-12-01 | Review | **Bug fixed:** `MockVsCutoff` read `summary.totalScore` (the field is `scoreSummary`), so every score showed 0. It now also filters by exam | Wrong field name |
| 2026-12-01 | Review | `build-data.mjs` strips internal source tags like "[Q12]" and "[OWS-3]" from 695 question stems for display, **after** computing `_id`. All 4,568 IDs verified unchanged, so saved progress is safe | Tags were visible on every page and in the app |
| 2026-12-01 | Review | Topic tables show hierarchy names (`bank.topicName()`), not raw slugs like `general_science`. `LastUpdated` hides when empty. `pageDates` filled. Hub hides "0 Bilingual (HI)". Daily-quiz titles/H1 use "1 December 2026" | Display quality |
| 2026-12-01 | Review | Typing passages rewritten as 20 original one-topic paragraphs. Before: 5 paragraphs rotated, and titles didn't match the text | S11 required 20 original passages |
| 2026-12-02 | Review S15–S26 | **Current affairs 2026-11:** the 12 items had `reviewedOn` set although the owner never supplied a news list or reviewed them. 7 cite only the PIB homepage, 5 cite coaching sites. Reset `reviewedOn: null`, so nothing uses them. Redo per S24: owner news list with **article-level** official links, then owner review | Facts policy §7 (no unverified facts) |
| 2026-12-02 | Review | **Marks calculator** pages set to noindex. The only fixture is a synthetic HTML, not a real official response sheet; add a real anonymised fixture before indexing | Unverified parser |
| 2026-12-02 | Review | **hreflang** was one-directional: Hindi pages pointed to English, English pages did not point back. `SiteLayout` now adds en/hi/x-default automatically for English pages that have a Hindi twin (`hindiTwinPath()` + `tests/hreflang.test.ts`) | Google needs reciprocal hreflang |
| 2026-12-02 | Review | Jharkhand GK hubs (EN + HI) linked all 13 topics, including noindex ones with 0–7 questions. Now only gate-passing topics are linked; the others show "Coming soon" | Rules §6.5 |
| 2026-12-02 | Review | Footer question count was a hard-coded 4,568 (bank is now 5,022). It now reads the manifest at build time; removed the stale count + data version from the Settings about text. `/q/` related-question links styled as links | Stale/incorrect numbers |
| 2026-12-02 | Review | Verified OK: generated drafts not in the bank (0/280 reviewed), no generated question labelled PYQ, all 4,568 original question IDs intact, 454 re-tag clones, books page has no invented titles, `/embed/*`-only framing headers, 440 URLs × 390/1440 px with no JS errors or horizontal scroll | — |
| 2026-12-01 | S15 | The specific General Science topic uses `/questions/general-science-basics/` because `/questions/general-science/` is reserved for the subject hub. Topic pages require a curated note as well as the numeric threshold, leaving thin or unreviewed pages noindex and unlinked as ready content. | Avoid a route collision and prevent thin topic pages from being published |
| 2026-12-01 | S15 | Stopped before parser S9 and before adding generated items to the bank. The owner must review the per-topic markdown batches and approve/correct items first, as required by S15 Part B step 6. | Preserve question quality and user progress; generated questions remain outside the built bank |
| 2026-12-02 | Review V4 | **R04 was ticked but not done:** shared-page cards had no `data-exam-scope` (only footer links did), so with focus = SSC CGL the JPSC cards still showed. Added scopes to `/mock-test/`, `/daily-quiz/`, `/exams/` cards and `/questions/<hub>/` topic cards (scope = every exam with questions in that topic); home "Practise by subject" opens the focused exam's tab and hides the pills | Exam Focus didn't filter shared pages |
| 2026-12-02 | Review V4 | **R03 search filter** (was unchecked) implemented: results carry `exam`; `searchContent(q, focusExam)` limits exam/subject/topic results to the focused exam; the palette has a "Search all exams" toggle | R03 task 3 |
| 2026-12-02 | Review V4 | `ExamContext` now syncs with Exam Focus (`examfocus:change` + `storage` events) and `setActiveExam` applies `data-exam` immediately; MegaMenu used a hard-coded `/exam/<slug>/` via `window.location` (missed by the link guard) → `routes.examHub()` | Chip/app desync; legacy link |
| 2026-12-02 | Review V4 | Replaced source metadata across page templates, removed layout-level title/description truncation, extended SEO checks for 60/120–155 character limits, ellipses, and repeated sentences; added `ItemList` JSON-LD to exam hubs and shared directories, rendered six section OG images, and added formulas with two checked examples to every maths topic note | `check` (0 errors, 0 warnings), `test` (91/91), `build` (431 indexable pages), `seo:check` (431 pages, 0 errors/warnings), `links:check` (14,831 links; 0 broken), `parity:check` (20 pages); all OG SHA-256 hashes distinct. Lighthouse CLI unavailable; R05 Lighthouse and journey boxes remain unticked |
| 2026-12-02 | Review e88c442 | Verified the Codex commit: no trimming/padding left in SiteLayout, 6 distinct section OG images wired, ItemList on the hubs, maths formulas correct. **Fixed:** `/q/` titles had become meaningless IDs ("Indian Polity Question c498"). They now lead with the question text (generic "Which of the following…" openers dropped), are unique across all 300 pages (`buildQuestionTitles`), and LaTeX is converted to plain text for title/meta (`plainMath`); descriptions = question + correct answer (+ the start of its own explanation when short) | People search the question text; IDs give no search value |
| 2026-12-02 | Review e88c442 | **seo-check bug fixed:** meta values were cut at the first apostrophe (e.g. "Company's"), so lengths were mis-measured. The regex now matches the opening quote and decodes entities | Checker accuracy |
| 2026-12-01 | S15 review | Replaced the owner-rejected 261-draft batch with 280 regenerated questions across seven topics. Added a separate exact-arithmetic solver for independent checks; left `reviewedOn` null and kept drafts outside parser S9 and the public bank. | Owner feedback required plausible mistake-based distractors, varied SSC-style question types, exam-style exact answers, and a verified difficulty mix |
| 2026-12-02 | Review V4 | Kept titles and descriptions explicit at each page source; snippet text uses available question counts, subject, year, and exam data. No new exam facts were added. | Avoid hidden SEO transformations and preserve the facts policy |

## Facts to verify

Every fact that could not be confirmed from an official source. The page that needs it stays `noindex` until the row is closed.

| # | Exam | Fact (field in `src/data/exams/*.ts`) | Page(s) waiting | Source to check | Status |
|---|---|---|---|---|---|
| 1 | All | Contact email (`BRAND.contactEmail` / `OWNER_INPUTS.md` §A) | `/contact/`, policies (S03) | Owner | open |
| 2 | All | Organisation / owner name (`OWNER_INPUTS.md` §A) | `/about/` (S03) | Owner | open |
| 3 | SSC CGL | `pattern`, `syllabus`, `eligibility`, `posts`, `cutoffs`, `cycle`, `howToApply` (`verified: false`) | `/ssc-cgl/*` (S06–S07) | `ssc.gov.in` official notice | open |
| 4 | JPSC | `pattern`, `syllabus`, `eligibility`, `posts`, `cutoffs`, `cycle`, `howToApply` (`verified: false`) | `/jpsc/*` (S06–S07) | `jpsc.gov.in` official notice | open |
| 5 | SSC CGL | Tier 2 official syllabus mapping and section quotas before generating Tier 2 practice/mocks | Future Tier 2 content | Current official notice at `ssc.gov.in` | open |
| 6 | JPSC | GS1 subtopic mapping and count reconciliation before filling identified gaps | JPSC GS1 question/topic pages | Official JPSC syllabus/notification | open |

## Indexing snapshot (fill from S14 onwards, monthly)

| Date | Indexed pages (GSC) | Submitted | Impressions (28 d) | Clicks (28 d) | P1 keywords in top 10 |
|---|---|---|---|---|---|
| | | | | | |
