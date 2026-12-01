# S01 — Exam-neutral brand, real domain, single brand config

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 0 · Depends on: nothing · Size: S**

## Why

The site is branded **"SSC CGL Practice"** everywhere: header, footer, mobile menu, PWA name, OG site name, page titles. It already serves JPSC and will add many exams, so that name caps the site. The domain is still the placeholder `https://YOUR-DOMAIN.in`, which breaks canonicals, the sitemap and OG URLs. The brand must change **before** Google indexes anything, otherwise we lose earned signals later. See `Docs/Keyword-research/WEBSITE_ARCHITECTURE_AND_TRAFFIC_PLAN.md` §1 (rows 5–6) and §6.

## 👤 Owner inputs needed

From `Docs/execution-plan/OWNER_INPUTS.md` §A:

- brand name
- logo text split
- tagline
- domain

If any is `TBD`, **stop and ask the owner** (rules §12) before writing code. Suggest the criteria: short, easy to say in Hindi and English, no "SSC"/"JPSC"/"Sarkari" in it, `.in` or `.com` available.

## Read before coding

- `src/layouts/SiteLayout.astro`, `src/layouts/ExamLayout.astro`
- `src/site/layout/SiteHeader.tsx`, `src/site/layout/MobileMenu.tsx`, `src/site/layout/SiteFooter.astro`, `src/site/components/LogoMark.tsx`
- `astro.config.mjs` (`site`, PWA manifest), `public/robots.txt`, `public/_headers`
- `src/pages/index.astro` (JSON-LD), `src/mobile/constants/config.ts`, `src/site/components/SettingsIsland.tsx`, `src/site/sections/HeroIllustration.astro`

Files that contain the old brand today (from `grep -rln "SSC CGL Practice\|SSC Practice" src astro.config.mjs`):

- `src/layouts/SiteLayout.astro`, `src/mobile/constants/config.ts`
- `src/pages/` — `bookmarks.astro`, `difficulty.astro`, `exam/[slug].astro`, `exams.astro`, `index.astro`, `performance.astro`, `practice.astro`, `result.astro`, `revision.astro`, `settings.astro`, `topics.astro`
- `src/site/components/SettingsIsland.tsx`
- `src/site/layout/` — `MobileMenu.tsx`, `SiteFooter.astro`, `SiteHeader.tsx`
- `src/site/sections/HeroIllustration.astro`
- `astro.config.mjs`

## Tasks

### 1. Create the single brand config

Create `src/site/lib/brand.ts`:

```ts
/** Single source of truth for brand + site identity. Never hard-code these anywhere else. */
export const BRAND = {
  name: '<Brand Name>',            // e.g. used in titles: "… | <Brand Name>"
  logo: ['<Part1>', '<Part2>'] as const, // two-tone logo text, part 2 in var(--brand)
  tagline: '<one line>',
  siteUrl: 'https://<domain>',     // no trailing slash
  locale: 'en_IN',
  contactEmail: '',                // filled in S03
  telegramUrl: '',                 // filled in S19
  whatsappUrl: '',                 // filled in S19
  playStoreUrl: '',                // filled in S18
  googleSiteVerification: '',      // filled in S14
  analyticsToken: '',              // filled in S14 (Cloudflare Web Analytics), empty = no script
  disclaimer:
    'Independent free practice platform. Not affiliated with SSC, JPSC or any government body.',
} as const;

export const titleWithBrand = (t: string) =>
  (t.length + BRAND.name.length + 3 <= 65 ? `${t} | ${BRAND.name}` : t);
```

`astro.config.mjs` cannot import TS. Either read the domain from an `.mjs` twin (`src/site/lib/brand.mjs` exporting `SITE_URL`, `BRAND_NAME`, `BRAND_SHORT`) imported by both `brand.ts` and `astro.config.mjs`, or keep a single `const SITE_URL` at the top of `astro.config.mjs` with a comment pointing to `brand.ts`. Pick one and record it in the Decisions log. **There must be exactly one place to change the domain and one place to change the name.**

### 2. Replace every hard-coded brand

- **Header, mobile menu and footer:** render `BRAND.logo[0]` + `<span class="text-[var(--brand)]">BRAND.logo[1]</span>`. Keep `LogoMark` unless the owner supplied a new logo.
- **`SiteLayout.astro`:**
  - default `title` = `${BRAND.name} — Free Mock Tests, PYQs & Daily Practice for Govt Exams` (≤ 65 chars; adjust wording to fit);
  - default `description` exam-neutral (120–160 chars);
  - `og:site_name` = `BRAND.name`;
  - `og:locale` = `en_IN`.
- **Page titles:** every `"… | SSC CGL Practice"` becomes `titleWithBrand('…')`. Keep each page's own words; only the brand part changes.
- **`index.astro` JSON-LD:** `name`, `url`, `description` from BRAND.
- **`src/mobile/constants/config.ts`, `SettingsIsland.tsx`, `HeroIllustration.astro`:** replace visible brand text. In the SVG keep the illustration and change only text nodes that show the brand.
- **Footer:** keep the disclaimer line, using `BRAND.disclaimer`.

### 3. Domain and PWA

- `astro.config.mjs`:
  - `site` = the real domain;
  - PWA `name` = `BRAND.name`, `short_name` ≤ 12 chars;
  - `description` exam-neutral ("Free mock tests, previous year questions and daily practice for SSC, JPSC and more.");
  - align `theme_color`/`background_color` with the V2 theme (`#6d28d9` brand / light background), unless the owner wants otherwise.
- `public/robots.txt`: `Sitemap: <siteUrl>/sitemap-index.xml` (S02/S03 change the rest of the file).

### 4. OG image

Create a new `public/og-image.png`, 1200×630:

- brand name + tagline, purple gradient from the V2 theme, a simple exam icon motif;
- original artwork only;
- build it from an HTML template at `scripts/og/og-template.html` and screenshot it with your browser tool at 1200×630.

Keep the template in the repo so later stages can make per-section OG images.

### 5. Search for leftovers

Both commands must return nothing outside `Docs/`:

```
grep -rn "SSC CGL Practice\|SSC Practice" src astro.config.mjs public --include=*.{ts,tsx,astro,mjs,txt,json,html}
grep -rn "YOUR-DOMAIN" src astro.config.mjs public
```

Exception: `"SSC CGL"` as an **exam name** (e.g. "SSC CGL Tier 1 Mock") must stay. Only the brand changes.

## Do NOT

- Do not rename the npm package, the repo, or storage keys (`src/engine/storage.ts`). Users' progress must survive.
- Do not change colours, layout or page structure in this stage.

## Acceptance criteria (tick here)

- [x] `src/site/lib/brand.ts` exists. Name, logo, tagline and domain are changeable in one place (plus the documented `astro.config.mjs` link). — ✅ 2026-12-01 (`src/site/lib/brand.ts` + `src/site/lib/brand-config.mjs` shared with `astro.config.mjs`)
- [x] Header, mobile menu, footer, page titles, OG tags, JSON-LD and PWA manifest show the new brand. No "SSC CGL Practice" left (grep output in the report). — ✅ 2026-12-01 (`git grep` returned 0 matches)
- [x] `site` in `astro.config.mjs` and the robots `Sitemap:` line use the real domain. No `YOUR-DOMAIN` left. — ✅ 2026-12-01 (`https://kkcgyan.in`, `git grep` returned 0 matches)
- [x] New `public/og-image.png` (1200×630) + `scripts/og/og-template.html`. — ✅ 2026-12-01 (rendered at 1200×630)
- [x] Footer disclaimer still present. — ✅ 2026-12-01 (verified in `SiteFooter.astro` and live preview)
- [x] check / test / build pass. Screenshots of home + one inner page (desktop + mobile, light + dark). — ✅ 2026-12-01 (`npm run check` 0 errors/0 warnings, `npm test` 17/17 passed, `npm run build` 21 pages built)

## Report back

Use the rules §15 format. Include the before/after header screenshot and the grep outputs.
