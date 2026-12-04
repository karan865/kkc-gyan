# Page Modification Plan: `/contact/`

- **Target:** trust; brand queries. No keywords.
- **Priority:** P3 (5 minutes).
- **File:** `src/pages/contact.astro`.

---

| Change | Detail |
|---|---|
| Title | `Contact KKC Gyan \| KKC Gyan` → `Contact KKC Gyan: Report a Question Error or Bug` (48; don't append the brand again) |
| Response time | Add under "What happens to a report": `We usually reply within {N} working days.` Use a number the owner can keep. |
| Corrections link | Add: `See the corrections we have made` → `/editorial-policy/#correction-record` (check the anchor id exists; add `id="correction-record"` to that H3 if not). |
| Keep | email, details to include, what happens to a report, About link |

**Do NOT:** add a ContactPage schema, a phone number nobody answers, or a form that sends data to a third party without a privacy note.

**Acceptance:** new title in `dist/contact/index.html`; the corrections link resolves; full verification (G11) + CHANGELOG.
