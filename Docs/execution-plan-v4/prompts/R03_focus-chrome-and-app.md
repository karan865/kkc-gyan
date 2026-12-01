# R03 — Apply Exam Focus to header, menus, footer, search, dashboard and app screens

> For the coding agent. Read the V3 rules + `Docs/execution-plan-v4/README.md` first.
> **Depends on: R02 · Size: M**

## Why

Navigation is where students get confused first. After choosing SSC CGL, every menu should point only to SSC CGL pages, and to common pages (tools, about).

## Tasks

### 1. Mark scope in markup

Every exam-specific item in the chrome gets `data-exam-scope="<slug>"`; common items get `data-exam-scope="common"`. Covered areas:

- header links, the Exams mega menu;
- the mobile menu;
- footer exam/practice links.

Items without the attribute are always shown.

Render **all** exams' items in the HTML (for SEO and no-JS). The R02 CSS hides the others.

### 2. Header nav targets follow the focus

"Practice", "Mock Tests", "Daily Quiz", "PYQs", "Syllabus" point to the focused exam's pages:

- the link `href`s in the static HTML point to the default (first live) exam;
- a small script swaps them after load to the focused exam;
- with no focus, they go to the generic pages (`/exams/`, `/mock-test/`, `/daily-quiz/`).

Use `routes.examPage()`.

### 3. Search / command palette

- Results are filtered to the focused exam + common pages by default.
- A toggle "Search all exams" lifts the filter.
- The search index entries get an `exam` field.

### 4. Dashboard and app screens (`/app/*`)

These already use `useExam()`. Audit each screen and fix any spot that shows other exams' content without the user asking:

- dashboard cards;
- subject lists;
- mocks list (`MockTestsIsland` exam tabs default to the focused exam);
- plan, revision, performance, bookmarks;
- the topics/practice setup.

If focus = all, keep today's behaviour.

### 5. Exam switch behaviour

Switching exam (chip or sheet) updates the menus instantly (CSS + event) and shows a toast "Showing SSC CGL content. Change anytime from the header."

On `/app/*` screens, data reloads for the new exam (the existing ExamContext flow).

## Acceptance criteria

- [ ] All chrome items carry a scope; with focus = SSC CGL, no JPSC item is visible anywhere in the chrome (desktop + mobile).
- [ ] Nav targets follow the focus; with no focus or no JS, they go to the generic pages.
- [ ] Search is filtered by default with an "all exams" toggle.
- [ ] Dashboard/app screens show only the focused exam; focus = all works as before.
- [ ] View-source of any page still contains every exam's links (SEO parity).
- [ ] Checks green; screenshots: menu with focus SSC, focus JPSC, focus all (desktop + mobile).
