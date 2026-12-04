# Page Modification Plan: `/` (home)

- **Target:** brand searches ("KKC Gyan") and internal link distribution. No mapped keywords.
- **Priority:** **P0 for the false claims** (15 minutes), the rest P3.
- **Read first:** `../00_IMPLEMENTATION_GUIDE.md` (G8, G9, G12).
- **Files:** `src/pages/index.astro`, `src/site/components/MockTestsIsland.tsx`.

---

## 1. Fix false / unverified claims (P0)

| File / line (approx.) | Change |
|---|---|
| `src/pages/index.astro` ~L140, hero chip `English & हिंदी` | → `Hindi for JPSC` (JPSC has 1,784 Hindi questions) or remove the chip |
| `src/pages/index.astro` ~L378, SSC CGL card badge `English, Hindi` | → `English` |
| `src/site/components/MockTestsIsland.tsx` ~L92, SSC CGL `languages: 'English, Hindi'` | → `'English'` (keep `'English, Hindi'` only for JPSC entries) |
| `src/pages/index.astro` ~L361 `… instant analysis — exactly like exam day.` | → `Computer-based test screen with section timers and a topic-wise result.` |
| `src/pages/index.astro` ~L400 `8 GS subjects with official quotas` | → `8 GS subjects, balanced to our question bank` (or keep "official" only after `jpsc.ts pattern.verified` is true with a source) |
| `src/pages/index.astro` ~L381 `4 sectional timers (15 min each)` | keep as `4 sections, 15 min each (our mock format)` until G4 |
| `src/site/sections/StatsStrip.tsx` ~L56 `Cover All Topics` (shown as "59 Modules Cover All Topics") | → `Topics covered` (true count, no "all") |

Then grep the built site for the same claims: `grep -rl "English, Hindi" dist --include=index.html` must only hit JPSC contexts.

## 2. Title, H1, meta

| Field | Now | New |
|---|---|---|
| title | `KKC Gyan — Free Govt Exam Mock Tests & Practice` | `KKC Gyan: Free SSC CGL & JPSC Mock Tests and Practice` (53) |
| H1 | `Your Complete Prep for SSC CGL & JPSC` | `Free SSC CGL & JPSC Mock Tests, Practice and Daily Quiz` |
| meta | `SSC CGL and JPSC practice with 3,711 question records, timed mock interfaces…` | `Free SSC CGL and JPSC practice: 3,711 questions, CBT-style mock tests, daily quizzes and a typing test. No login; progress stays on your device.` (add "typing test" only after page 22 Step 1) |

"Complete prep" is an over-claim with the topic gaps in G3; the new H1 says what the site actually has.

## 3. Sections

1. Hero (new H1) + true chips: `Free`, `No login`, `Works offline`, `Hindi for JPSC`.
2. **Start here** (new or reuse "Start with your exam"): 6 cards linking the strongest indexed pages: SSC CGL mock tests, SSC CGL practice questions, SSC CGL practice quiz (daily), SSC typing test, JPSC practice, all mock tests.
3. Full-length mock cards (with the fixed badges).
4. Practise by subject (keep).
5. "Why prepare with us" → rename `How KKC Gyan works`, merged with "How it works" (two similar sections today), and keep only true statements.
6. App install (keep; the PWA is real).
7. Popular exams: keep SSC CGL + JPSC; the "Soon" tiles stay **unlinked** (or remove them).

## 4. Do NOT

- No AboutPage/ContactPage/EducationalOrganization additions beyond the current allowed set; check that the existing `EducationalOrganization` type is allowed by `seo:check` (MUST_DO D6 lists Organization). If the test allows it, fine; if not, switch to `Organization`.
- No user counts, ratings or testimonials without proof (G12).

## 5. Acceptance checks

- [ ] No "Hindi" claim attached to SSC CGL anywhere in `dist/index.html` or the mock list.
- [ ] No "exactly like", "official quotas", "all topics" strings on the home page.
- [ ] Title/H1/meta updated; "Start here" links point only to indexed pages.
- [ ] Full verification (G11) + CHANGELOG ("removed false Hindi claim for SSC").
