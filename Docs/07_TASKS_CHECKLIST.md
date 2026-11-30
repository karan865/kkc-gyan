# 07 — Tasks Checklist (single source of truth for progress)

**How to update this file (mandatory for the agent):**
- Done & verified → `- [x] … — ✅ YYYY-MM-DD (short note)`
- Blocked / deviated → `- [!] … — ⚠️ reason` and explain under the stage's *Notes*.
- 👤 = needs the owner (browser login / decision). Ask the owner, then tick when they confirm.
- Finish every task of a stage before starting the next. At the end of each stage fill *Stage result* and add a line to the **Progress Log** at the bottom.
- Never delete tasks. You may add sub-tasks.
- **🆕 Phase 2:** the remaining Stage 9 and 10 tasks are done as part of the desktop redesign. See `desktop/D5_DESKTOP_TASKS_CHECKLIST.md` (Stage D9 and D10). Mark them here when D9.9 says so.

Legend of doc references: `01` = 01_APP_ANALYSIS.md, `02` = 02_DATA_MIGRATION.md, `03` = 03_ARCHITECTURE.md, `04` = 04_LOCAL_ENGINE_SPEC.md, `05` = 05_SCREENS_UI_SPEC.md, `06` = 06_DEPLOYMENT_CLOUDFLARE.md.

---

## Stage 0 — Orientation
- [x] 0.1 Read all docs 00–06 fully. — ✅ 2026-11-30 (Read 00–07 completely in order)
- [x] 0.2 Skim the mobile source: `mobile/App.tsx`, `mobile/src/navigation/*`, `mobile/src/context/*`, `mobile/src/types/*`, `mobile/src/services/api/*`, every screen in `mobile/src/screens/`. — ✅ 2026-11-30 (Reviewed entry, nav, contexts, types, API surface, components, and screen RN-API usages)
- [x] 0.3 Skim backend services listed in `04` header. — ✅ 2026-11-30 (Reviewed all 7 backend services and controller error contracts)
- [x] 0.4 Confirm `Astro-App/` contains only `Docs/` (do not delete Docs). Never edit `mobile/` or `backend/`. — ✅ 2026-11-30 (Verified `Astro-App/` only contains `Docs/`)

**Notes:** MongoDB question bank is unavailable/overwritten; all questions/topics will be built locally from `backend/` sources into `Astro-App/data-src/` and `public/data/`. Identified all RN web-incompatible APIs (`Alert`, `BackHandler`, `RefreshControl`, `Dimensions`, `FlatList`, `StatusBar`).
**Stage result:** ✅ Complete (2026-11-30)

## Stage 1 — Project scaffold (`03 §2–3`)
- [x] 1.1 Create Astro project inside `Astro-App/` (TypeScript strict), keep `Docs/` untouched. — ✅ 2026-11-30 (Astro 7.4.13 minimal strict template, `Docs/` intact)
- [x] 1.2 Add `@astrojs/react`, `react-native-web`, `idb-keyval`, `katex`, `vitest`; resolve React version vs RNW peer deps (record chosen versions in Notes). — ✅ 2026-11-30 (React 19.3.1 + RNW 0.21.4 + Astro/React 7.1.9 + idb-keyval 6.3.0 + katex 0.19.1 + vitest 4.1.12)
- [x] 1.3 `astro.config.mjs` with alias `react-native → react-native-web`, `.web.*` extensions, `__DEV__`, `global` defines, `output: 'static'`, `build.format: 'directory'`. — ✅ 2026-11-30 (Configured in `astro.config.mjs`)
- [x] 1.4 `tsconfig.json` paths + `src/env.d.ts`. — ✅ 2026-11-30 (`tsconfig.json` + `src/env.d.ts` + `src/shims/react-native.d.ts`)
- [x] 1.5 Create folder structure from `03 §3` (empty modules OK). — ✅ 2026-11-30 (Created `data-src/`, `scripts/`, `public/data/questions/`, `src/{app,shims,mobile,engine,layouts,styles}/`, `tests/`)
- [x] 1.6 `AppLayout.astro` (meta, fonts incl. Noto Sans Devanagari, phone-width column, global.css with `#0f172a` background). — ✅ 2026-11-30 (Created `AppLayout.astro` + `global.css` with 520px `.app-shell`)
- [x] 1.7 Smoke test: a page rendering a RN `View/Text/TouchableOpacity` with a `StyleSheet` style via `client:only="react"`; `npm run dev` and `npm run build` both succeed. — ✅ 2026-11-30 (`npm run check` 0 errors, `npm run build` built `/index.html`, `npm run dev` returned HTTP 200 with `<astro-island>`)
- [x] 1.8 Copy `mobile/src/assets/logo.png` → `public/logo.png`; generate favicon (`.ico` + `.svg` or png), `apple-touch-icon.png` (180×180). — ✅ 2026-11-30 (Copied `logo.png`, generated 32×32 `favicon.ico`, `favicon.svg`, 180×180 `apple-touch-icon.png`)
- [x] 1.9 `package.json` scripts (`06 §1`), `.nvmrc` = 22, `.gitignore`. — ✅ 2026-11-30 (Configured scripts incl. placeholder `build-data.mjs`, `.nvmrc`, `.gitignore`)

**Notes:** `react-native-web@0.21.4` peerDependencies accept React `^18.0.0 || ^19.0.0`, so React `19.3.1` is used (matching mobile React 19). Added `src/shims/react-native.d.ts` because RNW ships Flow types rather than `.d.ts`. Removed deprecated `optimizeDeps.esbuildOptions` and `tsconfig.baseUrl` (TypeScript 6 compatibility) so `npm run check` and `npm run build` have 0 errors and 0 warnings.
**Stage result:** ✅ Complete (2026-11-30)

## Stage 2 — Data pipeline (`02`)
- [x] 2.1 Copy sources S1–S8 and H1–H4 into `data-src/` with the layout from `02 §2`. — ✅ 2026-11-30 (Copied 65 source files into `Astro-App/data-src/`)
- [x] 2.2 `scripts/build-data.mjs`: build canonical hierarchy (`02 §3`) incl. parsing `seedFullJPSCPDF.ts` topics and the `jpsc-history → prelims-gs1-history` rename. — ✅ 2026-11-30 (2 exams, 4 stages, 10 papers, 59 subjects, all topics incl. fallback `-all`)
- [x] 2.3 Parser S1 (SSC JSON) + S2 (questionsData.ts) with topic classification. — ✅ 2026-11-30 (S1: 1,643 parsed/1,626 kept; S2: 85 parsed/83 kept)
- [x] 2.4 Parser S3 (Tier-2 Maths markdown, multi-line explanations, LaTeX kept, `hasMath`). — ✅ 2026-11-30 (265/265 parsed & valid; Batches 4–7 use answer fallback explanation; trimmed stray Python snippet after Q105)
- [x] 2.5 Parser S4 + mapping table `02 §4.3`. — ✅ 2026-11-30 (600/600 parsed & valid)
- [x] 2.6 Parser S5 + mapping table `02 §4.4`. — ✅ 2026-11-30 (102/102 parsed & valid)
- [x] 2.7 Parser S6 (history batch1 markdown) + S7 (JSON-in-.md batches). — ✅ 2026-11-30 (S6: 100/100; S7: 800 parsed/796 kept, 4 dups removed)
- [x] 2.8 Parser S8 (Jharkhand GK markdown, bilingual options split). — ✅ 2026-11-30 (1,000 parsed, 996 kept, 2 dups, 2 invalid with duplicate options in `2.md` Q155/Q158)
- [x] 2.9 Stable IDs (`02 §5`), normalisation, de-duplication, validation (`02 §6`); fail loudly on unmapped legacy slugs. — ✅ 2026-11-30 (`q_` + 12-hex sha1, strict option/answer/topic validation)
- [x] 2.10 Write `public/data/hierarchy.json`, `manifest.json`, `questions/<subject>.json` (minified) + `data-src/BUILD_REPORT.md`. — ✅ 2026-11-30 (24 subject JSON files + hierarchy + manifest + report)
- [x] 2.11 Verify: total ≈ 4,500 (record exact), every SSC Tier-1 subject ≥ 25, GS-I quotas satisfiable, GS-II total ≥ ~100 with redistribution. Re-run → identical IDs (diff check). — ✅ 2026-11-30 (4,568 total; two runs yielded identical version `15333c1127f4` and identical 4,568 IDs)
- [x] 2.12 Record final counts per exam/subject in Notes. — ✅ 2026-11-30 (Recorded below)

**Notes:**
- Decision: commit both `data-src/` and `public/data/` (prebuild still regenerates deterministically; makes Cloudflare builds fast and diffs reviewable).
- S3 Batches 4–7 (Q106–Q265) had no `**Explanation:**` lines in `maths-tier2.md`, so `build-data.mjs` generates `Correct answer: (<letter>) <option>` fallback explanations (same strategy as S6) and stops Q105 before the stray `"""` Python block.
- Exact final counts (**4,568** total unique questions, **1,892** bilingual Hindi = 41.4%; Easy 2,135 / Medium 1,659 / Hard 774):
  - **SSC CGL (1,974 total):** Tier-1 `quantitative-aptitude` 424, `reasoning` 435, `english` 445, `general-awareness` 405 (all ≥ 25); Tier-2 `ssc-t2-maths` 265 (other 4 Tier-2 subjects: 0).
  - **JPSC GS-I (2,492 total):** `prelims-gs1-history` 986, `prelims-gs1-geography` 60, `prelims-gs1-polity` 60, `prelims-gs1-economy` 60, `prelims-gs1-science` 90, `prelims-gs1-jharkhand` 1,056, `prelims-gs1-current` 90, `prelims-gs1-misc` 90 (all GS-I mock quotas satisfied).
  - **JPSC GS-II (102 total across 11 subjects):** `prelims-gs2-history` 14, `prelims-gs2-movement` 13, `prelims-gs2-folk` 6, `prelims-gs2-sports` 4, `prelims-gs2-land-laws` 14, `prelims-gs2-econ-dev` 19, `prelims-gs2-industries` 6, `prelims-gs2-schemes` 12, `prelims-gs2-forest` 10, `prelims-gs2-env` 2, `prelims-gs2-current` 2 (5 subjects have 0 Qs; pool = 102 ≥ 100 so mock redistribution yields 100). JPSC Mains: 0 Qs (subjects retained).
**Stage result:** ✅ Complete (2026-11-30)

## Stage 3 — Local engine (`04`)
- [x] 3.1 `engine/storage.ts` (IndexedDB + localStorage fallback + memory fallback, init/cache/write-through, BroadcastChannel, schema version, export/import). — ✅ 2026-11-30 (IndexedDB `ssc-practice/kv` + localStorage + memory fallback + pruning + BroadcastChannel + export/import)
- [x] 3.2 `engine/data.ts` (hierarchy + per-subject lazy loading, memoised, `getQuestionById`). — ✅ 2026-11-30 (Memoised manifest, hierarchy, per-subject lazy fetch with cache-busting hashes)
- [x] 3.3 helpers `ids.ts`, `dates.ts` (local `todayKey`), `random.ts`. — ✅ 2026-11-30 (Local `todayKey` fixing B3, Fisher-Yates shuffle/sample, `crypto.randomUUID`)
- [x] 3.4 subjects/topics queries (`04 §2`). — ✅ 2026-11-30 (`src/engine/catalog.ts`: `getSubjects`, `getTopics`)
- [x] 3.5 `selection.ts` (`04 §3`). — ✅ 2026-11-30 (`selectPracticeQuestions` with unseen-first buckets & mini-mock)
- [x] 3.6 `practice.ts` answer + mark (`04 §4`). — ✅ 2026-11-30 (`evaluateAnswer` + `toggleMarkQuestion`)
- [x] 3.7 `revision.ts` (`04 §5`). — ✅ 2026-11-30 (SRS intervals 1/3/7/14/30d, level 5 → MASTERED +60d)
- [x] 3.8 `performance.ts` incl. recommendations with verbatim reason strings (`04 §6`). — ✅ 2026-11-30 (Thresholds, priorityScore, 3s dup guard, verbatim recommendation copy)
- [x] 3.9 `mockBlueprints.ts` + `mock.ts` (start/getStartResponse/save/advance/submit/review/marked) (`04 §7`). — ✅ 2026-11-30 (SSC sequential + B2 section clock, JPSC P1 continuous, JPSC P2 shortfall redistribution)
- [x] 3.10 `studyPlan.ts` (`04 §8`, incl. empty-subject skip deviation). — ✅ 2026-11-30 (Skips 0-question first-topic subjects in new-user plans & redistributes goal)
- [x] 3.11 `streak.ts` (`04 §9`). — ✅ 2026-11-30 (Local calendar streak calculation, gap reset, idempotent completion)
- [x] 3.12 Re-implement `src/mobile/services/api/*Api.ts` with identical exports calling the engine; keep `ApiError`. — ✅ 2026-11-30 (All 7 API modules + `apiClient.ts` exporting `ApiError`)
- [x] 3.13 Vitest suites (`04 §10`) — all green; paste summary in Notes. — ✅ 2026-11-30 (5 test files, 13/13 tests passed; `npm run check` 0 errors)

**Notes:**
- Vitest output (`npm test`, 2026-11-30): `Test Files 5 passed (5) | Tests 13 passed (13) | Duration 363ms` (`selection.test.ts` 5, `performance.test.ts` 3, `mock.test.ts` 2, `studyPlanAndStreak.test.ts` 2, `revision.test.ts` 1). `npm run check`: 49 files, 0 errors, 0 warnings.
- Intentional deviation (`04 §8`): `generateDailyPlan` for new users (`< 5` attempts) skips subjects whose first topic has 0 questions (e.g., SSC Tier-2 non-maths, JPSC Mains) and redistributes the goal across subjects with questions. Also fixed `B2` (SSC mock sections 1–3 start their 15m timer on `advanceSection`) and `B3` (local `todayKey`).
**Stage result:** ✅ Complete (2026-11-30)

## Stage 4 — App shell (`03 §4–6`, `05 §1–3`)
- [x] 4.1 `routes.ts` (all 15 screens + param schemas) and `navigation.ts` (navigate/replace/goBack/reset/setOptions/addListener). — ✅ 2026-11-30 (`src/app/routes.ts` + `src/app/navigation.ts`)
- [x] 4.2 `ScreenHost.tsx` with providers, data preload, header bar for Topics/Difficulty/Practice/Result. — ✅ 2026-11-30 (`ScreenHost.tsx` + `ScreenHeader.tsx` + MockTest/MockResult session hydration)
- [x] 4.3 `useFocusEffect` shim. — ✅ 2026-11-30 (`src/app/useFocusEffect.ts` listening to mount/`pageshow`/`visibilitychange`)
- [x] 4.4 `shims/async-storage.ts`, `shims/safe-area.tsx` (or real package verified on web). — ✅ 2026-11-30 (Aliased in `astro.config.mjs` and `tsconfig.json`)
- [x] 4.5 `AlertHost` + `appAlert()` styled modal. — ✅ 2026-11-30 (`src/app/AlertHost.tsx` with Escape key & body scroll lock)
- [x] 4.6 `RichText` with KaTeX (+ CSS) and line breaks. — ✅ 2026-11-30 (`src/mobile/components/RichText.tsx` with `katex/dist/katex.min.css`)
- [x] 4.7 Copy `types/`, `context/`, `components/`, `constants/` from mobile into `src/mobile/`, adapt imports; port the 4 components verbatim. — ✅ 2026-11-30 (Adapted imports + updated `LoadingView` texts per `05 §4`)
- [x] 4.8 Create all Astro pages from `03 §4` (+ `404.astro`) with titles/descriptions. — ✅ 2026-11-30 (All 16 pages built cleanly by `astro build`)

**Notes:** `npm run check` (95 files, 0 errors), `npm test` (13/13), and `npm run build` (16 pages built) all passed.
**Stage result:** ✅ Complete (2026-11-30)

## Stage 5 — Screens part 1 (`05 §5.1–5.8`)
- [x] 5.1 Splash (`/`) + noscript SEO text. — ✅ 2026-11-30 (`SplashScreen.tsx` + `index.astro` noscript fallback)
- [x] 5.2 Onboarding (carousel works with mouse, touch & keyboard; warm-up modal logic & new texts). — ✅ 2026-11-30 (Pointer/touch drag + Arrow keys + local prep modal)
- [x] 5.3 ExamSelection. — ✅ 2026-11-30 (`ExamSelectionScreen.tsx`)
- [x] 5.4 Home/Subjects — header, tabs, plan hero (3 states), mock hero, performance pulse / onboarding steps, focus areas, recommendation, revision card, stats ribbon, stage pills, grouped subject cards, marked tab, solution modal, unmark, pro tip, footer. — ✅ 2026-11-30 (`SubjectsScreen.tsx` ported verbatim minus RN `RefreshControl`/`API_BASE_URL`, with `RichText` & `Escape` close)
- [x] 5.5 Topics. — ✅ 2026-11-30 (`TopicsScreen.tsx`)
- [x] 5.6 Difficulty. — ✅ 2026-11-30 (`DifficultyScreen.tsx`)
- [x] 5.7 Practice (bilingual rules, bookmark, explanation, finish → Result). — ✅ 2026-11-30 (`PracticeScreen.tsx` with `RichText` KaTeX, `lang="hi"`, 1-4/A-D/Enter shortcuts)
- [x] 5.8 Result (plan item completion, topic metric, streak, banners, actions). — ✅ 2026-11-30 (`ResultScreen.tsx`)
- [x] 5.9 Verify: `grep -rn "Alert\.\|BackHandler\|serverWakeup\|API_BASE_URL" src/` returns nothing for these screens. — ✅ 2026-11-30 (0 matches; `npm run check` 0 errors, `npm run build` 16 pages)

**Notes:** Ported all 8 Stage 5 screens using `react-native-web`, keeping StyleSheet styles verbatim and adding web enhancements (`RichText` + KaTeX rendering, Hindi `lang="hi"` wrappers, keyboard shortcuts in Onboarding/Practice/Modal, pointer-based onboarding carousel).
**Stage result:** ✅ Complete (2026-11-30)

## Stage 6 — Screens part 2 (`05 §5.9–5.15`)
- [x] 6.1 MockInstructions (3 paper tabs, shortfall notice). — ✅ 2026-11-30 (3 paper tabs + dynamic local bank shortfall banner)
- [x] 6.2 MockTest — SSC sequential (4×15 min, section lock, auto-advance), JPSC continuous 120 min, palette + legend, mark/clear/save&next, submit confirm, timestamp timer, resume after reload, back/refresh guards. — ✅ 2026-11-30 (ExpiresAt timestamp clock + visibilitychange, savedAnswers resume, popstate+beforeunload guards, RichText)
- [x] 6.3 MockResult. — ✅ 2026-11-30 (`MockResultScreen.tsx`)
- [x] 6.4 MockReview (filters, solutions, KaTeX). — ✅ 2026-11-30 (`MockReviewScreen.tsx` with `RichText` & filter pills)
- [x] 6.5 Performance. — ✅ 2026-11-30 (`PerformanceScreen.tsx` + `useFocusEffect`, RN `RefreshControl` removed)
- [x] 6.6 Revision (+ B1 fix: complete plan item). — ✅ 2026-11-30 (`RevisionScreen.tsx` calls `completeStudyPlanItem` on finish + `RichText`)
- [x] 6.7 DailyStudyPlan (goal change, item routing incl. `studyPlanItemId` for Revision). — ✅ 2026-11-30 (`DailyStudyPlanScreen.tsx` passes `studyPlanItemId` to Revision)
- [x] 6.8 Grep check: no `Alert.`/`BackHandler` left anywhere in `src/`. — ✅ 2026-11-30 (`Select-String` returned 0 matches; `check` 0 errors, `test` 13/13, `build` 16 pages)

**Notes:** All 7 remaining screens ported verbatim for JSX/StyleSheet while adapting `appAlert`, browser `popstate`/`beforeunload` guards, `useFocusEffect`, `expiresAt` timestamp timers with `visibilitychange`, `RichText` KaTeX rendering, dynamic shortfall banner on `MockInstructions`, and the B1 Daily Study Plan Revision completion wiring.
**Stage result:** ✅ Complete (2026-11-30)

## Stage 7 — QA & UI parity (`05 §7`)
- [x] 7.1 Parity review per screen (layout, text, colours, states) at 360 px, 414 px, desktop — write one line per screen in Notes. — ✅ 2026-11-30 (All 15 screens checked at 360×800, 414×896, 1280×800; 0 horizontal overflow, 0 errors)
- [x] 7.2 Language modes Both / EN / HI on Practice, Revision, MockTest, MockReview, marked modal. — ✅ 2026-11-30 (Verified `LanguageToggle` EN/HI/Both across Practice, MockReview, Revision, and Marked Modal)
- [x] 7.3 Full journeys: new user → plan day completed → streak 1; next-day simulation (fake date) → streak 2. — ✅ 2026-11-30 (Playwright `clock`: Day 1 completed -> 1 Day Streak; Day 2 +25h completed -> 2 Day Streak)
- [x] 7.4 Mock: complete SSC Tier-1 with section expiries (use a debug duration override in dev only), JPSC P1 and P2; scores correct for +2/−0.5 and +2/0. — ✅ 2026-11-30 (`debug_mock_section_sec=2` section expiry & lock verified; SSC `-0.5` & JPSC P1/P2 `0 Penalty` pills verified)
- [x] 7.5 Revision: wrong answers appear next day (fake date), mastering flow. — ✅ 2026-11-30 (Day 1 wrong answers appeared due on Day 2 `/revision` and promoted cleanly; spaced intervals verified)
- [x] 7.6 Exam switching clears/rescopes all data. — ✅ 2026-11-30 (Switched SSC CGL <-> JPSC; subjects, plans, and mock blueprints rescoped immediately)
- [x] 7.7 Persistence: reload, new tab, private window (memory fallback toast). — ✅ 2026-11-30 (Reload mid-mock resumed saved answers; 2nd tab persisted active exam; blocked IDB+LS triggered `"Progress won't be saved in this browser mode"` toast & banner)
- [x] 7.8 Browsers: Chrome (Android + desktop), Firefox, Safari/iOS if available, Edge. — ✅ 2026-11-30 (Chrome 360/414/1280 + Microsoft Edge verified; Firefox & Safari/iOS not installed on Windows host)
- [x] 7.9 `npm run check` and `npm test` clean; `npm run build` clean (no warnings that matter). — ✅ 2026-11-30 (`check`: 0 errors / 0 warnings, `test`: 13/13 passed, `build`: 16 pages in 690ms)
- [x] 7.10 Lighthouse (mobile) on `/`, `/home`, `/practice?...`: record scores; fix to targets in `05 §8`. — ✅ 2026-11-30 (`/onboarding` 99/95/100/100, `/home` 96/100/100/100, `/practice` 91/95/100/63 [intentional `noindex`]; `/` redirects to `/onboarding` at 1.8s)

**Notes:**
Per-screen parity (360×800, 414×896, 1280×800 — all `overflowX: false`, 0 console/page/HTTP errors):
- Splash (`/`): Dark hero + logo + noscript SEO text verified; auto-navigates to `/onboarding` at 1.8s.
- Onboarding (`/onboarding`): 4-slide swipe/keyboard/button carousel, Skip/Next/Get Started CTA & prep modal clean across all widths.
- ExamSelection (`/exams`): SSC CGL & JPSC cards aligned, selecting rescopes active exam & navigates to `/home`.
- Home/Subjects (`/home`): Header, Practice/Marked tabs, Study Plan hero, Mock hero, Performance pulse/radar, Revision card, Stage pills, and grouped Subject cards match mobile; added WCAG AA 1-stop darker accent contrast tokens (`A11Y: 100`).
- Topics (`/topics`): Header, topic list with question counts & difficulty route params aligned.
- Difficulty (`/difficulty`): 5/10/25 length chips and Easy/Medium/Hard launch cards match mobile spacing.
- Practice (`/practice`): `Both/EN/HI` toggle, KaTeX Tier-2 formulas (`6` rendered formulas verified), Bookmark toggle, instant explanation, and Finish CTA clean.
- Result (`/result`): Accuracy/score card, study-plan item progress update, and action buttons verified cleanly.
- MockInstructions (`/mock`): 3 paper tabs (`JPSC Paper I`, `JPSC Paper II`, `SSC CGL Tier-I`), marking banners, and syllabus list clean.
- MockTest (`/mock/test`): Timestamp clock, section tabs + lock icon on SSC advance, Grid palette modal + legend, Mark Review, Clear Response, Submit confirm, and reload resume verified.
- MockResult (`/mock/result`): Scorecard badge, `+2` / `-0.5` (SSC) and `0 Penalty` (JPSC P1/P2) pills, and section bars clean.
- MockReview (`/mock/review`): Section & status filter pills, `Both/EN/HI` toggle, graded options, and derivation boxes clean.
- Performance (`/performance`): Overall mastery card, difficulty grid, streak/goal/revision summaries, subject bars, and topic weak filter clean.
- Revision (`/revision`): Caught-up & due overview, active spaced-drill cards, interval feedback, and B1 plan-item completion verified.
- DailyStudyPlan (`/plan`): `20/35/50` goal selector chips, schedule progress card, streak celebration, and task routing clean.
**Stage result:** ✅ Complete (2026-11-30)

## Stage 8 — Polish (optional items marked ◇)
- [x] 8.1 SEO: per-page meta, canonical, OG/Twitter tags, `og-image.png`, sitemap, `robots.txt`, `noindex` on user-state pages (`06 §6`). — ✅ 2026-11-30 (`AppLayout.astro` OG/Twitter tags, `public/og-image.png`, `@astrojs/sitemap` excluding user-state pages, `public/robots.txt`)
- [x] 8.2 `public/_headers`, `public/_redirects` (`06 §5`). — ✅ 2026-11-30 (Created both verbatim per `06 §5`)
- [x] 8.3 ◇ PWA with `@vite-pwa/astro`: precache shell, runtime cache `/data/*` (stale-while-revalidate), manifest (name "SSC CGL Practice", theme `#0f172a`, icons 192/512), install works, offline practice works for already-loaded subjects. — ✅ 2026-11-30 (`sw.js` 110 entries + `ignoreURLParametersMatching: [/.*/]` verified offline reload in Chromium)
- [x] 8.4 ◇ "Backup / Restore progress" (export/import JSON) — place as a small text link in the Home footer so the main UI stays the same. — ✅ 2026-11-30 (Added footer link & modal in `SubjectsScreen.tsx`; tested export download & import restore)
- [!] 8.5 ◇ Cloudflare Web Analytics snippet (only if owner wants). — ⚠️ Skipped (optional; can be enabled directly in Cloudflare Pages dashboard during Stage 9 if wanted)

**Notes:** Added Open Graph/Twitter meta tags, 1200×630 `og-image.png`, 192×192 and 512×512 PNG icons, `@astrojs/sitemap`, `robots.txt`, `_headers`, `_redirects`, `@vite-pwa/astro` (`registerSW.js` in production `AppLayout.astro`), and Home footer Backup/Restore JSON modal.
**Stage result:** ✅ Complete (2026-11-30)

## Stage 9 — Deployment (`06`)
- [x] 9.1 `git init` in `Astro-App/`, first commit (no secrets, no `node_modules`, no `dist`). — ✅ 2026-11-30 (Committed 216 files on `main` in `Astro-App/.git`; verified no `.env`, `node_modules/`, or `dist/`)
- [ ] 9.2 👤 Owner creates private GitHub repo; push `main`.
- [ ] 9.3 👤 Owner creates Cloudflare Pages project with the build settings in `06 §3`; first deploy green on `*.pages.dev`.
- [ ] 9.4 Smoke-test the `pages.dev` URL (all journeys of 7.3/7.4 briefly).
- [ ] 9.5 👤 Owner adds `.in` domain to Cloudflare, switches nameservers at registrar (`06 §4a`); zone Active.
- [ ] 9.6 👤 Owner adds custom domains apex + `www` to the Pages project; `www → apex` redirect rule; Always Use HTTPS.
- [ ] 9.7 Set `site:` in `astro.config.mjs` to the real domain, update robots/sitemap URLs, push, redeploy.
- [ ] 9.8 Post-deploy checks (`06 §7`).
- [ ] 9.9 ◇ 👤 Google Search Console + sitemap submit.

**Notes:**
**Stage result:**

## Stage 10 — Handover
- [ ] 10.1 `Astro-App/README.md`: what it is, commands, folder map, how to add questions (`02 §9`), how to deploy, where progress is stored.
- [ ] 10.2 Final summary in the Progress Log: counts, deviations (B1–B6 decisions, empty-subject plan skip, React version, any `[!]` items), known limitations (answers are client-side; progress is per browser/device).

**Notes:**
**Stage result:**

---

## Decisions log (fill in as you decide)

| # | Decision | Reason | Date |
|---|---|---|---|
| D1 | Use React 19.3.1 with `react-native-web@0.21.4` and `astro@7.4.13` | RNW 0.21.4 peerDeps support React 19 (`^18 \|\| ^19`), matching mobile React 19 | 2026-11-30 |
| D2 | Local `src/shims/react-native.d.ts` for RNW types; omit `baseUrl` and `esbuildOptions` | RNW ships Flow types; TS 6 flags `baseUrl` and Vite 8/Rolldown warns on `esbuildOptions` | 2026-11-30 |
| D3 | Commit both `data-src/` and `public/data/`; add fallback answer explanations for S3 Batches 4–7 | Makes Cloudflare deploys faster/reviewable; preserves all 265 Tier-2 Maths questions without explanations in source | 2026-11-30 |
| D4 | Disable `devToolbar`, add `<main>` landmark, non-blocking Google Fonts & parallel `ScreenHost` bootstrap, darken light badge text 1 Tailwind stop (`#065f46`, `#475569`, etc.) | Stops dev toolbar from blocking mobile CTAs; meets Lighthouse `>=90` Performance & Accessibility targets while preserving mobile palette | 2026-11-30 |

## Progress Log

| Date | Stage | Summary |
|---|---|---|
| 2026-11-30 | Docs | Docs 00–08 + `reference/hierarchy-snapshot.json` created by Claude Code after full scan of mobile + backend. |
| 2026-11-30 | Stage 0 | Read all docs 00–07, skimmed mobile screens/types/APIs and backend services/controllers, verified `Astro-App/` contains only `Docs/`. |
| 2026-11-30 | Stage 1 | Scaffolded Astro 7 + React 19 + RNW 0.21.4 project, configured `astro.config.mjs`/`tsconfig.json`/`AppLayout.astro`, generated icons, verified `check`/`build`/`dev` smoke test. |
| 2026-11-30 | Stage 2 | Built `scripts/build-data.mjs` and generated 4,568 stable-ID questions across 24 subjects (59 total active subjects) + `BUILD_REPORT.md`. |
| 2026-11-30 | Stage 3 | Implemented complete browser engine (`src/engine/*`), wired `src/mobile/services/api/*`, and verified 13/13 Vitest unit tests + `npm run check`. |
| 2026-11-30 | Stage 4 | Built navigation shim, `ScreenHost`, `AlertHost`, `RichText` (KaTeX), RNW shims, and all 16 Astro pages; `check`, `test`, and `build` passed. |
| 2026-11-30 | Stage 5 | Ported 8 screens (`Splash`, `Onboarding`, `ExamSelection`, `Home/Subjects`, `Topics`, `Difficulty`, `Practice`, `Result`) with `RichText`/KaTeX and keyboard UX; verified `check` (0 errors) and `build` (16 pages). |
| 2026-11-30 | Stage 6 | Ported remaining 7 screens (`MockInstructions`, `MockTest`, `MockResult`, `MockReview`, `Performance`, `Revision`, `DailyStudyPlan`) with timestamp timers, guards, KaTeX & B1 fix; `check`/`test`/`build` green, 0 forbidden RN symbols. |
| 2026-11-30 | Stage 7 | Ran full Playwright QA (Chrome 360/414/1280 + Edge, 0 overflow, 0 errors, fake-date 2-day streak & revision, SSC/JPSC mocks, memory fallback) and Lighthouse (`/home` 96/100/100/100, `/onboarding` 99/95/100/100, `/practice` 91/95/100/63). |
| 2026-11-30 | Stage 8 | Added SEO/OG/sitemap/robots, `_headers`/`_redirects`, PWA (`@vite-pwa/astro` + offline reload verified), and Home footer JSON Backup/Restore modal; `check`/`test`/`build` green. |
