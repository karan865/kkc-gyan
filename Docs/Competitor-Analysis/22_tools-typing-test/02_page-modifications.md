# Page Modification Plan: `/tools/typing-test/`

- **Target keyword:** `ssc typing test` (9,900/mo, KD 10, P1). SBMM: very easy win.
- **Priority:** **P0 (do first).** The page is indexed without a working tool.
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (rules + G5, G10, G11, G12).
- **Files:** `src/pages/tools/typing-test/index.astro`, `src/pages/tools/typing-test/[preset].astro`, `src/data/tools/typing.ts`, `src/site/components/tools/TypingTest.tsx`, `src/data/tools/typingPassages.ts` (20 original passages already exist).

---

## Step 0: Stop the misleading state today (pick one)

- **Option A (preferred, ~1 hour):** do Step 1 below now.
- **Option B:** if Step 1 can't ship today, remove `'/tools/typing-test/'` from `KEYWORD_TARGETED_PATHS` in `src/site/seo/keywordGate.ts` so the page goes noindex until the tool is on it. Add it back with Step 1.

## Step 1: Put a working test on the hub (general practice, no official rules)

The `TypingTest` component accepts any `TypingPreset`, defaults to 15 minutes, and shows no pass/fail. Use it with a neutral preset.

1. In `src/data/tools/typing.ts` add (do **not** add it to `TYPING_PRESETS`; no route is generated for it):

```ts
export const PRACTICE_PRESET: TypingPreset = {
  id: 'general-practice',
  urlSlug: 'practice',
  exam: 'General practice',
  title: 'Free typing practice (not an official SSC preset)',
  language: 'en',
  allowBackspace: true,
  notes: ['This mode uses no official limits. Check the latest SSC notice for your exam\'s rules.'],
  verified: false,
};
```

2. In `src/pages/tools/typing-test/index.astro`:
   - `import { TypingTest } from '../../../site/components/tools/TypingTest';`
   - `import { TYPING_PASSAGES } from '../../../data/tools/typingPassages';`
   - Put this **as the first section inside `ContentShell`**, before the preset cards:

```astro
<section class="mb-8" aria-labelledby="practice-now">
  <h2 id="practice-now" class="text-base font-bold mb-1">Start a free typing test</h2>
  <p class="text-sm text-[var(--text-2)] mb-3">Free · No login · Use a laptop or desktop keyboard (on a phone the on-screen keyboard hides the passage). Choose a passage and 1–15 minutes; the timer starts on your first key.</p>
  <TypingTest client:visible preset={PRACTICE_PRESET} passages={TYPING_PASSAGES} />
</section>
```

3. Change the two preset cards from "Preset unavailable…" to a short honest line: `Exam rules for {p.exam} are being checked against the official SSC notice. Until then, use the free practice test above.` Do not link to the noindex preset pages yet.

4. **Title / H1 / meta** (make them true for what the page now does):

| Field | New value |
|---|---|
| title (via `titleWithBrand`) | `SSC Typing Test Online Free: CGL DEST & CHSL Practice` (keep, it's now true) |
| H1 | `SSC Typing Test Online: Free CGL DEST & CHSL Typing Practice` |
| meta description | `Free SSC typing test online: 20 original passages, 1–15 minute timer, live WPM, key depressions and approximate error %. No login. Desktop keyboard recommended.` (≤155 chars; check the length) |
| intro | `Type a 2,000-character passage against the clock and see gross/net WPM, key depressions and an approximate error % at the end. No sign-up; attempts stay on this device.` |

   *Why:* the meta now promises only what exists. "2,000-character passage" is true per `typingPassages.ts` (~2,000 chars each). Do **not** write "2,000 key depressions in 15 minutes is the SSC rule" until Step 2.

5. Keep the existing "How Our Typing Test Works" section, but move it **below** the tool and cut the duplicate sentences about verifying rules down to one line.

## Step 2: Verify official rules, then unlock exam presets

1. Download the latest **SSC CGL** notice (DEST section) and **SSC CHSL** notice (skill test section) from `ssc.gov.in`. Record: duration, passage size (key depressions / words), allowed backspace, error limits by category (UR/OBC/EWS vs SC/ST etc.), how errors are counted, and any different standard for specific posts.
2. Fill in `src/data/tools/typing.ts` for both presets: `durationMinutes`, `targetKeyDepressions` (CGL) / `targetWpm` (CHSL), `errorRules`, `source: { label, url, checkedOn }`, `verified: true`. If any single item is unclear in the notice, **leave `verified: false`**.
3. When verified:
   - The preset pages `/tools/typing-test/ssc-cgl/` and `/ssc-chsl/` become indexable automatically (`decide([[preset.verified…]])` + keyword gate).
   - On the hub, replace the card text with a **"DEST at a glance"** table per exam: Duration · Passage size · Backspace · Error limit (by category) · Source (link) · Checked on. This is the table bookofexams/cgltyping rank with.
   - Cards link to the preset pages: "Start SSC CGL DEST practice →".
   - Only now may the result screen on preset pages show "Within/Over the error limit for <category> (as per <source>, checked <date>)". Wording stays neutral: no "Qualified/Selected".
4. Log the source in `Docs/seo-safety/CHANGELOG.md`.

## Step 3: Small product upgrades competitors have (optional, P2)

Add these to `TypingTest.tsx` only if they're quick and well tested:

- **Blind mode** toggle: hide the typed-text overlay so you type like the real exam (typingtest.indgovtjobs.net has this).
- **Mistakes view** after submit: list each wrong/missed/extra word (data already exists from the word alignment).
- **Passage picker** shows title + character count for all 20 passages.

## Sections: final order on the page

1. H1 + one-line intro + "Last updated"
2. **Start a free typing test** (the tool)
3. Exam presets (CGL DEST, CHSL), with "being verified" text now and the at-a-glance table after Step 2
4. How errors are counted (approximation, formula box). Existing text, trimmed.
5. A 7-day practice routine (new, ~80 words, human-written): days 1–2 accuracy at 10 minutes, days 3–5 full 15 minutes, days 6–7 blind mode; track error % not just WPM. Add to REVIEW_LOG.
6. Related links (keep `RelatedLinks`, but only indexed pages: `/ssc-cgl/`, `/ssc-cgl/mock-test/`, `/ssc-cgl/daily-quiz/`). Don't link `/tools/photo-signature-resizer/ssc/`; it is noindex today (G8).

## Do NOT

- No "Qualified / Not qualified" or "Pass/Fail" before Step 2 (NEVER_DO #25).
- No "Exact TCS iON interface" or "Official formula" claims.
- No Hindi passages claim (we have English only).
- No FAQ block / FAQPage / HowTo / WebApplication schema.
- No usage numbers ("lakhs of tests taken").

## Acceptance checks

- [ ] `dist/tools/typing-test/index.html` contains the island for `TypingTest` and the text "Start a free typing test".
- [ ] You can type a passage locally (`astro dev`), the timer starts on the first key, and the results show WPM/key depressions/error %.
- [ ] The meta description is ≤155 chars and mentions only existing features.
- [ ] No string "Preset unavailable" left on the indexed page.
- [ ] Step 2 is done only with an official PDF link + checked-on date in `typing.ts`.
- [ ] Full verification command passes (G11). CHANGELOG + REVIEW_LOG updated.
