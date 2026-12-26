# SITE-PROFILE: figurethebuild.com

Ye file **sirf is site ki** hai. Doosri site pe copy mat karna. Wahan Claude nayi banayega.

- Profile banayi: 2026-12-19 | User ne confirm kiya: [ ] baaki

## 1. Site
- **Domain:** figurethebuild.com
- **Niche:** construction aur home-improvement calculators
- **User kaun hai:** homeowners, DIY, contractors
- **Country / database:** USA (`us`) | **Bhasha:** English
- **Niche ke bahar:** construction ke alawa sab

## 2. Page type aur URL
- **Page type:** Tool/calculator. URL `/<slug>/`
- `/blog/` mana hai, khali category hub mana hai
- **Info keywords:** kisi tool page ka H2 ya FAQ bana do. Alag info page sirf tab jab roadmap me ho aur user haan bole. Warna HOLD
- **Site ka type:** local business nahi, store nahi → LOCAL aur RETAIL SERP = DROP

## 3. Volume limit
- **MIN VOLUME (primary):** 5,000
- **Cluster-total limit:** tool-intent volume (calculator / cost / converter keywords, duplicate ek baar) **10,000+** zaroori hai. Primary 5,000+ me sabse kam KD wala. 5,000+ na ho to sabse zyada volume wala

## 4. Exclude list (is site ki)
Local / near me · brand · jobs · product shopping · service / company · definition · junk phrase · loan, tax, health (YMYL) · structural design · how-to / cleaning

## 5. Live pages kahan milenge
- `src/data/routes.ts`
- Planned: `SEO-Docs/keywords analysis/Batch 0 - Final filtered keywords/` (`1. Tools/Tools.md`, Info-Pages), pichhle batches, `SEO-Docs/Keywords FINAL/03_ROADMAP_BATCH2_TO_BATCH4.md`

## 6. Pehle padhne wali files
- `AGENTS.md`
- `SEO-Docs/Keywords FINAL/01_GOOGLE_POLICY_RULES.md`
- `SEO-Docs/Keywords FINAL/04_DO_NOT_BUILD.md` (**do-not-build list**)
- `SEO-Docs/kkctools-website-2.0/04_POST_LAUNCH_ROADMAP_AND_GOVERNANCE.md`
- `SEO-Docs/seo-safety-kkctools/01_NEVER_DO.md`, `02_MUST_DO.md`, `09_PUBLISH_GATE_CHECKLIST.md`

## 7. Content rules
- **FAQ:** max 4, sirf asli PAA. Schema = page pe dikhne wala text
- **Prose:** max 1,200 words. TL;DR, TOC, "Benefits", "Why use" nahi
- **Order:** tool sabse upar, phir 1-3 line intro, worked example, reference table, limits
- **Title:** ≤60 characters | **Meta description:** 70-155
- **Schema:** jo `ToolLayout.astro` deta hai wahi. HowTo, Review, AggregateRating mana
- **Trust:** page ka maujooda "Who made it" block. Alag CTA nahi
- **Price:** user khud daale, field khali (`""`). Average price nahi
- **Constants:** har ek ka khula `https://` source `src/data/sources.ts` me. Na mile to user input
- **Mana:** `kkctools` ka naam/link, "#1", "most accurate", "trusted by", fake author, fake stats

## 8. Technical
- **Stack:** Astro static + Preact, strict TypeScript, plain CSS. Tailwind, React runtime, network calls mana
- **Nayi files:** `src/pages/<slug>.astro`, `src/components/islands/<X>Calculator.tsx`, `src/lib/engines/<x>-engine.ts` + `.test.ts`
- **Entries:** `src/data/routes.ts`, `catalog.ts`, `sources.ts`. `/tools/` page aur uski ginti. `docs/CHANGELOG.md`. `docs/REVIEW_LOG.md` (sign-off `[ ] Pending`)
- **Reference page:** `src/pages/` ka sabse milta-julta calculator
- **Verify:** `npm run verify` | **Release:** `npm run verify:release` (user ke sign-off ke baad)
- **Bana hua HTML:** `dist/<slug>/index.html`
- **Shell:** Windows PowerShell 5.1 (`;` use karo, `&&` nahi)
- **Build prompt me ye bhi daalo:**
  - The "19 indexable URLs" in AGENTS.md is the launch scope. These pages are post-launch additions. All other rules still apply.
  - Engine = pure TypeScript with unit tests.
  - Every constant must point to a source in src/data/sources.ts. Price inputs start empty.
  - Never mention kkctools anywhere in src/. Do not edit scripts/.
  - Add a docs/CHANGELOG.md entry and a docs/REVIEW_LOG.md row with owner sign-off left as "[ ] Pending". Never tick it.

## 9. Publish speed
- 2026-12-22 tak koi naya page live nahi
- Pehla naya page tabhi jab Google Search Console me 19 me se 15+ pages indexed hon (user se poocho)
- 3 Mar 2027 tak max **2 naye pages per week**, alag din, 48 ghante ka gap. Info page max 1 per week (inhi 2 me se)
- Launch ke week 9-10 aur week 20 me 0 naye pages
- Poori table: `SEO-Docs/Keywords FINAL/01_GOOGLE_POLICY_RULES.md` section 4. Takraav ho to wahi jeetegi
- **Ek wave:** max 2 pages

## 10. Push se pehle (extra)
- [ ] User ne page padh ke `docs/REVIEW_LOG.md` me sign kiya (Claude ya Antigravity kabhi tick nahi karega)
- [ ] `npm run verify:release` pass

## 11. User ke faisle
| Date | Faisla |
|---|---|
