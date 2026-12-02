# SEO Safety: don't lose Google impressions

**Why this folder exists.** The owner's other site (kkctools.com) lost ~99% of its impressions after Google's **November 2026 core update** (rolled out Nov 10–24, 2026). That must not happen to kkcgyan.in. This folder holds:

- the rules (what we must never do, what we must do);
- the risk audit of this site;
- the launch gate;
- step-by-step prompts for the coding agent (Codex).

## Seedhi baat (owner ke liye)

- **Launch rule:** site tab tak launch (deploy + Google me submit) nahi hogi jab tak `04_LAUNCH_GATE.md` ka har item ✅ na ho jaaye.
- **Sabse bada khatra:** bahut saare template se bane, ek jaise pages (Google ise "scaled content abuse" kehta hai). November update me aise hi sites gire the. Isliye hum pehle sirf mazboot pages index karwayenge. Baaki (300 `/q/` pages, ek jaise sectional pages, khaali books pages) pehle noindex rahenge, aur baad me dheere-dheere khulenge.
- **Doosra khatra:** galat ya bina saboot ke daave ("har sawal bilingual hai", "verified answers"), aur ye na batana ki site kaun chalata hai.

## Files

| File | What it is |
|---|---|
| `01_NEVER_DO.md` | Practices that get sites demoted or removed — never do these (each with Google source + where it applies on our site) |
| `02_MUST_DO.md` | What every page / feature must have |
| `03_AUDIT_2026-12-02.md` | Risk scan of the current build: findings, evidence, severity, fix |
| `04_LAUNCH_GATE.md` | Go/no-go checklist, phased indexing plan, post-launch monitoring and rollback triggers |
| `05_KKCTOOLS_CHECKLIST.md` | How to check why kkctools.com dropped (owner) — and the lessons we apply here |
| `06_REVIEW_AFTER_CODEX_2026-12-02.md` | What the review of Codex's SEO-01…06 work found and fixed, and what the owner still has to do |
| `prompts/SEO-01 … SEO-06` | Step-by-step prompts for the coding agent |
| `prompts/FINAL_CODEX_PROMPT.md` | One prompt that implements SEO-01 to SEO-05 and prepares SEO-06 |

## Order

1. Codex: `prompts/FINAL_CODEX_PROMPT.md`, or SEO-01 → SEO-05 one by one.
2. Review: the owner (or Claude) re-runs the audit and checks `04_LAUNCH_GATE.md`.
3. Owner: fill the human-only items (real name/contact on About, review AI-written text, official PDFs).
4. Launch only when the gate is fully green. Then follow the monitoring plan in `04_LAUNCH_GATE.md` (weeks 1–8) and SEO-06.

## Main sources (read 2026-12-02)

- Google: Spam policies for Google web search — https://developers.google.com/search/docs/essentials/spam-policies
- Google: Creating helpful, reliable, people-first content — https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google: Guidance on using generative AI content — https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- Google: Avoid intrusive interstitials and dialogs — https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials
- Google: Redirects and Google Search — https://developers.google.com/search/docs/crawling-indexing/301-redirects
- Google blog: Sitemaps ping endpoint is going away (lastmod must be accurate) — https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping
- November 2026 core update analysis (GSQi, case studies) — https://www.gsqi.com/marketing-blog/twas-the-core-before-core-google-november-2026-core-update-analysis-case-studies/
- November 2026 core update winners/losers (Rank Math) — https://rankmath.com/google-update/november-2026-core-update/
- Auto-translated content and scaled content abuse (GSQi) — https://www.gsqi.com/marketing-blog/auto-translating-content-google-scaled-content-abuse/
- Google softens stance on automated translation (SER) — https://www.seroundtable.com/google-softens-automated-translation-stance-39579.html
