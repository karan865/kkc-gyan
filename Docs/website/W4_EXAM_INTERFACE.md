# W4 — CBT Exam Interface (mock tests)

The mock test must feel like the real computer-based test that SSC and JPSC candidates sit: a full-screen, distraction-free, light, high-contrast exam surface with section tabs, a countdown timer, a candidate panel, a status legend, a colour-and-shape question palette, and the standard action buttons. This is a **practice simulation**. Do not use official logos, emblems or names in a way that suggests affiliation. The footer says "Practice simulation — not affiliated with SSC/JPSC".

Prototype: `prototype/cbt-instructions.html` (before the test) and `prototype/cbt.html` (the test, with the submit modal preview).

Engine contract (unchanged, see `04 §7`): `startMockTest`, `getStartResponse(sessionId)`, `saveAnswer`, `advanceSection`, `submitMockTest`. SSC = 4 sequential sections × 15 min (`isContinuous = false`). JPSC P1/P2 = one 120-min continuous session (`isContinuous = true`). Scoring comes from `scoringConfig`.

---

## 1. Flow

```
/mock (Mock tests page) ──"View instructions & start"──► /mock/instructions?examSlug&paperSlug
   Step 1 General instructions ─► Step 2 Paper instructions + declaration
   "I am ready to begin" ─► startMockTest(...) ─► requestFullscreen() (pref) ─► replace(/mock/test?session=<id>)
/mock/test ──Submit (confirm) / time over──► submitMockTest ─► replace(/mock/result?session=<id>)
```

If an IN_PROGRESS session for the same paper exists when the user opens the instructions page, show a dialog: "You have an unfinished attempt (Section 3, 31:19 left). Resume / Start new". "Start new" asks for confirmation, then calls `discardMockSession` and continues.

## 2. Layout (ExamLayout — no site header or footer)

```
┌ ExamHeader (navy, 60px): logo · exam title / subtitle · negative pill · TIMER · fullscreen · info ┐
├ SectionTabs (white, 46px): [🔒 Sec1 Submitted] [🔒 Sec2 Submitted] [● Sec3 Q51–75] [🔒 Sec4]   View in [EN|हिं|Both] ┤
├──────────────── QuestionPane (flex) ───────────────────────┬──── Side panel (340px) ────┤
│ Question bar: "Question 58 · 8 of 25 in section" topic diff │ Candidate panel             │
│               +2.00  −0.50   ⚑ report                       │ Status legend with counts   │
│ ─────────────────────────────────────────────────────────── │ Palette title (section)     │
│ Question text (EN)                                          │ 5-col palette grid          │
│ Question text (HI)                                          │ Other sections summary      │
│ ( ) A. option   हिंदी                                        │                             │
│ (•) B. option                                               │ [Question Paper][Instructions]
│ ( ) C. option                                               │ [ Submit Section / Submit ] │
│ ( ) D. option                                               │                             │
│ hint: "Selection not saved yet…" + shortcut hints           │                             │
├ Actions: [Mark for Review & Next] [Clear Response]   [‹ Previous] [Save & Next ›] ┤          │
└ Footer (navy, 34px): auto-saved note · guard note · disclaimer                               ┘
```

- Body background `#f3f5f9`, question pane white, side panel `#f8fafc`. Dark mode is supported but light is the default here, independent of the app theme. A small toggle in the info menu lets the user switch.
- Question pane scrolls on its own; the header, tabs, action bar and side panel stay fixed.
- Max readable width for the question text is about 900 px, left-aligned.
- Below 1024 px: the side panel becomes a bottom sheet opened by a "Palette (12/25)" button in the action bar, the section tabs scroll horizontally, and the actions wrap into two rows.

## 3. Instructions page (`/mock/instructions`)

Two steps, as in real CBTs (top-right stepper "1 General → 2 Paper & declaration"):

**Step 1 — General instructions** (same for all papers):
1. The clock is set on the server… → web wording: "The countdown timer in the top-right shows the time left. When it reaches zero the section/test ends automatically."
2. The palette legend with all 5 shapes and their meaning (render the real `PaletteButton` component).
3. How to answer: select an option, then **Save & Next**; **Mark for Review & Next** to revisit; **Clear Response** to deselect; using the palette to jump **does not save** an unsaved selection (strict mode).
4. Language: "View in" switch on each question.
5. Navigation: Previous / palette; sections (SSC: sequential, locked after time or submit).
Buttons: "Next ›".

**Step 2 — Paper instructions** (from `PAPERS[paperKey]` in the mobile `MockInstructionsScreen`; reuse its `instructions` array verbatim):
- 4 stat cards (Questions, Duration + "4 sections × 15 min" or "continuous", Correct `+X`, Wrong `−Y` / "No negative" + "Unanswered 0.00").
- Section/subject structure table (SSC: 4 sections × 25 Qs × 50 marks × 15 min; JPSC: subject quotas from the blueprint, plus the shortfall notice for Paper II).
- Rules list (paper `instructions`).
- Palette legend.
- **Default language** segmented (writes LanguageContext).
- **Answer saving mode** radio cards: Real exam (strict, default from `pref:examAnswerMode`) / Auto-save. The choice is stored for this attempt in `localStorage['mock:mode:<sessionId>']` once the session starts, so a reload keeps it.
- **Declaration** checkbox (required): "I have read and understood the instructions. I agree that this is a practice simulation and my answers are stored only on this device."
- Right panel: candidate card ("Aspirant", mock number = completed attempts of this paper + 1), "Before you begin" tips, buttons "‹ Previous" and **"I am ready to begin"** (green, disabled until the declaration is checked). Clicking it calls `startMockTest({ testType, examId, paperId })` exactly as mobile does, requests fullscreen (if pref on), then `replace('/mock/test?session=' + sessionId)`.
- Errors from `startMockTest` (e.g. not enough questions) → AlertDialog with the engine message.

## 4. Header and timer

- Left: brand mark, `examTitle` (e.g. "SSC CGL Tier-I — Full Mock Test"), subtitle "Computer Based Test · Mock #n".
- Negative pill: `−{wrongMarks} negative marking` (red) or "No negative marking" (green) from `scoringConfig`.
- **Timer box:**
  - SSC: label "Section k time left", big `mm:ss` = `currentSection.expiresAt − now`, sub-label "Total: elapsed / 60:00".
  - JPSC: label "Time left", big `h:mm:ss` = `session.expiresAt − now`.
  - Compute from timestamps every 250–1000 ms and on `visibilitychange`. Never count down with a decrementing counter.
  - States: normal (dark chip), **warn** at ≤ 5:00 (amber chip), **critical** at ≤ 1:00 (red, gentle 1 s pulse). If `pref:examTimerWarnings`, show a toast at 5:00 and 1:00 ("5 minutes left in this section").
  - `aria-live="polite"` announcement only at the thresholds.
- Right: fullscreen toggle (F) and an info menu (Instructions, Keyboard shortcuts, Exam theme light/dark, Leave test).

## 5. Section tabs

- **SSC (sequential):** 4 tabs with the section names from the start response. Previous sections show a lock and "Submitted"; the current one is highlighted in the exam colour with its question range "Q 51–75"; future sections show a lock and "Opens next" / "Locked". Clicking a locked tab shows the tooltip "This section is locked". The palette shows only the current section.
- **JPSC (continuous):** group questions by consecutive `subjectSlug` into subject tabs (names from the hierarchy). **All are clickable.** Clicking jumps to the first question of that subject. The current subject is highlighted. The palette shows the selected subject's questions, with "All questions" available as a palette filter.
- Right end of the tab bar: "View in" segmented `English | हिन्दी | Both` (LanguageContext; questions without Hindi fall back to English as on mobile).

## 6. Question pane

- Question bar: "Question {globalIndex+1}", "· i of n in section", topic name (resolve `topicId` via the hierarchy), difficulty badge, marks pills `+correctMarks` and `−wrongMarks` (hide the negative pill when it is 0), and a "Report" ghost button (opens a small dialog that copies a pre-filled text with the question id to the clipboard; no network).
- Question text: `RichText`, 17.5 px/600, then the Hindi block per the language rules.
- Options: a `role="radiogroup"` of 4 rows. Each row has a radio circle, "A." label and option text, with Hindi inline (Both mode) or instead (Hindi mode). Selected = exam-colour border and tint plus a filled radio. Rows are large click targets (whole row).
- Hint line under the options in strict mode, only while the draft differs from the saved answer: "Selection not saved yet — press **Save & Next** to record your answer." It also shows the shortcut hints.

## 7. Question status model

Per question, derived in `examStatus.ts`:

| Status | Rule |
|---|---|
| `notVisited` | id not in `visited` |
| `notAnswered` | visited, saved `selectedAnswer == null`, not marked |
| `answered` | saved `selectedAnswer != null`, not marked |
| `marked` | marked, saved `selectedAnswer == null` |
| `answeredMarked` | marked, saved `selectedAnswer != null` (**evaluated** in the score; the engine already scores any saved answer) |

`visited` gets an id when the question is displayed. Persist it in `localStorage['mock:visited:<sessionId>']` and delete it on submit. On first load, mark the first question of the current section as visited.

## 8. Actions and answer-saving rules

Local state: `currentId`, `draft: Choice | null` (selection in the UI), `saved: Record<id, {selectedAnswer, isMarkedForReview}>` (mirror of the engine; hydrated from `getStartResponse`'s saved answers).

**Strict mode (default — real exam):**
- Clicking an option sets `draft` only.
- **Save & Next** (`Enter`): if `draft !== null` → `saveAnswer({ selectedAnswer: draft, isMarkedForReview: false })`. If `draft === null` and nothing is saved → no write (status becomes `notAnswered`). Then go to the next question of the current section. After the last question of an SSC section, go to the first question of the same section. For JPSC, go to the next question overall (wrapping to Q1).
- **Mark for Review & Next** (`M`): `saveAnswer({ selectedAnswer: draft ?? saved?.selectedAnswer ?? null, isMarkedForReview: true })` → next.
- **Clear Response** (`C`): `draft = null`; if a saved answer exists → `saveAnswer({ selectedAnswer: null, isMarkedForReview: saved.isMarkedForReview })`.
- **Previous** (`←`) / **palette click** / **section tab click** / `→` (next without saving): move. An unsaved draft is **discarded** (real CBT behaviour). When arriving at a question, `draft = saved.selectedAnswer`.

**Auto-save mode (mobile behaviour):** clicking an option calls `saveAnswer` immediately (keeping the mark flag). Save & Next only moves. Mark for Review & Next toggles the mark on, saves and moves. Clear Response saves null.

All writes are local and instant. If a write throws, show a toast "Could not save — try again" and keep the draft.

## 9. Keyboard (exam)

| Key | Action |
|---|---|
| `1`–`4` or `A`–`D` | select option |
| `Enter` | Save & Next |
| `M` | Mark for Review & Next |
| `C` | Clear Response |
| `←` / `→` | previous / next (no save) |
| `F` | toggle fullscreen |
| `P` | focus the palette (arrow keys move, Enter opens) |
| `?` | shortcuts dialog |

Shortcuts are disabled while any dialog is open. They never fire on modifier combos (Ctrl/Alt/Meta), so browser shortcuts keep working.

## 10. Side panel

1. **Candidate panel:** photo placeholder (user icon on a grey card), "Candidate", **Aspirant**, "Local profile · Mock #n".
2. **Status legend** with live counts for the current section (SSC) or the whole paper (JPSC): Answered, Not Answered, Not Visited, Marked for Review, Answered & Marked for Review (evaluated). Use the same shapes as the palette.
3. **Palette:** title (section/subject name + "Section k of 4"), a 5-column grid of 40 px buttons numbered with the **global** question number, shape and colour by status, current with an amber outline. Tooltip: "Q58 · Not answered". Below the grid (SSC): one line per other section ("Section 1 · Reasoning — 22 / 25 answered", locked).
4. **Footer buttons:**
   - **Question Paper:** dialog listing every question in the current section/subject (number, status shape, first 120 characters). Click to jump.
   - **Instructions:** dialog with the Step 2 content (read-only).
   - **Submit Section** (SSC, sections 1–3) / **Submit Test** (SSC last section and JPSC), primary.

## 11. Submit, time over, leave, resume

- **Submit Section (SSC):** AlertDialog "Submit {section}?" with the text "After submitting you cannot return to this section. The next section opens immediately." and a summary table (Answered, Not answered, Marked, Answered & marked, Not visited). "Back to test" / "Yes, submit section" → `advanceSection(sessionId, currentSectionIndex)` → load the next section (timer from its `expiresAt`), go to its first question, mark it visited.
- **Submit Test:** AlertDialog with a table of **all** sections (rows) × the 5 status counts (columns), as the real exam summary screen does, and the warning "You will not be able to change your answers after submitting." → `submitMockTest` → exit fullscreen → remove the visited/mode keys → `replace('/mock/result?session=')`.
- **Section time over (SSC):** non-dismissable dialog "Time is up for {section}" with "Moving to {next section}…" and a 3-second progress bar (or a "Continue" button) → `advanceSection`. In strict mode, unsaved drafts are not recorded (the instructions say so). Last section → "Time is up — submitting your test…" → submit.
- **Time over (JPSC):** "Time is up — submitting your test…" → submit.
- **Leave guards:** `beforeunload` prompt while IN_PROGRESS. Push one history state on mount and listen to `popstate`; on back → AlertDialog "Leave the test? Your saved answers are kept on this device and the timer keeps running. You can resume from Mock Tests." → "Stay" (re-push the state) / "Leave" (→ `/mock`). Remove the listeners after submit.
- **Fullscreen:** when it starts in fullscreen and the user exits, show a slim amber bar under the header: "You left full-screen mode — Return to full screen" (button). This is not a penalty, only a reminder.
- **Resume:** `/mock/test?session=` → `getStartResponse(sessionId)`. If the session is COMPLETED → `replace('/mock/result?session=')`. If it is missing → error state with "Back to Mock Tests". If the session or current section has expired while away, process the expiries in order on load (SSC: `advanceSection` for every expired section, then submit if the last one has expired; JPSC: submit), then continue or redirect. Restore `visited`, mode and the current question (last visited, stored in `localStorage['mock:cursor:<sessionId>']`).
- **Multiple tabs:** if the same session is open in another tab (BroadcastChannel from `storage.ts`), show "This test is open in another tab" and make this tab read-only, with a "Use here" button.

## 12. Acceptance scenarios (all must pass; automate with Playwright where possible)

1. SSC: start → answer Q1 with Save & Next → palette Q1 green, Q2 red (visited, not answered) after moving on, Q3+ grey.
2. Strict mode: select an option on Q5, click palette Q9 → Q5 stays not answered. Return to Q5 → no selection.
3. Auto-save mode: select on Q5, click Q9 → Q5 answered.
4. Mark for Review & Next without a selection → purple circle. With a selection → purple circle with green dot. Its marks count in the score.
5. Clear Response on an answered question → becomes not answered, and the score excludes it.
6. Submit Section 1 early → section 1 locked, section 2 active with a fresh 15:00, palette shows Q26–50.
7. Section expiry → dialog → auto-advance. To test it quickly, port the phase-1 dev override (`localStorage.debug_mock_section_sec`, read in `src/mobile/screens/MockTestScreen.tsx` around line 29) into `useExamSession`, active only when `import.meta.env.DEV`. Last section expiry → auto submit → scorecard.
8. JPSC P1: subject tabs all clickable, single 120:00 timer, no negative pill, score = 2 × correct.
9. Reload in the middle of section 3 → same section, same remaining time (±1 s), same answers, same visited, same current question, same mode.
10. Close the tab for longer than the section's remaining time, then reopen → expired sections are processed and you land in the correct section or the scorecard.
11. Back button → leave dialog. Stay → still in the test. Leave → `/mock` shows the resume banner.
12. Keyboard-only run through 5 questions (1–4, Enter, M, C, ←/→).
13. Hindi / Both / English view switching keeps the selection.
14. Timer warning toasts at 5:00 and 1:00 (when the pref is on); timer chip turns amber and then red.
15. 390 px width: palette bottom sheet works, no horizontal scroll.
16. KaTeX renders for SSC Tier-2 Maths questions when they appear (e.g. via practice; the mock blueprint is Tier-1 only).
