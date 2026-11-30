# D6 — Master Prompt for Antigravity (Desktop Redesign)

Open the folder `1.SSC-CGL-APP` as the workspace in Antigravity and paste **everything inside the box**. If the domain is already known, replace `YOUR-DOMAIN.in`; otherwise the agent asks for it in Stage D9.

---

```text
You are a senior frontend engineer and product designer. My web app in Astro-App/ already works
(phase 1: Astro + React islands + react-native-web reusing my mobile screens, a fully tested local
engine, a static question bank of 4,568 questions, PWA). Its problem: on a laptop it looks like a
cheap phone app in a narrow column. Your job in phase 2 is to rebuild the ENTIRE UI as a premium,
professional DESKTOP web app — like a modern desktop exam-prep suite — with the SAME features and the
SAME questions, then deploy it free on Cloudflare Pages at https://YOUR-DOMAIN.in.

SOURCE OF TRUTH (read fully, in this order, before writing code)
1. Astro-App/Docs/desktop/D0_DESKTOP_README.md     – goals, what changes / what stays, rules
2. Astro-App/Docs/desktop/D1_DESIGN_SYSTEM.md      – tokens, typography, components, motion, a11y
3. Astro-App/Docs/desktop/D2_DESKTOP_ARCHITECTURE.md – packages, Tailwind v4 + shadcn setup, routes,
   folder structure, app shell, engine additions (insights.ts), what to delete
4. Astro-App/Docs/desktop/D3_SCREENS_SPEC.md       – every screen + the FEATURE PARITY MATRIX
5. Astro-App/Docs/desktop/D4_EXAM_INTERFACE.md     – the real-exam CBT mock test interface
6. Astro-App/Docs/desktop/D5_DESKTOP_TASKS_CHECKLIST.md – Stages D0 → D10 (you tick these)
7. Astro-App/Docs/desktop/prototype/index.html     – OPEN EVERY PAGE IN A BROWSER at 1440×900.
   This HTML prototype is the visual design you must reproduce (layout, spacing, colours, hierarchy).
Also use: Docs/01_APP_ANALYSIS.md (what the mobile app does), 04 (engine), 06 (deployment).

NON-NEGOTIABLE RULES
1. Prototype = LOOK, D3/D4 = BEHAVIOUR. Rebuild the prototype's design with Tailwind CSS v4 +
   shadcn/ui + lucide-react + motion + recharts (install them yourself, pin exact versions, record
   them in the Decisions log). Do not ship prototype/styles.css. Light AND dark themes must both look
   premium.
2. NO FEATURE MAY BE LOST. Every row of the parity matrix in D3 §1 must be verified in the browser
   before you delete the old react-native-web UI (Stage D8).
3. ENGINE IS FROZEN. Do not change src/engine algorithms, thresholds, intervals or messages, or the
   question data. Only ADD the read-only helpers in src/engine/insights.ts (D2 §7) with vitest
   tests. Screens call the existing API modules (src/mobile/services/api) + insightsApi.
4. Static, frontend-only: no backend, no auth, no analytics SDK, no external requests except /data/*.
   Never touch mobile/, backend/ or Docs 00–06.
5. The mock test must feel like the real SSC/JPSC computer-based test (D4): full screen, section tabs,
   timestamp-based timer, candidate panel, status legend, colour+shape palette, Save & Next /
   Mark for Review & Next / Clear Response, strict "real exam" saving by default, submit summaries,
   auto-submit, resume after reload. Do not use official logos; keep the "not affiliated" note.
6. Work STAGE BY STAGE (D0 → D10). Finish and verify a stage before starting the next.
7. PROGRESS TRACKING IS MANDATORY. After every verified task, edit
   Astro-App/Docs/desktop/D5_DESKTOP_TASKS_CHECKLIST.md: "- [ ]" → "- [x] … — ✅ <YYYY-MM-DD> (<evidence>)".
   Blocked or deviating: "- [!] … — ⚠️ <reason>" + Notes. At the end of each stage fill "Stage result",
   add a Progress Log row, and record important choices in the Decisions log.
8. VERIFY BEFORE TICKING: npm run check, npm test and npm run build must pass, and you must look at the
   screen in a real browser at 1440×900, 1280×800 and 390×844 in light + dark (Playwright screenshots
   are fine) and compare with the prototype page. Never claim success without evidence; if a command
   fails, fix it or mark [!] with the error.
9. Tasks marked 👤 need me (GitHub / Cloudflare / domain registrar). Stop, give short step-by-step
   instructions with exact values from Docs/06_DEPLOYMENT_CLOUDFLARE.md, and wait for my confirmation.
10. At the end of every stage give me a short summary: what you built, what you verified (with
    screenshots where useful), deviations, and the next stage.

QUALITY BAR
- It must look like a polished desktop product (think Linear / Notion-level care), not a stretched
  mobile app: sidebar + top bar + Ctrl K command palette, dense but calm dashboards, tables, charts,
  side panels, skeleton loaders, smooth subtle motion, keyboard shortcuts, perfect alignment, no
  layout shift, no horizontal scroll, AA contrast, visible focus states.
- Home/Dashboard keeps ALL mobile home sections (study-plan hero with 3 states, mock hero, stats,
  performance pulse with focus areas + recommendation, revision card, syllabus by stage/paper with
  subject cards, bookmarks, pro tip, footer) in the desktop layout from prototype/dashboard.html.
- Desktop-first, but usable on phones (drawer navigation, stacked layout).

DEFINITION OF DONE
- Every D5 task is [x] (or [!] with an accepted reason); parity matrix 27/27; D4 §12 scenarios 16/16.
- npm run build:data, npm test, npm run check and npm run build all pass; no "react-native" left in src.
- Lighthouse desktop on /, /home, /subjects: ≥ 90 performance, ≥ 95 accessibility/best-practices/SEO.
- Deployed on Cloudflare Pages and reachable at https://YOUR-DOMAIN.in (www → apex).

Start now with Stage D0: read the docs, open the prototype pages, run the baseline commands, then tell
me in a few lines what you understood and your plan for Stage D1, and continue.
```

---

## Tips for the owner while Antigravity works

- **Design check:** after each UI stage, open `Docs/desktop/prototype/<page>.html` and the real page side by side. If something looks cheaper, say: *"Compare /home with prototype/dashboard.html at 1440×900 and fix every visual difference in spacing, typography and colour."*
- **Ticking skipped:** *"Update D5_DESKTOP_TASKS_CHECKLIST.md for everything you finished, with evidence, before continuing."*
- **Feature missing:** *"Check the parity matrix in D3 §1 — row P__ is not working. Fix it before continuing."*
- **Exam feels off:** *"Run the 16 acceptance scenarios in D4 §12 and show me which ones fail."*
- **Engine changed:** *"Revert changes in src/engine except insights.ts — the engine is frozen (D0 rule 3)."*
- **Long sessions:** use one stage per chat. To restart: *"Continue the desktop redesign. Read Astro-App/Docs/desktop/D0_DESKTOP_README.md and D5_DESKTOP_TASKS_CHECKLIST.md, then continue from the first unchecked task."*
