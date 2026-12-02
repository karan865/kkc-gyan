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
| `seo03-about` | `src/pages/about.astro` | `/about/` | en | | | pending | Owner confirms the profile and wording |
| `seo03-contact` | `src/pages/contact.astro` | `/contact/` | en | | | pending | Send a test email to the address; check the correction instructions |
| `seo03-editorial` | `src/pages/editorial-policy.astro` | `/editorial-policy/` | en | | | pending | Does it describe the real process? |
| `examFaqs` | `src/data/exams/*.ts` → `faqs` | exam pages | en/hi | | | pending | Review the FAQ text and supporting facts (no FAQ currently renders) |
| `examPageIntros` | `src/content/exam-pages/**/*.md` | exam pages | en | | | n/a | 2026-12-02: all 18 files were one-line placeholders ("This page is being prepared…") and were deleted. Add a row review here before adding real intro files back |
| — | `src/content/exam-pages/**/*.hi.md` + `src/site/i18n/hi.ts` + `*Hi` config strings | `/hi/*` | hi | | | pending | Needs a Hindi-native reviewer before Hindi pages enter phase 2 |
| — | `src/data/tools/typingPassages.ts` | typing test pages | en | | | pending | |
| — | `src/content/topics/jharkhand-*.md` | `/jharkhand-gk/*` | en/hi | | | pending | |
| — | Templated titles, descriptions and intros (strings in page files) | all templated pages | en/hi | | | pending | Review 20 random samples |
