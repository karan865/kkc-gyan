# Owner inputs

Fill this file before the stage that needs each item. Antigravity reads it before asking you anything. Leave a field as `TBD` if you haven't decided; the stage will stop and ask.

## A. Brand and accounts (needed for S01, S03, S14)

| Item | Value | Needed in |
|---|---|---|
| Brand name (exam-neutral, no "SSC" in it; short, easy in Hindi + English) | KKC Gyan | S01 |
| Logo text split for the two-tone logo (e.g. `Pariksha` + `Path`) | `KKC` + `Gyan` | S01 |
| Tagline (one line) | Free mock tests & daily practice for SSC, JPSC and more | S01 |
| Domain (bought, e.g. `https://example.in`) | https://kkcgyan.in | S01 |
| Contact email for /contact/ and policies | amaryadavgya5@gmail.com | S03 |
| Organisation / owner name shown on /about/ | Karan Kumar Yadav | S03 |
| Owner role | Software Engineer | S03 |
| Owner bio (short factual bio for /about/) | Software Engineer | S03 |
| Owner since date | 2026-02-12 (owner confirmed 12 February 2026) | S03 |
| Author name + 3-line bio + photo (for preparation guides, E-E-A-T) | TBD | S18 |
| GitHub repo connected to Cloudflare Pages? (yes/no + repo URL) | TBD | S10, S14 |
| Google Search Console verification method (DNS TXT recommended) | TBD | S14 |
| Analytics: Cloudflare Web Analytics (cookieless, free)? yes/no | TBD | S14 |
| Telegram channel URL | TBD | S19 |
| WhatsApp channel URL | TBD | S19 |
| Play Store URL of the mobile app (if published) | TBD | S18 |

## B. Official sources (needed for S04, S06, S07, S11, S12, S18, S20, S21)

Put files in `Docs/execution-plan/sources/<exam>/` (e.g. `sources/ssc-cgl/notice-2026.pdf`). Give the official URL too.

| Exam | Official notification / notice (file + URL) | Cut-off PDFs (years) | Notes |
|---|---|---|---|
| SSC CGL (current cycle) | TBD | TBD (last 4–6 years) | Tier 1 + Tier 2 scheme, posts list with pay levels, age limits per post, DEST rules, photo/signature specs |
| JPSC Combined Civil Services (14th) | TBD | TBD (prelims cut-offs by cycle) | Prelims P1/P2 + Mains scheme, syllabus, age limits + relaxations, posts |
| SSC CHSL (for typing preset, S11) | TBD | — | Typing test rules |
| SSC GD (S20) | TBD | TBD | Physical standards |
| 7th CPC pay matrix + current DA % + HRA rates (S18) | TBD | — | Government order links |

## C. Approvals (Antigravity will ask; record the answer here)

| Approval | Answer (yes/no + date) | Stage |
|---|---|---|
| Additive engine change for sectional tests + CBT demo (new optional params, new tests, old behaviour unchanged) | TBD | S09 |
| Daily rebuild via deploy hook (GitHub Action or Cloudflare cron) | TBD | S10 |
| Generated practice questions may be added after your review (never labelled PYQ) | TBD | S15 |
| Machine-assisted Hindi translation of the SSC bank with spot-check | TBD | S17 |
| Embeddable quiz widget (allows framing of `/embed/*` only) | TBD | S19 |
| Additive engine change for new exam blueprints | TBD | S20 |
| Cloudflare Pages Function for the marks calculator (fetches official response sheets) | TBD | S22 |
| Cloudflare D1 database for the weekly live mock leaderboard | deferred (owner decision) | S23 |
| Who writes/approves monthly current affairs | TBD | S24 |
| Optional anonymous progress sync (Cloudflare KV) | deferred (owner decision) | S26 |
