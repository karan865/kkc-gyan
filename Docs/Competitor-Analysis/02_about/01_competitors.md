# Competitor & Benchmark Analysis: `/about/`

- **Page Role:** E-E-A-T Trust Page (No mapped Semrush keywords — establishes editorial team, mission, and domain credibility)
- **Re-reviewed:** 2026-12-04 by Claude (manual review of every fetched competitor page; Antigravity's keyword table and SBMM data kept as-is)

## 1. Our page today (`/about/`, built from `dist/` on 2026-12-04)

- **Title:** `About KKC Gyan | KKC Gyan` (25 chars)
- **Meta description:** KKC Gyan is run by Karan Kumar Yadav. See what the site covers for each exam, how practice questions are prepared and checked, and how to report a mistake. (155 chars)
- **Main-content words:** 254 (Antigravity's count included the header and footer, so it was higher) | **Tables:** 0 | **JSON-LD:** Organization, WebSite, BreadcrumbList | **Last updated shown:** 2026-12-02

**What the page has today (good):** names the owner (Karan Kumar Yadav, software engineer, since 12 Feb 2026), states independence from SSC/JPSC, gives true bank numbers (SSC 1,225 / 818 explained; JPSC 2,486 / 2,192 explained / 1,784 Hindi), says AI helped draft questions, says **no question is labelled PYQ yet**, explains checks, and links the contact and editorial pages. This is more honest than most competitors. **Gaps:** the title repeats the brand (`About KKC Gyan | KKC Gyan`), the owner bio is one phrase ("a software engineer") with no reason *why* the site exists or what the owner's link to exam prep is, there's no `Person` JSON-LD for the owner (allowed by MUST_DO D6), and there's no named reviewer for questions (MUST_DO B4).

## 4. Trust benchmarks seen across the 22 SERPs

- **prepclever.in** (DR 0, ranking for GK questions) ends its page with a **Sources** list. That's simple and builds trust.
- **oliveboard / practicemock / pw.live** show a named author and date on content pages.
- **vocab24, adda247** state plainly what is free and what isn't. Ours: everything is free, no login.
- Bad patterns to avoid: invented teams/"expert faculty" with stock photos (NEVER_DO #15), unverifiable user counts.

## 5. What the About page must change

1. Title without the duplicate brand.
2. A short, true **"Why this site exists"** paragraph (owner-written, 3–4 sentences).
3. A **"Who checks the questions"** line: name(s) of real reviewers, or say honestly that the owner reviews samples by hand (as now).
4. `Person` JSON-LD for the owner (name, jobTitle, url = /about/), matching visible text.

### Corrections to Antigravity's first version
- Its `AboutPage` schema suggestion isn't on our allowed list; use `Person` (allowed) instead.
