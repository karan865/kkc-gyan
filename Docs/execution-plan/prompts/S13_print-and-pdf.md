# S13 — Print & "Save as PDF" for syllabus, PYQs, practice sets, daily quiz, and a sample paper

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 1 · Depends on: S06, S08, S10 · Size: S**

## Why

Many keywords ask for a PDF:

| Keyword | Searches/mo | KD |
|---|---:|---:|
| "ssc cgl syllabus 2026 pdf" | 2,900 | 14 |
| "ssc cgl mock test free pdf" | 880 | 7 |
| "ssc cgl practice set pdf" | 170 | 10 |
| "jpsc syllabus pdf in hindi" | — | 14 |
| "jpsc previous year question papers with answers pdf" | 480 | 23 |

The browser's "Save as PDF" plus a good print stylesheet gives users a clean PDF with no server and no PDF library. A printable **sample paper** page also targets "mock test pdf / model paper" searches.

## 👤 Owner inputs needed

None.

## Read before coding

- Pages from S06 (syllabus), S08 (practice/PYQ), S10 (daily quiz); `src/site/content/QuestionPreview*.astro`
- Keyword rows with "pdf" (filter the `notes` column for "wants PDF") in `filtered-keywords/*/00_*ALL-kept.csv`

## Tasks

### 1. Print stylesheet `src/styles/print.css` (imported in `SiteLayout`, `@media print` only)

- Hide: header, footer, subnav, buttons, islands' controls, cookie/install banners, breadcrumbs (keep a small text breadcrumb).
- A4, 14 mm margins; base font 11pt; black text on white; links shown as text (no URL expansion, except the source link).
- `QuestionPreview`:
  - `break-inside: avoid`;
  - numbering kept;
  - `<details>` content controlled by mode (Task 2).
- Tables: full width, borders, repeat the header row on each page (`thead { display: table-header-group }`).
- A footer line on every printed page via a fixed element: "<Brand> · <page URL> · Free practice: <siteUrl>". Use `position: fixed; bottom: 0` in print and test it in Chrome.
- Dark theme must print as light.

### 2. Print button island `src/site/components/PrintButton.tsx` (`client:idle`)

- Options:
  - "Questions only";
  - "Questions + answers" (opens all `<details>` before printing, restores after);
  - "Answer key at the end" (prints an A–D key table generated from data attributes).
- Sets `data-print-mode` on `<html>`, calls `window.print()`, cleans up on `afterprint`.
- Label: "Download PDF (Print → Save as PDF)" + a one-line hint for mobile users.

### 3. Add the button to

- Syllabus pages (whole page, tables);
- Subject practice pages (the 10 samples);
- PYQ year-subject pages;
- Daily quiz (today);
- Mock landing: a "Sample paper" link (Task 4).

### 4. Sample paper page `/<exam>/mock-test/sample-paper/`

- **Indexable.** H1 "SSC CGL Sample Paper (Tier 1) with Answer Key — Free PDF".
- Generated at build time from the full-mock blueprint quotas (SSC: 25 per section; JPSC Paper 1: per-section quotas from config). Deterministic seed `paper-<exam>-<paper>-v1`; explained questions only.
- Layout like a real paper: instructions box (from config/paperConfig), sections with numbered questions, options, then **Answer key** + **Explanations** at the end (explanations collapsible on screen, printed in "with answers" mode).
- Buttons:
  - "Attempt online as a timed mock" → mock instructions;
  - "Practise this paper" → set `paper-<exam>-<paper>-sample` (register it in `sets.ts`).
- Change the seed version yearly, with care: the URL stays the same and the content refreshes.
- Link from the mock landing, the syllabus page and the PYQ hub.

### 5. Verify printing

Print-preview in Chrome (desktop) and save as PDF for each page type. Attach the PDFs or screenshots of 2 pages each. Check:

- Hindi renders;
- maths renders;
- no cut-off tables;
- the footer line shows.

## Do NOT

- No PDF libraries, no server rendering, no copyrighted official PDFs re-hosted (link to the official PDF instead).

## Acceptance criteria (tick here)

- [ ] `print.css` + `PrintButton` with 3 modes work on syllabus, practice, PYQ and daily quiz pages.
- [ ] `/<exam>/mock-test/sample-paper/` generated for SSC CGL (Tier 1) and JPSC (Paper 1, Paper 2), with answer key + explanations. Set registered.
- [ ] PDFs saved from Chrome look clean (samples attached).
- [ ] check / test / build / seo:check pass.

## Report back

Rules §15 format.
