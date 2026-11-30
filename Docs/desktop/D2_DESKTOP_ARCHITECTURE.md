# D2 — Desktop Architecture

Current state (end of phase 1): Astro 7 static site, React 19 islands, `react-native-web` UI under `src/mobile/screens`, engine in `src/engine`, `ScreenHost.tsx` bootstraps storage, hierarchy and mock sessions, and `navigation.ts`/`routes.ts` map screen names to URLs. See `03_ARCHITECTURE.md`.

Phase 2 replaces only the presentation layer.

---

## 1. Target stack

| Concern | Choice |
|---|---|
| Framework | Astro (existing), `output: 'static'`, `build.format: 'directory'` |
| UI runtime | React 19 islands, `client:only="react"` |
| Styling | **Tailwind CSS v4** via `@tailwindcss/vite` (CSS-first config, `@theme` tokens) |
| Components | **shadcn/ui** (Radix primitives, code copied into the repo) |
| Icons | **lucide-react** |
| Animation | **motion** (`motion/react`) |
| Charts | **recharts** through shadcn `chart` |
| Command palette | **cmdk** through shadcn `command` |
| Toasts | **sonner** through shadcn `sonner` |
| Math | **katex** (existing) |
| Fonts | Fontsource variable packages (D1 §3) |
| Celebration | `canvas-confetti` (optional) |
| Tests | vitest (existing) + optional `@playwright/test` for the D4 §12 scenarios |

Not allowed: UI kits that need a server (Next.js-only libraries), CSS-in-JS runtimes, analytics SDKs, any network calls besides `/data/*`.

## 2. Install (Stage D1)

Install the latest stable versions, then pin the exact resolved versions in `package.json` (remove `^`).

```bash
# Tailwind v4
npm i tailwindcss @tailwindcss/vite

# shadcn/ui runtime deps (the CLI adds most of these itself)
npx shadcn@latest init        # React + Vite/Astro, CSS variables: yes, base colour: slate
npx shadcn@latest add button card badge tabs toggle-group dialog alert-dialog sheet popover tooltip \
  dropdown-menu select radio-group checkbox switch progress separator scroll-area table skeleton \
  command sonner avatar chart

# extras
npm i lucide-react motion recharts canvas-confetti
npm i @fontsource-variable/inter @fontsource-variable/plus-jakarta-sans \
      @fontsource-variable/noto-sans-devanagari @fontsource-variable/jetbrains-mono
npm i -D @types/canvas-confetti
```

shadcn on Astro needs:
- `tsconfig.json` → `"baseUrl"` is not allowed by our TS config (decision D2 in phase 1), so use `"paths": { "@/*": ["./src/*"] }`, which works with TS 6 module resolution `bundler`. Also add the alias in Vite: `resolve.alias['@'] = path.resolve(__dirname, 'src')`.
- `components.json` with `"tsx": true`, `"aliases": { "components": "@/components", "ui": "@/components/ui", "lib": "@/lib", "hooks": "@/hooks", "utils": "@/lib/utils" }`, `"tailwind": { "css": "src/styles/global.css", "cssVariables": true }`.
- If the CLI cannot detect the framework, choose the manual installation path from the shadcn docs for Vite and add the files by hand. Record what was done in the Decisions log.

## 3. Tailwind v4 + tokens

`astro.config.mjs`:

```js
import tailwindcss from '@tailwindcss/vite';
// …
vite: {
  plugins: [tailwindcss()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src'), /* keep RN aliases until Stage D8 */ } },
}
```

`src/styles/global.css` (replace the phase-1 file; keep KaTeX import in RichText):

```css
@import "tailwindcss";
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

:root {
  /* all tokens from D1 §2 (light) */
  --bg:#f5f6fa; --surface:#fff; --surface-2:#f1f3f9; --surface-3:#e9edf5;
  --border:#e3e7ef; --border-strong:#cfd6e3;
  --text:#0b1220; --text-2:#475467; --text-3:#8790a3;
  --brand:#4f46e5; --brand-hover:#4338ca; --brand-50:#eef2ff; --brand-100:#e0e7ff; --brand-200:#c7d2fe;
  /* … semantic, navy, cbt, exam … */

  /* shadcn variables mapped onto ours */
  --background: var(--bg); --foreground: var(--text);
  --card: var(--surface); --card-foreground: var(--text);
  --popover: var(--surface); --popover-foreground: var(--text);
  --primary: var(--brand); --primary-foreground: #fff;
  --secondary: var(--surface-2); --secondary-foreground: var(--text);
  --muted: var(--surface-2); --muted-foreground: var(--text-2);
  --accent: var(--brand-50); --accent-foreground: var(--brand);
  --destructive: var(--danger);
  /* --border is shared: shadcn uses the same name for the border colour */
  --input: var(--border-strong); --ring: var(--brand);
  --radius: 0.75rem;
}
[data-theme="dark"] { /* dark tokens from D1 §2 */ }

@theme inline {
  --color-bg: var(--bg); --color-surface: var(--surface); --color-surface-2: var(--surface-2); --color-surface-3: var(--surface-3);
  --color-border: var(--border); --color-text: var(--text); --color-text-2: var(--text-2); --color-text-3: var(--text-3);
  --color-brand: var(--brand); --color-brand-50: var(--brand-50); /* … every token … */
  --color-background: var(--background); --color-foreground: var(--foreground); --color-primary: var(--primary); /* shadcn set */
  --font-sans: "Inter Variable", "Noto Sans Devanagari Variable", system-ui, sans-serif;
  --font-display: "Plus Jakarta Sans Variable", "Inter Variable", "Noto Sans Devanagari Variable", sans-serif;
  --font-hi: "Noto Sans Devanagari Variable", "Inter Variable", sans-serif;
  --font-mono: "JetBrains Mono Variable", ui-monospace, monospace;
  --radius-lg: 16px; --radius-xl: 20px; --radius-2xl: 28px;
  --shadow-brand: 0 10px 24px -8px rgb(79 70 229 / .55);
}
```

The exact token values are in `prototype/styles.css` `:root` and `[data-theme="dark"]`. Copy every value from there.

## 4. Routes

Same URL style as phase 1: static pages, params in the query string. Existing URLs keep working.

| Route | Screen name (`routes.ts`) | Layout | Notes |
|---|---|---|---|
| `/` | `Landing` (replaces `Splash`) | Marketing | Static SEO HTML in the `.astro` page. A tiny inline script redirects returning users (exam saved) to `/home` before paint. |
| `/onboarding` | `Onboarding` | – | Keep the page as a client redirect to `/` and add `_redirects` `/onboarding / 301`. |
| `/exams` | `ExamSelection` | Focus (no sidebar) | |
| `/home` | `Subjects` (name kept for compatibility) | App shell | Dashboard |
| `/subjects` | `SubjectLibrary` **new** | App shell | Remove the `/subjects /home 301` line from `public/_redirects`. |
| `/topics?subjectId&subjectName` | `Topics` | App shell | Subject detail, topic table and practice setup panel |
| `/difficulty?…` | `Difficulty` | App shell | Kept for deep links: the same practice setup panel as a full page |
| `/practice?…` | `Practice` | App shell (sidebar auto-collapsed) | |
| `/result?…` | `Result` | App shell | |
| `/plan` | `DailyStudyPlan` | App shell | |
| `/revision?initialLimit&studyPlanItemId` | `Revision` | App shell | |
| `/mock?examSlug&paperSlug` | `MockInstructions` (now the hub) | App shell | Paper cards, resume banner, history |
| `/mock/instructions?examSlug&paperSlug` | `MockExamInstructions` **new** | Exam | CBT instruction pages before start |
| `/mock/test?session=` | `MockTest` | Exam (full screen) | D4 |
| `/mock/result?session=` | `MockResult` | App shell | Scorecard |
| `/mock/review?session=` | `MockReview` | App shell | Solutions |
| `/performance` | `Performance` | App shell | |
| `/bookmarks` | `Bookmarks` **new** | App shell | Was the "Marked Questions" tab on Home |
| `/settings` | `Settings` **new** | App shell | Exam, theme, language, text size, exam mode, backup/restore/reset, shortcuts |
| `/404` | – | Focus | |

Update `SCREEN_PATHS`, `RootStackParamList` (in `src/mobile/navigation/types.ts`), `NUMBER_FIELDS` and the sitemap filter (index: `/`, `/exams`, `/home`, `/subjects`, `/mock`, `/performance`, `/plan`, `/revision`; noindex: practice/result/mock test/result/review/instructions/bookmarks/settings).

## 5. Folder structure (new parts in bold)

```
src/
  pages/                       one .astro per route (thin: layout + island)
  layouts/
    AppLayout.astro            ← rewritten: <html data-theme>, fonts, meta, theme-boot script, no 520px column
  styles/global.css            ← Tailwind + tokens
  components/ui/               ← shadcn generated components (do not hand-edit except variants)
  lib/utils.ts                 ← shadcn cn()
  desktop/
    DesktopApp.tsx             ← island root: providers + layout switch + screen loader (replaces ScreenHost)
    providers/
      ThemeProvider.tsx        light | dark | system, pref key 'pref:theme'
      PrefsProvider.tsx        text size, exam answer mode, fullscreen, timer warnings
      ConfirmProvider.tsx      promise-based confirm() using AlertDialog (replaces appAlert)
    shell/
      AppShell.tsx             grid: Sidebar + Topbar + <main>
      Sidebar.tsx              brand, exam switcher, nav groups with live counts, streak card, settings
      Topbar.tsx               breadcrumbs, search trigger, language segmented, theme, shortcuts, avatar
      MobileNav.tsx            Sheet drawer < 1024 px
      CommandPalette.tsx       Ctrl/⌘ K
      ShortcutsDialog.tsx      "?" help
      FocusLayout.tsx          for /exams, /404
      ExamLayout.tsx           for /mock/instructions, /mock/test (no shell)
    components/
      PageHeader.tsx  SectionCard.tsx  StatCard.tsx  ProgressRing.tsx  Bar.tsx  Kbd.tsx  EmptyState.tsx
      ErrorState.tsx  SubjectCard.tsx  SubjectTile.tsx  TopicTable.tsx  PracticeSetupPanel.tsx
      QuestionCard.tsx  OptionRow.tsx  ExplanationBox.tsx  RichText.tsx  LanguageSwitch.tsx
      StatusBadge.tsx (WeaknessStatus → badge)  ExamBadge.tsx  Hero.tsx
      charts/ AreaTrend.tsx BarBySubject.tsx ScoreTrend.tsx DonutSplit.tsx ActivityHeatmap.tsx
    exam/                      CBT (D4): ExamHeader ExamTimer SectionTabs QuestionPane PaletteGrid
                               StatusLegend CandidatePanel SubmitSummaryDialog QuestionPaperDialog
                               useExamSession.ts useCountdown.ts useFullscreen.ts examStatus.ts
    screens/
      LandingScreen.tsx ExamSelectScreen.tsx DashboardScreen.tsx SubjectLibraryScreen.tsx
      SubjectDetailScreen.tsx PracticeSetupScreen.tsx PracticeScreen.tsx PracticeResultScreen.tsx
      StudyPlanScreen.tsx RevisionScreen.tsx MockHubScreen.tsx MockInstructionsScreen.tsx
      MockExamScreen.tsx MockScorecardScreen.tsx MockSolutionsScreen.tsx PerformanceScreen.tsx
      BookmarksScreen.tsx SettingsScreen.tsx NotFoundScreen.tsx
    hooks/
      useAsync.ts (load + error + retry)  useHotkeys.ts  useExam.ts (re-export)  useNav.ts
      useDashboardData.ts  useSidebarCounts.ts
    lib/
      subjectMeta.ts (SUBJECT_METAS, PAPER_GROUP_COLORS, getDefaultMeta, icon map)
      format.ts (numbers, dates "28 Nov 2026", durations "58 min", relative "yesterday")
      search.ts (index for the command palette)
  app/routes.ts, app/navigation.ts   ← extended
  engine/                       unchanged + **insights.ts**
  mobile/{types,context,services,constants,utils}   ← kept (renamed to src/core in Stage D8, optional)
```

Each `.astro` page:

```astro
---
import AppLayout from '../layouts/AppLayout.astro';
import DesktopApp from '../desktop/DesktopApp';
---
<AppLayout title="Dashboard — SSC CGL Practice" description="…" noindex={false}>
  <DesktopApp client:only="react" screen="Subjects" />
</AppLayout>
```

`DesktopApp`: runs `initStorage()` and `loadHierarchy()` in parallel (as `ScreenHost` does), shows the storage-mode warning toast if storage is in memory mode, wraps `ExamProvider`, `LanguageProvider`, `ThemeProvider`, `PrefsProvider`, `ConfirmProvider`, `TooltipProvider` and `Toaster`, picks the layout by screen, lazy-loads the screen module (`React.lazy`) and passes `{ navigation, route: { name, params } }` (same contract as phase 1, so `navigation.navigate('Practice', {...})` keeps working).

## 6. App shell behaviour

- **Sidebar** (264 px, navy): brand, then an exam switcher card showing the active exam's icon, name, stages and total question count for that exam (from `manifest`). Clicking it opens a dropdown with both exams and "Manage" → `/exams`. Switching runs `setActiveExam` and refreshes data, same as the mobile reset effect. Then the nav groups from the prototype with live counts: plan `completed/total tasks`, revision `dueCount` (red when > 0), bookmarks `totalMarked`. Below that, the streak card (current, longest, last 7 days dots) and Settings. Collapse toggle → 76 px icon rail with tooltips, persisted in `pref:sidebar`.
- **Top bar** (sticky 64 px): breadcrumbs, search button (opens the command palette), language segmented `Both | EN | हिं` (LanguageContext), theme toggle, shortcuts button, and a local avatar "AS" (initials of "Aspirant", no account).
- **Command palette** (Ctrl/⌘ K): groups Pages, Subjects (active exam), Topics (active exam; selecting one opens `/topics` with that topic preselected), Actions ("Start today's plan", "Start revision", "Take mock test", "Switch exam", "Toggle theme", "Backup progress"). Data comes from the hierarchy; no network.
- **Global shortcuts** (disabled while typing or while a dialog is open): `?` help, `g d` dashboard, `g s` syllabus, `g p` plan, `g r` revision, `g m` mocks, `g b` bookmarks, `g a` performance, `[` toggle sidebar.
- **Theme**: an inline `<script>` in `AppLayout.astro` `<head>` reads `pref:theme` and sets `document.documentElement.dataset.theme` before paint, so the page never flashes. `system` follows `prefers-color-scheme` and listens for changes.
- **Page transitions**: the shell stays mounted per page (MPA). Fade the content in with `motion` and avoid layout shift. Skeletons have the final dimensions.

## 7. Engine additions — `src/engine/insights.ts` (read-only helpers)

Expose them through a new `src/mobile/services/api/insightsApi.ts`. Write vitest tests in `tests/insights.test.ts` using the existing fixture helpers.

| Function | Returns | Used by |
|---|---|---|
| `listMockSessions(examSlug?)` | `MockSessionSummary[]`, newest first: `{ sessionId, examSlug, paperSlug, examTitle, status, startedAt, submittedAt?, durationMinutes (submitted − started, rounded), totalScore?, maxMarks?, accuracy?, totalCorrect?, totalWrong?, totalUnanswered?, currentSectionIndex, remainingSeconds (IN_PROGRESS only, from expiresAt) }` | Mock hub history, resume banner, dashboard "Recent mock tests", best score KPI |
| `discardMockSession(sessionId)` | `void` (deletes the session only if `IN_PROGRESS`; completed sessions are never deleted) | Resume banner "Discard" (with confirm) |
| `getActivityCalendar(days = 84, examSlug?)` | `{ dateKey, attempted, correct }[]` for each local day (oldest → newest), counting practice + mock attempts by `attemptedAt` local date | Dashboard heat map |
| `getAccuracyTrend(days = 14, examSlug?)` | `{ dateKey, attempted, accuracy: number \| null }[]` | Dashboard pulse chart, performance |
| `getWeeklyDelta(examSlug?)` | `{ attemptedThisWeek, accuracyThisWeek, accuracyLastWeek }` (weeks = last 7 local days vs the 7 before) | KPI deltas |
| `getRevisionLevelCounts(examSlug?)` | `{ due: number, levels: { 1: n, 2: n, 3: n, 4: n }, mastered: number }` from stored revisions (`due` = DUE items or SCHEDULED with `nextRevisionAt ≤ now`, the same rule as `getRevisionSummary`) | Revision "mastery ladder" |
| `resetAllProgress()` | `void` – writes defaults to every `STORAGE_KEYS` entry (keeps prefs) | Settings → Reset |

Filter attempts by exam the same way `performance.ts` already does. Use `todayKey()` / local dates from `dates.ts`. Do not mutate anything except in `discardMockSession` and `resetAllProgress`.

Two UI-only additions (no engine change):
- Practice writes `sessionStorage['practice:last'] = { topicId, items: [{ questionId, questionText, selected, correct, isCorrect, marks }] }` when it finishes. The practice result page reads it to show the question breakdown table if `topicId` matches. Otherwise the table is hidden.
- The CBT keeps `visited` question ids in `localStorage['mock:visited:<sessionId>']` (removed on submit) so "not visited / not answered" survives a reload.

New prefs (localStorage, via `PrefsProvider`): `pref:theme`, `pref:sidebar`, `pref:textScale` (`0.9 | 1 | 1.15`), `pref:examAnswerMode` (`strict` default | `autosave`), `pref:examFullscreen` (`true`), `pref:examTimerWarnings` (`true`). Include them in Settings and leave them out of the progress export.

## 8. What gets removed (Stage D8, only after the parity matrix is complete)

- `src/mobile/screens/**`, `src/mobile/components/**` (`RichText` logic moves to `src/desktop/components/RichText.tsx` first), `src/app/ScreenHost.tsx`, `src/app/AlertHost.tsx`, `src/app/useFocusEffect.ts` (replace with a `useRefetchOnFocus` hook in `src/desktop/hooks` that listens to `pageshow` and `visibilitychange`), `src/shims/**`, the RN aliases, `optimizeDeps`/`ssr.noExternal` for RNW, `.web.*` extensions and `__DEV__`/`global` defines if unused.
- `npm uninstall react-native-web`.
- `grep -rn "react-native" src/` must return 0.
- Optional: rename `src/mobile` → `src/core` and fix imports (`npm run check` must pass).

## 9. Performance budget

- Initial JS per page ≤ 180 KB gzip (the dashboard may reach 220 KB with recharts). Lazy-load recharts-based charts and KaTeX (import KaTeX only when a string contains `$`).
- Self-hosted fonts: preload only Inter latin 400–700. Devanagari and the others load on demand (`font-display: swap`).
- Each route keeps its own island. Do not build one giant SPA bundle.
- Question JSON loading stays exactly as phase 1 (per-subject, cache-busted).
