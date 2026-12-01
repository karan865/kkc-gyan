# Human review log for AI-written text

Every piece of AI-written prose that appears on an **indexable** page must have an `approved` row here before that page can be indexable. `npm run seo:guard` reads the **Status** column.

**Reviewer:** a real person (the owner or someone they trust). For Hindi, a Hindi-native reviewer.

**What to check:**

- facts correct;
- maths correct;
- reads naturally;
- no claims we can't defend;
- not generic filler.

| Content (file or pattern) | Pages it appears on | Language | Reviewer | Date | Status (`pending` / `approved` / `rejected`) | Notes |
|---|---|---|---|---|---|---|
| `src/content/topics/*.md` (topic notes) | `/questions/<topic>/` | en | | | pending | |
| `src/content/exam-pages/**/*.md` (page intros) | exam pages | en | | | pending | |
| `src/content/exam-pages/**/*.hi.md` + `src/site/i18n/hi.ts` + `*Hi` config strings | `/hi/*` | hi | | | pending | Needs a Hindi-native reviewer |
| `src/data/exams/*.ts` → `faqs` | exam hubs | en/hi | | | pending | |
| `src/data/tools/typingPassages.ts` | typing test pages | en | | | pending | |
| `src/content/topics/jharkhand-*.md` (Jharkhand notes) | `/jharkhand-gk/*` | en/hi | | | pending | |
| Templated titles/descriptions (generators in page files) | all templated pages | en/hi | | | pending | Review 20 random samples |
| `seo03-about` | `/about/` | en | | | pending | Owner should confirm the profile and wording before indexing |
| `seo03-contact` | `/contact/` | en | | | pending | Check the email link and correction instructions |
| `seo03-editorial` | `/editorial-policy/` | en | | | pending | Check this description of the actual editorial process |
| `examPageIntros` | exam pages | en | | | pending | Review generated intros against each exam's source content |
| `examFaqs` | exam pages | en/hi | | | pending | Review the FAQ text and supporting facts |
