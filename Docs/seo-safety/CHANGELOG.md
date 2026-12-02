# SEO-relevant change log

Log every deploy that changes what Google sees, so an impressions drop can be traced to a change. Examples:

- indexable page set / launch phase;
- titles, descriptions or templates;
- redirects;
- robots or sitemap;
- large content changes;
- structured data.

| Date | Commit | Change | Pages affected (count/types) | Why |
|---|---|---|---|---|
| 2026-12-02 | SEO-02 commit | Established one primary home for full question explanations, deduped `/q/` candidates, made topic intros data-backed, collapsed non-live hub topics, noindexed unreviewed page-N PYQs, and redirected common sectional paths | `/q/`: 300 → 17 candidates; 0 of 136 candidate pairs reach Jaccard 0.45 (test); sitemap has 84 indexable URLs | Prevent repeated explanations and near-duplicate/template pages; guard-based boilerplate percentages await SEO-05 |
| 2026-12-02 | SEO-03 commit | Added owner and contact data from owner inputs, rewrote About/Contact, published the editorial policy, added approved-only reviewer display, tagged reviewable AI-prose blocks and corrected unsupported claims | 85 sitemap URLs; 0 snippet errors/warnings | Make site ownership, question sourcing, AI use, language coverage and explanation depth accurately described; pending human reviews stay unapproved |
| 2026-12-02 | SEO-04 commit | Added paired legacy 301s, removed redirect-stub canonicals, omitted undeclared sitemap lastmod, changed embed credit to nofollow, delayed/sized the chooser and restricted history mutation to the CBT test island | Phase-one URL set unchanged; 390×844 chooser screenshot saved | Keep redirects and freshness dates truthful, reduce the chooser's first-visit impact, and prevent history guards outside the exam session |
| 2026-12-02 | SEO-01 commit | Added phase-one indexing controls and removed links to excluded templates | 431 → 110 indexable: hubs, exam mocks/sectionals, qualifying PYQ pages, daily quizzes, tools, topic notes, trust and GK | Keep thin, doorway-like and unreviewed page types out of the launch index |
| 2026-12-02 | SEO-05/06 | Wired `seo:guard` in `package.json` and recorded pre-launch `GATE_REPORT.md` | 85 indexable URLs | Document exact `seo:guard` failures (G1, G3, G7, G9, G12) before owner sign-off |
