# 05 — Screens & UI Port Spec (same UI, same features)

**Rule:** copy each screen file from `mobile/src/screens/` to `src/mobile/screens/` and change **only** what this document lists. Keep JSX structure, texts, emojis, colours and the whole `StyleSheet.create` block. With `react-native-web` the styles render the same.

---

## 1. Global import changes (all screens/components)

| Mobile import | Web replacement |
|---|---|
| `react-native` | stays — Vite aliases it to `react-native-web` |
| `@react-navigation/native` → `useFocusEffect` | `../../app/useFocusEffect` |
| `@react-navigation/native-stack` types | keep the type names; define `NativeStackScreenProps` locally in `src/mobile/navigation/types.ts` as `{ navigation: AppNavigation; route: { name; params } }` |
| `react-native-safe-area-context` | `../../shims/safe-area` (or the real package if it works on web) |
| `@react-native-async-storage/async-storage` | `../../shims/async-storage` (alias in Vite) |
| `../services/serverWakeupService` | delete usages |
| `../constants/config` `API_BASE_URL` | delete usages (ErrorView host text) |

## 2. React Native APIs that do not work on web — required replacements

| API | Where used | Replacement |
|---|---|---|
| `Alert.alert(title, msg, buttons)` | MockTest (leave, section end, time up, submit errors), MockInstructions (start error), others | `appAlert(title, msg, buttons)` from `AlertHost.tsx`: a modal styled like the app (card `#131d33`, border `#334155`, buttons primary `#4f46e5`, destructive `#ef4444`, cancel outline). Same button semantics (`style: 'cancel' | 'destructive'`, `onPress`). Search the codebase: `grep -rn "Alert\." src/mobile` must return 0 after the port. |
| `BackHandler` | MockTest | Browser back during a test: push a history guard state on mount and listen to `popstate` → show the same "Leave Mock Test?" `appAlert`; also `beforeunload` warning while IN_PROGRESS. Remove listeners on unmount/submit. |
| `StatusBar` | many | no-op (fine to leave, RNW renders nothing) |
| `RefreshControl` | Home, Topics, Performance, DailyStudyPlan | remove the prop (data is local & refetched on focus). Optional: small "↻" refresh icon is NOT needed. |
| `Platform.OS === 'android'` paddings | headers | evaluates false on web; keep `insets.top` logic (insets = 0 on desktop). Verify headers don't look cramped; add `paddingTop: 12` fallback if needed. |
| `Dimensions.get('window').width` | Onboarding carousel | container width hook (see `03 §6`) |
| `FlatList horizontal pagingEnabled` | Onboarding | RNW supports it via CSS scroll-snap; verify swipe + `scrollToIndex`. If flaky, replace with a translateX carousel with swipe (pointer events) + same dots/Next behaviour. |
| `Modal` | Home (solution), Onboarding (warm-up), MockTest (palette, submit) | RNW `Modal` works; check focus trap & `Esc` closes non-critical modals; body scroll locked while open. |
| `Image source={require('../assets/logo.png')}` | if used | `import logo from '../assets/logo.png'` → `{ uri: logo.src ?? logo }` |
| `hitSlop`, `activeOpacity`, `elevation`, `shadow*` | everywhere | supported / ignored gracefully |

## 3. New shared components

- **`RichText`**: renders question/option/explanation strings. Handles `\n` line breaks and, when the string contains `$…$` or `$$…$$` (SSC Tier-2 Maths), renders math with **KaTeX** (`katex.renderToString`, `throwOnError: false`) inside a `<span>` (use `dangerouslySetInnerHTML` only on KaTeX output; escape other text). Import `katex/dist/katex.min.css` once. Use it in Practice, Revision, MockTest, MockReview, Home marked tab, solution modal. Keep the same `style` props for font size/colour.
- **`ConfirmModal` / `AlertHost`** (see §2).
- **`ScreenHeader`** for the 4 screens that had a native-stack header (`03 §5`).

## 4. Text changes (no server any more)

| Screen | Old text | New text |
|---|---|---|
| Splash | "Preparing Question Bank..." | keep |
| Onboarding warm-up modal | "Warming Up Cloud Server" / "Render free tier spins up…" / quotes mentioning Render & MongoDB / "Connecting to 2,387 questions & mock simulators..." | Show the modal **only if** `/data/hierarchy.json` is not loaded yet when "Get Started" is tapped. Title "Loading Question Bank", subtitle "Preparing subjects, topics and mock tests…", quotes: keep the 3 motivational ones, replace the 2 technical ones with "Loading bilingual explanations…" and "Setting up your mock test arena…"; footnote "Loading {manifest.totalQuestions} questions & mock simulators..." (real number). |
| Home loading | "Warming Up Study Arena" / "Connecting to live cloud question bank…" | "Loading Study Arena" / "Loading your question bank & progress…" |
| Home error | host + `adb reverse` tip | "Could not load the question bank. Check your internet connection and retry." |
| Home connection footer | server status | "📦 {totalQuestions} questions • Progress saved on this device" |
| Onboarding pill "📱 Offline-Friendly" | | keep (true after Stage 8 PWA; until then still acceptable) |

Everything else: **same wording**.

## 5. Screen-by-screen notes

### 5.1 Splash (`/`)
Same visuals. Logic: wait for `ExamContext.isLoaded` (localStorage, instant), also kick off `engine.data.loadHierarchy()` (no await), then after 1.2 s `replace('Onboarding')` if first time else `replace('Subjects')`. Add static SEO content in `index.astro` **outside** the island inside `<noscript>` (app name, short description, list of features) so crawlers see text.

### 5.2 Onboarding (`/onboarding`)
4 slides verbatim (badges, emojis, titles with `\n`, descriptions, pills), Skip, dots, Next/Get Started. See §2 (carousel) and §4 (modal). Keyboard: ← → keys switch slides.

### 5.3 ExamSelection (`/exams`)
Verbatim. Cards from `AVAILABLE_EXAMS`. Select ⇒ `setActiveExam` ⇒ `replace('Subjects')`.

### 5.4 Home / Subjects (`/home`) — largest screen (1,753 logic lines)
Port all sections listed in `01 §4` in the same order with the same conditions. Keep `SUBJECT_METAS`, `getDefaultMeta`, `PAPER_GROUP_COLORS`, stage grouping logic, exam-switch reset effect, optimistic unmark. Data calls stay the same API functions (now local). `useFocusEffect` refetch on focus.
Subject slug note: the web hierarchy uses `prelims-gs1-history` (not `jpsc-history`) so `SUBJECT_METAS['prelims-gs1-history']` applies. GS-II subjects whose slug has no meta (e.g. `prelims-gs2-identity`) use `getDefaultMeta` — same as mobile.

### 5.5 Topics (`/topics?subjectId&subjectName`)
Verbatim list + counts. Header "Select Topic". Topics with 0 questions: show as mobile does (count 0); tapping still navigates; Practice then shows the "Not enough questions" error — same as mobile.

### 5.6 Difficulty (`/difficulty?...`)
Verbatim (5/10/25 selector default 5, Easy/Medium/Hard cards). Optional improvement allowed: show per-difficulty available count from `topic.difficultyCounts` as a small muted line — only if it doesn't change layout; log it.

### 5.7 Practice (`/practice?...`)
Verbatim flow: load → question card (bilingual rules: `showHindi = (isBoth || isHindi) && hasHindi`, `showEnglish = !isHindi || !hasHindi`) → select option → `answerQuestion` → colours + explanation (EN/HI rules) → Next / Finish → `replace('Result', TestResultData)`. Bookmark button → `markQuestion`. Initial marked state from `getMarkedQuestions()`. Keyboard shortcuts (web bonus, non-visual): `1–4`/`A–D` select, `Enter` next.

### 5.8 Result (`/result?...`)
Verbatim. On mount: if `studyPlanItemId` ⇒ `completeStudyPlanItem(id, totalQuestions)` (keep), fetch topic performance, streak. Header "Test Summary" without back button; browser back from Result should go to Home (use `replace` when arriving, already the case).

### 5.9 MockInstructions (`/mock?examSlug&paperSlug`)
Verbatim `PAPERS` config (SSC Tier-1, JPSC Paper-1, JPSC Paper-2) incl. instructions arrays. Start ⇒ `startMockTest(...)` ⇒ `navigate('MockTest', { initialData })` (shim turns it into `/mock/test?session=`). Show the shortfall notice (`04 §7.1`) if the paper has < 100 questions. Errors via `appAlert`.

### 5.10 MockTest (`/mock/test?session=`)
Verbatim layout: header + timer, SSC section tabs / JPSC subject indicator, no-negative pill (JPSC), question meta bar, question, options, Clear Response, bottom cockpit, palette modal with legend (answered / not answered / marked / answered+marked / not visited), submit confirm modal with counts.
Web specifics:
- **Timer must be timestamp-based for both modes**: remaining = `expiresAt − Date.now()` of the current section (SSC) or session (JPSC), recomputed every second and on `visibilitychange` (tabs in background throttle `setInterval`). On reload, resume from stored session/answers.
- Section expiry (SSC) ⇒ `appAlert('Section time over', …)` ⇒ `advanceSection` ⇒ next section; last section expiry ⇒ auto-submit. JPSC expiry ⇒ auto-submit.
- Every answer/mark change calls `saveAnswer` (local, instant).
- Back/refresh/close guards (§2).
- Submit ⇒ `submitMockTest` ⇒ `navigate('MockResult', { sessionId, scoreSummary, examSlug, paperSlug })` → `/mock/result?session=`.

### 5.11 MockResult (`/mock/result?session=`)
Verbatim. Read `scoreSummary` from stored session. Buttons: Review Solutions ⇒ `/mock/review?session=`; Home.

### 5.12 MockReview (`/mock/review?session=`)
Verbatim filters (sections incl. fallback names, status tabs), colour-graded options, marks badge, solution box with `RichText`.

### 5.13 Performance (`/performance`)
Verbatim sections (`01 §3` row 13), subject filter pills, weak-only toggle, Practice buttons → `/practice?...`.

### 5.14 Revision (`/revision?initialLimit&studyPlanItemId`)
Verbatim states (loading, empty "no revision due", summary, session, finished). **B1 fix**: when the session finishes and `studyPlanItemId` is present, call `completeStudyPlanItem(studyPlanItemId, answeredCount)`.

### 5.15 DailyStudyPlan (`/plan`)
Verbatim (goal selector 20/35/50 → `updateDailyGoal`, progress hero, checklist with per-type icons/colours, sticky CTA). Item tap logic as in `handleStartItem` (REVISION → Revision **with `studyPlanItemId`**, MINI_MOCK → Practice `mini-mock/mixed`, others → Practice).

## 6. Components

Port `AppButton`, `ErrorView`, `LanguageToggle` (Both / EN / हिं, dark & light variants), `LoadingView` (incl. `isWarmup` variant) verbatim.

## 7. UI parity checklist (fill during Stage 6/7 review)

For every screen compare side-by-side with the Android app (or with the RN code if no device): layout order, texts, emojis, colours, font sizes/weights, border radius, spacing, states (loading / empty / error / success), navigation targets, bilingual behaviour in all 3 language modes, at widths 360 px, 414 px and desktop. Record result per screen in `07_TASKS_CHECKLIST.md` Stage 7.

## 8. Accessibility & web polish (do not change the look)

- `accessibilityRole="button"` / `accessibilityLabel` on icon-only Touchables (RNW maps to ARIA).
- `lang="hi"` on Hindi text spans (helps screen readers & font selection).
- Page `<title>` per route (from the Astro page).
- Lighthouse targets: Performance ≥ 90 (mobile), Accessibility ≥ 90, Best Practices ≥ 95, SEO ≥ 95.
