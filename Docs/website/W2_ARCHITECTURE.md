> **V3 update:** app screens moved under `/app/` and all links go through `src/site/lib/routes.ts`. See `Docs/execution-plan/prompts/S02_app-routes-move.md`. The route table in §4 below is historical.

# W2 — Architecture (website)

Starting point: branch `desktop-ui` in `Astro-App/` with phase 1 complete and the tooling from the cancelled Stage D1 (Tailwind v4 via `@tailwindcss/vite`, the `@` alias, shadcn/ui in `src/components/ui`, `src/lib/utils.ts`, lucide-react, motion, recharts, sonner, cmdk, Fontsource fonts, the rewritten `global.css` and `AppLayout.astro`, and `/dev/kitchen-sink`). Read `03_ARCHITECTURE.md` for the phase-1 basics (static Astro, React islands, engine, navigation shim).

---

## 1. Stack (unchanged packages, new look)

Astro static (`output: 'static'`, `build.format: 'directory'`) · React 19 islands · Tailwind v4 · shadcn/ui · lucide-react · motion · recharts · cmdk · sonner · KaTeX · Fontsource (Inter, Noto Sans Devanagari, JetBrains Mono) · vitest (+ optional Playwright for e2e). Remove `@fontsource-variable/plus-jakarta-sans` in Stage W1. `react-native-web` is removed in Stage W8.

## 2. Rendering model: real website pages

Each route is an `.astro` page. **The header and footer are part of the page layout** (`SiteLayout.astro`). Marketing content (home sections, exam overview text, footer links) is **static HTML rendered at build time**, so it is crawlable and fast. Interactive or user-specific parts (dashboard data, practice, progress numbers, mock lists) are **React islands** (`client:only="react"` for progress-dependent parts; `client:visible` where useful).

```
SiteLayout.astro  (html, head, theme boot script, fonts, meta, skip link)
 ├─ <SiteHeader client:load />           React: mega menu, search (Ctrl K), language, theme, mobile sheet, badges
 ├─ <slot />                             page content: static sections + islands
 └─ <SiteFooter />                       static Astro component
ExamLayout.astro (no header/footer)     /mock/instructions, /mock/test
```

Shared state between islands on the same page (exam, language, theme, prefs) comes from the same contexts. Each island wraps itself in `<SiteProviders>` (Exam, Language, Theme, Prefs, Confirm, Tooltip). Contexts read localStorage synchronously on init, so all islands agree. Changes broadcast through a tiny event bus (`window.dispatchEvent(new CustomEvent('site:prefs'))`) plus the `storage` event, so the header language switch updates the practice island instantly.

Bootstrapping (from phase-1 `ScreenHost`): `initStorage()` and `loadHierarchy()` run once per page through a memoised `bootstrap()` promise in `src/site/lib/bootstrap.ts`. Every island awaits it. The memory-mode warning shows once as a toast plus a slim amber bar under the header.

## 3. Tokens

Replace the token block in `src/styles/global.css` with the **website tokens** from `prototype/styles.css` (`:root`, `[data-theme="dark"]`, and the `--cta`, `--cyan` additions). Keep the existing shadcn mapping, but point `--primary` at `--cta` (green) for buttons and add `--color-brand` (blue) for links, active states and outline buttons. Set the font stack to Inter + Noto Sans Devanagari (no Plus Jakarta). Expose every token through `@theme inline` so the classes `bg-brand`, `text-text-2`, `bg-cta`, `border-border`, etc. exist. Update the shadcn button/badge variants to W1 §7.

## 4. Routes

| Route | Page | Layout | Index? |
|---|---|---|---|
| `/` | **Home** (marketing, same for everyone; the user-aware hero shows "Continue your plan" when an exam is saved) | Site | yes |
| `/exams` | All exams (exam cards, categories, coming soon); choose the active exam | Site | yes |
| `/exam?slug=ssc-cgl\|jpsc` | **Exam page**: overview / syllabus & practice / mock tests / my progress (anchor tabs) | Site | yes (static per exam: also generate `/exam/ssc-cgl/` and `/exam/jpsc/` as static pages with real HTML for SEO; `?slug=` redirects to them) |
| `/home` | **My Dashboard** (all mobile home sections) | Site | noindex |
| `/subjects` | client redirect → `/exam/<active>/#syllabus` | – | – |
| `/topics?subjectId&subjectName[&topicId]` | Subject page: topic table + practice setup panel | Site | noindex |
| `/difficulty?…` | Practice setup as a full page (deep links) | Site | noindex |
| `/practice?…` | Practice session | Site | noindex |
| `/result?…` | Practice result | Site | noindex |
| `/plan` | Today's study plan | Site | noindex |
| `/revision?initialLimit&studyPlanItemId` | Revision | Site | noindex |
| `/mock[?examSlug&paperSlug]` | **Mock tests** (test rows, resume banner, attempts, trend) | Site | yes |
| `/mock/instructions?examSlug&paperSlug` | CBT instructions | Exam | noindex |
| `/mock/test?session=` | CBT exam | Exam | noindex |
| `/mock/result?session=` | Scorecard / analysis | Site | noindex |
| `/mock/review?session=` | Solutions | Site | noindex |
| `/performance` | Analytics | Site | noindex |
| `/bookmarks` | Bookmarked & marked questions | Site | noindex |
| `/settings` | Settings & data | Site | noindex |
| `/onboarding` | redirect → `/` (`_redirects` 301) | – | – |
| `/404` | Not found | Site | – |

- Extend `SCREEN_PATHS` / `RootStackParamList` / `NUMBER_FIELDS` in `routes.ts` with `Home` (`/`), `Exams`, `Exam`, `Dashboard` (= old `Subjects`, `/home`; keep the `Subjects` alias), `MockExamInstructions`, `Bookmarks`, `Settings`. Pages keep using `navigation.navigate(name, params)` from `navigation.ts`.
- **First-time users** (no saved exam): every CTA that needs an exam ("Start preparing", "My Dashboard", "Start now") opens the **Choose your exam** dialog (the two exam cards) and continues after the choice. `/home` without an exam redirects to `/exams`. Opening an exam page never changes the active exam by itself; its "Make this my exam" button (or starting practice/mock from it) does.
- `public/_redirects`: remove `/subjects /home 301`; add `/onboarding / 301`. The sitemap lists `/`, `/exams`, `/exam/ssc-cgl/`, `/exam/jpsc/` and `/mock`.

## 5. Folder structure

```
src/
  layouts/SiteLayout.astro  ExamLayout.astro           (AppLayout.astro → renamed/merged)
  styles/global.css                                     (website tokens)
  components/ui/                                        (shadcn, restyled)
  site/
    layout/  SiteHeader.tsx MegaMenu.tsx MobileMenu.tsx CommandPalette.tsx SiteFooter.astro
             ExamPickerDialog.tsx StorageBanner.tsx
    providers/ SiteProviders.tsx ThemeProvider.tsx PrefsProvider.tsx ConfirmProvider.tsx
    sections/  (static Astro where possible) Hero.astro HeroIllustration.astro StatsStrip.tsx
               PopularExams.astro MockSeries.astro SubjectGrid.tsx WhyUs.astro HowItWorks.astro CtaBand.astro
               ExamHeaderBand.astro AnchorTabs.tsx FactsTable.astro
    components/ SectionHead PillTabs ExamCard SeriesCard TestRow FeatureCard Breadcrumb StatCard
               ProgressRing Bar SubjectCard TopicTable PracticeSetupPanel QuestionCard OptionRow
               ExplanationBox RichText LanguageSwitch StatusBadge EmptyState ErrorState Kbd
               charts/ AreaTrend BarBySubject ScoreTrend DonutSplit ActivityHeatmap
    islands/   DashboardIsland ExamProgressIsland ExamSyllabusIsland SubjectIsland PracticeIsland
               ResultIsland PlanIsland RevisionIsland MockTestsIsland ScorecardIsland SolutionsIsland
               PerformanceIsland BookmarksIsland SettingsIsland HomeUserHero
    exam/      CBT (W4): ExamHeader ExamTimer SectionTabs QuestionPane PaletteGrid StatusLegend
               CandidatePanel SubmitSummaryDialog QuestionPaperDialog InstructionsSteps
               useExamSession useCountdown useFullscreen examStatus
    hooks/     useAsync useHotkeys useRefetchOnFocus useSiteCounts
    lib/       bootstrap.ts subjectMeta.ts (SUBJECT_METAS, PAPER_GROUP_COLORS, getDefaultMeta) format.ts search.ts
  engine/                                               (frozen) + insights.ts
  mobile/{types,context,services,constants,utils}       (kept; optional rename to src/core in W8)
```

The cancelled `src/desktop/` folder (only `dev/` so far) moves to `src/site/dev/` or is deleted. Keep `/dev/kitchen-sink` until W8, re-themed.

## 6. Header behaviour

- Nav badges from `useSiteCounts()`: streak (`getStudyStreak`), revision due (`getRevisionSummary`), plan progress (`getTodayStudyPlan`). Cached per page load and refreshed on `visibilitychange`.
- The mega menu's exam column switches its content on hover. Clicking an exam goes to its exam page. Clicking a subject goes to `/topics?…` (sets that exam active if different, after a confirm toast "Switched to JPSC").
- Command palette: pages, exams, subjects and topics of all exams, actions (Start today's plan, Start revision, Take mock, Switch exam, Toggle theme, Backup).
- Global shortcuts: `/` or Ctrl K search, `?` help, `g h` home, `g d` dashboard, `g m` mock tests, `g p` plan, `g r` revision, `g a` analytics.
- Theme: an inline script in `<head>` sets `data-theme` from `pref:theme` (light / dark / system) before paint.

## 7. Engine additions — `src/engine/insights.ts` (read-only) + `insightsApi.ts` + `tests/insights.test.ts`

| Function | Returns | Used by |
|---|---|---|
| `listMockSessions(examSlug?)` | newest first: `{ sessionId, examSlug, paperSlug, examTitle, status, startedAt, submittedAt?, durationMinutes, totalScore?, maxMarks?, accuracy?, totalCorrect?, totalWrong?, totalUnanswered?, currentSectionIndex, remainingSeconds }` | Mock tests page, dashboard recent mocks, best score, resume banner |
| `discardMockSession(sessionId)` | deletes only IN_PROGRESS sessions | Resume banner "Discard" |
| `getActivityCalendar(days = 84, examSlug?)` | `{ dateKey, attempted, correct }[]` by local date | Dashboard heat map |
| `getAccuracyTrend(days = 14, examSlug?)` | `{ dateKey, attempted, accuracy \| null }[]` | Dashboard, analytics |
| `getWeeklyDelta(examSlug?)` | `{ attemptedThisWeek, accuracyThisWeek, accuracyLastWeek }` | KPI deltas |
| `getRevisionLevelCounts(examSlug?)` | `{ due, levels: {1..4}, mastered }` | Revision ladder |
| `getSiteStats()` | `{ totalQuestions, perExam: { [slug]: { questions, subjects, papers } } }` from manifest + hierarchy (no user data) | Home stats strip, exam cards, footer |
| `resetAllProgress()` | resets all `STORAGE_KEYS` (keeps prefs) | Settings |

Filter by exam the way `performance.ts` does. Use local dates from `dates.ts`.

UI-only storage: `sessionStorage['practice:last']` (practice breakdown on the result page), `localStorage['mock:visited:<id>']`, `['mock:mode:<id>']` and `['mock:cursor:<id>']` (CBT, removed on submit). Prefs: `pref:theme`, `pref:textScale`, `pref:examAnswerMode` (`strict` default), `pref:examFullscreen`, `pref:examTimerWarnings`, `pref:mockFilter`.

## 8. Removal (Stage W8, only after parity is complete)

Delete `src/mobile/screens`, `src/mobile/components` (after moving `RichText`), `src/app/ScreenHost.tsx`, `AlertHost.tsx`, `useFocusEffect.ts`, `src/shims`, the RN aliases, `optimizeDeps`/`ssr.noExternal` for RNW, the `.web.*` extensions, unused `__DEV__`/`global` defines, and the kitchen-sink page. Run `npm uninstall react-native-web @fontsource-variable/plus-jakarta-sans`. `grep -rn "react-native" src astro.config.mjs package.json` must return 0.

## 9. Performance budget

Home must be mostly static HTML: JS ≤ 90 KB gzip (header island + stats). Other pages ≤ 180 KB, dashboard/analytics ≤ 230 KB with recharts lazy-loaded. KaTeX is loaded only when a string contains `$`. Preload only Inter latin; Devanagari loads on demand. The illustration is inline SVG (no image request).
