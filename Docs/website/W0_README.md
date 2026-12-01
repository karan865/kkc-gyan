# W0 — Website Redesign: START HERE

> **🆕 V2 purple theme (2026-11-30):** the website is being re-themed to the purple design in [`v2/V2_THEME_REDESIGN.md`](v2/V2_THEME_REDESIGN.md) (reference image: `v2/hero-reference.png`). Where V2 and W1 disagree on colours or the home hero, **V2 wins**. Layout, behaviour and every other rule below still apply.

> **This folder replaces the earlier `Docs/desktop/` plan, which has been deleted.**
> The owner wants the web app to look and work like a **modern exam-preparation website**: a top navigation bar, light pages, a hero section, stats strip, exam cards, test cards, pastel feature cards and a full footer, in the style of large Indian ed-tech sites (the owner's reference is testbook.com). It must **not** look like a phone app stretched to desktop width, and it must **not** look like a dashboard app with a sidebar.
>
> **Every feature of the mobile app stays.** The look changes completely.
>
> We build our **own brand** ("SSC CGL Practice", 🎯 logo mark, blue + green palette, our own illustrations). Do not copy any other site's name, logo, illustrations, images, text or exact page design. Use the reference only for the *kind* of layout (website genre).

---

## 1. What exists today (end of phase 1 + Stage D0/D1 of the cancelled plan)

| Area | State | Phase-2 decision |
|---|---|---|
| Question bank (`data-src/`, `scripts/build-data.mjs`, `public/data/`) | Done, 4,568 questions | **Keep unchanged** |
| Local engine (`src/engine/*`, 13 vitest tests) | Done | **Frozen**. Only *add* `src/engine/insights.ts` (W2 §7) |
| API layer (`src/mobile/services/api/*`), types, `ExamContext`, `LanguageContext` | Done | **Keep**. New pages call the same functions |
| `src/app/routes.ts`, `navigation.ts` | Done | **Keep and extend** (W2 §4) |
| PWA, SEO, sitemap, `_headers`, `_redirects` | Done | Keep; update for the new routes |
| Tooling from cancelled Stage D1: Tailwind v4, shadcn/ui (25 components in `src/components/ui`), lucide-react, motion, recharts, sonner, cmdk, Fontsource fonts, rewritten `global.css` + `AppLayout.astro`, `/dev/kitchen-sink` | Done on branch `desktop-ui` | **Reuse the tooling**. **Replace the tokens** in `global.css` with W1's website tokens. The sidebar-app tokens and look are cancelled. |
| Screens in `src/mobile/screens/*` rendered with `react-native-web` | Currently live (stretched full-width since the 520 px column was removed) | **Replace** with new website pages, then delete the RN UI (Stage W8) |

## 2. Files in this folder (read in order)

| File | Content |
|---|---|
| `W0_README.md` | This overview and the rules |
| `W1_DESIGN_SYSTEM.md` | Website look: colours, type, header/footer, sections, cards, buttons, illustration rules, dark mode |
| `W2_ARCHITECTURE.md` | Stack, folder structure, routes, header/footer components, page islands, engine additions, removal plan |
| `W3_PAGES_SPEC.md` | Every page: sections, data calls, states, interactions + **feature parity matrix** |
| `W4_EXAM_INTERFACE.md` | The real-exam computer-based test (CBT) mock interface |
| `W5_TASKS_CHECKLIST.md` | Stages W0 → W10. **Antigravity ticks these.** |
| `W6_ANTIGRAVITY_PROMPT.md` | The prompt the owner pastes into Antigravity |
| `prototype/` | **Visual design** — 16 static HTML pages. Open `prototype/index.html` at 1440×900. Visual source of truth. |

Still valid from phase 1: `01_APP_ANALYSIS.md` (what the mobile app does), `02` (data), `04` (engine), `06` (Cloudflare deployment).
Superseded: `03`, `05` (react-native-web UI) and the deleted `desktop/` docs.

## 3. Rules for the implementing agent

1. **Prototype = look, W3/W4 = behaviour.** Reproduce the prototype's layout, spacing, colours and hierarchy with Tailwind + shadcn components. Do not ship `prototype/styles.css`. On behaviour conflicts the spec wins; on visual conflicts the prototype wins.
2. **Website, not app.** Every page has the shared top header and footer (W1 §4–5), content in a centred 1240 px container, and light section bands. No sidebar. The only exception is the full-screen CBT exam (W4).
3. **No feature may be lost.** The parity matrix (W3 §1) must be 100 % before the RN UI is deleted.
4. **Engine frozen.** Do not change existing engine functions, thresholds, intervals, messages or data. New read-only helpers only in `src/engine/insights.ts` with tests.
5. **Static, frontend-only.** No backend, no login, no analytics SDK, no third-party requests except `/data/*`. Progress stays in the browser.
6. **Own brand and assets only.** Original inline-SVG illustrations, lucide icons and emoji exam logos. No copied images, logos or text from other websites. No official SSC/JPSC emblems. Keep the "not affiliated" line in the footer.
7. **Track progress** in `W5_TASKS_CHECKLIST.md` after every verified task (`[x] … — ✅ date (evidence)` / `[!] … — ⚠️ reason`), fill "Stage result" and the Progress Log at each stage end, and record decisions.
8. **Verify before ticking:** `npm run check`, `npm test`, `npm run build`, plus a browser check at 1440×900, 1280×800 and 390×844 (light + dark) against the matching prototype page. No horizontal scroll at any width.
9. Never touch `mobile/`, `backend/` or Docs `00`–`06`. 👤 owner-only steps: stop and give exact instructions.

## 4. Definition of done

- All W5 tasks `[x]` (or accepted `[!]`). Parity matrix 100 %. All W4 §12 scenarios pass.
- `npm run build:data`, `npm test`, `npm run check` and `npm run build` pass. No `react-native` left in `src/` or `package.json`.
- Every route matches its prototype page at 1440×900. Every route works at 390 px with the mobile menu.
- Lighthouse (desktop) on `/`, `/exam?slug=ssc-cgl` and `/mock`: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- Deployed on Cloudflare Pages at the owner's `.in` domain.

## 5. Owner summary (Hinglish)

Pichla "desktop app with sidebar" plan cancel ho gaya hai. Ab poora app ek **proper website** jaisa banega: upar menu bar (Exams, Practice, Mock Tests, Study Plan, Revision, Analytics), bada hero section, stats, popular exams, mock test cards, "Why us" cards aur neeche footer. Har page isi website frame me hoga. Sirf exam dete waqt real exam jaisa full-screen CBT screen khulega. Questions, engine aur progress-saving pehle jaise rahenge, aur saare mobile features rahenge. Design dekhne ke liye `prototype/index.html` browser me kholo.
