# Execution Plan (V3): SEO & Growth — stage-by-stage prompts for Antigravity

This folder turns `Docs/Keyword-research/WEBSITE_ARCHITECTURE_AND_TRAFFIC_PLAN.md` into **26 small, ordered stages**. Each stage is one prompt file in `prompts/`. Give Antigravity **one stage at a time**, check the result, then move to the next.

## Kaise use karein (owner ke liye)

1. Pehle `OWNER_INPUTS.md` kholo. Jis stage ke liye jo input chahiye (brand name, domain, official PDFs…), wo bhar do. Official PDFs `sources/` folder me daal do.
2. Antigravity me **naya chat** kholo aur ye message paste karo (sirf stage ID badlo):

```text
Read these files fully, in this order, then execute the stage completely:
1. MrMatch Backlinks - files/Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md
2. MrMatch Backlinks - files/Docs/execution-plan/prompts/S01_brand-domain-config.md
Follow every rule. Tick the acceptance checkboxes inside the stage file, update
MrMatch Backlinks - files/Docs/execution-plan/PROGRESS.md, then stop and send me the stage report.
Do not start the next stage.
```

3. Antigravity ki report padho:
   - Screenshots dekho.
   - "Facts to verify" list check karo.
   - Sab theek ho to agla stage do.
   - Kuch galat ho to usi chat me fix karwao.
4. 👤 wale steps (domain, Cloudflare, Search Console…) aapko khud karne honge. Antigravity exact steps dega.

> Ek stage = ek chat. Lambi chat me AI purani baatein bhool jaata hai. Har stage file apne aap me poori hai.

## Stage map

| Stage | File | Phase | Depends on | 👤 Owner input | Size |
|---|---|:-:|---|---|:-:|
| S01 | `prompts/S01_brand-domain-config.md` — exam-neutral brand, real domain, single brand config | 0 | — | Brand name, domain, logo | S |
| S02 | `prompts/S02_app-routes-move.md` — route helper, app screens → `/app/`, legacy redirects, robots | 0 | S01 | — | M |
| S03 | `prompts/S03_seo-foundation.md` — SEO head, JSON-LD, sitemap from HTML, SEO lint, trust pages, server-rendered `/exams/` | 0 | S02 | Contact email | M |
| S04 | `prompts/S04_exam-config-and-content-model.md` — ExamConfig, facts policy, build-time bank helpers, question sets | 0 | S03 | Official notices (SSC CGL, JPSC) | L |
| S05 | `prompts/S05_templates-and-exam-hubs.md` — shared page components, `/ssc-cgl/` + `/jpsc/` hubs, practice "set" mode | 0 | S04 | — | M |
| S06 | `prompts/S06_syllabus-and-exam-pattern.md` — syllabus (topic→practice + PYQ weightage), exam pattern | 1 | S05 | Verify syllabus/pattern facts | M |
| S07 | `prompts/S07_eligibility-and-cutoff.md` — eligibility + age calculator, cut-off + "your mock vs cut-off" | 1 | S06 | Cut-off PDFs, eligibility facts | M |
| S08 | `prompts/S08_practice-and-pyq-pages.md` — practice hub, subject pages, PYQ year pages | 1 | S05 | — | L |
| S09 | `prompts/S09_mock-pages-sectional-cbt-demo.md` — mock landing pages, sectional tests, CBT demo (engine additive) | 1 | S08 | Approve engine additive change | L |
| S10 | `prompts/S10_daily-quiz.md` — daily quiz pages + daily rebuild | 1 | S08 | Deploy hook (later) | M |
| S11 | `prompts/S11_typing-test-tool.md` — SSC CGL DEST / CHSL typing test | 1 | S05 | Verify typing rules | M |
| S12 | `prompts/S12_photo-signature-resizer.md` — photo & signature resizer with exam presets | 1 | S05 | Verify photo specs | M |
| S13 | `prompts/S13_print-and-pdf.md` — print/PDF for syllabus, PYQs, sets, sample paper | 1 | S06–S10 | — | S |
| S14 | `prompts/S14_phase1-launch-qa.md` — full QA, deploy, Search Console, analytics | 1 | S01–S13 | Cloudflare, DNS, Search Console | M |
| S15 | `prompts/S15_question-bank-pages-and-content-gaps.md` — `/questions/<topic>/` + filling empty topics | 2 | S14 | Review generated questions | L |
| S16 | `prompts/S16_jharkhand-gk-hub-and-paper2.md` — `/jharkhand-gk/` + JPSC Paper 2 re-tag | 2 | S15 | Spot-check re-tagging | M |
| S17 | `prompts/S17_hindi-pages-and-translation.md` — `/hi/` pages, hreflang, SSC bank Hindi | 2 | S16 | Spot-check translations | L |
| S18 | `prompts/S18_info-pages-part2-and-hubs.md` — salary, how-to-apply, preparation, books, `/ssc/`, calendar, `/mobile-app/` | 2 | S07 | Author bio, salary/DA facts | M |
| S19 | `prompts/S19_growth-features.md` — share cards, Telegram CTA, install prompt, embeddable quiz | 2 | S10 | Telegram/WhatsApp links | M |
| S20 | `prompts/S20_add-new-exam-playbook.md` — add SSC GD (then CHSL, MTS, CDPO, JSSC CGL) | 3 | S15–S18 | Official notice per exam | L each |
| S21 | `prompts/S21_update-pages-and-calendar-ops.md` — notification / admit card / answer key / result pages | 3 | S18 | Same-day update commitment | M |
| S22 | `prompts/S22_marks-calculator.md` — response-sheet marks calculator | 3 | S21 | Sample response sheet, approval | M |
| S23 | `prompts/S23_live-weekly-mock-leaderboard.md` — weekly live mock + anonymous leaderboard (optional) | 3 | S09 | Approval (needs Cloudflare D1) | M |
| S24 | `prompts/S24_current-affairs.md` — monthly current affairs MCQs | 3 | S15 | An editor/owner for content | M |
| S25 | `prompts/S25_question-pages.md` — selective single-question pages | 3 | S15 | — | M |
| S26 | `prompts/S26_optional-progress-sync.md` — optional anonymous progress sync (optional) | 3 | S14 | Approval | M |

**Recommended order:** S01 → S14 in sequence (Phase 0 + 1 = launch), then S15 → S19, then Phase 3 as needed. S11 and S12 (tools) can run any time after S05. If JPSC Hindi is wanted early, run S17's JPSC part right after S08.

## Files in this folder

| File | Purpose |
|---|---|
| `00_RULES_FOR_ANTIGRAVITY.md` | Rules every stage must follow (scope, SEO, facts, verification, reporting) |
| `OWNER_INPUTS.md` | Everything only the owner can provide — fill before the stage that needs it |
| `PROGRESS.md` | Stage status table, progress log, decisions, facts-to-verify list (Antigravity updates it) |
| `sources/` | Put official notices / PDFs here (one folder per exam) |
| `prompts/S01…S26` | One prompt per stage |

## Where the "why" lives

- Strategy, URL map, indexing rules: `Docs/Keyword-research/WEBSITE_ARCHITECTURE_AND_TRAFFIC_PLAN.md`
- Keywords per page (titles, H1s, FAQs): `Docs/Keyword-research/filtered-keywords/SSC/SSC_PAGE_PLAN.md`, `JPSC/JPSC_PAGE_PLAN.md`, `COMMON/COMMON_PAGE_PLAN.md`
- Look and feel: `Docs/website/W1_DESIGN_SYSTEM.md` + `Docs/website/v2/V2_THEME_REDESIGN.md` (V2 wins on colours) + current code
