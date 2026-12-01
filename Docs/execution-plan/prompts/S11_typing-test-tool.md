# S11 — Typing test tool (SSC CGL DEST, SSC CHSL), presets for future exams

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 1 · Depends on: S05 (can run any time after it) · Size: M**

## Why

Typing is the easiest keyword group in the whole export: 16 keywords, ~37,000 searches/month, KD 6–21.

| Keyword | Searches/mo | KD |
|---|---:|---:|
| "ssc cgl typing test" | 12,100 | 7 |
| "ssc typing test" | 9,900 | 10 |
| "ssc chsl typing test" | 4,400 | 7 |
| "typing test for ssc cgl" | 2,900 | 14 |
| "ssc cgl typing test online" | 2,400 | 7 |

A good free simulator also attracts links from blogs and coaching sites.

## 👤 Owner inputs needed

- The official rules for SSC CGL DEST and SSC CHSL typing (`OWNER_INPUTS.md` §B): duration, key depressions / wpm, allowed error %, category-wise rules, backspace and other rules.
- Until they are verified, the tool works, but the **pass/fail verdict is hidden**, the rules section says "verify with the official notice", and the pages are `noindex`.

## Read before coding

- Keyword plans:
  - `SSC/SSC_PAGE_PLAN.md` §5 Tools (`/tools/typing-test/ssc-cgl/`, `/tools/typing-test/`);
  - `SSC/06_*future*.csv` (CHSL typing);
  - `SSC/04_ssc_tools_typing-and-photo.csv`.
- `src/site/content/*`, `src/site/lib/routes.ts`, `src/site/seo/indexing.ts`

## Pages

| URL | Main keyword | Preset |
|---|---|---|
| `/tools/typing-test/` | ssc typing test (hub) | choose exam |
| `/tools/typing-test/ssc-cgl/` | ssc cgl typing test (DEST) | `ssc-cgl-dest` |
| `/tools/typing-test/ssc-chsl/` | ssc chsl typing test | `ssc-chsl-en` (+ `ssc-chsl-hi` later) |
| `/tools/` | tools hub | links to every tool |

Files:

- `src/pages/tools/index.astro`
- `src/pages/tools/typing-test/index.astro`
- `src/pages/tools/typing-test/[preset].astro`

## Tasks

### 1. Presets: `src/data/tools/typing.ts`

```ts
export interface TypingPreset {
  id: string; exam: string; title: string; language: 'en' | 'hi';
  durationMinutes?: number;          // verified
  targetKeyDepressions?: number;     // DEST style (verified)
  targetWpm?: number;                // CHSL style (verified)
  allowBackspace: boolean;           // verified; default true until verified
  errorRules?: { category: string; maxErrorPercent: number }[];   // verified
  notes?: string[];
  verified: boolean; source?: { label: string; url?: string; checkedOn: string };
}
```

Add a preset for `ssc-cgl-dest` and one for `ssc-chsl-en`. Values only from the official notice; otherwise leave them empty with `verified: false` and add a Facts-to-verify row.

### 2. Passages: `src/data/tools/typing-passages/en/*.txt`

- At least **20 original passages** of ~1,900–2,200 characters each.
- Plain English, government-exam style (Indian geography, economy, history, environment, science, public administration).
- Write them yourself. Do not copy books, news or other sites.
- Normal punctuation, no rare symbols.
- File name = passage id. A loader picks a random passage (seeded by user click).

### 3. Island `src/site/components/tools/TypingTest.tsx` (`client:visible`)

- **Layout:**
  - passage box on top (read-only, current word highlighted, auto-scroll);
  - textarea below (`spellcheck=false`, `autocorrect=off`, `autocapitalize=off`, paste blocked with a message);
  - stats bar: time left, key depressions, gross WPM, accuracy.
- **Start:** the timer starts on the first keystroke. A Reset button. A passage picker ("Random passage" / dropdown).
- **Settings:** duration (preset default; 1/2/5/10/15 min options for warm-ups), backspace allowed (preset default), show/hide live stats.
- **End:** when time runs out or the user clicks "Submit".
- **Result screen:**
  - key depressions typed (count characters incl. spaces);
  - gross speed (words = characters/5 per minute);
  - net speed;
  - accuracy %;
  - **error count + error %**, computed with the word-level method below;
  - list of mistakes (expected vs typed);
  - verdict per category **only if `verified`** ("Within the SSC limit for UR (≤ x%)");
  - "Try another passage".
- **Error method (document it on the page, call it an approximation):**
  1. Split the passage segment (up to the last word the user reached) and the typed text into words.
  2. Align them with word-level edit distance (Levenshtein on word arrays).
  3. Substitutions, omissions and additions = **full errors**.
  4. A word that differs only by case or punctuation = **half error**.
  5. error % = (full + 0.5 × half) / words in the passage segment × 100.
  6. Put this logic in a pure function `src/site/lib/typingScore.ts` with `tests/typingScore.test.ts` (perfect input, one omission, one extra word, case-only difference, empty input).
- **History:** the last 20 results in localStorage `typing:history` (date, preset, wpm, accuracy, error %). Show a small table + best score.
- **Mobile:** show a notice "Use a physical keyboard for real practice". The tool still works.
- Accessible: labels, `aria-live` for the timer every minute (not every second), keyboard only.

### 4. Preset page content (static, below the tool)

1. H1 "SSC CGL Typing Test (DEST) — Free Online Practice, 15 Minutes" (use the verified duration; otherwise omit the number).
2. Intro: what DEST is, who must take it (verified facts only).
3. Rules table (verified) + "How we calculate errors" (the method above).
4. Tips to improve speed and accuracy (original).
5. FAQ: rules, speed needed, is backspace allowed, Hindi typing (coming later).
6. Related: SSC CGL hub, exam pattern, mock tests.
7. Gate: noindex until the preset is verified.

### 5. Tools hub + navigation

- `/tools/` lists Typing test and Photo/signature resizer (S12; "coming soon" until built).
- Header: add a "Tools" item (desktop dropdown + mobile menu).
- Footer: tools links.
- Exam hubs (SSC CGL, CHSL later) link the matching typing preset.

## Do NOT

- No third-party typing libraries or passages copied from the web.
- No server calls. Everything runs in the browser.

## Acceptance criteria (tick here)

- [ ] Presets + ≥ 20 original passages.
- [ ] `typingScore.ts` + tests pass.
- [ ] Typing tool works end-to-end on desktop (timer, stats, result, mistakes list, history). Mobile shows the notice.
- [ ] Verdicts appear only for verified presets. Unverified facts are listed in PROGRESS.
- [ ] `/tools/`, `/tools/typing-test/`, `/tools/typing-test/ssc-cgl/`, `/tools/typing-test/ssc-chsl/` generated. Header/footer links added. `seo:check` passes.
- [ ] check / test / build pass. Screenshots (typing in progress + result, desktop + mobile).

## Report back

Rules §15 format.
