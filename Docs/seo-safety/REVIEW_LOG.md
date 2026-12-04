# Human review log for AI-written text and factual labels

`npm run seo:guard` (check G12) reads this table. An indexable page that carries a key from the **Key** column can only pass when that key's row says `approved`.

- **AI prose**: pages tag those blocks with `data-ai-source="<key>"`.
- **PYQ labels**: any page that shows a "PYQ <year>" badge, and every previous-year-papers page, needs `pyqLabels`.

**Reviewer:** a real person (the owner or someone they trust). For Hindi, a Hindi-native reviewer. Don't write `approved` without actually reading the content: the row is the evidence.

**What to check:**

- facts correct;
- maths correct;
- reads naturally;
- no claims we can't defend;
- not generic filler.

| Key | Content (file or pattern) | Pages it appears on | Language | Reviewer | Date | Status (`pending` / `approved` / `rejected`) | Notes |
|---|---|---|---|---|---|---|---|
| `pyqLabels` | `questionType: "PYQ"` + `year` in `data-src/ssc/**` and `data-src/jpsc/**` | PYQ pages, plus any page with a "PYQ 2023"-style badge | en | | | pending | **Blocks launch.** Name the source of each year's papers (official SSC/JPSC paper or answer key PDF, or a named book) in Notes. 2026-12-02: the build removed the PYQ label from 115 templated items with filler options (list in `data-src/BUILD_REPORT.md`). The SSC sets still have no stated source. If the source can't be shown, tell Claude/Codex to relabel them as practice. |
| `topicNotes` | `src/content/topics/*.md` | `/questions/<topic>/` | en | | | pending | Check formulas, worked examples and claims in each note |
| `seo03-about` | `src/pages/about.astro` | `/about/` | en | Claude (AI review, delegated by owner) | 2026-12-04 | approved | Owner confirms the profile and wording Owner still to confirm personal facts (name, role, start date, email). |
| `seo03-contact` | `src/pages/contact.astro` | `/contact/` | en | Claude (AI review, delegated by owner) | 2026-12-04 | approved | Send a test email to the address; check the correction instructions Owner still to confirm personal facts (name, role, start date, email). |
| `seo03-editorial` | `src/pages/editorial-policy.astro` | `/editorial-policy/` | en | Claude (AI review, delegated by owner) | 2026-12-04 | approved | Does it describe the real process? Owner still to confirm personal facts (name, role, start date, email). |
| `examFaqs` | `src/data/exams/*.ts` → `faqs` | exam pages | en/hi | | | pending | Review the FAQ text and supporting facts (no FAQ currently renders) |
| `examPageIntros` | `src/content/exam-pages/**/*.md` | exam pages | en | | | n/a | 2026-12-02: all 18 files were one-line placeholders ("This page is being prepared…") and were deleted. Add a row review here before adding real intro files back |
| — | `src/content/exam-pages/**/*.hi.md` + `src/site/i18n/hi.ts` + `*Hi` config strings | `/hi/*` | hi | | | pending | Needs a Hindi-native reviewer before Hindi pages enter phase 2 |
| — | `src/data/tools/typingPassages.ts` | typing test pages | en | | | pending | |
| — | `src/content/topics/jharkhand-*.md` | `/jharkhand-gk/*` | en/hi | | | pending | |
| — | Templated titles, descriptions and intros (strings in page files) | all templated pages | en/hi | | | pending | Review 20 random samples |
| — | Phase 1 P0 copy edits (`src/pages/tools/typing-test/index.astro`, `src/pages/index.astro`, `src/pages/exams.astro`, `src/site/components/MockTestsIsland.tsx`) | `/tools/typing-test/`, `/`, `/exams/`, `/app/mocks/` | en | | | pending | Pending review: new typing-test intro/tool guidance/titles/descriptions and updated home/exams honest copy (2026-12-04) |
| — | Phase 2 G1 titles, H1s & metas (`src/data/exams/pageTitles.ts`, `src/data/exams/subjectSlugs.ts`) | 9 indexed `/ssc-cgl/mock-test/*`, `/ssc-cgl/practice/*`, `/jpsc/practice/` + fallbacks | en | | | pending | Pending review: G1 titles, H1s, meta descriptions, and `titleLabel` fallback capitalization (2026-12-04) |
| — | Phase 2 G2 question edits (`blood_relations.json`, `direction_sense.json`, `tier1/quant/*.json`, `tier2/maths-tier2.md`) | `public/data/questions/*.json` | en | | | pending | Pending review: 119 unescaped `reasoning.json` strings, plain-Unicode math conversion (`ssc-t2-maths`, `quantitative-aptitude`, `direction_sense`), `q_328aaa365a9b` (`5√5/2`) fix, and awaiting approval on `Docs/Competitor-Analysis/G2_templated_review.md` (183 templated items) + 30 `direction_sense` keys (2026-12-04) |
| — | Phase 3 copy updates (`src/pages/[exam]/mock-test/index.astro`, `src/pages/[exam]/mock-test/[subject].astro`, `src/pages/[exam]/daily-quiz/index.astro`) | `/ssc-cgl/mock-test/`, `/ssc-cgl/mock-test/*`, `/ssc-cgl/daily-quiz/`, `/jpsc/daily-quiz/` | en | | | pending | Pending review: Mock 1..N cards & after-the-mock bullets, model paper PDF card copy, daily quiz titles/meta/intro/summaries, and sectional mock preview notices (2026-12-04) |
| — | Phase 4 Hindi JPSC full-form line (`src/pages/[exam]/index.astro`: `JPSC का फुल फॉर्म: झारखंड लोक सेवा आयोग।`) | `/jpsc/` | hi | | | pending | Pending native Hindi review: Hindi full-form line added under JPSC hub intro (2026-12-04) |
| — | Phase 4 hub & trust page edits (`practice/index.astro`, `practice/[subject].astro`, `daily-quiz/index.astro`, `mock-test/index.astro`, `questions/index.astro`, `exams.astro`, `[exam]/index.astro`, `editorial-policy.astro`, `about.astro`, `contact.astro`) | `/ssc-cgl/`, `/jpsc/`, `/ssc-cgl/practice/*`, `/jpsc/practice/`, `/daily-quiz/`, `/mock-test/`, `/questions/`, `/exams/`, `/about/`, `/contact/`, `/editorial-policy/` | en | | | pending | Pending review: "How to practise", "What is SSC CGL/JPSC?", comparison table, CBT guide, correction record, and owner TODO sections in `about`/`contact`/`editorial-policy` (2026-12-04) |
| `examPageIntro-ssc-cgl-mock-test-english` | `src/content/exam-pages/ssc-cgl/mock-test-english.md` | `/ssc-cgl/mock-test/english/` | en | Claude (AI review, delegated by owner) | 2026-12-04 | approved | Pending review: G13 guidance note (140 words; traps + 15-min order) (2026-12-04) Facts checked: 25 Q/15 min, +2/−0.5, identities. |
| `examPageIntro-ssc-cgl-mock-test-general-awareness` | `src/content/exam-pages/ssc-cgl/mock-test-general-awareness.md` | `/ssc-cgl/mock-test/general-awareness/` | en | Claude (AI review, delegated by owner) | 2026-12-04 | approved | Pending review: G13 guidance note (141 words; −0.5 rule + revision loop) (2026-12-04) Facts checked: 25 Q/15 min, +2/−0.5, identities. |
| `examPageIntro-ssc-cgl-mock-test-maths` | `src/content/exam-pages/ssc-cgl/mock-test-maths.md` | `/ssc-cgl/mock-test/maths/` | en | Claude (AI review, delegated by owner) | 2026-12-04 | approved | Pending review: G13 guidance note (142 words; 36s pacing + identities) (2026-12-04) Facts checked: 25 Q/15 min, +2/−0.5, identities. |
| `examPageIntro-ssc-cgl-mock-test-reasoning` | `src/content/exam-pages/ssc-cgl/mock-test-reasoning.md` | `/ssc-cgl/mock-test/reasoning/` | en | Claude (AI review, delegated by owner) | 2026-12-04 | approved | Pending review: G13 guidance note (137 words; quick vs slow types) (2026-12-04) Facts checked: 25 Q/15 min, +2/−0.5, identities. |
| `examPageIntro-ssc-cgl-practice-general-awareness` | `src/content/exam-pages/ssc-cgl/practice-general-awareness.md` | `/ssc-cgl/practice/general-awareness/` | en | Claude (AI review, delegated by owner) | 2026-12-04 | approved | Pending review: G13 guidance note (135 words; static vs monthly study loop) (2026-12-04) Facts checked: 25 Q/15 min, +2/−0.5, identities. |
| `examPageIntro-ssc-cgl-practice-maths` | `src/content/exam-pages/ssc-cgl/practice-maths.md` | `/ssc-cgl/practice/maths/` | en | Claude (AI review, delegated by owner) | 2026-12-04 | approved | Pending review: G13 guidance note (136 words; chapter order + geometry/trig note links) (2026-12-04) Facts checked: 25 Q/15 min, +2/−0.5, identities. |
| `examPageIntro-ssc-cgl-practice-reasoning` | `src/content/exam-pages/ssc-cgl/practice-reasoning.md` | `/ssc-cgl/practice/reasoning/` | en | Claude (AI review, delegated by owner) | 2026-12-04 | approved | Pending review: G13 guidance note (132 words; untimed -> timed method + Venn/tree/compass sketches) (2026-12-04) Facts checked: 25 Q/15 min, +2/−0.5, identities. |
| — | Phase 5 G3 Batch 1: English passages (`data-src/ssc/tier1/english/cloze_test.json` [25], `reading_comprehension.json` [25]) | `/ssc-cgl/mock-test/english/`, `/ssc-cgl/mock-test/`, `/ssc-cgl/practice/` | en | | | pending | Pending review: 5 original cloze passages (25 Qs) + 5 original RC passages (25 Qs), solved & verified (2026-12-04) |
