# Page Modification Plan: `/editorial-policy/`

- **Target:** trust; linked from footer/About. No keywords.
- **Priority:** P3, but update the correction record whenever G2/G3 work ships.
- **File:** `src/pages/editorial-policy.astro`.

---

| Change | Detail |
|---|---|
| Sources we use (new H2) | Short list: `ssc.gov.in` notices (SSC exam facts), `jpsc.gov.in` notices (JPSC facts), NCERT textbooks (GK explanations, only if actually used). Each fact page shows its own source + checked-on date. |
| Who reviews (extend "Checks before publishing") | Name the real reviewer(s) and role, or "the site owner reviews samples by hand", matching `REVIEW_LOG.md`. |
| Correction record (keep updating) | Add dated entries when you ship: (1) escaped apostrophes fixed in 119 reasoning questions, (2) maths notation fixed (LaTeX/`sqrt`), (3) templated GA/reasoning questions removed or rewritten, (4) duplicate topic labels on `/questions/` fixed, (5) false "Hindi" and "PYQ sets" claims removed from the home and exams pages. Each line: date, what changed, how many questions. |
| Anchor | Make sure the "Correction record" H3 has `id="correction-record"` (page 03 links to it). |
| Title | `Editorial Policy \| KKC Gyan`: keep. |

**Do NOT:** list reviewers who don't exist; claim "expert-verified" without names (NEVER_DO #15).

**Acceptance:** sections render; the anchor works; correction entries match CHANGELOG dates; full verification (G11).
