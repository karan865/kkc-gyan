# SEO-03 — Trust: real Who/How/Why, honest claims, editorial policy, review log

> For the coding agent. Read `Docs/seo-safety/01_NEVER_DO.md` (#4, #11–#16), `02_MUST_DO.md` §B first.

## Goal

Fix audit findings #9–#12. Google says trust is the most important part of E-E-A-T, and that fabricated authors or claims are deception.

## Tasks

### 1. Owner data, never invented

- Add to `src/site/lib/brand.ts`: `owner: { name, role, bio, since }`, `contactEmail`.
- Values come only from `Docs/execution-plan/OWNER_INPUTS.md`. If missing, **stop and ask the owner**.
- `seo:guard` must FAIL the build if any of these are empty, or if the text "to be confirmed", "TBD" or "placeholder" appears in `dist/`.

### 2. About page (`/about/`)

Covers:

- who runs the site (owner name/role/bio);
- why it exists;
- how questions are sourced, **exactly as true**: PYQs from official papers for the listed years; practice questions written for the site; explanations vary in depth;
- Hindi availability **per exam**, from real data (e.g. "Hindi available for most JPSC history and Jharkhand GK questions; SSC questions are English-only for now");
- a link to `/editorial-policy/` and `/contact/`.

Remove "Every question includes bilingual support… step-by-step explanations".

### 3. Contact page

Real email from `BRAND.contactEmail`, a mailto link, response time. No "(to be confirmed)".

### 4. New `/editorial-policy/` (indexable, footer + About link)

Sections:

- Sources of questions;
- How answers are checked;
- **Use of AI** — what is AI-drafted (notes, translations, passages, intros) and that a human reviews it before publishing;
- How facts are verified (official notices + checked-on dates);
- Corrections (how to report, how fast, how corrections are recorded);
- Independence (not affiliated with SSC/JPSC).

Write honestly and specifically.

### 5. Reviewer line

- `src/data/reviewers.ts` + `ReviewedBy.astro`: "Reviewed by <name> on <date>".
- Shown on fact, info, notes and topic pages **only** when `Docs/seo-safety/REVIEW_LOG.md` has an `approved` row covering that content.
- Never show a reviewer that doesn't exist.

### 6. Claims lint (part of `seo:guard`, see SEO-05)

Fail on these phrases in any indexable page's title, description or main text, unless an allow-list entry justifies them:

- "verified answers";
- "every question";
- "all questions" + "bilingual";
- "step-by-step explanations" (allowed only on pages where ≥ 80% of the shown explanations are ≥ 200 chars);
- "official question paper", "official paper";
- "100% accurate";
- "guaranteed";
- "best in India";
- "#1".

Fix every current hit (PYQ page descriptions etc.) with accurate wording, e.g. "with answers and explanations".

### 7. Review-log enforcement

`seo:guard` reads `REVIEW_LOG.md`:

- an indexable page that renders content from a source marked `pending` or `rejected` → error;
- add a `data-ai-source="<key>"` attribute on rendered AI-prose blocks so the guard can map pages to log rows.

### 8. Footer

Add the Editorial policy link. Keep the "not affiliated" disclaimer.

## Acceptance

- [ ] About, Contact and Editorial policy are accurate; no placeholder text anywhere in `dist/` (guard check).
- [ ] Claims lint passes; descriptions fixed.
- [ ] Reviewer line shows only for approved content; AI-prose blocks carry `data-ai-source`; guard enforces the review log.
- [ ] All checks green; CHANGELOG row; commit `seo(SEO-03): honest who/how/why + editorial policy + claims lint`.
