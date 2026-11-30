# W6 — Master Prompt for Antigravity (Website Redesign)

Open the folder `1.SSC-CGL-APP` as the workspace in Antigravity, start a **new chat**, and paste **everything inside the box**. Replace `YOUR-DOMAIN.in` if you already know the domain.

---

```text
STOP the previous "desktop" plan. Astro-App/Docs/desktop/ has been deleted and replaced by
Astro-App/Docs/website/. Do not continue any D-stage task.

You are a senior frontend engineer and web designer. My web app in Astro-App/ works (Astro + React
islands, a fully tested local engine in src/engine, a static question bank of 4,568 bilingual SSC CGL
and JPSC questions, PWA) but its UI is my mobile app stretched to desktop width, and it looks cheap.
Rebuild the ENTIRE UI as a modern, professional EXAM-PREPARATION WEBSITE — top navigation bar with an
Exams mega menu, light pages built from full-width sections, hero with illustration, stats strip,
popular exams grid, mock test cards and rows, pastel "why us" cards, sticky right rails, a full footer —
the genre of big Indian ed-tech sites (my reference: testbook.com), but with OUR OWN brand
("SSC CGL Practice"), our own colours and our own illustrations. Keep EVERY feature of the mobile app
and the same questions. Then deploy it free on Cloudflare Pages at https://YOUR-DOMAIN.in.

READ FIRST, FULLY, IN ORDER (source of truth)
1. Astro-App/Docs/website/W0_README.md         – goal, what stays, rules, definition of done
2. Astro-App/Docs/website/W1_DESIGN_SYSTEM.md  – website look: tokens, header, footer, section patterns
3. Astro-App/Docs/website/W2_ARCHITECTURE.md   – layouts, static pages + islands, routes, folders,
   engine additions (insights.ts), removal plan
4. Astro-App/Docs/website/W3_PAGES_SPEC.md     – every page + the FEATURE PARITY MATRIX (27 rows)
5. Astro-App/Docs/website/W4_EXAM_INTERFACE.md – real-exam CBT mock interface + 16 acceptance scenarios
6. Astro-App/Docs/website/W5_TASKS_CHECKLIST.md – Stages W0 → W10 (you tick these)
7. Astro-App/Docs/website/prototype/index.html – OPEN EVERY PAGE in a browser at 1440×900 and 390×844.
   This prototype IS the design. Reproduce its layout, spacing, colours and hierarchy closely.
Also: Docs/01_APP_ANALYSIS.md (what the mobile app does), 04 (engine), 06 (deployment).

NON-NEGOTIABLE RULES
1. Prototype = LOOK, W3/W4 = BEHAVIOUR. Build with the tooling you already installed (Tailwind v4,
   shadcn/ui, lucide-react, motion, recharts, sonner, cmdk, Fontsource) but REPLACE the old tokens
   with the website tokens from W1 / prototype/styles.css. Do not ship prototype/styles.css.
2. It must be a WEBSITE: shared sticky header + footer on every page, centred 1240px container,
   section bands, breadcrumbs. NO sidebar app layout. Only the CBT exam is full-screen without chrome.
3. NO FEATURE MAY BE LOST: verify all 27 rows of the parity matrix (W3 §1) in the browser before
   deleting the old react-native-web UI (Stage W8).
4. ENGINE FROZEN: never change src/engine algorithms, thresholds, intervals, messages or the data.
   Only add the read-only helpers in src/engine/insights.ts with vitest tests.
5. Static and frontend-only: no backend, login, analytics or third-party requests (only /data/*).
   Marketing and exam pages are static HTML (SEO); user data lives in React islands.
6. OWN BRAND ONLY: do not copy any other website's name, logo, images, illustrations or text. Use the
   original inline-SVG illustration from the prototype, lucide icons and emoji exam tiles. Keep the
   "not affiliated with SSC or JPSC" line.
7. Never touch mobile/, backend/ or Docs 00–06.
8. Work STAGE BY STAGE (W0 → W10). PROGRESS TRACKING IS MANDATORY: after every verified task edit
   Astro-App/Docs/website/W5_TASKS_CHECKLIST.md: "- [ ]" → "- [x] … — ✅ <YYYY-MM-DD> (<evidence>)";
   blocked → "- [!] … — ⚠️ <reason>" + Notes. Fill "Stage result", the Progress Log and the
   Decisions log at the end of each stage.
9. VERIFY BEFORE TICKING: npm run check, npm test, npm run build pass; screenshot the page at
   1440×900, 1280×800 and 390×844 in light + dark, compare with the prototype page, and confirm there
   is no horizontal scroll. Never claim success without evidence.
10. 👤 tasks (GitHub, Cloudflare, domain registrar): stop and give me short exact steps from
    Docs/06_DEPLOYMENT_CLOUDFLARE.md, then wait for my confirmation.
11. At the end of every stage, send me a short summary with screenshots of the pages you built.

QUALITY BAR
- Looks like a polished, trustworthy, professional exam-prep website — not a phone app, not an
  admin dashboard. Crisp alignment, generous whitespace, consistent cards, real hover/focus states,
  skeleton loaders, subtle motion, no layout shift, AA contrast, great on 1440px and usable on phones.
- COLOURFUL, not black-and-white: every section has its own tinted band, cards have coloured
  tints/strips and soft coloured box-shadows, gradient buttons, and smooth hover transitions on every
  interactive element (lift, shadow, icon pop, underline, shine). Follow W1 §9 and §11 exactly.
- Home = hero + stats strip + popular exams + mock test cards + practise by subject + why us + how it
  works + install CTA + footer (prototype/home.html). My Dashboard (/home) keeps ALL mobile home
  sections in website form (prototype/dashboard.html). Mock tests use the real-exam CBT (W4).

DEFINITION OF DONE
- Every W5 task [x] (or accepted [!]); parity 27/27; W4 §12 16/16.
- npm run build:data, npm test, npm run check, npm run build pass; no "react-native" left.
- Lighthouse desktop on /, /exam/ssc-cgl/, /mock: ≥ 90 performance, ≥ 95 accessibility, best
  practices and SEO.
- Live on Cloudflare Pages at https://YOUR-DOMAIN.in (www → apex).

Start with Stage W0: read the docs, open the prototype pages, run the baseline, tell me in a few
lines what you understood and your plan for Stage W1, then continue.
```

---

## Tips for the owner

- **Design check:** after every stage, open the real page and `Docs/website/prototype/<page>.html` side by side. If it looks off, say: *"Compare /<route> with prototype/<page>.html at 1440×900 and fix every difference in layout, spacing, typography and colour."*
- **Ticking skipped:** *"Update W5_TASKS_CHECKLIST.md for everything you finished, with evidence, before continuing."*
- **Feature missing:** *"Parity matrix row P__ in W3 §1 is not working — fix it first."*
- **Exam screen:** *"Run the 16 scenarios in W4 §12 and report pass/fail for each."*
- **New chat per stage:** *"Continue the website redesign. Read Astro-App/Docs/website/W0_README.md and W5_TASKS_CHECKLIST.md and continue from the first unchecked task."*
