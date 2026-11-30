# 03 — Target Architecture (Astro + React + react-native-web, static, no backend)

## 1. Key decisions

| Decision | Choice | Why |
|---|---|---|
| Framework | **Astro** (latest stable), `output: 'static'` | Static HTML/JS, free Cloudflare Pages hosting, per-page SEO meta |
| UI runtime | **React** islands via `@astrojs/react`, every screen mounted with `client:only="react"` | Screens are fully interactive; no SSR needed (avoids `window` issues) |
| UI parity | **`react-native-web`** aliased as `react-native` | Re-use the mobile screens' JSX **and** `StyleSheet` styles almost verbatim ⇒ same look with least risk |
| Routing | **Astro multi-page** (one `.astro` page per mobile screen) + a tiny **navigation shim** giving screens the same `navigation` / `route` props | Real URLs, browser back works, deep links/bookmarks, screens unchanged |
| Data | Static JSON under `/data/` (see `02_DATA_MIGRATION.md`), lazy-loaded per subject, cached in memory | No backend, small fetches |
| User state | **IndexedDB** (via `idb-keyval`) for big collections + `localStorage` for small prefs, behind one `storage` module | Survives reloads, no account needed |
| Business logic | `src/engine/*` = 1:1 port of backend services (`04_LOCAL_ENGINE_SPEC.md`) | Same behaviour |
| API layer | Keep `src/services/api/*Api.ts` with **identical function names, params and return types**, now calling the engine | Screens need no logic changes |
| Hosting | Cloudflare Pages (free), custom `.in` domain | `06_DEPLOYMENT_CLOUDFLARE.md` |
| Offline (optional, Stage 8) | `@vite-pwa/astro` service worker | Onboarding promises "Offline-Friendly" |

> If `react-native-web` cannot be made to work with the chosen React version within reasonable effort, fallback = rewrite each screen in plain React DOM + CSS Modules, converting each `StyleSheet` key 1:1 into a CSS class (RN numbers → px, `paddingHorizontal` → `padding-left/right`, flex defaults: RN `View` = `display:flex; flex-direction:column; position:relative;`). Record the decision in the checklist.

## 2. Package setup

```bash
cd Astro-App
npm create astro@latest . -- --template minimal --typescript strict --no-git --install
npx astro add react          # @astrojs/react, react, react-dom
npm i react-native-web idb-keyval katex
npm i -D @types/react @types/react-dom
# later (Stage 8): npx astro add sitemap ; npm i -D @vite-pwa/astro
```

React version: prefer the same major as mobile (19.x). Check `npm view react-native-web peerDependencies`; if it does not accept React 19, pin `react@18.3.1 react-dom@18.3.1` and note it.

`astro.config.mjs`:

```js
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://YOUR-DOMAIN.in',          // replace with the real .in domain
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },          // /practice/index.html → /practice
  integrations: [react()],
  vite: {
    resolve: {
      alias: { 'react-native': 'react-native-web' },
      extensions: ['.web.tsx', '.web.ts', '.tsx', '.ts', '.web.js', '.js', '.jsx', '.json'],
    },
    define: { __DEV__: JSON.stringify(process.env.NODE_ENV !== 'production'), global: 'globalThis' },
    optimizeDeps: { include: ['react-native-web'], esbuildOptions: { resolveExtensions: ['.web.js', '.js', '.ts', '.tsx'] } },
    ssr: { noExternal: ['react-native-web'] },
  },
});
```

`tsconfig.json`: `"jsx": "react-jsx"`, `"paths": { "react-native": ["./node_modules/react-native-web"] }`, add a `src/env.d.ts` with `declare const __DEV__: boolean;`.

## 3. Folder structure

```
Astro-App/
├── Docs/                         (these docs)
├── data-src/                     raw question sources copied from backend (02 §2) + BUILD_REPORT.md
├── scripts/
│   └── build-data.mjs            data pipeline → public/data
├── public/
│   ├── data/                     generated JSON (hierarchy, manifest, questions/*)
│   ├── logo.png                  copied from mobile/src/assets/logo.png (also make favicon + og image)
│   ├── favicon.svg / favicon.ico / apple-touch-icon.png
│   ├── robots.txt
│   ├── _headers                  Cloudflare headers (06 §5)
│   └── _redirects                Cloudflare redirects (06 §5)
├── src/
│   ├── env.d.ts
│   ├── layouts/AppLayout.astro   <html>, meta, fonts, global CSS, phone-width container
│   ├── styles/global.css         reset, body bg #0f172a, Noto Sans Devanagari, scrollbar, focus rings
│   ├── pages/                    one page per screen (§4)
│   ├── app/
│   │   ├── ScreenHost.tsx        providers + navigation shim + renders the screen
│   │   ├── routes.ts             screen name ⇄ URL path ⇄ param (de)serialisation
│   │   ├── navigation.ts         navigate / replace / goBack / reset
│   │   ├── useFocusEffect.ts     shim for @react-navigation useFocusEffect
│   │   └── AlertHost.tsx         replacement for Alert.alert (modal), exported `appAlert()`
│   ├── shims/
│   │   ├── async-storage.ts      AsyncStorage API over localStorage (getItem/setItem/removeItem)
│   │   └── safe-area.tsx         SafeAreaProvider + useSafeAreaInsets (env(safe-area-inset-*))
│   ├── mobile/                   ported code (same relative layout as mobile/src)
│   │   ├── components/           AppButton, ErrorView, LanguageToggle, LoadingView (+ RichText, ConfirmModal)
│   │   ├── constants/config.ts   APP_CONFIG only (no API URLs)
│   │   ├── context/              ExamContext, LanguageContext (unchanged; use shim AsyncStorage)
│   │   ├── screens/              15 screens ported (05_SCREENS_UI_SPEC.md)
│   │   ├── services/api/         same 7 modules + same exports, now calling the engine
│   │   ├── types/                copied verbatim from mobile/src/types
│   │   └── utils/
│   └── engine/                   browser port of the backend (04_LOCAL_ENGINE_SPEC.md)
│       ├── data.ts               fetch + cache hierarchy & subject question files
│       ├── storage.ts            IndexedDB/localStorage persistence layer
│       ├── ids.ts, dates.ts, random.ts
│       ├── selection.ts          selectPracticeQuestions
│       ├── practice.ts           evaluateAnswer, toggleMarkQuestion
│       ├── mock.ts               startMockTest, saveMockAnswer, advanceMockSection, submitMockTest, getMockTestReview, getMarkedQuestions
│       ├── mockBlueprints.ts     SSC Tier-1, JPSC Paper-1, JPSC Paper-2
│       ├── performance.ts        recordPracticeAttempt, recordMockTestAttempts, getUserPerformance, getRecommendedPractice, getTopicPerformance
│       ├── revision.ts           recordMistakeForRevision, getRevisionSummary, startRevisionSession, processRevisionAnswer, getRevisionStats
│       ├── studyPlan.ts          generateDailyPlan, getTodayPlan, getPlanProgress, startDailyPlan, completePlanItem, updateDailyGoal
│       └── streak.ts             getStudyStreak, recordDailyGoalCompletion
├── tests/                        vitest unit tests for engine (Stage 3)
├── astro.config.mjs, package.json, tsconfig.json, README.md
```

Copy `mobile/src/**` into `src/mobile/**` first, then adapt (keeps diffs readable against the original).

## 4. Routes (screen ⇄ URL)

| Mobile screen | Astro page | URL | Params (query string) |
|---|---|---|---|
| Splash | `src/pages/index.astro` | `/` | – |
| Onboarding | `onboarding.astro` | `/onboarding` | – |
| ExamSelection | `exams.astro` | `/exams` | – |
| Subjects (home) | `home.astro` | `/home` | – |
| Topics | `topics.astro` | `/topics` | `subjectId, subjectName` |
| Difficulty | `difficulty.astro` | `/difficulty` | `subjectId, topicId, topicName, totalQuestions?, targetQuestions?` |
| Practice | `practice.astro` | `/practice` | `subjectId, topicId, topicName, difficulty, questionCount?, studyPlanItemId?, examId?` |
| Result | `result.astro` | `/result` | all `TestResultData` fields |
| MockInstructions | `mock/index.astro` | `/mock` | `examSlug?, paperSlug?` |
| MockTest | `mock/test.astro` | `/mock/test` | `session` (id) — `initialData` is loaded from storage, **not** the URL |
| MockResult | `mock/result.astro` | `/mock/result` | `session` (scoreSummary read from storage) |
| MockReview | `mock/review.astro` | `/mock/review` | `session` |
| Performance | `performance.astro` | `/performance` | – |
| Revision | `revision.astro` | `/revision` | `initialLimit?, studyPlanItemId?` (B1 fix) |
| DailyStudyPlan | `plan.astro` | `/plan` | – |
| (new) 404 | `404.astro` | – | link back to `/home` |

Each page is ~5 lines:

```astro
---
import AppLayout from '../layouts/AppLayout.astro';
import ScreenHost from '../app/ScreenHost';
---
<AppLayout title="Practice Test | SSC CGL & JPSC Practice" description="…">
  <ScreenHost screen="Practice" client:only="react" />
</AppLayout>
```

## 5. Navigation shim (`src/app/navigation.ts`, `routes.ts`, `ScreenHost.tsx`)

The mobile screens receive `({ navigation, route })`. Give them the same contract:

```ts
type ScreenName = keyof RootStackParamList;

navigation.navigate(name, params?)  // location.assign(buildUrl(name, params))
navigation.replace(name, params?)   // location.replace(buildUrl(name, params))
navigation.goBack()                 // history.length > 1 && same-origin referrer ? history.back() : location.assign('/home')
navigation.reset(...)               // location.replace(first route)
navigation.setOptions()             // no-op (headers are rendered by ScreenHost, see below)
navigation.addListener()            // returns no-op unsubscribe
route.params                        // parseParams(name, new URLSearchParams(location.search))
```

- `buildUrl` serialises params to the query string (numbers/booleans are restored by a per-screen param schema in `routes.ts`; drop `undefined`).
- **Special cases**: `MockTest` gets `{ initialData }` — in `navigate('MockTest', { initialData })` store nothing new (the engine already persisted the session in `startMockTest`) and navigate to `/mock/test?session=<initialData.sessionId>`; `ScreenHost` loads the session and rebuilds `initialData` (`mock.getStartResponse(sessionId)`) before rendering. `MockResult` likewise only needs `session`; `scoreSummary` comes from the stored session.
- **Native-stack headers**: for screens with a visible header in `AppNavigator.tsx` (Topics "Select Topic", Difficulty "Select Difficulty", Practice "Practice Test", Result "Test Summary" without back button) `ScreenHost` renders a header bar: bg `#0f172a`, white bold 18 px title, back chevron (`goBack`) except on Result.
- `useFocusEffect(cb)` shim: run `cb` on mount, on `pageshow` (bfcache restore) and on `visibilitychange` → visible. Import it from `src/app/useFocusEffect` in the ported screens (replace the `@react-navigation/native` import).
- Optional: add `<link rel="prefetch">` for likely next pages, or Astro `prefetch` config, to make page switches instant.

`ScreenHost.tsx` provider order (same as `mobile/App.tsx`): `SafeAreaProvider > ExamProvider > LanguageProvider > AlertHost > Screen`. It also waits for `engine.data.loadHierarchy()` before rendering screens that need it (show `LoadingView` meanwhile).

## 6. Layout & responsiveness (keep the mobile look)

- `AppLayout.astro` centers a **phone-width column**: `max-width: 520px; margin: 0 auto; min-height: 100dvh; background: #0f172a;` on desktop the outer `body` background is a darker `#060a14` so it looks like the app. Must work at 320 px width with no horizontal scroll.
- `Dimensions.get('window').width` is used for carousel slide width (Onboarding). On web this must be the **container width** (min(window.innerWidth, 520)), so implement it with `onLayout` / a `useContainerWidth()` hook instead of `Dimensions`.
- Scrolling: each screen root `View` → `flex:1` with `ScrollView`; make sure the page itself scrolls normally on mobile browsers (avoid nested 100vh traps; use `100dvh`).
- Fonts: system UI stack + `Noto Sans Devanagari` (Google Fonts, `display=swap`) for Hindi.
- Respect `prefers-reduced-motion` for animations.
- Tap targets ≥ 44 px, visible keyboard focus (`:focus-visible`), `cursor:pointer` on Touchables (RNW sets it for `TouchableOpacity`/`Pressable`).

## 7. Storage layer (`src/engine/storage.ts`)

```ts
// small prefs (sync, localStorage) — same keys as mobile so ExamContext/LanguageContext work unchanged
'@selected_exam_slug'   'ssc-cgl' | 'jpsc'
'@preferred_language'   'both' | 'en' | 'hi'

// collections (async, IndexedDB via idb-keyval; database 'ssc-practice', store 'kv')
'v1:attempts'       QuestionAttempt[]                       // append-only
'v1:revisions'      Record<questionId, QuestionRevision>
'v1:marked'         Record<questionId, MarkedQuestion>
'v1:mockSessions'   Record<sessionId, MockSession>          // keep latest 30, prune older COMPLETED
'v1:plans'          Record<`${examSlug}:${dateKey}`, DailyPlan>  // prune > 60 days
'v1:streak'         StudyStreak
'v1:meta'           { schemaVersion: 1, createdAt, lastOpenedAt }
```

- Load all keys once into an in-memory cache at app start (`storage.init()`), write-through on every change (`await set(key, value)`), wrap every read/write in try/catch; if IndexedDB is unavailable (private mode), fall back to localStorage, and if that fails, keep in memory and show a one-time small toast "Progress won't be saved in this browser mode".
- Schema version + `migrate()` function for future changes.
- Expose `exportProgress()` → JSON blob and `importProgress(json)` (used by an optional "Backup / Restore progress" entry, Stage 8).
- Multi-tab: listen to `BroadcastChannel('ssc-practice')` and reload cache when another tab writes (simple "invalidate & re-read").

## 8. Data loading (`src/engine/data.ts`)

- `loadHierarchy()` → fetch `/data/hierarchy.json?v=<manifest.version>` once; build maps `subjectsBySlug`, `topicsBySlug`, `topicsBySubject`, `subjectsByExam`.
- `loadSubjectQuestions(subjectSlug)` → fetch `/data/questions/<slug>.json?v=<hash>`; memoise the promise; build `questionsById`.
- `loadQuestionsForExam(examSlug)` → all subject files of that exam (mini mock, marked notebook).
- `getQuestionById(id)` → look up in loaded files; the engine knows `subjectId` of stored records (attempts, revisions, marked, sessions store `subjectId`) so it loads the right file first.
- Show `LoadingView` ("Loading question bank…") while fetching; on fetch failure show `ErrorView` with Retry (offline).

## 9. Security / privacy

- No secrets in the web app. Do **not** copy `backend/.env` or any MongoDB URI.
- No analytics cookies by default; Cloudflare Web Analytics (cookieless) is optional (Stage 8).
- All user data stays in the browser.
