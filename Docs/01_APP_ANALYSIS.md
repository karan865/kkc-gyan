# 01 — Full Scan of the Current App (Mobile + Backend)

Scan date: 2026-11-30. Everything below was read from source; file paths are relative to the repo root `1.SSC-CGL-APP/`.

---

## 1. Tech stack today

| Layer | Tech | Location |
|---|---|---|
| Mobile app | React Native 0.87.1, React 19.2.3, TypeScript, `@react-navigation/native-stack` 7, AsyncStorage, `react-native-safe-area-context` | `mobile/` |
| Backend | Express 5, Mongoose 9, TypeScript (tsx), helmet, cors, rate-limit | `backend/` |
| Database | MongoDB Atlas, database `test` (shared with an unrelated project ⇒ data loss, see §9) | `backend/.env` (`MONGODB_URI`, never copy it) |
| Hosting (old) | Render free tier (`https://ssc-cgl-app-backend.onrender.com/api`) | — |

App display name: **"SSC CGL Practice"** (`mobile/app.json`, `APP_CONFIG.appName`). Logo: `mobile/src/assets/logo.png` (≈400 KB).

## 2. Mobile source map

```
mobile/
├── App.tsx                         SafeAreaProvider > ExamProvider > LanguageProvider > NavigationContainer > AppNavigator
└── src/
    ├── constants/config.ts         API URLs, APP_CONFIG {appName, apiTimeoutMs}
    ├── context/ExamContext.tsx     active exam (persisted '@selected_exam_slug'), isFirstTime, setActiveExam
    ├── context/LanguageContext.tsx 'both' | 'en' | 'hi' (persisted '@preferred_language', default 'both')
    ├── navigation/AppNavigator.tsx 15 stack screens (see §3)
    ├── navigation/types.ts         RootStackParamList (route params)
    ├── components/                 AppButton, ErrorView, LanguageToggle, LoadingView
    ├── services/api/*.ts           apiClient + 7 API modules (see §5)
    ├── services/guestService.ts    fixed guest id 'guest_aspirant_cgl' (sent as x-guest-id)
    ├── services/serverWakeupService.ts  pings /health to wake Render (REMOVE on web)
    ├── types/*.ts                  exam, subject, topic, question, mockTest, performance, revision, studyPlan, streak, api
    ├── utils/index.ts              formatAccuracy
    └── screens/*.tsx               15 screens (see §3)
```

`types/exam.ts` holds **`AVAILABLE_EXAMS`** — the config-driven exam list (SSC CGL + JPSC) including mock-hero texts, stage tabs, colors. Port it unchanged.

## 3. Screens, routes and navigation graph

| # | Screen (file) | Lines (logic/total) | Header | Params | Purpose |
|---|---|---|---|---|---|
| 1 | `SplashScreen.tsx` | 56/129 | hidden | – | Logo 🎯, app name, "Tier 1 & Tier 2 Practice Engine", pill "25 Questions • Instant Explanations", spinner "Preparing Question Bank...". After 1.2 s → `Onboarding` (first time) or `Subjects` (exam saved). |
| 2 | `OnboardingScreen.tsx` | 263/480 | hidden | – | 4-slide horizontal paging carousel (badge, big emoji, title, description, 3 pills), dots, Skip, Next → / "Get Started 🚀". Warm-up modal with rotating quotes while Render wakes. → `ExamSelection` (replace). |
| 3 | `ExamSelectionScreen.tsx` | 99/261 | hidden | – | Hero "Choose Your Examination", one card per exam from `AVAILABLE_EXAMS`, "More Exams Coming Soon" card. Select → `setActiveExam` → replace `Subjects`. |
| 4 | `SubjectsScreen.tsx` (HOME) | 1753/3483 | custom | – | The main dashboard. See §4. |
| 5 | `TopicsScreen.tsx` | 160/308 | "Select Topic" | subjectId, subjectName | Topic banner + list of topics with `N Qs`, target Qs & marks text. → `Difficulty`. |
| 6 | `DifficultyScreen.tsx` | 172/339 | "Select Difficulty" | subjectId, topicId, topicName, totalQuestions?, targetQuestions? | Test-size selector (5 "Quick Sprint" / 10 "Standard Test" / 25 "Full Mock", default 5) + 3 difficulty tier cards (Easy/Medium/Hard) → `Practice`. |
| 7 | `PracticeScreen.tsx` | 484/884 | "Practice Test" | subjectId, topicId, topicName, difficulty, questionCount?, studyPlanItemId?, examId? | One question at a time, progress bar, bilingual text, 4 options, instant check (correct/wrong colours), bookmark (mark for revision), explanation EN + HI, Next/Finish → replace `Result`. |
| 8 | `ResultScreen.tsx` | 438/926 | "Test Summary" (no back) | TestResultData | Trophy + score card, metrics, topic performance (historical), revision-queue banner, study-plan progress banner (calls completeStudyPlanItem), actions: Today's Plan / Home / Retry. |
| 9 | `MockInstructionsScreen.tsx` | 372/671 | hidden | {examSlug?, paperSlug?} | Paper tabs (SSC Tier-1, JPSC Paper-1, JPSC Paper-2), negative-marking pill, hero, subject structure, marking scheme, rules, Start button → `MockTest`. |
| 10 | `MockTestScreen.tsx` | 693/1206 | hidden | {initialData: MockStartResponse} | Full exam UI: header with timer, section tabs (SSC) / subject indicator (JPSC), question meta, options, Clear Response, bottom cockpit (Mark for Review & Next, Save & Next, Palette, Submit), 100-question palette modal with legend, submit confirm modal. SSC: 4 sequential 15-min sections; JPSC: one 120-min continuous timer. Back = confirm leave. |
| 11 | `MockResultScreen.tsx` | 192/385 | hidden | sessionId, scoreSummary, examSlug?, paperSlug? | Hero score, 3-pill summary, section-wise breakdown with progress bars, buttons Review Solutions / Home. |
| 12 | `MockReviewScreen.tsx` | 346/639 | hidden | sessionId | Section filter pills, status filter tabs (All / Correct / Wrong / Unanswered / Marked), list of questions with marks badge, colour-graded options, solution box. |
| 13 | `PerformanceScreen.tsx` | 602/1060 | hidden | – | New-user banner (<5 attempts), overall hero (accuracy + 4 stats), difficulty breakdown, streak card, daily-study summary, revision progress, subject-wise performance, topic mastery list with subject filter pills + "only weak" toggle, Practice buttons. |
| 14 | `RevisionScreen.tsx` | 551/1015 | hidden | {initialLimit?} | Summary/empty states, revision session (one question at a time) with spaced-repetition feedback banner (next level & next date). |
| 15 | `DailyStudyPlanScreen.tsx` | 409/784 | hidden | – | Header, daily goal selector (20/35/50), progress hero, task checklist (REVISION / WEAK_TOPIC / RECOMMENDED / BALANCED_PRACTICE / MINI_MOCK), sticky CTA Start/Continue. |

Navigation graph (main paths):

```
Splash ─┬─(first time)→ Onboarding → ExamSelection → Subjects
        └─(returning)─→ Subjects
Subjects → Topics → Difficulty → Practice → Result → (Subjects | DailyStudyPlan | Practice retry)
Subjects → MockInstructions → MockTest → MockResult → MockReview
Subjects → Performance → Practice
Subjects → Revision
Subjects → DailyStudyPlan → (Revision | Practice[plan item] | Performance)
Subjects → ExamSelection ("Switch Exam")
Subjects[Marked tab] → MockReview / solution modal
```

## 4. Home screen (`SubjectsScreen.tsx`) — sections in render order

Header bar: exam icon + short name + "Practice", `LanguageToggle` (Both / EN / हिं), "Switch Exam" button.

Top segmented tabs: **🎯 All Drills & Mocks** | **🔖 Marked Questions** (badge with count).

ALL tab:
1. **Today's Smart Study Plan hero** — 3 states: NOT_STARTED (goal, streak badge, ~minutes, preview chips 🔥 Revision / ⚠️ Weak Topics / 📚 Practice / 📝 Mini Mock, "START TODAY'S PLAN"), IN_PROGRESS (x/y questions, progress bar, chips with done/total per category, "CONTINUE TODAY'S PLAN"), COMPLETED ("🎉 DAILY GOAL COMPLETE!" / "🎉 FIRST DAY COMPLETE!", streak, "VIEW TODAY'S RESULTS"). → `DailyStudyPlan`.
2. **Full Mock Test hero** — from `activeExam` (mockBadge, duration • marks, title, description, 3 specs, CTA "Take 100-Question Mock Test") → `MockInstructions`.
3. **Performance Pulse cockpit** (only if `totalAttempted >= 5`) — live dot, "Full Analytics" link, overall accuracy + mastery pill (≥75 ⭐ Strong, ≥50 ⚡ Moderate, else ⚠️ Needs Drill), accuracy track with 85% target, 3 metric pills, Focus Areas (top weak topics → Practice), Recommended for you (1-tap practice). Else a "progress step bar" onboarding card.
4. **Today's Revision card** (due count, critical, topics) → `Revision`.
5. **Metrics / stats ribbon**.
6. **Exam syllabus section** — title/subtitle from `activeExam`, **stage filter pills** (ALL + `activeExam.stages`, each with count), subjects **grouped by stage → paper**, each group with coloured header (`PAPER_GROUP_COLORS`), subject cards using `SUBJECT_METAS[slug]` (icon, badge, color, tagline) or `getDefaultMeta()`. Tap → `Topics`.
7. Pro-tip card, connection footer.

MARKED tab: list of marked questions (from practice bookmarks + latest mock "marked for review"), each card: number, subject meta, status, stem, your choice vs correct, "View explanation" → solution preview **Modal** (4 options graded, EN/HI explanation, Unmark). Empty state → CTA to mock.

Data loaded on mount **and on every focus** (`useFocusEffect`): subjects, marked questions, performance summary + recommendation, revision summary, today's plan, streak. Exam switch resets all state.

## 5. API surface used by the app (to be replaced by the local engine)

| Mobile call | HTTP | Backend service function |
|---|---|---|
| `subjectApi.getSubjects(examSlug, stageSlug?, paperSlug?)` | GET `/subjects` | `subjectController.getSubjects` (+ `totalQuestions` per subject, sorted stage.order → paper.order → order) |
| `subjectApi.getTopics(subjectId, examSlug)` | GET `/subjects/:id/topics` | `topicController.getTopicsBySubject` (+ `totalQuestions`) |
| `practiceApi.startPractice({subjectId, topicId, difficulty, count, examId})` | POST `/practice/start` | `questionSelectionService.selectPracticeQuestions` |
| `practiceApi.answerQuestion({questionId, selectedAnswer})` | POST `/practice/answer` | `practiceService.evaluateAnswer` (records attempt; wrong ⇒ revision) |
| `practiceApi.markQuestion({questionId, userSelectedAnswer, isMarked})` | POST `/practice/mark` | `practiceService.toggleMarkQuestion` |
| `mockTestApi.startMockTest({testType, examId, paperId})` | POST `/mock-tests/start` | `mockTestService.startMockTest` |
| `mockTestApi.saveAnswer(...)` | POST `/mock-tests/:id/answer` | `saveMockAnswer` |
| `mockTestApi.advanceSection(id, idx)` | POST `/mock-tests/:id/section-lock` | `advanceMockSection` |
| `mockTestApi.submitMockTest(id)` | POST `/mock-tests/:id/submit` | `submitMockTest` (+ `recordMockTestAttempts`) |
| `mockTestApi.getMockReview(id)` | GET `/mock-tests/:id/review` | `getMockTestReview` |
| `mockTestApi.getMarkedQuestions(sessionId?, examSlug?)` | GET `/mock-tests/marked-questions` | `getMarkedQuestions` |
| `performanceApi.getPerformanceSummary(examSlug)` | GET `/performance` | `performanceService.getUserPerformance` |
| `performanceApi.getRecommendations(examSlug)` | GET `/performance/recommendations` | `getRecommendedPractice` |
| `performanceApi.getTopicPerformance(topicId)` | GET `/performance/topics/:id` | `getTopicPerformance` |
| `revisionApi.getRevisionSummary / startRevisionSession / submitRevisionAnswer / getRevisionStats` | `/revision*` | `revisionService.*` |
| `studyPlanApi.getTodayStudyPlan / generateStudyPlan / startStudyPlan / completeStudyPlanItem / getStudyPlanProgress / updateDailyGoal` | `/study-plan/*` | `dailyStudyPlanService.*` |
| `streakApi.getStudyStreak / completeDailyGoal` | `/streak*` | `studyStreakService.*` |

All responses are wrapped `{success, message, data}`; `apiClient.request` unwraps `data`. The local engine returns the **unwrapped `data`** directly with the **same TypeScript types** (`mobile/src/types/*`).

## 6. Feature list (must all exist on web)

1. Multi-exam: SSC CGL (Tier 1, Tier 2) and JPSC (Prelims GS-I, GS-II, Mains) with exam switcher, persisted choice.
2. Bilingual content with 3-way language toggle (Both / English / Hindi), persisted.
3. Topic practice: choose subject → topic → size (5/10/25) → difficulty; smart anti-repetition question selection (unseen first, then review), instant answer check with explanation (EN + HI), bookmark.
4. Practice result summary with historical topic performance, revision-queue info, study-plan progress.
5. Full mock tests: SSC Tier-1 (4 × 25 Qs, 4 × 15 min sequential, +2/−0.5), JPSC Paper-1 and Paper-2 (100 Qs, 120 min continuous, +2/0). Palette, mark-for-review, clear response, auto-submit on timeout, section locking.
6. Mock result (section-wise) and full review with filters and solutions.
7. Marked questions notebook (practice bookmarks + mock marked-for-review) with solution modal and unmark.
8. Performance analytics: overall, per-difficulty, per-subject, per-topic, weakness classification (CRITICAL < 50 %, NEEDS_PRACTICE < 70 %, GOOD < 85 %, STRONG, INSUFFICIENT_DATA < 5 attempts), priority score, recommendations.
9. Spaced-repetition revision of wrong answers (levels 1–5 → 1/3/7/14/30 days, mastered after level 5).
10. Daily smart study plan (goal 20/35/50; mixes revision, weak topics, recommended, balanced practice, mini mock).
11. Study streak (current, longest, total days; completes when the daily plan completes).

## 7. Visual design language (keep identical)

Dark theme, card-based, emoji icons, rounded corners (14–28 px), soft indigo glow shadows.

| Token | Value | Used for |
|---|---|---|
| bg-app | `#0f172a` | Splash, ExamSelection, Home, nav header |
| bg-deep | `#0a0f1d` | Onboarding |
| card | `#131d33` / `#1e293b` | cards, pills |
| border | `#334155` / `#1e293b` / `#475569` | card borders |
| primary | `#4f46e5` / `#6366f1` / `#818cf8` / `#a5b4fc` | buttons, accents, dots |
| success | `#10b981` | Get Started, correct |
| text | `#ffffff` / `#cbd5e1` / `#94a3b8` / `#64748b` | headings → muted |
| exam SSC | `#2563eb` / `#eff6ff` | |
| exam JPSC | `#059669` / `#ecfdf5` | |
| subject colours | `SUBJECT_METAS` in `SubjectsScreen.tsx` | per-subject cards |
| paper group colours | `PAPER_GROUP_COLORS` in `SubjectsScreen.tsx` | stage/paper headers |

Typography: system font, weights 500–800, titles 26–32 px, letter-spacing −0.5 on big titles. Hindi text rendered in system Devanagari font (web: add **Noto Sans Devanagari**).

All styles live in each screen's `StyleSheet.create({...})` block (bottom of every screen file). With `react-native-web` these are reused **as is**.

## 8. Backend business logic (summary — exact port in `04_LOCAL_ENGINE_SPEC.md`)

- **Question selection** (`questionSelectionService.ts`): filter by subject+topic+difficulty (+exam); unseen-in-difficulty → attempted-in-difficulty → unseen other difficulties in topic → attempted others; Fisher-Yates shuffle; cap to topic size; `mini-mock`/`mixed` = whole exam.
- **Practice answer**: marks 1/0, attempt recorded (3-second duplicate guard), wrong ⇒ revision level 1 due tomorrow.
- **Mock test** (`mockTestService.ts`): SSC sections Reasoning, GA, Quant, English × 25 random each, 15 min each; JPSC quotas per subject, 120 min; scoring from paper (`correctMarks`, `|wrongMarks|`, `unansweredMarks`); submit computes section results and records attempts (mock wrong ⇒ revision).
- **Performance** (`performanceService.ts`): aggregations by topic×difficulty and subject×difficulty, scoped to exam's subjects; `priorityScore = (100 − accuracy) × log10(attempts + 1)`.
- **Revision** (`revisionService.ts`): SRS intervals {1:1, 2:3, 3:7, 4:14, 5:30} days; correct at level 5 ⇒ MASTERED (+60 days); wrong ⇒ reset to level 1.
- **Study plan** (`dailyStudyPlanService.ts`): per exam per date; <5 attempts ⇒ BALANCED_PRACTICE per subject (Easy); else REVISION (≤35 % of goal, ≤10) → up to 2 WEAK_TOPIC → RECOMMENDED → BALANCED_PRACTICE (least-practiced subject) → MINI_MOCK with the rest; sorted by priority; `estimatedMinutes = round(total × 1.2)`.
- **Streak** (`studyStreakService.ts`): +1 if last completion was yesterday, reset to 1 otherwise; display 0 if last completion older than yesterday.

## 9. Data situation (VERY IMPORTANT)

Read-only inspection of MongoDB on 2026-11-30:

| Collection (db `test`) | State |
|---|---|
| `exams` | ✅ `ssc-cgl`, `jpsc` |
| `examstages` | ✅ ssc-cgl: tier-1, tier-2 · jpsc: prelims, mains |
| `exampapers` | ✅ includes `tier-1` (60 min, +2/−0.5), `tier-2-paper-1` (135 min, +3/−1), `paper-1`, `paper-2`, `gs-1`, `gs-2` (120 min, +2/0), mains papers |
| `subjects` | ✅ 59 active SSC/JPSC subjects (exported to `reference/hierarchy-snapshot.json`) |
| `topics` | ❌ 49 docs, **all from an unrelated React/Node.js project** |
| `questions` | ❌ 1,700 docs, **all from an unrelated interview-prep project**; 0 SSC/JPSC questions |

The live API also returns 0 questions for every subject ⇒ the mobile app is currently empty in production. The web app must build its question bank and topics from local files — full inventory and mapping in `02_DATA_MIGRATION.md`.

## 10. Known issues in the mobile app (decide & log in checklist)

| # | Issue | Web decision |
|---|---|---|
| B1 | Revision plan items never complete: `DailyStudyPlanScreen` opens `Revision` without a `studyPlanItemId`, and `RevisionScreen` never calls `completeStudyPlanItem`. | **Fix**: pass `studyPlanItemId` to Revision; on session finish call `completeStudyPlanItem(itemId, answeredCount)`. |
| B2 | SSC mock: backend pre-computes all section expiry times from test start, but the client gives each section a fresh 15 min. | **Fix**: when a section starts, set its `startedAt = now`, `expiresAt = now + 15 min`. |
| B3 | Day boundary uses UTC (`toISOString`) ⇒ new day starts at 05:30 IST. | **Fix**: use the browser's local date for `dateKey`. |
| B4 | Mock "marked" questions in the notebook come only from the most recent mock session that has marks. | Keep same behaviour (parity). |
| B5 | Server warm-up texts mention Render / MongoDB. | Replace with neutral local-loading texts. |
| B6 | `JPSC_PAPER_*_QUOTAS` in backend use legacy subject slugs (`jpsc-history` …) that are now inactive. | Use blueprints built from active `prelims-gs1-*` / `prelims-gs2-*` subjects (`04_LOCAL_ENGINE_SPEC.md §7`). |
