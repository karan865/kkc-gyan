# Competitor & Benchmark Analysis: `/`

- **Page Role:** Brand / Homepage (No mapped Semrush keywords — serves brand searches & internal link distribution)
- **Re-reviewed:** 2026-12-04 by Claude (manual review of every fetched competitor page; Antigravity's keyword table and SBMM data kept as-is)

## 1. Our page today (`/`, built from `dist/` on 2026-12-04)

- **Title:** `KKC Gyan — Free Govt Exam Mock Tests & Practice` (47 chars)
- **Meta description:** SSC CGL and JPSC practice with 3,711 question records, timed mock interfaces, daily quizzes, revision tools and local progress tracking. (136 chars)
- **Main-content words:** 648 (Antigravity's count included the header and footer, so it was higher) | **Tables:** 0 | **JSON-LD:** Organization, WebSite, EducationalOrganization | **Last updated shown:** 2026-12-01

**What the page has today:** hero ("Your Complete Prep for SSC CGL & JPSC"), stat chips, popular exams (SSC CGL, JPSC + "Soon" CHSL/JSSC/BPSC), 3 full-length mock cards, subject tiles, tools, topics, "Why prepare with us", "How it works", app install. 648 main words; Organization + WebSite + EducationalOrganization JSON-LD.

**False or unverified claims found on the home page (fix first, P0):**

| Where (file) | Text now | Problem |
|---|---|---|
| `src/pages/index.astro` ~L140 (hero chip) | `English & हिंदी` | SSC bank has **0 Hindi questions**; only JPSC has Hindi. NEVER_DO #11. |
| `src/pages/index.astro` ~L378 (SSC CGL mock card badge) | `English, Hindi` | False for SSC CGL. |
| `src/site/components/MockTestsIsland.tsx` ~L92 | `languages: 'English, Hindi'` (SSC CGL entry) | Same false claim inside the app/mock list. |
| `src/pages/index.astro` ~L361 | `… instant analysis — exactly like exam day.` | Unverifiable "exactly like" claim. |
| `src/pages/index.astro` ~L400 | `8 GS subjects with official quotas` | `jpsc.ts pattern.verified` is false, so "official" is not supported. |
| `src/pages/index.astro` ~L381 | `4 sectional timers (15 min each)` | `ssc-cgl.ts pattern.verified` is false. Say "in our mock format" or keep only after G4. |
| `src/site/sections/StatsStrip.tsx` ~L56 | `59 Modules · Cover All Topics` | "All topics" is false (G3 lists missing SSC topics). |

## 4. Trust benchmarks seen across the 22 SERPs (no keyword target for this page)

The home page has no mapped keywords; it serves brand searches and passes links. These are the trust patterns that small, new sites ranking in our SERPs actually show, and the ones to avoid:

- **Plain "Free · No login" promise in the first screen**: sscgkquiz.in, ssctypingtest.in, typingtest.indgovtjobs.net. We have it; keep it.
- **Concrete counts instead of hype**: bookofexams ("Tests 1183 · Series 6 · PYPs 56"), testwill ("432 tests"). We have true counts (1,225 / 2,486 / 3,711); use only true ones.
- **Named author / reviewer and date**: oliveboard, practicemock, prepclever (with a **Sources** section). We have an About page with the owner's name; add a reviewer line where content was reviewed (MUST_DO B4).
- **What to avoid** (seen on competitors, forbidden for us): "India's premier", "AI pattern based", "exact TCS iON interface", "30,00,000+ tests taken" with no proof, FAQPage/HowTo schema.

## 5. What the home page must change

1. **Remove the false Hindi claims for SSC** and the "official/exactly like" wording (table above). **P0.**
2. Hero chip → `Hindi for JPSC` (true) or remove the chip.
3. Link block to the money pages (G8): `/ssc-cgl/mock-test/`, `/ssc-cgl/practice/`, `/ssc-cgl/daily-quiz/`, `/tools/typing-test/` (after page 22 Step 1), `/jpsc/`.
4. Keep "Soon" exam tiles **without links** (they are not pages). Consider removing them if they look like empty promises.

### Corrections to Antigravity's first version
- Its benchmark of Testbook home ("0 words", "English-only") was a failed fetch, not a real finding.
- It recommended `ContactPage`/`AboutPage` JSON-LD. Our allowed list is only Organization, WebSite, BreadcrumbList, ItemList, Person (MUST_DO D6). Use `Person` for the owner on About; nothing else new.
- It missed the false Hindi claim, the most important fix on this page.
