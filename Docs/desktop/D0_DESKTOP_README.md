# D0 — Desktop Redesign: START HERE

> **Phase 2 of the web app.** Phase 1 (docs `00`–`08`, checklist `07`) produced a working Astro web app that reuses the mobile React Native screens through `react-native-web`. It works, but on a laptop it looks like a phone app in a 520 px column.
>
> **Phase 2 goal:** rebuild the **UI layer** as a **premium, professional desktop web app**, with the same features, the same questions and the same local engine. The look may change completely; the features must not be lost.

---

## 1. What changes and what stays

| Area | Phase 2 decision |
|---|---|
| Question bank (`data-src/`, `scripts/build-data.mjs`, `public/data/`) | **Keep as is.** |
| Local engine (`src/engine/*`) and its tests | **Keep as is.** Only *add* read-only helpers in a new `src/engine/insights.ts` (see D2 §7). Do not change existing algorithms. |
| API layer (`src/mobile/services/api/*`), types, `ExamContext`, `LanguageContext` | **Keep.** New screens call the same functions. |
| Routing helpers (`src/app/routes.ts`, `navigation.ts`) | **Keep and extend** with the new routes (D2 §4). |
| PWA, SEO, sitemap, `_headers`, Cloudflare deployment docs (`06`) | **Keep.** Update `_redirects`, sitemap filter and titles for the new routes. |
| Screens (`src/mobile/screens/*`), RN components, `react-native-web`, RN shims | **Replace** with a new desktop UI in `src/desktop/`, built with Tailwind CSS v4 + shadcn/ui + lucide-react + motion + recharts. Delete the RN UI at the end (D5 Stage D8). |
| Layout | Desktop app shell: dark sidebar, top bar with search (Ctrl K), content up to 1440 px. Mock tests use a full-screen **CBT exam interface** like the real SSC/JPSC computer-based test. |
| Mobile visitors | The site must still be usable below 1024 px (drawer navigation, stacked cards). It is designed desktop-first, not pixel-perfect on phones. |

## 2. Files in this folder (read in this order)

| File | What it contains |
|---|---|
| `D0_DESKTOP_README.md` | This overview and the rules |
| `D1_DESIGN_SYSTEM.md` | Brand, colour tokens (light + dark), typography, spacing, components, motion, icons, libraries |
| `D2_DESKTOP_ARCHITECTURE.md` | Packages to install, Tailwind/shadcn setup, folder structure, routes, app shell, theme, engine additions, what to delete |
| `D3_SCREENS_SPEC.md` | Every screen: layout, data calls, states, interactions, plus the **feature parity matrix** (every mobile feature → where it lives now) |
| `D4_EXAM_INTERFACE.md` | The CBT mock-test experience in detail: instructions, timer, sections, palette, answer-saving rules, submit, resume, keyboard |
| `D5_DESKTOP_TASKS_CHECKLIST.md` | Stage D0 → D10 tasks. **Antigravity ticks these as it goes.** |
| `D6_ANTIGRAVITY_DESKTOP_PROMPT.md` | The prompt the owner pastes into Antigravity |
| `prototype/` | **Visual design prototype.** 17 static HTML pages (open `prototype/index.html` in a browser at 1440×900). This is the visual source of truth. |

The phase-1 docs are still valid for data (`02`), engine (`04`) and deployment (`06`). `01_APP_ANALYSIS.md` remains the reference for *what* the mobile app does.

## 3. Rules for the implementing agent

1. **Prototype = look, D3/D4 = behaviour.** Match the prototype's layout, spacing, colours and hierarchy closely, but implement it with Tailwind + shadcn components, not by copying `prototype/styles.css`. If the prototype and a spec disagree on behaviour, the spec wins. If they disagree on looks, the prototype wins.
2. **No feature may be lost.** The parity matrix in `D3 §1` must be 100 % ticked before the RN UI is deleted.
3. **Engine is frozen.** Existing engine functions, thresholds, intervals and messages stay unchanged. New helpers only in `src/engine/insights.ts`, each with vitest tests.
4. **Static and frontend-only.** No backend, no auth, no analytics SDKs, no external API calls. Everything that is stored stays in the browser, as in phase 1.
5. **Install what the UI needs** (D2 §2 lists the packages). Pin exact versions in `package.json` (no `^`), verify they work with the installed Astro/React/Vite versions, and record them in the Decisions log of `D5`.
6. **Progress tracking is mandatory.** After each verified task, edit `D5_DESKTOP_TASKS_CHECKLIST.md`: `- [ ]` → `- [x] … — ✅ <YYYY-MM-DD> (<evidence>)`. Blocked or deviating: `- [!] … — ⚠️ <reason>` plus a note in that stage. Fill "Stage result" and add a Progress Log row at the end of every stage.
7. **Verify before ticking.** Run `npm run check`, `npm test` and `npm run build`, and look at each screen in a real browser at 1440×900, 1280×800 and 390×844 (screenshots via Playwright are fine). Never tick without evidence.
8. **Never touch** `mobile/`, `backend/`, or the phase-1 docs `00`–`06`. In `07_TASKS_CHECKLIST.md` you may only update the remaining Stage 9/10 items as described in D5.
9. **Owner-only steps** (GitHub, Cloudflare, domain) are marked 👤. Stop, give short exact instructions, and wait for confirmation.

## 4. Definition of done (phase 2)

- Every task in D5 is `[x]` (or `[!]` with an accepted reason). `npm run build:data`, `npm test`, `npm run check` and `npm run build` all pass.
- All routes in D2 §4 render the desktop design and match the prototype at 1440×900. No horizontal scroll at 390 px.
- Every row of the parity matrix (D3 §1) is verified in the browser.
- The CBT exam passes every scenario in D4 §12, including reload/resume and timer expiry.
- `react-native-web`, RN shims and `src/mobile/screens` are removed. The bundle has no RN code.
- Lighthouse (desktop) on `/`, `/home` and `/subjects`: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95 (SEO is not scored on `noindex` pages).
- Deployed on Cloudflare Pages at the owner's `.in` domain (phase-1 Stage 9 steps).

## 5. Short summary for the owner (Hinglish)

Phase 1 me web app ban gaya tha, lekin woh mobile UI hi browser me dikha raha tha. Phase 2 me sirf **UI dobara banega**. Ab yeh desktop app jaisa hoga: left me sidebar, upar search bar, bade dashboard cards, charts, aur mock test ke liye real exam jaisa full-screen CBT interface. Questions, engine, progress-saving aur hosting sab pehle jaisa rahega. Design `prototype/` folder me hai: `prototype/index.html` browser me kholo aur saari screens dekh lo.
