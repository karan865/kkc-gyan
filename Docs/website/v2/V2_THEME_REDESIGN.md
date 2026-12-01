# V2 — Purple Theme Redesign (re-theme the whole website)

> **Read this file completely before you change any code.**
> The owner approved a new look for the whole website: a **purple primary colour, blue and green accents, bigger and bolder hero, softer lavender backgrounds and rounder, more premium cards**. The visual reference is [`hero-reference.png`](hero-reference.png) in this folder (home page hero, header and stats strip).
>
> This is a **re-theme, not a rebuild**. Every route, island, engine function and behaviour stays exactly as it is today. Only colours, tokens, the home hero, the header and footer styling and the hardcoded colour classes change.

---

## 0. Ground rules (do not break these)

1. **Behaviour is frozen.** Do not change any logic in `src/engine/*`, `src/mobile/services/*`, `src/mobile/context/*`, `src/site/lib/planRoutes.ts`, `src/site/lib/siteData.ts` or the CBT logic in `CbtExamIsland.tsx`. You are only allowed to change `className`s, CSS, tokens, static markup and SVG. If you think a behaviour change is needed, stop and write it under **Notes** in §9 instead.
2. **Tokens first.** Change colours through the CSS variables in `src/styles/global.css` and `src/styles/colour-layer.css`. Only touch a component when it hardcodes a colour (see §6).
3. **Semantic colours stay as they are.** Green is still used for *correct / success / answered*, red for *wrong / danger*, and amber for *warning*. Only the **call-to-action green** becomes purple. §6 explains how to tell the two apart. This is the biggest risk in this job.
4. **The CBT exam colours are fixed** (W4 §7): answered `#16a34a`, not answered `#dc2626`, not visited `#e5e7eb`, marked `#7c3aed`. The CBT "Save & Next" button stays green (the real exam uses green). Do not re-theme `/mock/test` beyond the header logo mark.
5. **Honest copy only.** Do **not** add the "#1 Online Practice Platform" badge from the reference image. It is an unverifiable claim. Use the badge text in §4.3 instead. Use real numbers from `siteData.ts`, not "50+".
6. **Own illustrations only.** The laptop in the reference is a picture. Rebuild it as an **inline SVG** Astro component (§4.5). Do not ship the PNG on any page, and do not use stock images or copied logos.
7. **Never touch** `mobile/`, `backend/`, or the Docs files `00`–`06`.
8. **Verify before ticking** (same standard as W5): `npm run check`, `npm test`, `npm run build`, plus a browser check at 1440×900, 1280×800 and 390×844, in light and dark, with no horizontal scroll (`document.documentElement.scrollWidth === innerWidth`).

---

## 1. What the reference shows (read the image alongside this)

| Area | Reference | Today | Change |
|---|---|---|---|
| Logo | Purple circle with a graduation-cap icon. "SSC CGL" dark, "Practice" purple | Blue→cyan tile with 🎯, "Practice" blue | New logo mark (SVG), purple word |
| Nav | Exams ▾, **Practice ▾**, Mock Tests, Study Plan, Revision, Analytics, More ▾ | Practice is a plain link | Keep it a plain link (optional dropdown, §5.1) |
| Search | Pill input with a "Ctrl + K" chip | Same idea | Restyle only |
| Language | Pill with a 🌐 globe icon + "EN ▾" | `अ EN+हिं ▾` | Globe icon, same 3 options |
| Primary button | **Purple gradient** "My Dashboard" with a user icon | Green | Purple gradient (all primary buttons site-wide) |
| Hero background | Soft lavender → light blue → mint, with large blurred purple/blue wave shapes | Blue→cyan→mint panel | New gradient + SVG waves, full-bleed (no boxed panel) |
| Hero badge | 🏆 "#1 Online Practice Platform" (purple pill) | none | Pill with **honest text** (§4.3) |
| H1 | 2 lines, all weight 800, ~56 px. "SSC CGL" blue, "&" dark, "JPSC" green, purple swash under "SSC CGL" | 44 px, line 1 weight 500, gradient line 2 | Match the reference (§4.4) |
| Steps | ✅ Practice ✅ Test ✅ Review ✅ Succeed (green check circles) | ▸ triangles | Green check circles. Keep the word **"Revise"** (the app's feature name) |
| CTAs | Purple "Continue Today's Plan ▶" + white/purple-outline "My Dashboard" | Green + blue outline | Purple + purple outline. Keep `HomeUserHero` logic (first-time users still see "Start preparing for free" / "Try a mock test") |
| Trust row | ⚡ English & हिंदी · 📶 Works Offline · 🛡 No Account Needed, separated by thin dividers | Same items, no dividers | Add dividers, purple icons |
| Illustration | Laptop with a dashboard (Today's Plan checklist, 78 % ring, bar chart), floating "Accuracy 78 % ↑ +6 %" and "Study Streak 12 Days 🔥" cards, a book stack (SSC CGL / JPSC / Practice), a pencil cup, plants, purple orbit lines | Exam window + floating cards | New inline-SVG composition (§4.5) |
| Stats strip | White card, radius ~28 px, 4 cells **with vertical dividers**, round pastel icon tiles (mint, peach, light blue, pink) with outline icons, bold value + caption | Tinted cells | Restyle (§4.6) |

---

## 2. New design tokens

Replace the values in `src/styles/global.css` (`:root` and `[data-theme="dark"]`). Keep every **variable name** that exists today, because ~100 components read them. Add the new ones.

### 2.1 Light

| Token | Old | **New** | Use |
|---|---|---|---|
| `--brand` | `#2563eb` | **`#6d28d9`** | links, active nav, active tabs/pills, outline buttons, focus ring, progress |
| `--brand-hover` | `#1d4ed8` | **`#5b21b6`** | |
| `--brand-50` / `-100` / `-200` | blue tints | **`#f5f3ff` / `#ede9fe` / `#ddd6fe`** | tints, hover backgrounds |
| `--cta` | `#16a34a` | **`#6d28d9`** | primary buttons |
| `--cta-hover` | `#15803d` | **`#5b21b6`** | |
| `--cta-50` | `#f0fdf4` | **`#f5f3ff`** | |
| `--violet` | `#7c3aed` | `#7c3aed` (unchanged) | |
| **new** `--blue` / `--blue-50` | — | **`#2563eb` / `#eff6ff`** | SSC accent, "SSC CGL" word, charts |
| **new** `--green` / `--green-50` | — | **`#16a34a` / `#f0fdf4`** | JPSC accent, "JPSC" word, step checks, FREE tags |
| `--cyan` | `#06b6d4` | unchanged | gradient stop only |
| `--bg` | `#f7f9fc` | **`#f8f7fe`** | alternate bands (very light lavender) |
| `--surface-2` / `--surface-3` | `#f1f3f9` / `#e9edf5` | **`#f4f3fb` / `#ebe9f6`** | insets, table heads |
| `--border` / `--border-strong` | `#e3e7ef` / `#cfd6e3` | **`#e7e5f2` / `#d4d0e6`** | |
| `--text` / `--text-2` / `--text-3` | unchanged | `#0b1220` / `#475467` / `#8790a3` | |
| semantic `--success`, `--danger`, `--warning`, `--info` | — | **unchanged** | |
| `--cbt-*` | — | **unchanged** | |
| `--sh-card` | blue alpha | **`0 8px 24px -10px rgba(109, 40, 217, .18), 0 2px 6px rgba(16, 24, 40, .05)`** | |
| `--sh-card-hover` | blue alpha | **`0 22px 44px -14px rgba(109, 40, 217, .32), 0 4px 10px rgba(16, 24, 40, .06)`** | |
| `--sh-brand` | blue | **`0 12px 26px -10px rgba(109, 40, 217, .55)`** | primary button shadow |
| **new** `--sh-cta` | — | **`0 14px 30px -12px rgba(109, 40, 217, .55)`** | replaces `--sh-green` on primary buttons. Keep `--sh-green` for green/success elements |
| `--grad-brand` | blue→cyan | **`linear-gradient(135deg, #6d28d9, #2563eb)`** | active pill, bars, H2 underline bar |
| `--grad-cta` | green | **`linear-gradient(135deg, #5b21b6 0%, #7c3aed 100%)`** | primary buttons |
| **new** `--grad-cta-hover` | — | **`linear-gradient(135deg, #4c1d95 0%, #6d28d9 100%)`** | |
| `--grad-rainbow` | 6 colours | **`linear-gradient(90deg, #6d28d9, #2563eb, #16a34a)`** | footer top line only (§5.3) |
| **new** `--grad-hero` | — | **`linear-gradient(115deg, #f3f0ff 0%, #eef2ff 40%, #eaf6ff 70%, #effdf6 100%)`** | home hero |
| **new** `--grad-text-brand` | — | **`linear-gradient(90deg, #6d28d9, #2563eb)`** | optional gradient text |
| shadcn `--primary` | `var(--cta)` | `var(--cta)` (now purple) | |
| `--ring` | `var(--brand)` | `var(--brand)` | |
| `--chart-1…5` | | **`#6d28d9`, `#2563eb`, `#16a34a`, `#d97706`, `#06b6d4`** | |
| `--radius` | `0.75rem` | **`0.875rem`** | |

Contrast check (must stay AA): `#6d28d9` on white is 7.1:1 and white on `#6d28d9` is 7.1:1, so both pass.

### 2.2 Dark (`[data-theme="dark"]`)

| Token | **New** |
|---|---|
| `--bg` / `--surface` / `--surface-2` / `--surface-3` | `#0b0a17` / `#13122a` / `#1a1836` / `#232046` |
| `--border` / `--border-strong` | `#262347` / `#352f60` |
| `--brand` / `--brand-hover` | `#a78bfa` / `#c4b5fd` (text and links on dark) |
| `--brand-50/100/200` | `rgba(139, 92, 246, .12/.20/.35)` |
| `--cta` / `--cta-hover` | `#7c3aed` / `#8b5cf6` (button fill. White text on `#7c3aed` is 5.7:1) |
| `--blue` / `--green` | `#60a5fa` / `#4ade80` |
| `--grad-hero` | `linear-gradient(115deg, #1a1440 0%, #131a3d 50%, #0f2a26 100%)` |
| `--sh-card` / `--sh-card-hover` | `0 8px 24px -10px rgba(0,0,0,.6)` / `0 22px 44px -14px rgba(124,58,237,.35)` |
| text tokens | unchanged |

Also update the `@theme inline` block so the new tokens exist as utilities: `--color-blue-accent: var(--blue)`, `--color-green-accent: var(--green)`, `--shadow-cta: var(--sh-cta)`. Do **not** shadow Tailwind's own `blue-*` / `green-*` scales.

---

## 3. Base components (`src/components/ui/*`)

- **Button** (`button.tsx`):
  - `default` / `primary` = `--grad-cta` background, white text, `--sh-cta` shadow, radius 12 px. On hover use `--grad-cta-hover`, lift −2 px and grow the shadow. Keep the white shine sweep.
  - `outline-brand` = white background, 1.5 px `--brand` border, `--brand` text. On hover use a `--brand-50` background and lift −2 px.
  - `success` stays **green**: it is used by CBT Save & Next and correct-answer actions.
  - Add size `xl` = height 52 px, padding 0 28 px, 16 px / 700, for the hero CTAs.
- **Badge:** the `brand` tone becomes purple through the tokens. `free` stays green. Add a `hero` tone: `--brand-100` background, `--brand-hover` text, 700 weight, 36 px tall, radius 999 px.
- **Card:** radius 18 px with the new `--sh-card`. Clickable cards lift −4 px and get `--sh-card-hover` plus a `--brand-200` border.
- **Tabs (pill style)** and `.pill.on`: `--grad-brand` background with a purple glow `0 8px 18px -8px rgba(109,40,217,.55)`.
- **Progress / Bar:** fill with `--grad-brand`.
- **Focus ring:** 2 px `--brand` (purple).

---

## 4. Home page (`src/pages/index.astro`)

### 4.1 Layout

- The hero becomes **full-bleed** (edge to edge, behind the header) instead of the boxed 28 px panel. Remove the `hero-site` panel border, radius and box-shadow. Content stays in the 1240 px container.
- Hero background: `--grad-hero`, plus 2–3 large blurred SVG blobs or waves (purple `#a78bfa` at 25 % opacity bottom-left, blue `#93c5fd` at 25 % top-right, a purple orbit line behind the laptop). Put them in an absolutely positioned `aria-hidden` SVG with `pointer-events: none`. **No horizontal overflow at 390 px**: clip with `overflow: hidden` on the hero section.
- Hero padding: 56 px top, 120 px bottom (desktop). The stats strip overlaps the hero bottom by −72 px.
- Columns: copy 55 % / illustration 45 % on ≥ 1024 px. Stacked below that, illustration second and max 440 px wide.

### 4.2 Header over the hero

Keep the sticky header. It stays white (`rgba(255,255,255,.92)` with blur) with a soft shadow `0 6px 24px -14px rgba(109,40,217,.25)`. **Remove the rainbow hairline under the header** (the reference has none).

### 4.3 Badge

Purple pill (`hero` badge tone) with 🏆 and the text **"Free · Bilingual · Real exam mocks"**. Never "#1 …".

### 4.4 H1, swash, steps, copy

- H1: `clamp(36px, 5vw, 56px)`, weight 800, letter-spacing −0.035em, line-height 1.08, colour `--text`.
  - Line 1: "Your Complete Prep for".
  - Line 2: `<span class="text-[var(--blue)]">SSC CGL</span> & <span class="text-[var(--green)]">JPSC</span>`.
  - Under "SSC CGL": an inline SVG swash (a curved stroke, 6 px, `#7c3aed`, round caps) about 85 % of the word width, positioned 6 px below the baseline, `aria-hidden`.
  - Remove the gradient-text rule for `h1 strong` on the home hero only (keep `strong` semantics if you like, but no gradient).
- Steps: 4 items, each a 22 px green circle with a white check (lucide `CircleCheck` filled, or an SVG) plus 17 px / 600 text: **Practice · Test · Revise · Succeed**. Gap 24 px.
- Paragraph: 17 px, `--text-2`, max-width 560 px: "A smart, all-in-one platform to practise, test, revise and track your progress for SSC CGL and JPSC — {totalQuestions} bilingual questions, free and private."
- CTAs: `HomeUserHero` decides the labels (do not change its logic). Style: primary = Button `xl` purple gradient with a ▶ circle icon and → arrow. Secondary = Button `xl` `outline-brand` with a bar-chart icon. Both radius 14 px.
- Trust row: three items with purple lucide icons (`Zap`, `Wifi`/`WifiOff`, `ShieldCheck`), 14 px `--text-2`, separated by 1 px × 20 px `--border-strong` dividers.

### 4.5 Illustration (`src/site/sections/HeroIllustration.astro`, rewrite)

An **original inline SVG** in the reference's spirit, built from simple shapes:

- A laptop: dark navy screen bezel `#1e1b4b`, light base `#e0e7ff → #c7d2fe` gradient, slight 3/4 angle (skew or a perspective-looking polygon).
- On the screen, a mini app UI:
  - a left sidebar with 6 short rows. The first row is highlighted purple, labelled "Dashboard".
  - a "Today's Plan 🔥" card with a 60 % green progress bar and 5 checklist rows (Quantitative Aptitude, Reasoning, General Awareness ✓ checked, English Comprehension, Current Affairs unchecked).
  - a 78 % green ring, and a rising purple bar chart with 5 bars.
- Floating cards (white, radius 18, `--sh-card`, gently floating with a 6 s loop, offset delays):
  - "🎯 Accuracy **78 %** ↑ +6 %" on the left.
  - "📅 Study Streak **12 Days** 🔥" on the top-right.
- A book stack at the bottom-left: three books labelled SSC CGL (blue), JPSC (green), Practice (orange), plus 2 leaf shapes.
- A pencil cup (purple) and a small plant at the bottom-right. These are optional at < 1024 px.
- One purple orbit ellipse stroke behind the laptop.
- Requirements:
  - The SVG has `role="img"` and an `aria-label`, and the decorative inner text is `aria-hidden`.
  - Size budget: ≤ 14 KB minified.
  - It uses CSS variables (`--brand`, `--green`, `--blue`, `--surface`) so dark mode works.
  - `prefers-reduced-motion` stops the float.

### 4.6 Stats strip (`src/site/sections/StatsStrip.tsx`)

- White card, radius 28 px, padding 28 px 32 px, shadow `0 30px 60px -28px rgba(109,40,217,.35)`, 1 px `--border`.
- 4 cells in a row with **1 px × 56 px vertical dividers** between them (no per-cell tint backgrounds any more). On mobile use 2×2 with no dividers.
- Each cell:
  - a 64 px round icon tile: mint `#e7f8f0` with a green `Users` icon, peach `#fff1e3` with an orange `FileText`, light blue `#e8f0ff` with a blue `Layers`, pink `#ffe8f0` with a rose `BadgeCheck`/`Award`. The icons are outline, 28 px, stroke 2.
  - value 28 px / 800, caption 15 px `--text-2`.
- Copy, using **real** numbers:
  - `{totalQuestions}+` / "Bilingual questions"
  - "3 Papers" / "Full exam practice"
  - `{moduleCount} Modules` / "Across 2 exams"
  - "100% Free" / "No sign-up · No ads"
- Remove the deprecated `BadgeIndianRupee` import.

### 4.7 Rest of the home page

Keep every section and its order. Re-tint them:

| Section | New look |
|---|---|
| Popular exams (`#exams`) | background `linear-gradient(180deg, #f8f7fe, #ffffff)`. Exam pills use the `.pill` style. The SSC card is tinted blue (keep), the JPSC card green (keep) |
| Mock tests (`#mocks`, `section-alt`) | background `linear-gradient(180deg, #f5f3ff 0%, #eef2ff 100%)`. Series cards cycle **purple, blue, green** (strip + button gradient): purple `#6d28d9→#a855f7`, blue `#2563eb→#06b6d4`, green `#059669→#22c55e` |
| Practise by subject | unchanged (subject colours); the toggle uses `.pill` |
| Why us (`#why`) | `linear-gradient(135deg, #faf5ff 0%, #fdf2f8 50%, #eff6ff 100%)`. The 🎯 tile becomes the new logo mark on a purple gradient |
| How it works (`#how`) | `linear-gradient(180deg, #f5f3ff, #effdf6)`. Step cards cycle purple, blue, green, pink |
| CTA band | `linear-gradient(110deg, #4c1d95, #6d28d9 45%, #2563eb)`; white + glass buttons |
| Section H2 underline bar | `--grad-brand` (purple → blue) |

---

## 5. Site chrome

### 5.1 Header (`src/site/layout/SiteHeader.tsx`, `MegaMenu.tsx`, `MobileMenu.tsx`)

- **Logo mark:** a new `LogoMark` component (`src/site/components/LogoMark.tsx`), a 40 px circle with a `#6d28d9 → #4c1d95` gradient and a white graduation-cap SVG (lucide `GraduationCap` is fine). Use it in the header, mobile menu, footer, `ExamPickerDialog` and the CBT header (replace every 🎯 logo tile). Word mark: "SSC CGL" in `--text` (800) and "Practice" in `--brand`.
- Nav links: 15 px / 600, `--text`. Active and hover use `--brand` with the gradient underline (`.nav-link::after` now `--grad-brand`).
- Optional (only if it needs no logic change): turn "Practice" into a dropdown that reuses the MegaMenu "Practice by subject" column for the active exam. If it needs new logic, keep it a plain link and note it.
- Search: a pill with radius 999 px, 1 px `--border-strong`, `--surface` background, a "Ctrl + K" chip on `--surface-2`. On hover it gets a `--brand` border and a `0 0 0 4px var(--brand-50)` ring.
- Language button: a pill with the lucide `Globe` icon, label `EN` / `हिं` / `EN+हिं`, and a chevron. Same menu.
- "My Dashboard": the primary purple gradient button with the lucide `UserRound` icon, radius 12 px.
- Nav badges (streak, revision count) stay. The streak badge uses the `brand` tone (now purple).

### 5.2 Mobile menu

Same items with the new logo, a purple active row (`--brand-50` background, `--brand` text) and the purple primary button.

### 5.3 Footer (`src/site/layout/SiteFooter.astro`, `colour-layer.css`)

The navy background becomes **deep indigo** `#14112e`, with glows `radial-gradient(700px 300px at 10% 0%, rgba(109,40,217,.35), transparent 60%)` and `radial-gradient(600px 300px at 90% 100%, rgba(37,99,235,.22), transparent 60%)`. The top line uses the new 3-colour `--grad-rainbow`. Links are `#c4b5fd` on hover. Use the new logo mark.

---

## 6. Hardcoded colours: the sweep (most important step)

After the token change, search the code for hardcoded colours:

```
rg -n "emerald-|green-|#16a34a|#22c55e|#15803d|sh-green|blue-50|blue-600|from-blue|to-cyan|#2563eb|#1e3a8a|#0b1220" src/site src/pages src/layouts
```

For **each** hit, decide which case it is:

| Case | Example | Action |
|---|---|---|
| **A — call to action** (a button or link that starts or continues something) | "Start now", "Start revision", "Continue plan", "Start full mock test", hero CTAs, "Take 100-question mock", "Get started for free" | → purple: use the Button `primary` variant (or `var(--cta)` / `--grad-cta` / `--sh-cta`) |
| **B — semantic success / correct / answered** | correct option, ✓ correct count, "Answered" legend, accuracy ≥ target, "Queue on track", streak done day, FREE tag, JPSC accent, CBT Save & Next, revision "promoted" | → **keep green** |
| **C — brand blue used as "primary"** (links, active tab, outline buttons, headers, dashboard hero) | `text-blue-600` links, `bg-blue-50` selected chips, `from-blue-600 to-cyan-500` banners | → purple tokens (`--brand`, `--brand-50`, `--grad-brand`) |
| **D — SSC exam accent / subject colours / charts** | SSC CGL card tint, `SUBJECT_METAS` colours, chart series | → keep (SSC stays blue) |
| **E — navy surfaces** | footer, CBT header | footer → indigo (§5.3); CBT header stays navy |

Files with the most hits (start here). Record each file as done in §9:
`RevisionIsland.tsx` (15), `CbtExamIsland.tsx` (14, mostly case B, leave them), `PerformanceIsland.tsx` (9), `HeroIllustration.astro` (rewrite), `PracticeIsland.tsx` (8, mostly B), `PlanIsland.tsx` (8), `DashboardIsland.tsx` (8), `CbtInstructions.tsx` (8: "I am ready to begin" → purple, the legend stays), `ActivityHeatmap.tsx` (7: heat-map scale → purple scale `#ede9fe → #6d28d9`), `MockReviewIsland.tsx` (7, mostly B), `MockResultIsland.tsx` (7), `index.astro` (7), `ResultIsland.tsx` (5), `HomeUserHero.tsx` (5), `OptionRow.tsx` (4, B), `CommandPalette.tsx`, `ScoreTrend.tsx`, `SeriesCard.tsx`, `BookmarksIsland.tsx`, `SiteHeader.tsx`, `MobileMenu.tsx`, `SubjectIsland.tsx`, `StatCard.tsx`, `SettingsIsland.tsx`, `PracticeSetupPanel.tsx`.

**Dashboard hero cards** (`DashboardIsland.tsx`): the study-plan card gradient becomes `linear-gradient(135deg, #4c1d95, #6d28d9 55%, #2563eb)`; the mock card becomes `linear-gradient(135deg, #1e1b4b, #312e81 60%, #4338ca)`. White and glass buttons inside stay.

**KPI / StatCard tones** cycle **purple, blue, green, orange** (`StatCard` `tone`: add `purple`, make it the first tone).

---

## 7. `colour-layer.css` updates

- `.site-header`: remove the `::after` rainbow hairline and update the shadow (§4.2).
- `.nav-link::after`: `--grad-brand`.
- `.hero-site`: becomes the full-bleed hero (§4.1) with no border or radius. Add the `.hero-wave` blob styles and the `.hero-swash` positioning.
- `.stats-strip .s:nth-child(n)` tints: **remove** them; add `.stats-strip .s + .s::before` dividers on ≥ 1024 px.
- Section bands: new gradients from §4.7, with dark-mode overrides to `--surface-2`.
- `.series-card[data-accent]`: add a `purple` accent and set the home cards to purple, blue, green.
- `.test-row` left borders: purple, blue, green.
- `.pill.on`: purple glow.
- `.site-footer`: indigo (§5.3).
- Keep every dark-mode override and the `prefers-reduced-motion` block.

---

## 8. Verification

1. `npm run check` (0 errors), `npm test` (17/17), `npm run build` (21 pages).
2. Browser at 1440×900: the home page matches `hero-reference.png` in layout, colours and hierarchy (it does not need to be pixel-identical; the illustration is our own SVG).
3. Every route at 1440, 1280 and 390, light and dark: no green CTA left (case A), green still used for correct/success (case B), CBT status colours unchanged, no horizontal scroll, AA contrast (check purple text on lavender bands with the browser's contrast tool).
4. Re-run the user journeys: home → exam page → subject → practice → result; plan → practice item; SSC mock → submit → scorecard → solutions; JPSC mock start. Nothing may behave differently than before.
5. Lighthouse (desktop) on `/`: Performance ≥ 90, Accessibility ≥ 95. The new SVG must not drop Performance below 90.

---

## 9. Task checklist (Antigravity ticks these)

Mark `- [x] … — ✅ YYYY-MM-DD (evidence)` or `- [!] … — ⚠️ reason`. Fill **Notes** and add a Progress Log row in `../W5_TASKS_CHECKLIST.md` when done.

### Stage V0 — Baseline
- [ ] V0.1 Read this file, `hero-reference.png`, W1 §9–§11 and `src/styles/colour-layer.css`.
- [ ] V0.2 Take "before" screenshots of `/`, `/exam/ssc-cgl/`, `/home`, `/mock`, `/plan`, `/practice?…`, `/mock/test` (1440 + 390) into `Docs/website/v2/before/`.
- [ ] V0.3 `npm run check`, `npm test`, `npm run build` pass; record the counts.

### Stage V1 — Tokens & base components
- [ ] V1.1 New light and dark tokens in `global.css` (§2), `@theme inline` additions.
- [ ] V1.2 Button (`primary` purple gradient, `outline-brand`, `success` stays green, new `xl` size), Badge (`hero` tone), Card, pill/tabs, Bar (§3).
- [ ] V1.3 `colour-layer.css` updates (§7).

### Stage V2 — Chrome
- [ ] V2.1 `LogoMark` component; replace every 🎯 logo tile (header, mobile menu, footer, exam picker, CBT header).
- [ ] V2.2 Header: nav, search pill, globe language pill, purple "My Dashboard", no rainbow hairline (§5.1).
- [ ] V2.3 Mobile menu (§5.2) and footer (§5.3).

### Stage V3 — Home hero
- [ ] V3.1 Full-bleed hero background with waves; no overflow at 390 px (§4.1).
- [ ] V3.2 Honest badge, H1 with blue/green words and the purple swash, check-circle steps, copy, CTAs, trust row (§4.3–4.4).
- [ ] V3.3 New `HeroIllustration.astro` inline SVG (§4.5), ≤ 14 KB, dark-mode aware, reduced-motion safe.
- [ ] V3.4 Stats strip redesign with real numbers (§4.6).

### Stage V4 — Rest of the home page
- [ ] V4.1 Section bands, series cards purple/blue/green, how-it-works, CTA band (§4.7).

### Stage V5 — Inner pages sweep
- [ ] V5.1 Hardcoded colour sweep (§6) across all listed files, with each hit classified A–E. List the files in Notes.
- [ ] V5.2 Dashboard hero cards and StatCard tones (§6).
- [ ] V5.3 Exam page band, anchor tabs, subject rows and test rows in the new palette.
- [ ] V5.4 CBT: only the logo mark and the instructions page "I am ready to begin" button change; status colours and Save & Next unchanged.

### Stage V6 — QA
- [ ] V6.1 Screenshots "after" (same set as V0.2) into `Docs/website/v2/after/`; compare the home page with `hero-reference.png`.
- [ ] V6.2 Light + dark, 1440 / 1280 / 390, no horizontal scroll, AA contrast.
- [ ] V6.3 Journeys from §8.4 behave exactly as before.
- [ ] V6.4 `npm run check`, `npm test`, `npm run build` clean; Lighthouse on `/`.
- [ ] V6.5 Progress Log row + decisions in `W5_TASKS_CHECKLIST.md`.

**Notes:**

**Stage result:**

---

## 10. Decisions

| # | Decision | Reason |
|---|---|---|
| VD1 | Primary colour changes from green to purple `#6d28d9`; blue and green become accents (SSC / JPSC) | Owner approved the purple reference design |
| VD2 | Semantic greens (correct, answered, success) and all CBT status colours stay | Meaning must not change; the real exam uses these colours |
| VD3 | No "#1 platform" claim; real counts only | Unverifiable claims are misleading |
| VD4 | Laptop illustration is an original inline SVG, not the reference PNG | Speed, dark mode, own assets (W0 rule 6) |
| VD5 | Behaviour frozen; re-theme only | The review fixes of 2026-11-30 must not regress |

---

## 11. Prompt for Antigravity (owner pastes this)

```
You are working in Astro-App/. Read Docs/website/v2/V2_THEME_REDESIGN.md completely and look at Docs/website/v2/hero-reference.png.
Re-theme the whole website to the purple design described there, stage by stage (V0 → V6).
Rules: do not change any behaviour or logic (engine, services, contexts, planRoutes, siteData, CBT logic) — only classNames, CSS, tokens, static markup and SVG.
Keep semantic greens (correct / answered / success) and all CBT status colours. Do not add a "#1 platform" claim. Build the laptop illustration as an inline SVG, never ship the PNG.
After every task run npm run check, npm test and npm run build, check the page in the browser at 1440, 1280 and 390 px in light and dark, then tick the task in §9 of that file with evidence. If something is unclear or needs a logic change, stop and write it under Notes instead of guessing.
```
