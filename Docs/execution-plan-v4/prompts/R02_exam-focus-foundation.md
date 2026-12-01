# R02 — Exam Focus foundation: store, pre-paint script, header exam chip, chooser sheet

> For the coding agent. Read the V3 rules and `Docs/execution-plan-v4/README.md` (SEO-safe principle) first.
> **Depends on: R01 · Size: M**

## Why

Students should see only their exam. This stage builds the mechanism. R03 and R04 apply it.

**SEO rule:** the static HTML must not change. Everything here runs in the browser.

## Read before coding

- `src/mobile/context/ExamContext.tsx` (existing active-exam state + localStorage key; reuse it, **don't create a second source of truth**)
- `src/engine/storage.ts` (`getSelectedExamPref` / `setSelectedExamPref`, read only)
- `src/site/layout/SiteHeader.tsx`, `ExamPickerDialog.tsx`, `MobileMenu.tsx`
- `src/layouts/SiteLayout.astro`, `src/data/exams/index.ts` (`liveExams()`)

## Tasks

### 1. Single source of truth

- `src/site/lib/examFocus.ts`, usable from islands and inline scripts:
  - `getFocusExam(): string | null` — reads the existing exam preference key;
  - `setFocusExam(slug | null)` — writes it and dispatches a `examfocus:change` event;
  - `ALL = null` means "show all exams".
- Keep `ExamContext` in sync: when either side changes, the other follows (listen to the event and the `storage` event for multiple tabs).

### 2. Pre-paint inline script (no flash, no CLS)

In `SiteLayout.astro` `<head>`, add a tiny `is:inline` script, run before the body renders. It reads the pref and sets:

- `document.documentElement.dataset.exam = <slug>`, or
- `data-exam="all"` when no pref is set or the user chose "show all".

Global CSS rules:

```css
html:not([data-exam="all"]) [data-exam-scope]:not([data-exam-scope~="__current__"]) { display: none; }
```

Plain CSS can't compare an attribute to a variable, so generate one rule per live exam at build time from `liveExams()`:

```css
html[data-exam="ssc-cgl"] [data-exam-scope]:not([data-exam-scope~="ssc-cgl"]):not([data-exam-scope~="common"]) { display:none }
```

and the same for `jpsc`, etc. Put them in one small generated `<style>` in `SiteLayout`.

**Important:** without JS the attribute is never set, so crawlers and no-JS users see **everything**.

### 3. Header exam chip

- `ExamChip.tsx` in the header (desktop + mobile): shows the current exam name ("SSC CGL ▾") or "Choose exam".
- Opens a small menu: the list of live exams + "Show all exams". Choosing sets the focus.
- The existing `ExamPickerDialog` can be reused or replaced; there must be one picker UI only.

### 4. Chooser sheet (the "popup") — non-intrusive by design

`ExamChooserSheet.tsx` (`client:idle`):

- **Show only if** no pref is set **and** none of these is true:
  - the page is `/app/mock/test/` (never during an exam);
  - the visitor dismissed it in the last 7 days (localStorage `examfocus:dismissedAt`).
- **Timing:**
  - home page and `/app/*`: after 1.5 s;
  - any other page: after 8 s **or** on the 2nd page view of the session (sessionStorage counter), whichever comes first.
- **UI:**
  - a bottom sheet on mobile (max 45% of viewport height, content visible above it), a small card bottom-right on desktop;
  - not a full-screen modal; the page stays scrollable.
  - Title "Which exam are you preparing for?"; buttons for each live exam; "Show me everything"; ✕.
- **Smart default:** on an exam page (e.g. `/jpsc/syllabus/`), pre-highlight that exam ("Preparing for JPSC?").
- Choosing an exam sets the focus; the page does **not** navigate or reload.
- Accessible: focus moves to the sheet, Esc closes, `aria-modal="false"`, buttons labelled.

### 5. Tests

`tests/examFocus.test.ts`:

- get/set/all;
- event dispatched;
- dismissal window;
- timing decision function (pure) for each page type;
- CSS rule generator output for 2 exams.

## Acceptance criteria

- [ ] One source of truth (existing pref key) synced with `ExamContext` across tabs.
- [ ] Pre-paint script + generated CSS; with JS off, nothing is hidden (verified).
- [ ] Header chip works on desktop and mobile; "Show all exams" works.
- [ ] Chooser sheet follows the timing rules, never on the exam screen, dismissible, remembered for 7 days.
- [ ] Tests pass; check / test / build / seo:check / links:check green; screenshots (sheet mobile + desktop, chip menu).
