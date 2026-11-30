# D1 — Design System (desktop)

The design language is a calm, premium SaaS / exam-suite look: a deep navy sidebar, light content canvas, indigo brand, generous white space, crisp 1 px borders, soft shadows, and gradient "hero" cards for the moments that matter (today's plan, mock test, scorecards). It keeps continuity with the mobile app (`#0f172a` navy, `#4f46e5` indigo, SSC blue, JPSC green, per-subject colours) but drops the phone patterns.

The visual reference is `prototype/` (open `prototype/index.html`). The token names below are the same ones used in `prototype/styles.css`.

---

## 1. Principles

1. **Information first.** Desktop users scan. Use tables, grids and side panels instead of long single-column scrolls.
2. **One primary action per view.** Exactly one indigo filled button per region. Everything else is secondary, ghost or a link.
3. **Calm surfaces, vivid moments.** Most cards are white with a border. Gradient heroes only for: study plan, mock CTA, practice result, mock scorecard, revision-due, landing.
4. **Numbers are UI.** Big tabular numerals (`font-variant-numeric: tabular-nums`) for scores, timers and stats.
5. **The exam screen is sacred.** No sidebar, no decoration, high contrast, the conventions candidates know from the real CBT (D4).
6. **Bilingual by default.** Hindi always renders in Noto Sans Devanagari with a slightly larger line-height.

## 2. Colour tokens

Define these in `src/styles/global.css` under Tailwind v4 `@theme` (D2 §3) and map shadcn's variables onto them.

### Light (default)

| Token | Value | Use |
|---|---|---|
| `--bg` | `#f5f6fa` | app canvas |
| `--surface` | `#ffffff` | cards, popovers |
| `--surface-2` | `#f1f3f9` | inset areas, table headers, segmented background |
| `--surface-3` | `#e9edf5` | progress tracks, skeletons |
| `--border` | `#e3e7ef` | default 1 px borders |
| `--border-strong` | `#cfd6e3` | hover borders, inputs |
| `--text` | `#0b1220` | headings, body |
| `--text-2` | `#475467` | secondary text |
| `--text-3` | `#8790a3` | captions, eyebrow labels |
| `--brand` / `--brand-hover` | `#4f46e5` / `#4338ca` | primary actions, active states |
| `--brand-50/100/200` | `#eef2ff` / `#e0e7ff` / `#c7d2fe` | tints |
| `--violet` | `#7c3aed` | accent, "marked for review" |
| `--navy` / `--navy-2` / `--navy-3` | `#0b1220` / `#111a2e` / `#1a2540` | sidebar, exam header |
| `--success` (+ `-bg`, `-border`) | `#059669` / `#ecfdf5` / `#a7f3d0` | correct, strong |
| `--danger` | `#dc2626` / `#fef2f2` / `#fecaca` | wrong, critical |
| `--warning` | `#d97706` / `#fffbeb` / `#fde68a` | needs practice, timer warning |
| `--info` | `#0284c7` / `#f0f9ff` / `#bae6fd` | explanations, "good" |
| `--exam` / `--exam-bg` | SSC `#2563eb` / `#eff6ff`, JPSC `#059669` / `#ecfdf5` | set from `activeExam.color` / `bgLight` |

### Dark (`[data-theme="dark"]`)

| Token | Value |
|---|---|
| `--bg` | `#080d19` |
| `--surface` / `--surface-2` / `--surface-3` | `#0f1626` / `#141d31` / `#1b263d` |
| `--border` / `--border-strong` | `#1f2a40` / `#2b3954` |
| `--text` / `--text-2` / `--text-3` | `#e8ebf3` / `#a4aec3` / `#6c7791` |
| `--brand` / `--brand-hover` | `#6366f1` / `#818cf8` |
| tints (`-50/-100/-200`, semantic `-bg`, `-border`) | the same hue at 12 % / 20 % / 35 % alpha |

Dark mode must look as polished as light mode. Every screen is checked in both (D5).

### CBT status colours (fixed, both themes)

| Status | Colour | Shape (palette button) |
|---|---|---|
| Not visited | `#e5e7eb` (dark `#2b3954`), border `#d1d5db` | rounded square |
| Not answered | `#dc2626` | rounded top, deep-rounded bottom ("shield") |
| Answered | `#16a34a` | deep-rounded top, rounded bottom |
| Marked for review | `#7c3aed` | circle |
| Answered & marked | `#7c3aed` + small green dot at bottom-right | circle with badge |
| Current question | amber 3 px outline `#f59e0b`, offset 2 px | – |

These shapes follow the convention of real computer-based tests, so candidates already know them. Shape and colour are both used, so the palette works for colour-blind users.

### Subject and paper colours

Reuse `SUBJECT_METAS` and `PAPER_GROUP_COLORS` from `src/mobile/screens/SubjectsScreen.tsx`. Move them to `src/desktop/lib/subjectMeta.ts` and add an optional `lucide` icon name per subject. Emoji icons stay allowed **inside subject tiles only**. App chrome (nav, buttons, headers) uses lucide icons.

## 3. Typography

Self-host the fonts with Fontsource (no Google Fonts request in production):

| Role | Font | Package | Weights |
|---|---|---|---|
| UI / body | Inter Variable | `@fontsource-variable/inter` | 400–800 |
| Display / headings | Plus Jakarta Sans Variable | `@fontsource-variable/plus-jakarta-sans` | 600–800 |
| Hindi | Noto Sans Devanagari Variable | `@fontsource-variable/noto-sans-devanagari` | 400–700 |
| Timer / numbers in exam | JetBrains Mono Variable | `@fontsource-variable/jetbrains-mono` | 500–700 |

Font stack: `"Inter Variable", "Noto Sans Devanagari Variable", system-ui, sans-serif`. Devanagari glyphs then fall through to Noto automatically.

| Style | Size / line-height / weight | Tracking |
|---|---|---|
| Display (landing h1) | 54 / 1.08 / 800 | −0.035em |
| H1 page title | 30 / 1.2 / 800 (hero: 28–34) | −0.02em |
| H2 section | 20 / 1.3 / 700 | −0.02em |
| H3 card title | 16 / 1.4 / 700 | −0.01em |
| Body | 14 / 1.5 / 400–500 | 0 |
| Small | 12.5 / 1.45 | 0 |
| Eyebrow | 11 / 700 / UPPERCASE | 0.08em |
| Question text (practice/exam) | 17–17.5 / 1.65 / 600 | 0 |
| Hindi question text | 16 / 1.75 / 500, colour `--text-2` | 0 |
| Stat value | 28 / 800 display, tabular numerals | −0.02em |
| Exam timer | 22 / 700 JetBrains Mono | 0.02em |

A "Question text size" preference (A− / A / A+ → 0.9 / 1 / 1.15 scale) applies to question, option and explanation text only.

## 4. Spacing, radius, elevation

- 4 px base grid. Common gaps: 8, 12, 16, 24, 32. Page padding 28 px top, 32 px sides. Card padding 20 px (large 24 px).
- Radius: `sm 8`, `md 12` (buttons 10), `lg 16` (cards), `xl 20` (modals), `2xl 28` (hero cards). Pills are fully rounded.
- Shadows: `xs` on resting cards; `md` on hover and popovers; `lg` on heroes and modals; `brand` (indigo glow) only on the primary button.
- Borders: always 1 px `--border`. Selected states use 1.5–2 px `--brand`.

## 5. Layout grid

- **App shell:** sidebar 264 px (collapsible icon rail 76 px) · top bar 64 px, sticky, translucent with backdrop blur · content `max-width: 1440px`, centred.
- Content grids: 12-column mental model. Use the prototype's patterns:
  - `main + side` = `minmax(0,1fr) 360px`
  - `side + main` = `300px minmax(0,1fr)` (filters / navigator on the left)
  - KPI row = 4 equal columns
  - Subject cards = 3 columns in the library and 4 on the dashboard
- Breakpoints:
  - ≥ 1280: full design
  - 1024–1279: sidebar collapses to the icon rail, and `main + side` becomes a single column when needed
  - < 1024: sidebar becomes a drawer (shadcn `Sheet`) opened from a hamburger, all grids stack, the search turns into an icon, and the CBT palette moves into a bottom sheet
  - Test at 390 px: no horizontal scroll

## 6. Components (build on shadcn/ui)

| Component | Base | Notes |
|---|---|---|
| `Button` | shadcn `button` | variants: `default` (brand + glow), `secondary` (white + border), `ghost`, `outline`, `destructive`, `white` (on heroes), `glass` (on heroes), `success` (exam Save & Next). Sizes sm 32 / default 40 / lg 48. |
| `Card`, `CardHeader`, `CardContent` | shadcn `card` | header row has title + right-side actions and a bottom border |
| `Badge` | shadcn `badge` | tones: brand, success, danger, warning, info, neutral, glass |
| `Tabs` (underline) and `Segmented` | shadcn `tabs` / `toggle-group` | segmented = pill track, used for language, theme, goal, size |
| `Chip` (filter pill) | `toggle-group` | active = inverted (text colour background) |
| `Progress` / `Bar` | shadcn `progress` | 6/8/10 px, optional target marker |
| `ProgressRing` | custom SVG | sizes 120–150, gradient stroke |
| `StatCard` | custom | icon tile + label + value + delta |
| `Table` | shadcn `table` | uppercase small header on `--surface-2`, row hover |
| `Dialog`, `AlertDialog`, `Sheet`, `Popover`, `Tooltip`, `DropdownMenu` | shadcn | all confirmations use `AlertDialog` (replaces `appAlert`) |
| `Command` (Ctrl K palette) | shadcn `command` (cmdk) | D3 §2.4 |
| `Toaster` | shadcn `sonner` | non-blocking notices |
| `Skeleton` | shadcn `skeleton` | every async section has a skeleton matching its final shape |
| `Kbd` | custom | keyboard hint chip |
| `SubjectCard`, `TopicTable`, `QuestionCard`, `OptionRow`, `ExplanationBox`, `RichText` | custom | see D3 |
| CBT parts (`ExamHeader`, `ExamTimer`, `SectionTabs`, `QuestionPane`, `PaletteGrid`, `StatusLegend`, `SubmitSummary`) | custom | see D4 |
| Charts (`AreaTrend`, `BarBySubject`, `ScoreTrend`, `DonutSplit`, `ActivityHeatmap`) | shadcn `chart` (recharts) | heat map is a custom CSS grid |

Option rows (practice, revision, review) have these states: default, hover (brand tint), selected, correct (green), wrong (red), dim (55 % opacity after answering). The key square is A–D, and the shortcut number is shown on the right before answering.

## 7. Motion

Use `motion` (Framer Motion's successor, import from `motion/react`):
- Page content: fade + 8 px rise, 220 ms, `cubic-bezier(.2,.8,.2,1)`, staggered 40 ms for card grids (first paint only, not on every re-render).
- Cards: hover lift −2 px plus shadow `md`, 200 ms.
- Progress bars and rings animate from 0 on mount (600 ms).
- Answer feedback: a short scale pulse on the chosen option. On a ≥ 80 % result, show a confetti burst (`canvas-confetti`, about 1 s).
- Respect `prefers-reduced-motion`: disable all of the above except instant state changes.
- The exam screen has **no** decorative motion.

## 8. Iconography

- `lucide-react`, stroke 2, 16 px in buttons, 18 px in nav, 20–24 px in tiles.
- Icon tiles: 32/40/52 px rounded squares filled with a tint and the icon in the matching strong colour.
- Mapping used in the prototype: Dashboard `LayoutDashboard`, Syllabus `LibraryBig`, Plan `CalendarCheck2`, Revision `RotateCcw`, Mock `Timer`, Bookmarks `Bookmark`, Performance `ChartNoAxesCombined`, Settings `Settings`, search `Search`, theme `Moon`/`Sun`, shortcuts `Keyboard`.

## 9. Content and voice

- Keep the mobile app's wording where it exists (badges, hero titles, exam taglines, recommendation reasons, banners). Shorter desktop labels are fine where the space is different.
- Sentence case for buttons ("Start revision"), Title Case only for proper names. The CBT keeps its conventional labels exactly: **Save & Next**, **Mark for Review & Next**, **Clear Response**, **Submit**.
- Every page has a footer note somewhere visible (the dashboard footer or settings): "Independent practice platform. Not affiliated with SSC or JPSC." Do **not** use official logos or emblems.

## 10. Accessibility

- WCAG AA contrast in both themes. Check badge text on tints in particular.
- Visible focus ring: 2 px `--brand` with a 2 px offset on every interactive element.
- Full keyboard operation: nav, command palette, practice, exam (D4 §9).
- `lang="hi"` on Hindi text. `aria-live="polite"` for answer feedback and timer thresholds.
- Hit targets ≥ 32 px (palette buttons 40 px).
