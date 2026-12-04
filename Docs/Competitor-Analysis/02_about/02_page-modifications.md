# Page Modification Plan: `/about/`

- **Target:** trust (E-E-A-T) for the whole site; brand queries. No keywords.
- **Priority:** P3 (small).
- **Files:** `src/pages/about.astro`, `src/site/lib/brand.ts` (`BRAND.owner`).

---

## 1. Title / meta

| Field | Now | New |
|---|---|---|
| title | `About KKC Gyan \| KKC Gyan` | `About KKC Gyan: Who Runs It and How Questions Are Checked` (56; don't append the brand again) |
| meta | keep (good, 155 chars) | keep |

`titleWithBrand` appends the brand when it fits. Pass the title without the brand, or bypass the helper for this page.

## 2. Content additions (owner writes them; no AI drafting without REVIEW_LOG)

1. **Why KKC Gyan exists** (new H2, 3–4 true sentences): what problem the owner saw (e.g. free practice behind logins), why SSC CGL and JPSC first, what "free, no login, progress on your device" means.
2. **Who runs and checks it** (extend the first paragraph): owner name + role (already there) + any genuine exam-prep link (only if true). If other people review questions, name them and their role; otherwise keep "samples are checked by hand by the owner".
3. **Sources we use** (new short list): `ssc.gov.in` and `jpsc.gov.in` notices for exam facts (with checked-on dates on those pages), NCERT textbooks for GK explanations (only if true).
4. Keep: what the site covers (numbers are bank-driven), how questions are prepared (AI disclosure, no PYQ labels yet), found a mistake.

## 3. Structured data

- Add `Person` JSON-LD for the owner: `{ "@type": "Person", "name": BRAND.owner.name, "jobTitle": BRAND.owner.role, "url": "<site>/about/" }`, and reference it from `Organization.founder` if the Organization JSON-LD is built in a shared helper. It must match visible text. Check that `seo:check`'s schema test allows `Person` (MUST_DO D6 lists it).

## 4. Do NOT

- No invented credentials, team members or stock photos (NEVER_DO #15). A real photo of the owner is optional.
- No AboutPage schema.

## 5. Acceptance checks

- [ ] Title without the duplicate brand.
- [ ] New sections are owner-written; REVIEW_LOG updated if any AI help was used.
- [ ] `Person` JSON-LD validates and matches visible text; full verification (G11) + CHANGELOG.
