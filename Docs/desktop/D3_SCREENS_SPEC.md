# D3 — Screens Spec (desktop)

For every screen: **prototype file**, **purpose**, **layout**, **data**, **states**, **interactions**. Data calls use the existing API modules (`src/mobile/services/api/*`) plus `insightsApi` (D2 §7). "Mobile ref" points to the phase-1 RN screen whose logic must be preserved; read it before building the desktop version.

Common rules for every screen:
- Loading: skeletons with the final shape, never a full-page spinner after the first paint.
- Error: `ErrorState` card with a message and **Retry** (re-runs the loader). Copy: "Could not load the question bank. Check your internet connection and retry."
- Refetch on focus: re-run loaders on `pageshow` and on `visibilitychange` → visible (the mobile `useFocusEffect` behaviour).
- Exam scoping: everything uses `examSlug` from `ExamContext`. On exam switch, clear the screen state and reload.
- Language: question, option and explanation text follows `LanguageContext` with the mobile rules: `showHindi = (isBoth || isHindi) && hasHindi`, `showEnglish = !isHindi || !hasHindi`.
- All question, option and explanation strings render through `RichText` (line breaks + KaTeX for `$…$` / `$$…$$`).
- Confirmations use `confirm()` from `ConfirmProvider` (AlertDialog). Small notices use `toast()`.

---

## 1. Feature parity matrix (must be 100 % before Stage D8)

| # | Mobile feature (01 §6 + screen details) | Desktop location | Verified |
|---|---|---|---|
| P1 | Exam selection, persisted, switch anytime | `/exams`, sidebar exam switcher, Settings, command palette | ☐ |
| P2 | First-time flow: splash → onboarding → exam selection | `/` landing → "Get started" → `/exams` → `/home`. Returning users are redirected `/` → `/home`. | ☐ |
| P3 | 3-way language toggle, persisted | Top bar segmented, Settings, `L` key in practice, "View in" in CBT | ☐ |
| P4 | Subject list grouped by stage → paper, stage filter pills with counts, subject metas (icon/badge/colour/tagline), default meta | Dashboard syllabus section + `/subjects` library (tree filter + grouped grid/table) | ☐ |
| P5 | Topics list with question count, target Qs & marks text | `/topics` topic table | ☐ |
| P6 | Test size 5/10/25 (default 5) and difficulty Easy/Medium/Hard | Practice setup panel on `/topics` (and `/difficulty` page) | ☐ |
| P7 | Practice: unseen-first selection, selection info ("Fresh"/"Review" badge), progress, instant check, correct/wrong colours, EN+HI explanation, bookmark, Next/Finish → Result, keyboard shortcuts | `/practice` | ☐ |
| P8 | "Not enough questions" error for empty topics | `/practice` error state + disabled Practice button for 0-question topics in the topic table | ☐ |
| P9 | Result: score card, metrics, topic performance (historical), revision-queue banner, plan progress banner + `completeStudyPlanItem`, streak, actions (Today's Plan / Home / Retry) | `/result` | ☐ |
| P10 | Today's Smart Study Plan hero, 3 states (NOT_STARTED / IN_PROGRESS / COMPLETED incl. "FIRST DAY COMPLETE") with category chips | Dashboard hero | ☐ |
| P11 | Daily plan screen: goal 20/35/50, progress, checklist by type, item routing (REVISION → Revision with `studyPlanItemId`, MINI_MOCK → Practice `mini-mock/mixed`, others → Practice), start/continue CTA | `/plan` | ☐ |
| P12 | Full Mock Test hero from `activeExam` (badge, duration, marking, title, description, specs, CTA) | Dashboard mock hero + `/mock` hub cards | ☐ |
| P13 | Mock instructions with 3 paper tabs (SSC Tier-1, JPSC P1, JPSC P2), negative-marking pill, structure, marking scheme, rules, shortfall notice | `/mock` hub (paper cards) + `/mock/instructions` (CBT instruction pages) | ☐ |
| P14 | Mock test: SSC 4 sequential 15-min sections with locking and auto-advance; JPSC 120-min continuous; palette with legend; mark for review; clear response; save & next; previous; submit confirm with counts; auto-submit on timeout; resume after reload; back/refresh guard | `/mock/test` CBT (D4) | ☐ |
| P15 | Mock result: hero score, summary pills, section-wise breakdown, Review Solutions / Home | `/mock/result` scorecard | ☐ |
| P16 | Mock review: section filters (incl. fallback names), status tabs All/Correct/Wrong/Unanswered/Marked, graded options, marks badge, solution box | `/mock/review` | ☐ |
| P17 | Marked questions tab: practice bookmarks + latest mock marked, card info, solution modal with graded options + EN/HI explanation, unmark (optimistic), empty state CTA | `/bookmarks` (master–detail), dashboard preview widget, sidebar count | ☐ |
| P18 | Performance pulse (≥ 5 attempts): accuracy vs 85 % target, mastery pill (≥75 Strong, ≥50 Moderate, else Needs Drill), metric pills, Focus Areas, Recommended for you; else onboarding step bar | Dashboard pulse card | ☐ |
| P19 | Today's revision card (due, critical, topics) | Dashboard + sidebar badge | ☐ |
| P20 | Stats ribbon | Dashboard KPI row | ☐ |
| P21 | Performance screen: new-user banner (< 5 attempts), overall hero, difficulty breakdown, streak card, daily-study summary, revision progress, subject-wise, topic mastery with subject filter + only-weak toggle, Practice buttons | `/performance` | ☐ |
| P22 | Revision: summary / empty / session / finished states, SRS feedback (next level + date), B1 fix (complete plan item) | `/revision` | ☐ |
| P23 | Streak (current, longest, total, today completed) | Sidebar card, plan page, performance | ☐ |
| P24 | Pro tip card, connection/footer line "📦 N questions • Progress saved on this device" | Dashboard footer | ☐ |
| P25 | Backup / restore progress (phase-1 addition) | Settings (and dashboard footer link) | ☐ |
| P26 | Storage memory-mode warning (phase-1) | Toast + banner in the shell | ☐ |
| P27 | PWA offline for loaded subjects (phase-1) | unchanged | ☐ |

New desktop features (additive): command palette, keyboard shortcuts everywhere, dark mode, sidebar counts, activity heat map, accuracy trend, mock attempt history + score trend, resume/discard unfinished mock, CBT instructions with declaration, strict "real exam" answer mode, full-screen exam, question-paper dialog, practice question breakdown, settings page (text size, reset).

---

## 2. Shell pieces

### 2.1 Sidebar / top bar
See D2 §6 and any prototype page. Counts come from a shared `useSidebarCounts()` hook (plan, revision summary, marked count, streak), cached for the page and refreshed on focus.

### 2.2 Storage warning
If `getStorageMode() === 'memory'`, show a persistent amber banner under the top bar: "Progress won't be saved in this browser mode (private window or blocked storage)." Keep the phase-1 text.

### 2.3 Footer note
Dashboard and Settings show "Independent practice platform. Not affiliated with SSC or JPSC."

### 2.4 Command palette
D2 §6. Opens with Ctrl/⌘ K or by clicking the search box. Searching "time" lists the topic "Time & Work · Quant" and opens `/topics?subjectId=…&subjectName=…&topicId=…`, where the topic is preselected in the setup panel.

---

## 3. Landing — `/` · `prototype/landing.html`
**Purpose:** first impression and SEO. Mobile ref: Splash + Onboarding (the four slides' content becomes the four feature cards: "Premium Questions Bank", "Real Exam Mock Simulator", "Smart Weakness Tracker & Streaks", "Ready to Ace Your Exams?").
**Layout:** dark full-bleed page: top nav (brand, Features, Exams, How it works, "Open app", "Start free"), hero (badge with the real `manifest.totalQuestions`, display headline, subtitle, CTAs "Get started" → `/exams` and "Try a mock test" → `/mock`, trust row), tilted product preview card (static markup, not a screenshot image), 4 feature cards, 2 exam cards, and an optional "How it works" 3-step row (Choose exam → Practise & mock → Revise mistakes). Footer with the disclaimer.
**Static HTML:** render the hero text, features and exams in `index.astro` as real HTML (crawlable). The React island is only needed for the live question count, which can also be inlined at build time from `manifest.json`. Prefer zero JS here except the redirect script.
**Redirect:** inline head script: if `localStorage['@selected_exam_slug']` exists → `location.replace('/home')`. Add `?stay=1` to bypass it (link "Home page" in Settings → About).
**States:** none (static).

## 4. Exam selection — `/exams` · `prototype/exam-select.html`
Mobile ref: `ExamSelectionScreen`. Focus layout (no sidebar). Hero "Choose your examination", one large card per `AVAILABLE_EXAMS` (icon tile, name, description, chips from `tagline` + question count from manifest per exam, subject summary line), with "Selected" state on the current exam and a dashed "More exams coming soon" card. Clicking a card → `setActiveExam(slug)` → `replace('/home')`. Keyboard: ←/→ to move, Enter to choose.

## 5. Dashboard — `/home` · `prototype/dashboard.html`
Mobile ref: `SubjectsScreen` (all sections in 01 §4). **Same data loads as mobile:** subjects, marked questions, performance summary + recommendation, revision summary, today's plan, streak, plus `listMockSessions`, `getActivityCalendar(84)`, `getAccuracyTrend(14)` and `getWeeklyDelta`. Load all of them in parallel; each card has its own skeleton and error state.

Order (top → bottom):
1. **Greeting row:** eyebrow date, "Good morning/afternoon/evening, Aspirant 👋", a sentence built from the plan state ("You're N questions away from today's goal…" / "Daily goal complete — great work!" / "Start today's plan to keep your streak"), buttons "Browse syllabus" (secondary) and the plan CTA (primary).
2. **Hero row** (`1.55fr / 1fr`):
   - **Study plan hero**, 3 states exactly as mobile:
     - NOT_STARTED: goal, streak badge, ≈minutes, preview chips 🔥 Revision / ⚠️ Weak Topics / 📚 Practice / 📝 Mini Mock with counts, CTA "Start today's plan" → `startStudyPlan` → `/plan`
     - IN_PROGRESS: ring %, "x of y questions done", ≈minutes left, chips with done/total per category, CTA "Continue today's plan" → next item route (same routing as `/plan`) plus a "View checklist" link
     - COMPLETED: "🎉 Daily goal complete!" / "🎉 First day complete!" (when `totalCompletedDays === 1`), streak, CTA "View today's results" → `/plan`
   - **Mock hero** from `activeExam` (`mockBadge`, `mockDuration` + `mockDurationLabel`, `mockMarking`, `mockTitle`, `mockDescription`, 3 spec tiles questions/duration/max marks), CTA "Take 100-question mock" → `/mock/instructions?examSlug&paperSlug=defaultPaperSlug`, plus a link "Last score X/Y" → latest completed scorecard (hidden if none).
3. **KPI row** (4 `StatCard`s): Questions attempted (+ attempted this week), Overall accuracy (+ delta vs last week), Revision due today (+ critical count), Best mock score (+ mocks completed). For new users show "—" with helper text.
4. **Performance pulse** (main) + right column:
   - Pulse (if `totalAttempted ≥ 5`): live dot, mastery pill (≥75 ⭐ Strong, ≥50 ⚡ Moderate, else ⚠️ Needs drill), accuracy bar with the 85 % target marker, 3 metric tiles (correct, wrong, net marks), **Focus areas** (top 3 `weakTopics` → `/practice` with a sensible difficulty, Medium or Easy if CRITICAL, count 10), and the **accuracy trend** area chart (14 days, dashed 85 % line).
   - Else: onboarding step card (mobile "progress step bar": 1 Choose exam ✓, 2 Practise 5 questions, 3 Take a mock, 4 Revise mistakes), each step clickable.
   - Right column: **Today's revision** card (due, critical, topics, last revision; CTA → `/revision`; empty variant "No revision due 🎉") and **Recommended for you** card (`getRecommendations`: topic, difficulty, reason string verbatim, available questions; 1-tap CTA → `/practice` with the recommended difficulty and count).
5. **Syllabus section** card: title/subtitle from `activeExam.syllabusTitle/Subtitle`, stage chips "All" + `activeExam.stages` (with counts), "Open library" link. Body: groups by stage → paper with a coloured group badge (`PAPER_GROUP_COLORS`) and a description line, then a 4-column `SubjectCard` grid (icon tile, badge, name, tagline, accuracy bar from `performance.subjects`, meta "N Qs · M topics · X% acc."). Subjects with 0 questions are dimmed with a "Coming soon" badge but still clickable (same as mobile). Click → `/topics`.
6. **Bottom row** (3 cards): **Study activity** heat map (84 days, 5 levels, legend, total active days), **Recent mock tests** (last 3 from `listMockSessions`, click → scorecard; empty: CTA to mock), **Bookmarked** preview (first 3 marked questions with status badge → `/bookmarks`).
7. **Pro tip** card (rotate 5 tips by day of year) and **footer**: "📦 {totalQuestions} questions • Progress saved on this device", link "Backup / restore progress" → `/settings#data`, version.

Exam switch: reset state and reload all cards (mobile reset effect).

## 6. Syllabus library — `/subjects` · `prototype/subjects.html`
New page (the mobile app had this only inside Home). Header with exam eyebrow, totals, filter input (client-side search by subject/topic name) and a Grid/List toggle (`pref:libraryView`).
- **Left sticky tree:** "All modules", then stage headings (`activeExam.stages` labels) with paper rows (coloured dot, name, subject count). Clicking filters the right side and updates `?stage=&paper=`. Toggles: "Only subjects with questions", "Show my accuracy".
- **Right:** groups by stage → paper (badge + paper name + "N Qs · M marks · duration" when known from the hierarchy). Grid: 3-column `SubjectCard`. List: table (letter/emoji tile, name, questions, topics, accuracy bar, Open).
- Data: `getSubjects(examSlug)`, hierarchy papers/stages, `getPerformanceSummary` for accuracy, topic counts from `getTopicsForSubjectSync` (or `getTopics`).
- Empty filter result: EmptyState "No modules match '…'".

## 7. Subject detail + practice setup — `/topics` · `prototype/subject-detail.html`
Mobile ref: `TopicsScreen` + `DifficultyScreen`.
- **Banner:** subject tile (meta colour), badges (meta badge + stage), name, tagline, stats (questions, attempted, accuracy).
- **Topic table** (left): filter chips All / Weak / Not started; columns #, Topic (name + "Target N Qs · M marks" when available, as mobile), Questions, Accuracy (bar + %), Status (`StatusBadge` from `performance.topics`), action. Row click selects the topic (highlight). The Practice button is disabled when the topic has 0 questions (tooltip "No questions yet").
- **Practice setup panel** (right, sticky): topic summary, **Test size** cards 5 Quick Sprint / 10 Standard Test / 25 Full Mock (default 5, same labels as mobile), **Difficulty** radio cards Easy / Medium / Hard (default Medium; the CRITICAL topic default is Easy), each with "N available" from the topic's difficulty counts if the hierarchy has them (else hide), the hint "Unseen questions are served first, then your past mistakes.", and the CTA "Start N-question practice" → `/practice?subjectId&topicId&topicName&difficulty&questionCount`. Keyboard: ↑/↓ moves through topics, Enter starts.
- `?topicId=` preselects a topic (command palette, deep links). `/difficulty?...` renders the same panel full-width with the topic preselected.

## 8. Practice — `/practice` · `prototype/practice.html`
Mobile ref: `PracticeScreen` (all logic). The sidebar auto-collapses to the rail on this page.
- **Session header card:** exit (Esc, confirm if answers given), badges (Practice / difficulty / selection info "✨ Fresh questions" or "🔁 Review mix" from `selectionInfo`), topic name, "Question i of n", marks, progress bar.
- **Main column:** question card (Q badge, "Mark for revision" toggle = `markQuestion`, initial state from `getMarkedQuestions`), question text EN/HI, 4 `OptionRow`s. After answering (`answerQuestion`): correct and wrong states, other options dimmed, `ExplanationBox` (EN/HI rules), helper "Wrong answers are added to your revision queue automatically.", and the primary button "Next question" / "Finish & see result" (Enter).
- **Right rail:** session map (numbered tiles coloured by result, current outlined; clicking an answered one scrolls back to view it read-only), correct/wrong counts, elapsed time (mm:ss), topic card (accuracy here + status), keyboard card.
- Keys: 1–4 / A–D select (locks the answer), Enter next, B bookmark, L cycle language, Esc exit.
- Finish → write `sessionStorage['practice:last']` → `replace('/result', TestResultData)` (same fields as mobile, including `studyPlanItemId`).
- Errors: "Not enough questions" etc. → `ErrorState` with "Back to topics".

## 9. Practice result — `/result` · `prototype/result.html`
Mobile ref: `ResultScreen`. On mount (same as mobile): if `studyPlanItemId` → `completeStudyPlanItem(id, totalQuestions)`; fetch `getTopicPerformance(topicId)` and the streak.
- **Hero:** accuracy ring, title by accuracy band (≥80 "🏆 Great work!", ≥50 "👍 Good effort", else "💪 Keep practising"), "You scored M / max marks", topic · difficulty · count · time, chips; actions on the right: "Back to today's plan" (when coming from the plan) or "Today's plan", "Retry this topic" (same params), "Dashboard". Confetti when ≥ 80 %.
- **Cards row:** Topic performance all-time (accuracy, attempts, Easy/Medium/Hard split; status badge), Revision banner ("N questions added to revision", hidden when 0 wrong), Plan progress (x/goal, bar, next item, streak chip; "Task complete" badge).
- **Question breakdown** table from `sessionStorage['practice:last']` (hidden if missing). Clicking a row expands the explanation inline.
- Browser back → `/home` (arrive with `replace`).

## 10. Today's plan — `/plan` · `prototype/plan.html`
Mobile ref: `DailyStudyPlanScreen`.
- Header: date, title, explanation, **goal segmented 20 / 35 / 50** → `updateDailyGoal` (confirm if the plan is in progress: "Changing the goal rebuilds today's plan").
- **Progress hero:** ring, "x of goal questions", ≈minutes left, tasks done, bar, primary CTA "Start" / "Continue: <next item title>" (= mobile sticky CTA; `startStudyPlan` when NOT_STARTED).
- **Checklist card:** one row per item: checkbox (done), type icon tile (REVISION orange rotate, WEAK_TOPIC red alert, RECOMMENDED indigo sparkles, BALANCED_PRACTICE green book, MINI_MOCK violet file), title, subtitle (type · subject · difficulty · N questions), mini progress bar when in progress, `completed/total` badge, Start/Continue button. Routing = mobile `handleStartItem` (REVISION → `/revision?initialLimit=<remaining>&studyPlanItemId`, MINI_MOCK → `/practice` `mini-mock/mixed`, others → `/practice` with the item's subject/topic/difficulty/count and `studyPlanItemId`).
- **Right column:** streak card with the last-7-days strip, "How the plan is built" (from 04 §8: spaced revision first (≈35 % of goal, max 10), weak topics, recommended, balanced practice, mini mock), and the completed-state card when COMPLETED.

## 11. Revision — `/revision` · `prototype/revision.html`
Mobile ref: `RevisionScreen` (all states). Data: `getRevisionSummary`, `getRevisionStats`, `startRevisionSession(limit)`, `submitRevisionAnswer`.
- **Summary state:** orange hero (due count, topics, critical, last revision), session size segmented 5 / 10 / all (default `initialLimit` param or 10), "Start revision"; stats card (due today, mastered, in revision, total mistakes); **mastery ladder** (counts per level 0–4 + mastered, from `insightsApi.getRevisionLevelCounts`).
- **Session state:** like Practice (question card, options, explanation) plus the SRS feedback card after each answer: "Level up! Level a → b · Next revision on <date>" (correct) or "Reset to level 0 · due again tomorrow" (wrong), and "Mastered ✨" at level 5. Right rail: session tiles, promoted / reset / mastered counters.
- **Finished state:** summary (answered, correct, promoted, mastered), CTA back to plan/dashboard. **B1 fix:** if `studyPlanItemId` → `completeStudyPlanItem(id, answeredCount)`.
- **Empty state:** "No revision due today" + CTAs (practise a topic, take a mock).

## 12. Mock hub — `/mock` · `prototype/mock-hub.html`
Mobile ref: `MockInstructionsScreen` (papers config `PAPERS`, shortfall logic, instructions arrays).
- **Resume banner** when `listMockSessions` has an IN_PROGRESS session for this exam: paper, start time, current section, remaining time; "Resume test" → `/mock/test?session=`; "Discard" → confirm → `discardMockSession`.
- **Paper cards:** the 3 papers from `PAPERS` (SSC Tier-1, JPSC Paper I, JPSC Paper II), with the active exam's papers first and highlighted (brand border). Each card has a gradient header (exam colour), negative-marking pill, title, subtitle, 3 stats (questions, duration, marks), a section/subject list (SSC: 4 sections; JPSC: subject quotas from the blueprint), the **shortfall notice** when the bank has fewer questions than the blueprint (04 §7.1), and the CTA "View instructions & start" → `/mock/instructions?examSlug&paperSlug`. `?examSlug&paperSlug` on `/mock` scrolls to and highlights that card.
- **Attempt history** table (`listMockSessions`, completed only): date + duration, paper, score/max (+ "Best" badge), accuracy, correct/wrong/skipped, actions Scorecard / Solutions (no wrapping). Filter segmented by paper. Empty: "No mock attempts yet".
- **Score trend** card: bar or line chart of completed scores (last 10), "+N since first", average, strongest section (highest average section accuracy).

## 13. Exam instructions — `/mock/instructions` · `prototype/exam-instructions.html`
Specified in **D4 §3**.

## 14. CBT exam — `/mock/test?session=` · `prototype/exam.html`
Specified in **D4**.

## 15. Mock scorecard — `/mock/result?session=` · `prototype/mock-result.html`
Mobile ref: `MockResultScreen`. Read `scoreSummary` from the stored session (`getMockReview` or the session). If the session is not completed → redirect to `/mock/test?session=`.
- **Hero:** paper badge, mock number (index in history), date, big score / max, "Net score after −X negative marking" (omit for no-negative papers), completion time, delta vs the previous attempt of the same paper, "Personal best" badge, 4 glass tiles (accuracy, correct with +marks, wrong with −marks, unanswered). Actions: "Review solutions", "Take another mock", "Dashboard". Confetti on a personal best.
- **Section-wise analysis** table: section, score/max, correct, wrong, skipped, accuracy bar (colour by band). JPSC: one row per subject group if sections are subject-based; otherwise the single section.
- **Marks split** donut (correct/wrong/skipped) + "Negative marking cost you X marks" tip (SSC only).
- **Revision banner:** "N wrong answers were added to your revision queue", weakest section, CTA → `/revision`.

## 16. Mock solutions — `/mock/review?session=` · `prototype/mock-review.html`
Mobile ref: `MockReviewScreen`. Data: `getMockReview(sessionId)`.
- Header + back to scorecard. Status tabs All / Correct / Wrong / Unanswered / Marked with counts. Section chips (names with the mobile fallback names).
- **Left navigator** (sticky): the palette of the filtered section, coloured Correct (green) / Wrong (red) / Unanswered (grey), current outlined; legend.
- **Right:** one question at a time: badges (Q no., topic, difficulty, ★ Marked), marks badge (+2 / −0.5 / 0), question EN/HI, graded options ("Correct answer", "Your answer"), solution box EN/HI, nav Previous / Bookmark (`markQuestion`) / Next, with ←/→ keys. `?q=<n>` deep-links to a question.

## 17. Performance — `/performance` · `prototype/performance.html`
Mobile ref: `PerformanceScreen`. Data: `getPerformanceSummary`, `getRecommendations`, `getStudyStreak`, `getTodayStudyPlan`, `getRevisionStats`, `getAccuracyTrend(30)`.
- Header: eyebrow `activeExam.readinessLabel`, range segmented 7d / 30d / All. The range affects only the trend charts; the core metrics are all-time, as in mobile.
- **New-user banner** (< 5 attempts): mobile copy + CTA to practice.
- **Overall card:** ring (overall accuracy), mastery pill + target text, 4 tiles (attempted, net marks, correct, wrong). **Difficulty breakdown** card: three bars with attempted counts.
- **Row of 3:** streak (current, longest, total days), today's plan (x/goal, status badge), revision progress (mastered, in revision, mistakes, due badge).
- **Subject-wise** bar chart (accuracy per subject with the 85 % target line) plus a compact table below on demand (attempted, correct, wrong, total marks, average).
- **Topic mastery** table: subject filter chips, "Only weak" switch, columns topic, subject, attempts, accuracy bar, status badge, priority score, action "Practice" (primary for CRITICAL) → `/practice` (difficulty Easy for CRITICAL else Medium, count 10). Sort by priority desc by default; sortable columns.

## 18. Bookmarks — `/bookmarks` · `prototype/bookmarks.html`
Mobile ref: SubjectsScreen "Marked" tab + solution modal. Data: `mockTestApi.getMarkedQuestions(undefined, examSlug)` (same call as mobile: practice bookmarks + latest mock marked), plus the explanation data the mobile modal uses.
- Header filters: All / Practice / Mock, status (Wrong / Unanswered / Correct / Marked).
- **Master list** (left): number, subject tile (meta), source and status badges, two-line stem. Keyboard ↑/↓.
- **Detail** (right, sticky; replaces the modal): subject + source badges, **Unmark** (optimistic, as mobile, with an undo toast), question, graded options ("Correct" / "Your choice"), explanation EN/HI, links "Open in mock solutions" (for mock items) and "Practise this topic".
- **Empty state:** mobile copy + CTA to take a mock / practise.

## 19. Settings — `/settings` · `prototype/settings.html`
Sections (anchors `#exam`, `#appearance`, `#mock`, `#data`, `#shortcuts`, `#about`):
- Exam: active exam segmented (→ `setActiveExam`).
- Appearance & language: theme Light / Dark / System, question language, question text size.
- Mock test: answer saving mode (Real exam / Auto-save), full screen on start, timer warnings.
- Your data: Export (`exportProgress` → download `ssc-practice-backup-YYYY-MM-DD.json`), Import (file input → confirm → `importProgress` → toast + reload), Reset (double confirm: type "RESET" → `resetAllProgress()` → reload). Badge "Saved on this device". Storage mode shown (IndexedDB / localStorage / memory).
- Keyboard shortcuts list (same content as the `?` dialog).
- About: question count, data version (`manifest.version`), build date, disclaimer, link to the landing page (`/?stay=1`).

## 20. 404
Focus layout: illustration tile, "Page not found", buttons Dashboard / Syllabus.
