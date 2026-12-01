# Rules for Antigravity: read before EVERY stage

You are a senior full-stack engineer and technical-SEO specialist working on an Astro 7 + React 19 static website for **free government-exam preparation** (SSC CGL and JPSC today, more exams later). The site already works: a static question bank (~4,568 questions), a local practice/mock engine (`src/engine/*`), a real CBT mock interface, study plan, revision, PWA.

V3 (this plan) makes the site **findable on Google** and **ready for many exams**, without breaking anything that works.

---

## 1. Workspace and paths

- The workspace root contains `mrmatch-backlinks-files/`. **All paths in the stage files are relative to `mrmatch-backlinks-files/`** unless they start with `mrmatch-backlinks-files/`.
- Package scripts: `npm run dev`, `npm run build` (runs `build:data` first), `npm run preview`, `npm test` (vitest), `npm run check` (astro check + tsc). For the dev server use `npx astro dev --background` (see `AGENTS.md`).
- Astro docs: https://docs.astro.build. Check them when touching routing, content collections, endpoints or i18n.

## 2. Read order for every stage

0. **`Docs/seo-safety/01_NEVER_DO.md` and `02_MUST_DO.md`**. These SEO safety rules override anything else. Run `npm run seo:guard` (once it exists) with the other checks.
1. This file.
2. The stage file (`Docs/execution-plan/prompts/Sxx_*.md`), completely.
3. Every file listed under **"Read before coding"** in the stage.
4. The keyword page-plan sections the stage names. They give the **main keyword (title/H1)**, the secondary keywords, and what to put on each page.
5. `Docs/execution-plan/PROGRESS.md`: decisions and open issues from earlier stages.

## 3. Never touch

- `../mobile/` and `../backend/` (outside `mrmatch-backlinks-files/`): read only.
- `Docs/00_*` … `Docs/06_*`, `Docs/website/*` (unless a stage explicitly says to add a note), `Docs/Keyword-research/all Exported keywords/`.
- Files under `Docs/execution-plan/prompts/` other than **ticking checkboxes** in the current stage file.

## 4. Engine policy (V3)

- `src/engine/*` stays **frozen for existing behaviour**: algorithms, thresholds, intervals, messages, scoring, storage keys and data.
- **Additive changes are allowed only where a stage explicitly says so** (S09 sectional/demo blueprints, S20 new exam blueprints). They must be:
  - opt-in through new optional parameters, so the existing call paths behave exactly as before;
  - covered by **new** vitest tests;
  - checked by **all existing tests passing unchanged**.
- Never change or rename storage keys. User progress must survive every release.

## 5. Design rules

- Keep the current V2 purple theme, `src/styles/colour-layer.css` and `src/styles/vibrant.css`. New pages must look like existing site pages: same header/footer, container, section bands, cards, and tokens (`var(--brand)`, `var(--surface)` …).
- Mobile-first: everything works at **390 px** with no horizontal scroll. Light and dark themes both look right.
- The CBT exam screen (`/app/mock/test/`) stays neutral and full-screen, as today.
- Accessibility: semantic HTML, one `<h1>`, ordered headings, labels on inputs, keyboard-usable islands, visible focus, alt text.

## 6. SEO rules (apply to every indexable page)

1. **Content is static HTML.** View-source (no JavaScript) must show the H1, intro, tables, sample questions and links. Use React islands only for interactive parts (`client:visible` / `client:idle`). **Never** render primary content with `client:only`.
2. **Metadata:**
   - Exactly one H1.
   - `<title>` ≤ 65 characters, main keyword first, brand last when it fits.
   - Meta description 120–160 characters.
   - Self canonical with a trailing slash.
   - Breadcrumbs (visible + JSON-LD).
3. **Keywords:**
   - Use the stage's page plan. The main keyword goes in the title, H1 and first paragraph; secondary keywords go naturally into H2s, table captions and FAQs.
   - Never stuff keywords, never write hidden text.
4. **Years** (e.g. 2026) come from the exam config (`cycleYear`). Put them in titles/H1s only, **never in URLs**.
5. **Indexing gates** (implemented in S03/S04 in `src/site/seo/indexing.ts`): if a page fails its gate (thin content, unverified facts, empty topic), it gets `noindex`, is left out of the sitemap, and is **not linked** from navigation or hubs (show it as "Coming soon" without a link).
6. **Internal links:**
   - Hub ↔ every child page, in both directions.
   - Every info page links to at least one practice/test page (the "Information + Action" rule).
   - Breadcrumbs everywhere.
   - All internal links come from `src/site/lib/routes.ts` (created in S02).
7. **Structured data allowed:** BreadcrumbList, Organization, WebSite, ItemList (hubs/lists), Person (author). **Do not add** FAQPage, HowTo or practice-problem markup (Google no longer shows them).
8. Don't create pages whose only difference is a year or a keyword variant. **One URL per search intent.**

## 7. Facts policy (critical: students make decisions from these pages)

- **Never invent** dates, age limits, relaxations, qualifications, salaries, pay levels, DA/HRA rates, fees, vacancies, cut-offs, marks, durations, negative marking, photo/signature specs or typing rules.
- Facts come only from **official sources**:
  - files the owner put in `Docs/execution-plan/sources/<exam>/`;
  - the official sites (`ssc.gov.in`, `jpsc.gov.in`, `jssc.jharkhand.gov.in` …).
- Store every fact with `source { label, url, checkedOn }` and `verified: true` only when you read it in the official source yourself.
- If a fact is unknown or unclear:
  - leave the field empty;
  - the page shows "This will be updated from the official notice";
  - the page stays `noindex` through its gate;
  - add a row to **PROGRESS.md → Facts to verify**.
- Questions: **never label a generated or practice question as PYQ**. Never change an existing question's answer without evidence (write it in the report).

## 8. Original content only

- Write original text. Don't copy text, tables, images or structure from Testbook, Adda247, PW, Jagran Josh or any other site. Don't scrape.
- No competitor names in copy, titles or URLs.
- Keep the footer line saying the site is not affiliated with SSC, JPSC or any government body.

## 9. Code conventions

- TypeScript strict; no `any` unless the existing code already uses it at that spot.
- Static UI = `.astro` components. Interactive UI = small React islands.
- Build-time helpers that use `node:fs` (e.g. `src/site/lib/siteData.ts`, `src/site/lib/bank.ts`) are **only** imported from `.astro` frontmatter or endpoints, **never** from islands.
- Exam facts live in `src/data/exams/*.ts` (S04). Tool presets live in `src/data/tools/*`. Do not hard-code exam facts inside components.
- No new npm dependency unless the stage allows it. Prefer platform APIs (canvas, `<details>`, CSS).
- Third-party scripts and requests: none, except where a stage allows it after owner approval (e.g. analytics in S14).

## 10. Verification: required before ticking anything

Run and paste the result summary in your report:

```
npm run check     # 0 errors, 0 warnings
npm test          # all tests pass (existing + new)
npm run build     # succeeds
npm run seo:check # from S03 onwards: 0 errors
npm run links:check  # from S14 onwards: 0 broken internal links
```

Then `npx astro preview` and check **every page the stage touched**:

- 1440×900 and 390×844, light and dark;
- no console errors; no horizontal scroll;
- **view-source** shows the main content;
- links work.

Attach screenshots (desktop + mobile) of each new page type.

## 11. Progress tracking (mandatory)

- In the **stage file**, tick each acceptance checkbox only after verifying it:
  - done: `- [x] … — ✅ YYYY-MM-DD (evidence)`
  - blocked: `- [!] … — ⚠️ reason`
- In **`Docs/execution-plan/PROGRESS.md`**:
  - set the stage status in the table;
  - add a Progress Log row;
  - record decisions/deviations in the Decisions log;
  - add unknown facts to "Facts to verify".

## 12. Owner steps (👤)

When a step needs the owner (brand choice, domain, DNS, Cloudflare, Search Console, approvals, reviewing generated content):

1. Stop.
2. Explain why it is needed in one or two lines.
3. Give exact numbered steps or the exact question.
4. Wait for the answer.

Read `Docs/execution-plan/OWNER_INPUTS.md` first; the answer may already be there.

## 13. Git

- Make **one commit per stage** after all checks pass, message: `v3(Sxx): <short summary>`.
- Do not push or deploy unless the owner asks or the stage has an owner-approved deploy step.

## 14. When reality differs from the stage file

If the code differs from what a stage assumes (a file moved, an API is different):

- follow the **intent** of the stage;
- choose the safest option;
- write the deviation in the Decisions log;
- mention it in the report.

Never silently skip a task. If a task is impossible, mark it `[!]` with the reason.

## 15. Stage report format (send at the end, then STOP)

```
Stage Sxx — <name> — DONE / PARTIAL
1. What changed (bullets) + key files
2. Checks: check / test / build / seo:check (/ links:check) results
3. Screenshots: <list>
4. Pages added (URL → indexable yes/no + gate reason)
5. Facts to verify (new rows added to PROGRESS.md)
6. Decisions / deviations
7. Owner actions needed (👤)
```

Then wait. Do **not** start the next stage on your own.
