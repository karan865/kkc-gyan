# SSC CGL & JPSC Practice — Web Platform

Modern, professional, fast exam-preparation website and Computer-Based Test (CBT) mock exam simulation for Indian government competitive exams (SSC CGL, JPSC CCE). 100% static, frontend-only with offline client storage (IndexedDB / localStorage) and zero server dependencies.

---

## 🎯 Architecture & Tech Stack

- **Framework**: [Astro](https://astro.build/) (Static Site Generation + React client islands)
- **UI Components**: React 19 + [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Icons & Motion**: [Lucide React](https://lucide.dev/), [Motion](https://motion.dev/)
- **Charts & Visualizations**: [Recharts](https://recharts.org/), Canvas Confetti
- **Typography & Math**: Inter (latin), Noto Sans Devanagari (hindi), JetBrains Mono, KaTeX for LaTeX equations
- **Offline / PWA**: Vite PWA plugin + Workbox (`sw.js` precaching app shell & static bundles)
- **Engine**: Zero-dependency pure TypeScript business logic (`src/engine/`):
  - Spaced Repetition System (SRS) Leitner box engine
  - Daily adaptive study plan generator
  - Dynamic question selection (unseen-first, weakness-targeted)
  - CBT Mock test engine with strict and auto-save options
  - Performance analytics and activity heatmaps

---

## 📁 Project Structure

```text
Astro-App/
├── data-src/                   # Local raw question and subject data
├── public/
│   ├── _redirects              # Cloudflare Pages 301 redirects (/onboarding -> /)
│   ├── data/                   # Compiled static question banks & manifest
│   ├── fonts/                  # Self-hosted web fonts
│   └── icons/                  # PWA icons
├── scripts/
│   └── build-data.mjs          # Question bank compiler & validation script
├── src/
│   ├── engine/                 # Core client engine (SRS, study plan, scoring, insights)
│   ├── layouts/
│   │   ├── SiteLayout.astro    # Sticky header, mega menu, container, site footer
│   │   └── ExamLayout.astro    # Distraction-free full-screen CBT simulation layout
│   ├── mobile/                 # Core data types, contexts & API services
│   │   ├── constants/          # Static app constants & paper configs
│   │   ├── context/            # ExamContext & LanguageContext
│   │   ├── services/           # Browser-local API modules (mockTestApi, practiceApi, etc.)
│   │   ├── types/              # TypeScript definitions for exams, questions, tests
│   │   └── utils/              # Calculation helpers & sound stubs
│   ├── pages/                  # Static routes
│   │   ├── 404.astro           # Not found page
│   │   ├── bookmarks.astro     # Saved questions & solutions
│   │   ├── difficulty.astro    # Practice configuration
│   │   ├── exams.astro         # All available & upcoming exams
│   │   ├── home.astro          # Aspirant dashboard (syllabus, plan hero, KPI)
│   │   ├── index.astro         # Marketing home (hero, stats strip, popular exams)
│   │   ├── performance.astro   # Deep analytics & topic mastery table
│   │   ├── plan.astro          # Daily adaptive study plan & streak
│   │   ├── practice.astro      # Interactive drill with instant explanations & KaTeX
│   │   ├── result.astro        # Practice scorecard & SRS updates
│   │   ├── revision.astro      # Spaced repetition Leitner queue
│   │   ├── settings.astro      # Preferences, data backup (JSON export/import), reset
│   │   ├── topics.astro        # Subject topic browser & question counts
│   │   ├── exam/
│   │   │   └── [slug].astro    # Dynamic exam pages (SSC CGL, JPSC)
│   │   └── mock/
│   │       ├── index.astro     # Mock tests catalog & past attempts
│   │       ├── instructions.astro # Official 2-step CBT test instructions
│   │       ├── test.astro      # Full-screen timed CBT exam arena
│   │       ├── result.astro    # Mock scorecard & negative marking analysis
│   │       └── review.astro    # Comprehensive question-by-question review & solution
│   ├── site/                   # Website components, charts, and layout elements
│   │   ├── components/         # React islands (PracticeIsland, CbtExamIsland, etc.)
│   │   ├── layout/             # Header, MegaMenu, MobileMenu, Footer, CommandPalette
│   │   └── sections/           # Static Astro section bands
│   └── styles/
│       └── global.css          # Design tokens & Tailwind theme definitions
└── tests/                      # Vitest test suite
```

---

## 🛠️ CLI Commands

Run from `Astro-App/`:

| Command | Description |
| :--- | :--- |
| `npm run build:data` | Compiles raw questions into `public/data/` static JSON packs |
| `npm test` | Runs the Vitest test suite for the engine |
| `npm run check` | Runs Astro check & TypeScript typecheck |
| `npm run dev` | Starts local dev server at `http://localhost:4321` |
| `npm run build` | Builds optimized static production distribution into `dist/` |
| `npm run preview` | Previews the production build locally |

---

## 🎨 Theme & Design Tokens

Tokens are defined in `src/styles/global.css`:
- `--primary`: Royal Blue (`oklch(0.50 0.22 255)`)
- `--success`: Emerald Green (`oklch(0.58 0.20 150)`)
- `--warning`: Amber (`oklch(0.75 0.16 65)`)
- `--danger`: Coral Red (`oklch(0.55 0.22 25)`)
- Support for system/dark mode via `data-theme="dark"` on `<html>`.

---

## ➕ How to Add an Exam or Update Questions

1. **Add an Exam**:
   - Define the new exam metadata in `src/mobile/types/exam.ts` (`AVAILABLE_EXAMS`).
   - Add stage & paper structures in `src/mobile/constants/papers.ts`.
   - Add subject icons/colors in `src/site/lib/subjectMeta.ts`.
2. **Add Questions**:
   - Place JSON question packs in `data-src/`.
   - Run `npm run build:data` to validate questions and rebuild `public/data/`.

---

## 🚀 Cloudflare Pages Deployment

1. **Build Settings**:
   - **Framework preset**: `None` / `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Environment variables**:
     - `NODE_VERSION`: `22`
2. **Custom Domain**:
   - In Cloudflare Dashboard, navigate to **Pages** > your project > **Custom domains**.
   - Add your apex domain (e.g. `YOUR-DOMAIN.in`) and `www.YOUR-DOMAIN.in`.
   - Enable **Always Use HTTPS**.
