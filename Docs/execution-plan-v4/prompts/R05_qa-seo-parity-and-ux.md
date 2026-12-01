# R05 — QA: SEO parity, no layout shift, user journeys, deploy readiness

> For the coding agent. Read the V3 rules + `Docs/execution-plan-v4/README.md` first.
> **Depends on: R04 · Size: S**

## Why

Prove that Exam Focus helps students **without** changing what Google sees.

## Tasks

### 1. SEO parity test

`scripts/check-seo-parity.mjs`, added to the QA scripts, using the headless browser already used for screenshots. For 20 representative URLs (home, hubs, shared pages, `/q/`, tools):

- Fetch the raw HTML (no JS) and compare it with the HTML served when a focus pref exists. They must be **byte-identical** (focus is only applied client-side).
- With JavaScript **disabled**, nothing is hidden: count the visible `[data-exam-scope]` elements; all of them must be visible.
- Simulate Googlebot by rendering with JS and **no** stored pref: everything visible, no chooser covering more than 45% of the viewport within the first 5 s on landing pages.

### 2. Layout and performance

Lighthouse mobile on home, `/ssc-cgl/`, `/mock-test/`, `/questions/`, with and without focus:

- CLS < 0.1;
- Performance ≥ 90;
- no new console errors.

### 3. User journeys (manual or scripted)

1. New visitor lands on `/ssc-cgl/syllabus/` from search → reads → sheet appears later → picks SSC CGL → menus show only SSC CGL.
2. Focused SSC student opens a `/jpsc/` page → banner shows → "Go to SSC CGL" works.
3. "Show all exams" from the chip → every list is full again.
4. App: dashboard / practice / mocks / plan show only the focused exam; switching exam reloads data.
5. Mock exam screen: the sheet never appears.
6. Two tabs: switching in one updates the other.

### 4. Final checks

- `check` / `test` / `build` / `seo:check` / `links:check` (incl. the legacy guard) / parity: all green.
- Update PROGRESS.md (R01–R05) and add a short "Exam Focus" note to `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` §6: future pages must add `data-exam-scope` to exam-specific list items.

## Acceptance criteria

- [ ] Parity script passes for 20 URLs (identical HTML; nothing hidden without JS; no intrusive chooser for crawlers).
- [ ] Lighthouse targets met with and without focus.
- [ ] All 6 journeys pass (screenshots/video notes).
- [ ] All checks green; rules note added; ready to push.
