# W1 — Design System (website)

Genre: a clean, friendly, trustworthy Indian exam-prep website. White pages, soft blue/cyan/green hero gradient, bold dark headings, a green primary call-to-action, blue links and active states, pastel feature cards, rounded white cards with light borders and soft shadows, and a dark navy footer. Light theme is the default. Dark theme is supported and must look finished.

Visual reference: `prototype/` (`home.html` shows the full language). Token values are in `prototype/styles.css` (`:root`, `[data-theme="dark"]` and the "WEBSITE LAYER" block). Copy them into `src/styles/global.css` (W2 §3).

---

## 1. Principles

1. **Website first.** Top navigation, scrolling pages made of full-width section bands, centred content. No app sidebar, no phone-style stacks of full-width buttons.
2. **Clear hierarchy.** Big, friendly H1s; one green primary CTA per section; secondary actions as blue-outline buttons or text links.
3. **Information density like a portal.** Exam cards in grids, test lists as rows with metadata (Questions · Marks · Minutes), facts tables, sticky right rails on content pages.
4. **Colourful, never black-and-white.** Owner feedback: every section must look different and lively. Use tinted section bands, coloured card tints and accent strips, coloured shadows and gradient buttons (see §11). Keep text on white or very light tints so it stays readable.
5. **Bilingual.** Hindi text uses Noto Sans Devanagari with a larger line-height.
6. **The exam screen is separate.** No website chrome during a test (W4).

## 2. Colour tokens

### Light (default)

| Token | Value | Use |
|---|---|---|
| `--bg` | `#f7f9fc` | alternate section bands (`.section-alt`), page canvas behind cards |
| page background | `#ffffff` | `body.site` |
| `--surface` / `--surface-2` / `--surface-3` | `#ffffff` / `#f1f3f9` / `#e9edf5` | cards / inset & table headers / tracks |
| `--border` / `--border-strong` | `#e3e7ef` / `#cfd6e3` | card borders / inputs, pills |
| `--text` / `--text-2` / `--text-3` | `#0b1220` / `#475467` / `#8790a3` | headings / body secondary / captions |
| `--brand` / `--brand-hover` | `#2563eb` / `#1d4ed8` | links, active nav/tab, selected pills, outline buttons, progress |
| `--brand-50/100/200` | `#eff6ff` / `#dbeafe` / `#bfdbfe` | tints |
| `--cta` / `--cta-hover` / `--cta-50` | `#16a34a` / `#15803d` / `#f0fdf4` | **primary buttons** ("My Dashboard", "Start now", "Start preparing for free"), FREE tags, first stat tile |
| `--cyan` / `--cyan-50` | `#06b6d4` / `#ecfeff` | logo gradient, hero gradient, accents |
| semantic | success `#059669`, danger `#dc2626`, warning `#d97706`, info `#0284c7` (+ `-bg`, `-border`) | correct/wrong/needs-practice/explanations |
| `--navy` | `#0b1220` | footer, exam header |
| exam accent | SSC `#2563eb`/`#eff6ff`, JPSC `#059669`/`#ecfdf5` | from `activeExam.color/bgLight` |
| pastel feature cards | green `#ecfdf3` / pink `#fff1f3` / yellow `#fffbeb` / violet `#f5f3ff` / blue `#eff6ff` / cyan `#ecfeff`, each with a solid icon tile (`#22c55e`, `#f43f5e`, `#f59e0b`, `#8b5cf6`, `#3b82f6`, `#06b6d4`) | "Why us", promo cards |

Hero gradient: `linear-gradient(120deg, #eff6ff 0%, #ecfeff 55%, #f0fdf4 100%)`.
Blue banner gradient (CTA band, result/score heroes): `linear-gradient(110deg, #1e3a8a, #2563eb 60%, #06b6d4)` or `linear-gradient(135deg, #0b1f4d, #1e3a8a 50%, #2563eb)`.

### Dark (`[data-theme="dark"]`)

Use the dark values from `prototype/styles.css`: page `#080d19`, surfaces `#0f1626`/`#141d31`/`#1b263d`, borders `#1f2a40`/`#2b3954`, text `#e8ebf3`/`#a4aec3`/`#6c7791`, brand `#3b82f6`. The hero gradient becomes `#0f1f45 → #0b2a33 → #0d2a1c`. Pastel cards become `--surface-2` with the same solid icon tiles. The header becomes `rgba(15,22,38,.94)`.

### CBT status colours (fixed)
Answered `#16a34a` · Not answered `#dc2626` · Not visited `#e5e7eb` · Marked `#7c3aed` · Answered & marked `#7c3aed` with a green dot · current = amber outline `#f59e0b`. Shapes in W4 §7.

## 3. Typography

- Fonts (already installed by Fontsource): **Inter Variable** for everything (headings and body), **Noto Sans Devanagari Variable** for Hindi, **JetBrains Mono Variable** for timers. Plus Jakarta Sans is no longer used; uninstall it in Stage W1.
- Scale:

| Style | Size / weight | Notes |
|---|---|---|
| Hero H1 | 44 px, weight 500 for line 1 and 800 for line 2 (`<strong>` on its own line) | −0.03em, line-height 1.15 |
| Page H1 (exam/test pages) | 32 px / 800 | |
| Section H2 | 28 px / 700 | with a 15 px `--text-2` sub-line |
| Card H3 | 16–16.5 px / 700 | |
| Body | 14–15 px / 400–500 | 16 px in hero copy |
| Caption / meta | 12.5–13 px | `--text-3` |
| Eyebrow | 11 px / 700 / uppercase / 0.08em | |
| Question text | 17–17.5 px / 600 / 1.65 | Hindi 16 px / 1.75 |

## 4. Header (all pages except the CBT)

Sticky, 68 px, white with 94 % opacity and backdrop blur, 1 px bottom border. Content in the 1240 px container:

`[🎯 SSC CGL Practice]  Exams ▾  Practice  Mock Tests  Study Plan  Revision  Analytics  More ▾  ……  [🔍 Search…]  [अ EN+हिं ▾]  [My Dashboard]`

- **Logo:** gradient tile (blue → cyan) with 🎯, the text "SSC CGL" plus "Practice" in brand blue.
- **Exams ▾ mega menu** (hover and focus): left column lists the exams (SSC CGL, JPSC CCE, "More coming soon"); hovering one switches the two right columns. "Practice by subject" lists the subjects of that exam; the exam column has Exam overview, Syllabus, Full mock tests, My analytics, Today's study plan.
- Nav items: active page in brand blue, weight 600. Hover gives a grey pill background.
- **More ▾:** Bookmarks, Settings, Backup progress, How it works, Dark mode toggle.
- **Search box** (170–340 px depending on the width) opens the command palette (Ctrl/⌘ K): exams, subjects, topics, pages, actions.
- **Language button:** dropdown with Both / English / हिन्दी (LanguageContext).
- **Primary button "My Dashboard"** (green) → `/home`.
- Streak and revision counts appear as small badges next to "Study Plan" (🔥12) and "Revision" (red count) when > 0.
- Below 1024 px: logo, search icon, language icon and a hamburger that opens a full-height `Sheet` with all nav items, the exam switcher and settings.

## 5. Footer (all pages except the CBT)

Navy `#0b1220`, 56 px top padding. 5 columns: brand blurb (logo + 2 lines), **Exams**, **Prepare** (topic practice, mock tests, daily plan, revision), **Your data** (dashboard, analytics, bookmarks, backup & restore), **About** (why us, how it works, about this app). A bottom bar shows "© 2026 SSC CGL Practice · Independent practice platform, not affiliated with SSC or JPSC." and, on the right, "📦 {totalQuestions} questions · Progress saved on this device". Two columns on mobile.

## 6. Section and page patterns (see prototype)

| Pattern | Where | Spec |
|---|---|---|
| **Hero panel** | Home | rounded 28 px panel inside the container, hero gradient, 2 columns (copy + original SVG illustration), padding 56/64/96 px, with the stats strip overlapping its bottom edge |
| **Steps line** | Home hero | "Practise ▸ Test ▸ Revise ▸ Succeed" with small green triangles |
| **Stats strip** | Home | white rounded card, 4 cells (icon tile + bold value + caption); the first cell has a green tint; overlaps the hero by −56 px |
| **Section band** | All marketing sections | 64 px vertical padding; alternate white and `--bg`; `section-head` = H2 + sub-line on the left, link on the right |
| **Pill tabs** | Popular exams, filters | white rounded container with 38 px pills; active pill is solid brand blue; "Soon" badge for disabled categories |
| **Exam card** | Exams grid, syllabus lists | white card, 44 px emoji logo tile, name, sub-line, chevron; hover lifts 2 px; "soon" state at 60 % opacity |
| **Series / test card** | Home mock section | logo tile + FREE tag, title, "100 Questions · 200 Marks · 60 Minutes", language and marking badges, 3 bullets, full-width blue outline button |
| **Test row** | Mock tests page, exam page | horizontal row: logo, badges (FREE, Your exam, negative marking), title, meta line with icons, right side score/button |
| **Pastel feature card** | Why us, promos | 18 px radius, pastel background, 56 px solid icon tile with shadow, H3 + 1 line; staggered 2×2 grid (second column offset 24 px) |
| **Exam header band** | Exam page, mock tests page | light gradient band under the header: breadcrumb, big logo tile, H1, sub-line, badges, CTA column on the right |
| **Anchor tabs** | Exam page | sticky under the header (top 68 px); active tab has a 2.5 px blue underline; scroll-spy updates it |
| **Facts table** | Exam overview | 2 columns, label column tinted |
| **Sticky right rail** | Exam page, practice, subject, mock tests | 340 px column of small cards (today's plan, weak topics, revision, keyboard) |
| **CTA band** | Home bottom | blue gradient banner, white H2, white + glass buttons |
| **Breadcrumb** | Every inner page | Home › … › current |
| **Blue gradient hero card** | Dashboard plan/mock heroes, results | the mobile app's hero moments in the website palette |

## 7. Components (shadcn-based; restyle the existing `src/components/ui`)

- **Button:** `primary` = green `--cta` with a soft green shadow; `outline` = white + 1.5 px brand border + brand text; `secondary` = white + grey border; `ghost`; `white` and `glass` (on blue banners); `destructive`; `success` (CBT Save & Next). Sizes 32 / 40 / 48, radius 10 px.
- **Badge:** pill 22 px; tones brand, success, danger, warning, info, neutral, glass, **free** (green tint).
- **Card:** white, 1 px border, radius 14–16 px, `shadow-xs`, hover `shadow-md` + −2 px lift for clickable cards.
- **Tabs:** underline style (anchor tabs, results tabs) and pill style.
- **Table:** uppercase 11.5 px header on `--surface-2`, row hover; action cells `white-space: nowrap`.
- **Dialog/AlertDialog/Sheet/Popover/Tooltip/DropdownMenu/Command/Sonner/Skeleton:** shadcn defaults with our radius (20 px dialogs) and tokens.
- Custom: `SiteHeader`, `MegaMenu`, `MobileMenu`, `SiteFooter`, `Hero`, `StatsStrip`, `SectionHead`, `PillTabs`, `ExamCard`, `SeriesCard`, `TestRow`, `FeatureCard`, `ExamHeaderBand`, `AnchorTabs`, `FactsTable`, `Breadcrumb`, `StatCard`, `ProgressRing`, `Bar`, `SubjectCard`, `TopicTable`, `PracticeSetupPanel`, `QuestionCard`, `OptionRow`, `ExplanationBox`, `RichText`, `EmptyState`, `ErrorState`, charts.

## 8. Illustration and imagery

- The hero uses an **original inline SVG** composition: an exam window with a timer, options and a palette, plus floating "Accuracy 78 %", "Study streak 12 days" and rising-bar chart cards, and a stack of books. The prototype's SVG can be used directly (it was made for this project). Keep illustrations as inline SVG components so they load instantly and theme-switch.
- Exam "logos" are emoji in tinted tiles (🏆 SSC CGL, 🏛️ JPSC). No official emblems.
- No stock photos, no copied illustrations. Avatars are initials.

## 9. Motion & hover transitions (required on every page)

- Base transition: `.28s cubic-bezier(.2,.8,.2,1)` on transform, box-shadow, border colour, background and colour for every interactive element.
- **Cards** (all clickable cards, exam cards, series cards, test rows, subject cards, stat cards): hover lifts −4 px (feature cards −6 px), gets the larger coloured shadow and a brand-200 border. Icon tiles inside scale 1.08–1.12 and rotate −6°. Chevrons slide 4 px right.
- **Buttons:** primary = green gradient; on hover it lifts −2 px, its green shadow grows, and a white "shine" sweeps across (0.6 s). Outline/secondary buttons lift −2 px with a card shadow.
- **Nav links:** a gradient underline grows on hover and stays on the active page. The logo tile tilts on hover. Dropdowns fade and slide in (0.22 s).
- **Pills/chips:** hover = brand border, text and tint; the active pill is a blue→cyan gradient with a glow.
- **Lists and options:** list rows get a left-to-right brand tint on hover; answer options slide 4 px right and gain a shadow.
- **Footer links** slide 3 px right on hover.
- **Entrance:** section content fades and rises 14 px on scroll-into-view with a 60 ms stagger (`motion` `whileInView`, once). Stats-strip numbers count up. Progress bars and rings animate from 0. Hero illustration cards float gently (6 s loop).
- `prefers-reduced-motion: reduce` disables all animation and transitions. The CBT exam screen has no decorative motion.

## 10. Accessibility

AA contrast in both themes. Visible 2 px brand focus ring. The mega menu opens on hover **and** keyboard focus (Enter/Space/↓) and closes on Esc. Anchor tabs are real links. `lang="hi"` on Hindi spans. Hit targets ≥ 32 px.

## 11. Colour & depth (owner requirement: "colourful, box shadows, every section different")

The exact CSS is in the **"COLOUR & DEPTH LAYER"** block at the end of `prototype/styles.css` (plus the "more colour" block after it). Implement every rule there as Tailwind utilities or component variants.

- **Shadows:** cards use `--sh-card` = `0 6px 18px -6px rgba(37,99,235,.16), 0 2px 5px rgba(16,24,40,.05)` at rest and `--sh-card-hover` = `0 18px 38px -12px rgba(37,99,235,.30), 0 4px 10px rgba(16,24,40,.06)` on hover. There are coloured variants for green, violet, orange and pink elements (`--sh-green` etc.). The stats strip and hero panel have large soft blue shadows.
- **Page canvas:** `#fbfcfe` with three fixed, very soft radial colour blobs (cyan top-right, violet left, green lower-right).
- **Header:** a 3 px rainbow gradient hairline at the bottom (`#2563eb → #06b6d4 → #22c55e → #f59e0b → #ec4899 → #8b5cf6`) plus a soft blue shadow. **Footer:** the same rainbow line on top and blue/cyan glows on the navy background.
- **Section bands are all different:** Popular exams = blue→cyan tint; mock tests (`section-alt`) = light blue→lavender; Why us = peach→pink→lavender; How it works = cyan→mint; the rest white. Every section H2 has a 56×4 px blue→cyan gradient underline bar.
- **Hero:** the second H1 line is gradient text (blue → teal → green). The panel has a light blue border and shadow.
- **Stats strip cells** each have their own tint (green, amber, blue, rose).
- **KPI / stat cards** cycle 4 colours: a 4 px gradient top strip and a light diagonal tint (blue/cyan, green/lime, orange/amber, violet/pink).
- **Series (mock) cards** cycle blue, green and violet→pink: a 5 px gradient top strip, a light tinted body and a **solid gradient button** in the same colour.
- **Test rows** have a 5 px coloured left border (blue, green, violet).
- **Subject cards** are tinted with their own subject colour (`--c` from `SUBJECT_METAS`, 9 % mix) and get a shadow in that colour on hover.
- **Exam cards** for available exams use the exam tint (SSC blue, JPSC green).
- **How-it-works cards** are pastel per step (blue, green, rose, violet) with matching coloured shadows.
- **Card headers** have a subtle brand-50 → transparent gradient. **Table headers** use a blue→lavender tint.
- **Progress bars** fill with the blue→cyan gradient.
- **Dark mode:** tints become 12 % alpha colour on dark surfaces, gradient text uses lighter stops (`#60a5fa → #22d3ee → #4ade80`), and shadows become dark. Text contrast must stay AA.
