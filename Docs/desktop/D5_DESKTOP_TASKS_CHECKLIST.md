# D5 — Desktop Redesign Task Checklist (Antigravity updates this file)

**How to mark progress**
- Done and verified: `- [x] D3.4 … — ✅ 2026-12-01 (evidence: build ok, screenshot 1440 checked)`
- Blocked / deviation: `- [!] D3.4 … — ⚠️ <reason>` plus an explanation in that stage's **Notes**
- At the end of every stage, fill in **Stage result** and add a row to the **Progress Log**. Record choices in the **Decisions log**.
- 👤 = needs the owner (logins). Stop and give exact instructions.

Verification standard for every UI task: `npm run check` + `npm run build` pass, and the screen is checked in a browser at **1440×900**, **1280×800** and **390×844**, in **light and dark** themes, against the matching `prototype/*.html`.

---

## Stage D0 — Orientation
- [x] D0.1 Read `D0`–`D4` fully, open every page of `prototype/index.html` in a browser (1440×900), and read `01_APP_ANALYSIS.md` §3–§6. — ✅ 2026-11-30 (Read `D0`–`D5` + `01_APP_ANALYSIS.md` + `prototype/styles.css`; opened & captured all 18 prototype HTML files at 1440×900 with 0 horizontal overflow)
- [x] D0.2 Read the current code: `src/app/*`, `src/engine/*` (exports), `src/mobile/services/api/*`, `src/mobile/types/*`, `src/mobile/context/*`, and every `src/mobile/screens/*` (logic, not styles). — ✅ 2026-11-30 (Verified exports across `src/engine/*`, `src/mobile/services/api/*`, `ExamContext`, `LanguageContext`, `routes.ts`, `navigation.ts`)
- [x] D0.3 Run `npm ci`, `npm test`, `npm run check` and `npm run build` on the current code and record the baseline (test count, page count) in Notes. — ✅ 2026-11-30 (13/13 Vitest tests across 5 files; `npm run check` 0 errors/0 warnings across 95 files; `npm run build` 16 static pages in 1.30s; 4,568 questions; installed via `npm install` in place because Windows IDE locks prevented unlinking active `.node` files during `npm ci`)
- [x] D0.4 Create a git branch `desktop-ui` in `Astro-App/` and commit the baseline. Work on this branch until Stage D9. — ✅ 2026-11-30 (Created branch `desktop-ui` and committed baseline)

**Notes:**
- Baseline: **13 tests** (5 Vitest files), **16 pages** (`dist/`, 110 PWA precache entries), **4,568 questions** across **24 active subjects** (`version 15333c1127f4`).
- `npm ci` hit Windows `EPERM` unlink on IDE-locked `.node` files; `npm install` verified `package-lock.json` cleanly in-place with Smart App Control off.
**Stage result:** ✅ Complete (2026-11-30)

## Stage D1 — Tooling & design tokens (D2 §2–3, D1)
- [x] D1.1 Install Tailwind v4 + `@tailwindcss/vite`; add the plugin and the `@` alias to `astro.config.mjs` (keep the RN aliases for now). — ✅ 2026-11-30 (`tailwindcss@4.3.5`, `@tailwindcss/vite@4.3.5`, `@` alias in `astro.config.mjs` + `tsconfig.json` without `baseUrl`)
- [x] D1.2 Initialise shadcn/ui (`components.json`, `src/lib/utils.ts`) and add the component list from D2 §2. Record the method used (CLI or manual). — ✅ 2026-11-30 (Added `components.json` + `src/lib/utils.ts` and installed all 22 requested shadcn primitives/25 files via `npx shadcn@4.23.1 add ...`; patched `sonner.tsx` to observe `[data-theme]` cleanly and removed `next-themes`)
- [x] D1.3 Install lucide-react, motion, recharts, canvas-confetti and the 4 Fontsource packages. Pin exact versions and record them in the Decisions log. — ✅ 2026-11-30 (All pinned without `^` in `package.json` & logged as `DD4`)
- [x] D1.4 Rewrite `src/styles/global.css` with all light and dark tokens (copied from `prototype/styles.css`), the shadcn variable mapping, `@theme inline`, the dark custom variant, base styles (body bg/text, focus ring, selection colour, scrollbar styling) and `.hi` / `.num` utilities. — ✅ 2026-11-30 (Tokens, `@theme inline`, `@custom-variant dark`, focus ring, scrollbar, `.hi`/`.num`/`.mono`)
- [x] D1.5 Rewrite `AppLayout.astro`: fonts import, theme-boot inline script (no flash), meta/OG as before, no 520 px column, `noindex` prop, skip-to-content link. — ✅ 2026-11-30 (Self-hosted 4 Fontsource packages, inline `pref:theme` boot script, skip-to-content link, dropped `.app-shell` 520px column)
- [x] D1.6 Customise shadcn variants to D1 §6 (button: default/secondary/ghost/outline/destructive/white/glass/success + sizes; badge tones; card radius 16). — ✅ 2026-11-30 (Customized `button.tsx`, `badge.tsx`, `card.tsx`, `sonner.tsx`)
- [x] D1.7 Build a temporary `/dev/kitchen-sink` page (excluded from the sitemap, removed in D8) showing every component in both themes. Screenshot it. — ✅ 2026-11-30 (`check` 0 errors, `test` 13/13, `build` 17 pages, `/dev` excluded from `sitemap-0.xml`; Playwright 1440×900, 1280×800 & 390×844 in light + dark 0 overflow, 0 errors; visually verified screenshots `kitchen-light.png` & `kitchen-dark.png`)

**Notes:**
- `npx shadcn@latest add` (`shadcn@4.23.1`) generated `cn` package imports and a `next-themes` import in `sonner.tsx`; we created `src/lib/utils.ts`, rewrote `sonner.tsx` to observe `document.documentElement.dataset.theme` via `MutationObserver`, and uninstalled `next-themes`.
- Note Vite reported a `> 500 kB` chunk warning when bundling the kitchen-sink (which imports Recharts + Motion + all 25 components eagerly); production screens will lazy-load Recharts and KaTeX per `D2 §9`.
**Stage result:** ✅ Complete (2026-11-30)

## Stage D2 — App foundation (D2 §4–7)
- [ ] D2.1 `DesktopApp.tsx` with providers (Exam, Language, Theme, Prefs, Confirm, Tooltip, Toaster), bootstrap (storage + hierarchy in parallel, storage-mode warning), layout switch, lazy screen loading, and the `{ navigation, route }` contract.
- [ ] D2.2 Extend `routes.ts` / `RootStackParamList` / `NUMBER_FIELDS` with Landing, SubjectLibrary, MockExamInstructions, Bookmarks, Settings. Create the new `.astro` pages, point every page at `DesktopApp`, and set titles/descriptions/noindex.
- [ ] D2.3 `AppShell`, `Sidebar` (exam switcher dropdown, nav with live counts, streak card, collapse to rail, persisted), `Topbar` (breadcrumbs, search trigger, language, theme, shortcuts, avatar), `MobileNav` sheet < 1024 px, `FocusLayout`, `ExamLayout`.
- [ ] D2.4 `CommandPalette` (pages, subjects, topics, actions) and `ShortcutsDialog`; global hotkeys (D2 §6).
- [ ] D2.5 `ThemeProvider` (light/dark/system, no flash) and `PrefsProvider` (text scale, exam mode, fullscreen, timer warnings).
- [ ] D2.6 `ConfirmProvider` (`await confirm({...})`) and sonner `toast`. No `appAlert` usage in new code.
- [ ] D2.7 Shared components: PageHeader, SectionCard, StatCard, ProgressRing, Bar, Kbd, EmptyState, ErrorState, SubjectCard, StatusBadge, Hero, LanguageSwitch, `RichText` (moved from mobile, lazy KaTeX), QuestionCard, OptionRow, ExplanationBox, charts (AreaTrend, BarBySubject, ScoreTrend, DonutSplit, ActivityHeatmap).
- [ ] D2.8 `src/desktop/lib/subjectMeta.ts` (move SUBJECT_METAS, PAPER_GROUP_COLORS, getDefaultMeta, add icon map) and `format.ts`.
- [ ] D2.9 `src/engine/insights.ts` + `insightsApi.ts`: listMockSessions, discardMockSession, getActivityCalendar, getAccuracyTrend, getWeeklyDelta, getRevisionLevelCounts, resetAllProgress. Add `tests/insights.test.ts`. All tests green; existing tests unchanged.
- [ ] D2.10 `public/_redirects`: remove `/subjects /home`, add `/onboarding / 301`. Update the sitemap filter (D2 §4).

**Notes:**
**Stage result:**

## Stage D3 — Entry & dashboard (D3 §3–5)
- [ ] D3.1 Landing `/` (static HTML in `index.astro`, returning-user redirect, `?stay=1`), matching `prototype/landing.html`.
- [ ] D3.2 Exam selection `/exams`.
- [ ] D3.3 Dashboard: greeting + plan hero (all 3 states) + mock hero.
- [ ] D3.4 Dashboard: KPI row with weekly deltas; new-user variants.
- [ ] D3.5 Dashboard: performance pulse (≥ 5 attempts) / onboarding steps (< 5), focus areas, accuracy trend, revision card, recommendation card.
- [ ] D3.6 Dashboard: syllabus section (stage chips, paper groups, subject cards, coming-soon state).
- [ ] D3.7 Dashboard: activity heat map, recent mocks, bookmarks preview, pro tip, footer.
- [ ] D3.8 Exam switch resets and reloads every card; refetch on focus works.

**Notes:**
**Stage result:**

## Stage D4 — Learn flow (D3 §6–11)
- [ ] D4.1 Syllabus library `/subjects` (tree filter, grid/list, search, toggles, URL state).
- [ ] D4.2 Subject detail `/topics` (banner, topic table with filters, practice setup panel, `?topicId` preselect, keyboard) + `/difficulty` page.
- [ ] D4.3 Practice `/practice` (all mobile logic, right rail, shortcuts, bookmark, language rules, `practice:last`).
- [ ] D4.4 Practice result `/result` (plan completion call, topic performance, banners, breakdown table, confetti).
- [ ] D4.5 Today's plan `/plan` (goal change with confirm, hero, checklist routing exactly like mobile, side cards).
- [ ] D4.6 Revision `/revision` (summary with ladder, session with SRS feedback, finished, empty, B1 fix).

**Notes:**
**Stage result:**

## Stage D5 — Mock tests & CBT (D3 §12–16, D4)
- [ ] D5.1 Mock hub `/mock` (resume/discard banner, 3 paper cards with shortfall notice, history table, score trend).
- [ ] D5.2 Instructions `/mock/instructions` (2 steps, language default, answer mode, declaration, unfinished-attempt dialog, start + fullscreen).
- [ ] D5.3 CBT layout: header, timer (timestamp-based, warn/critical, toasts), section tabs (SSC locked / JPSC subject tabs), question pane, language switch.
- [ ] D5.4 Status model + palette + legend counts + visited persistence + cursor persistence.
- [ ] D5.5 Actions with strict and auto-save modes exactly as D4 §8; keyboard D4 §9.
- [ ] D5.6 Question Paper dialog, Instructions dialog, Submit Section / Submit Test summaries, time-over dialogs, auto-submit.
- [ ] D5.7 Guards (beforeunload, popstate), fullscreen reminder bar, resume with expiry processing, multi-tab notice.
- [ ] D5.8 Scorecard `/mock/result` (hero, deltas, best, section table, donut, revision banner).
- [ ] D5.9 Solutions `/mock/review` (tabs, section chips, navigator, graded options, solution, bookmark, ←/→, `?q=`).
- [ ] D5.10 Run all 16 acceptance scenarios of D4 §12. Record pass/fail per scenario in Notes (Playwright script in `tests/e2e/` recommended).

**Notes:**
**Stage result:**

## Stage D6 — Analyse, bookmarks, settings (D3 §17–20)
- [ ] D6.1 Performance `/performance` (all sections, charts, sortable topic table, filters).
- [ ] D6.2 Bookmarks `/bookmarks` (filters, master–detail, optimistic unmark + undo, empty state).
- [ ] D6.3 Settings `/settings` (all sections, export/import/reset with confirmations, storage mode, about).
- [ ] D6.4 404 page.

**Notes:**
**Stage result:**

## Stage D7 — QA, parity, polish
- [ ] D7.1 Fill the parity matrix in `D3 §1` (copy it into Notes with ✓ per row and how it was verified). All 27 rows ✓.
- [ ] D7.2 Visual review of every route vs its prototype at 1440×900 and 1280×800, light + dark. Save screenshots to `Docs/desktop/qa/` (git-ignored if large) and list any intentional differences.
- [ ] D7.3 Responsive check at 390×844 and 1024×768: no horizontal scroll, drawer nav works, CBT bottom-sheet palette works.
- [ ] D7.4 Keyboard-only pass: shell, command palette, practice, CBT, review. Visible focus everywhere.
- [ ] D7.5 Accessibility: axe (Playwright `@axe-core/playwright` or the Lighthouse a11y audit) with 0 serious issues on all routes; contrast checked in dark mode.
- [ ] D7.6 Lighthouse desktop: `/`, `/home`, `/subjects` ≥ 90 / 95 / 95 / 95. Record the scores.
- [ ] D7.7 Bundle check: per-route JS sizes recorded; recharts and KaTeX lazy-loaded; within the D2 §9 budget or justified.
- [ ] D7.8 Data integrity: full journeys from phase 1 (07 Stage 7.3–7.7) repeated on the new UI: plan day → streak, fake-date revision, SSC + JPSC mocks, exam switch, persistence, memory-mode banner.
- [ ] D7.9 `npm test`, `npm run check`, `npm run build` clean.

**Notes:**
**Stage result:**

## Stage D8 — Remove the RN UI
- [ ] D8.1 Delete `src/mobile/screens`, `src/mobile/components`, `src/app/ScreenHost.tsx`, `src/app/AlertHost.tsx`, `src/app/useFocusEffect.ts`, `src/shims`, and the dev kitchen-sink page.
- [ ] D8.2 Remove the RN aliases/defines/optimizeDeps/ssr config; `npm uninstall react-native-web`; `grep -rn "react-native" src/ astro.config.mjs package.json` → 0.
- [ ] D8.3 (Optional) rename `src/mobile` → `src/core` and fix imports.
- [ ] D8.4 Re-run D7.8–D7.9 after cleanup. Everything still green.
- [ ] D8.5 Update `Astro-App/README.md` (stack, folders, commands, design system location, how to add a screen, deploy).

**Notes:**
**Stage result:**

## Stage D9 — Deploy (phase-1 Stage 9, `06_DEPLOYMENT_CLOUDFLARE.md`)
- [ ] D9.1 Merge `desktop-ui` into `main` (fast-forward or merge commit).
- [ ] D9.2 👤 Owner creates the private GitHub repo and pushes `main` (= 07 task 9.2).
- [ ] D9.3 👤 Owner creates the Cloudflare Pages project (build `npm run build`, output `dist`, `NODE_VERSION=22`) (= 9.3).
- [ ] D9.4 Smoke test on `*.pages.dev`: every route, one SSC mock, one JPSC mock, reload-resume (= 9.4).
- [ ] D9.5 👤 Owner adds the `.in` domain to Cloudflare and changes the nameservers; zone Active (= 9.5).
- [ ] D9.6 👤 Owner adds apex + `www` custom domains, the `www → apex` redirect and Always Use HTTPS (= 9.6).
- [ ] D9.7 Set `site:` in `astro.config.mjs`, update `robots.txt` with the real domain, push, redeploy (= 9.7).
- [ ] D9.8 Post-deploy checks from `06 §7` on the real domain (= 9.8).
- [ ] D9.9 In `07_TASKS_CHECKLIST.md`, mark 9.2–9.9 with `— ✅ <date> (done as D9.x)` or `[!] — ⚠️ moved to D9.x`.

**Notes:**
**Stage result:**

## Stage D10 — Handover
- [ ] D10.1 Final summary row in the Progress Log of this file **and** close 07 Stage 10 (10.1 README done in D8.5, 10.2 summary).
- [ ] D10.2 Short owner guide in `Astro-App/README.md`: how to change colours (tokens), add an exam, add questions, deploy.

**Notes:**
**Stage result:**

---

## Decisions log

| # | Decision | Reason | Date |
|---|---|---|---|
| DD1 | Desktop UI rebuilt with Tailwind v4 + shadcn/ui; engine, data and API layer kept unchanged | Owner wants a premium desktop UI with the same features; the engine is already tested | 2026-11-30 |
| DD2 | Mock answers default to strict "real exam" saving (Save & Next), auto-save available as a setting | Owner asked for a real-exam feel; mobile behaviour kept as an option | 2026-11-30 |
| DD3 | Marked questions moved from a Home tab to `/bookmarks`; Topics + Difficulty merged into `/topics` with a setup panel | Desktop master–detail layouts; old routes kept for deep links | 2026-11-30 |
| DD4 | Pinned D1 UI dependencies: `tailwindcss@4.3.5`, `@tailwindcss/vite@4.3.5`, `lucide-react@1.84.0`, `motion@14.14.0`, `recharts@3.8.0`, `canvas-confetti@1.9.4`, `@types/canvas-confetti@1.9.0`, `@fontsource-variable/{inter,plus-jakarta-sans,noto-sans-devanagari,jetbrains-mono}@5.3.0`, `cmdk@1.1.1`, `cn@0.5.2`, `radix-ui@1.8.1`, `sonner@2.0.8`, `class-variance-authority@0.7.1`; removed `next-themes` | Satisfies D0 rule 5 (exact pinned versions), avoids Next.js-specific `next-themes` in Astro, and matches shadcn CLI (`4.23.1`) generated component primitives | 2026-11-30 |

## Progress Log

| Date | Stage | Summary |
|---|---|---|
| 2026-11-30 | Docs | Desktop redesign docs D0–D6 + 17-page HTML prototype created by Claude Code. |
| 2026-11-30 | Stage D0 | Read D0–D4 & 01_APP_ANALYSIS, captured 18 prototype HTML views at 1440×900, verified baseline (13 tests, 16 pages, 4,568 Qs), created branch `desktop-ui`. |
| 2026-11-30 | Stage D1 | Installed & pinned Tailwind v4, shadcn/ui (25 files), Fontsource fonts, Lucide, Motion, Recharts, Canvas Confetti; rewrote `global.css` + `AppLayout.astro`; verified `/dev/kitchen-sink` across 1440/1280/390 in light & dark themes. |
