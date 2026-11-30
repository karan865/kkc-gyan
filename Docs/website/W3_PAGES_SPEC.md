# W3 — Pages Spec (website)

For each page: **prototype**, **sections** (top → bottom), **data**, **states**, **interactions**. Data comes from the existing API modules (`src/mobile/services/api/*`) plus `insightsApi` (W2 §7). "Mobile ref" = the phase-1 RN screen whose logic must be preserved; read it before building.

Rules for every page:
- Shared `SiteHeader` + breadcrumb + `SiteFooter` (W1 §4–5). Content in the 1240 px container.
- Loading: skeletons shaped like the final content (never a blank page). Errors: `ErrorState` card + **Retry**, with the copy "Could not load the question bank. Check your internet connection and retry."
- Refetch user data on `pageshow` and `visibilitychange` → visible (the mobile `useFocusEffect` behaviour).
- Everything is scoped to the active exam (`ExamContext`). On exam switch, clear and reload.
- Question, option and explanation text goes through `RichText`, with the mobile language rules: `showHindi = (isBoth || isHindi) && hasHindi`, `showEnglish = !isHindi || !hasHindi`.
- Confirmations use `confirm()` (AlertDialog). Notices use `toast()`.

---

## 1. Feature parity matrix (must be 100 % before Stage W8)

| # | Mobile feature | Website location | ✓ |
|---|---|---|---|
| P1 | Exam selection, persisted, switch anytime | `/exams`, exam picker dialog, header mega menu, exam page "Make this my exam", Settings | ☐ |
| P2 | First-time flow (splash → onboarding → exam select) | Home (onboarding slides become the Why-us / How-it-works sections) → exam picker → dashboard | ☐ |
| P3 | Language toggle Both/EN/HI, persisted | Header language menu, Settings, `L` key in practice, "View in" in CBT | ☐ |
| P4 | Subjects grouped by stage → paper, stage pills with counts, subject metas, default meta | Exam page "Syllabus & practice" + dashboard syllabus section | ☐ |
| P5 | Topics with question count, target Qs & marks | `/topics` topic table | ☐ |
| P6 | Test size 5/10/25 (default 5) + difficulty Easy/Medium/Hard | Practice setup panel (`/topics`, `/difficulty`) | ☐ |
| P7 | Practice: unseen-first, selection info badge, progress, instant check, colours, EN+HI explanation, bookmark, Next/Finish → Result | `/practice` | ☐ |
| P8 | "Not enough questions" for empty topics | `/practice` error + disabled button in the topic table | ☐ |
| P9 | Result: score, metrics, historical topic performance, revision banner, plan progress + `completeStudyPlanItem`, streak, actions | `/result` | ☐ |
| P10 | Study-plan hero (NOT_STARTED / IN_PROGRESS / COMPLETED, "FIRST DAY COMPLETE", category chips) | Dashboard + home user-hero + exam page rail | ☐ |
| P11 | Daily plan: goal 20/35/50, progress, checklist, item routing (REVISION → Revision with `studyPlanItemId`, MINI_MOCK → Practice `mini-mock/mixed`, others → Practice), start/continue | `/plan` | ☐ |
| P12 | Mock test hero from `activeExam` | Dashboard hero + home "Full-length mock tests" + exam page | ☐ |
| P13 | Mock instructions for 3 papers, negative pill, structure, marking, rules, shortfall notice | `/mock` test rows + `/mock/instructions` | ☐ |
| P14 | Mock test: SSC 4×15 min sequential with locking, JPSC 120 min continuous, palette, mark for review, clear, save & next, previous, submit confirm, auto-submit, resume, back guard | `/mock/test` (W4) | ☐ |
| P15 | Mock result: score hero, summary, section breakdown, Review / Home | `/mock/result` | ☐ |
| P16 | Mock review: section filters (fallback names), status tabs, graded options, marks badge, solution | `/mock/review` | ☐ |
| P17 | Marked questions (practice bookmarks + latest mock marked), solution view, optimistic unmark, empty state | `/bookmarks` + dashboard preview | ☐ |
| P18 | Performance pulse (≥ 5 attempts): accuracy vs 85 %, mastery pill, metric pills, focus areas, recommendation; else onboarding steps | Dashboard | ☐ |
| P19 | Today's revision card | Dashboard + header badge + exam rail | ☐ |
| P20 | Stats ribbon | Dashboard KPI row | ☐ |
| P21 | Performance screen (new-user banner, overall, difficulty, streak, daily summary, revision progress, subject-wise, topic mastery with filters + only-weak, Practice buttons) | `/performance` | ☐ |
| P22 | Revision: summary / empty / session / finished, SRS feedback, B1 fix | `/revision` | ☐ |
| P23 | Streak (current, longest, total, today) | Header badge, dashboard, plan, analytics | ☐ |
| P24 | Pro tip + footer line "📦 N questions • Progress saved on this device" | Dashboard + site footer | ☐ |
| P25 | Backup / restore (phase 1) | Settings + footer link | ☐ |
| P26 | Memory-mode storage warning (phase 1) | Toast + bar under header | ☐ |
| P27 | PWA offline (phase 1) | unchanged + "Install app" CTA band | ☐ |

Website additions: marketing home, exam pages (static, SEO), command palette, mega menu, mock attempt history + trend, resume/discard mock, CBT instructions + declaration, strict answer mode, full-screen exam, practice breakdown, settings page, dark mode.

---

## 2. Home — `/` · `prototype/home.html`
Static HTML (Astro), plus two small islands: the header and `HomeUserHero`.
1. **Hero panel:** H1 "Your complete prep for **SSC CGL & JPSC**", steps line "Practise ▸ Test ▸ Revise ▸ Succeed", 1 paragraph, CTAs **Start preparing for free** (green → exam picker if no exam, else `/home`) and **Try a mock test** (outline → `/mock`), trust row (English + हिन्दी · Works offline · No account needed), original SVG illustration (`HeroIllustration.astro`, copied from the prototype).
   - `HomeUserHero` island: if an exam is saved, replace the paragraph and CTAs with "Welcome back — 14 of 35 questions done today 🔥 12-day streak" + **Continue today's plan** + **My Dashboard**. Render the static version first, then swap without layout shift (reserve the height).
2. **Stats strip** (overlapping): 4,568+ bilingual questions · 3 real-exam mock papers · 59 modules across 2 exams · 100 % free. Numbers come from `manifest.json` / hierarchy **at build time** (`getSiteStats` logic in the Astro frontmatter), so they are static HTML.
3. **Popular exams:** section head, pill tabs (SSC Exams, State PSC Exams; Banking/Railways/Teaching with a "Soon" badge, disabled), 3-column grid of exam cards (SSC CGL, JPSC CCE with real question counts → `/exam/<slug>/`; "coming soon" cards for CHSL/JSSC/BPSC at 60 % opacity, not links), "Explore all exams" → `/exams`. Pills filter the grid client-side (tiny inline script, no React).
4. **Full-length mock tests** (`section-alt`): 3 series cards (SSC Tier-I, JPSC P1, JPSC P2) with FREE tag, "100 Questions · 200 Marks · N Minutes", language and marking badges, 3 bullets (from the `PAPERS` config), "View test" → `/mock?examSlug&paperSlug`.
5. **Practise by subject:** pill toggle SSC CGL / JPSC, 4-column subject cards (meta icon tile, badge, name, Qs and topics) for the subjects with questions → `/topics?…`.
6. **Why prepare with us?** (`section-alt`): left copy + green CTA; right staggered 2×2 pastel feature cards (Topic-wise practice, Real exam experience, Detailed analysis, Smart revision). These carry the content of the 4 mobile onboarding slides.
7. **How it works:** 4 step cards (Choose exam, Follow today's plan, Take mock tests, Revise & improve).
8. **CTA band:** "Install the app — practise even without internet" with an **Install app** button (PWA `beforeinstallprompt`; hide it if unavailable or already installed) and **Open dashboard**.
9. Footer.
SEO: title "SSC CGL & JPSC Practice — Free Mock Tests & Bilingual Questions", meta description, OG image, JSON-LD `WebSite` + `EducationalOrganization` (no fake ratings).

## 3. All exams — `/exams`
Breadcrumb, H1 "All exams", pill tabs as on home, grid of exam cards with stage chips and question counts, a "Choose as my exam" button on each available exam (sets the exam, toast, → `/home`), and coming-soon cards. Same component as the exam picker dialog.

## 4. Exam page — `/exam/<slug>/` · `prototype/exam.html`
Static HTML per exam (generated from `AVAILABLE_EXAMS` + hierarchy at build time), plus islands for user numbers.
- **Exam header band:** breadcrumb (Home › Exams › SSC CGL), 72 px logo tile, H1 (`name` — description), sub-line (stages · question count · mock papers), badges (`tagline` parts, marking, languages, "Your active exam" or a **Make this my exam** button), right CTA column **Start full mock test** (→ `/mock/instructions?examSlug&paperSlug=defaultPaperSlug`) and **Today's study plan**.
- **Anchor tabs** (sticky): Overview · Syllabus & practice · Mock tests · My progress, plus "Switch exam" on the right. Scroll-spy.
- **Overview:** paragraph from `description` + `readinessLabel`; facts table (stages covered, pattern, time, marking, language, questions available per subject); 4 quick-link cards (Syllabus, Mock test, Revision with the due count, Analytics with accuracy; the numbers come from islands).
- **Syllabus & practice:** title from `syllabusTitle/Subtitle`, stage pills (All + `stages` with counts), groups by stage → paper with coloured badges (`PAPER_GROUP_COLORS`) and descriptions, 2-column subject exam-cards (meta icon, name, "N Qs · M topics · X % accuracy" + accuracy bar from the island; "Soon" state for 0-question subjects, still clickable as on mobile) → `/topics?…`.
- **Mock tests:** test rows for this exam's papers (W3 §11 component) with best score → instructions.
- **My progress** (island): 4 stat cards (attempted, accuracy, mocks taken, streak) + "Open full analytics". New users see "Start practising to see your progress".
- **Right rail** (sticky, island): today's plan card (progress + continue), weak topics (top 3 → practice), revision due + Revise button.

## 5. My Dashboard — `/home` · `prototype/dashboard.html`
Mobile ref: `SubjectsScreen` (every section of 01 §4). Same data loads as mobile (subjects, marked, performance + recommendation, revision summary, today's plan, streak) plus `listMockSessions`, `getActivityCalendar(84)`, `getAccuracyTrend(14)` and `getWeeklyDelta`, all in parallel with per-card skeletons.
Breadcrumb Home › Dashboard, then:
1. Greeting row (date eyebrow, "Good morning/afternoon/evening, Aspirant 👋", plan-based sentence, buttons "Browse syllabus" → exam page `#syllabus` and the primary plan CTA).
2. **Hero row:** study-plan hero (3 states exactly as mobile: NOT_STARTED → `startStudyPlan`; IN_PROGRESS → next item; COMPLETED "🎉 Daily goal complete!" / "🎉 First day complete!") and the mock hero from `activeExam` (badge, duration, marking, title, description, 3 spec tiles, "Take 100-question mock", "Last score").
3. KPI row: questions attempted (+ this week), accuracy (+ delta), revision due (+ critical), best mock score (+ mocks completed).
4. Performance pulse (≥ 5 attempts: mastery pill ≥75 Strong / ≥50 Moderate / else Needs drill, accuracy bar with the 85 % marker, correct/wrong/net tiles, focus areas → practice, 14-day accuracy trend) or the onboarding steps card (< 5). Right column: today's revision card and the recommended-for-you card (reason text verbatim).
5. Syllabus section (stage pills, paper groups, 4-column subject cards, coming-soon state).
6. Study activity heat map · recent mock tests · bookmarked preview.
7. Pro tip card. The site footer replaces the mobile connection footer.
Exam switch: reset and reload all cards.

## 6. Subject page — `/topics` · `prototype/subject.html`
Mobile ref: `TopicsScreen` + `DifficultyScreen`. Breadcrumb Home › SSC CGL › Tier 1 › Quantitative Aptitude. Subject banner (meta tile, badges, name, tagline, stats). **Topic table** (filters All / Weak / Not started; #, topic + "Target N Qs · M marks", questions, accuracy bar, status badge, action; the button is disabled for 0 questions). **Practice setup panel** (sticky right): topic summary, test size 5 Quick Sprint / 10 Standard Test / 25 Full Mock (default 5), difficulty radio cards Easy / Medium / Hard (default Medium, Easy for CRITICAL topics) with available counts when known, hint "Unseen questions are served first, then your past mistakes.", CTA "Start N-question practice". `?topicId` preselects a topic. Keyboard ↑/↓ + Enter. `/difficulty` renders the same panel as a full page.

## 7. Practice — `/practice` · `prototype/practice.html`
Mobile ref: `PracticeScreen` (all logic). Session header card (exit with confirm, badges Practice / difficulty / "✨ Fresh questions" or "🔁 Review mix" from `selectionInfo`, topic name, Question i of n, marks, progress). Question card ("Mark for revision" = `markQuestion`, initial state from `getMarkedQuestions`), options (A–D, shortcut hints), after answering correct/wrong/dim states and an explanation box EN/HI, "Next question" / "Finish & see result" (Enter). Right rail: session map, correct/wrong/time, topic card, keyboard card. Keys 1–4/A–D, Enter, B, L, Esc. Finish → `sessionStorage['practice:last']` → `replace('/result', TestResultData)` with the same fields as mobile, including `studyPlanItemId`.

## 8. Practice result — `/result` · `prototype/result.html`
Mobile ref: `ResultScreen`. On mount: `completeStudyPlanItem(id, totalQuestions)` when `studyPlanItemId` is set, `getTopicPerformance(topicId)` and the streak. Blue hero (accuracy ring, title by band ≥80 / ≥50 / else, score, chips, actions Today's plan / Retry / Dashboard, confetti ≥ 80 %). Cards: topic performance all-time (Easy/Medium/Hard), revision banner, plan progress + streak. Question breakdown table from `practice:last`. Browser back → `/home`.

## 9. Today's plan — `/plan` · `prototype/plan.html`
Mobile ref: `DailyStudyPlanScreen`. Goal segmented **20 / 35 / 50** → `updateDailyGoal` (confirm when in progress). Blue progress hero + primary CTA (start / continue next item). Checklist rows by type (icon tile colours: REVISION orange, WEAK_TOPIC red, RECOMMENDED blue, BALANCED_PRACTICE green, MINI_MOCK violet), progress, Start/Continue. Routing exactly as mobile `handleStartItem`. Right: streak card with the 7-day strip, "How the plan is built" (spaced revision first ≈35 % of goal max 10 → weak topics → recommended → balanced → mini mock), completed state.

## 10. Revision — `/revision` · `prototype/revision.html`
Mobile ref: `RevisionScreen`. Summary (orange hero: due, topics, critical, last; session size 5/10/all; Start), stats card, mastery ladder (`getRevisionLevelCounts`). Session view like practice plus the SRS feedback card ("Level up a → b · next on <date>" / "Reset to level 0" / "Mastered ✨"). Finished summary; **B1:** `completeStudyPlanItem(studyPlanItemId, answeredCount)`. Empty state "No revision due today" + CTAs.

## 11. Mock tests — `/mock` · `prototype/mock-tests.html`
Mobile ref: `MockInstructionsScreen` (`PAPERS`, shortfall logic). Light header band (breadcrumb, H1 "Mock Tests", sub-line, badges, best/average/last score cards). **Resume banner** when an IN_PROGRESS session exists (Resume → `/mock/test?session=`; Discard → confirm → `discardMockSession`). Tabs "Full mock tests | My attempts" + exam pills (All / SSC CGL / JPSC; default = active exam first). **Test rows** for the 3 papers: logo, badges (FREE, Your exam, negative marking or "No negative", "Balanced quotas" when short), title, meta "100 Questions · 200 Marks · N Minutes · English, Hindi", the section/subject line, the shortfall text for Paper II, and on the right **Start now** (green for the active exam, outline for others) + "Last: X/200 · Analysis". Starting a paper of the other exam asks "Switch to JPSC?" first. **My attempts** table (date + duration, test, score + Best badge, accuracy, C/W/S, Analysis / Solutions; no wrapping). Right rail: score trend chart + "Real exam experience" pastel card. `?examSlug&paperSlug` highlights a row.

## 12. CBT instructions + exam — `/mock/instructions`, `/mock/test` · `prototype/cbt-instructions.html`, `prototype/cbt.html`
See **W4**.

## 13. Scorecard — `/mock/result?session=` · `prototype/mock-result.html`
Mobile ref: `MockResultScreen`. Not completed → redirect to the test. Blue hero (paper badge, mock #, date, big score/max, net-score note, time, delta vs previous, Personal best, 4 tiles: accuracy, correct +marks, wrong −marks, unanswered; actions Review solutions / Take another mock / Dashboard). Section-wise table (score, C/W/S, accuracy bar), marks-split donut + negative-marking tip, revision banner.

## 14. Solutions — `/mock/review?session=` · `prototype/mock-review.html`
Mobile ref: `MockReviewScreen`. Status tabs (All / Correct / Wrong / Unanswered / Marked with counts), section chips (fallback names), left navigator palette (green/red/grey), right one-question view (badges, marks badge, EN/HI question, graded options, solution box, Previous / Bookmark / Next, ←/→, `?q=`).

## 15. Analytics — `/performance` · `prototype/performance.html`
Mobile ref: `PerformanceScreen`. Header with `readinessLabel` and range segmented (7d / 30d / All; affects only trend charts). New-user banner (< 5). Overall ring + 4 tiles, difficulty breakdown, row of streak / today's plan / revision progress, subject-wise bar chart with the 85 % line, topic mastery table (subject chips, only-weak switch, sortable, priority score, Practice: Easy for CRITICAL else Medium, 10 Qs).

## 16. Bookmarks — `/bookmarks` · `prototype/bookmarks.html`
Mobile ref: Home "Marked" tab + solution modal. `getMarkedQuestions(undefined, examSlug)`. Filters (All / Practice / Mock, status). Master list + sticky detail (badges, **Unmark** optimistic + undo toast, graded options, explanation EN/HI, "Open in mock solutions", "Practise this topic"). Empty state with CTAs.

## 17. Settings — `/settings` · `prototype/settings.html`
Sections: Exam (active exam) · Appearance & language (theme, question language, text size) · Mock test (answer mode, full screen, timer warnings) · Your data (export `ssc-practice-backup-YYYY-MM-DD.json`, import with confirm, reset with "type RESET", storage mode) · Keyboard shortcuts · About (question count, data version, disclaimer).

## 18. 404
Site layout, friendly illustration tile, "Page not found", buttons Home / Mock tests / Dashboard.
