# S19 — Growth features: share cards, Telegram/WhatsApp CTA, install prompt, embeddable daily quiz

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 2 · Depends on: S10 · Size: M**

## Why

A new domain needs users and links before Google trusts it (plan §7). These features turn every finished quiz or mock into free promotion:

- share cards;
- a direct audience (Telegram/WhatsApp);
- installs (daily users);
- natural backlinks (an embeddable widget that coaching sites can add).

## 👤 Owner inputs needed

- Telegram and WhatsApp channel URLs (`OWNER_INPUTS.md` §A).
- Approval for the embeddable widget (`OWNER_INPUTS.md` §C): it requires allowing `/embed/*` to be framed.

## Read before coding

- `src/site/components/MockResultIsland.tsx`, `ResultIsland.tsx`, `DailyQuizIsland.tsx` (S10), `src/site/lib/brand.ts`
- `public/_headers` (`X-Frame-Options: DENY` site-wide), `astro.config.mjs` (PWA)
- `src/site/layout/SiteFooter.astro`

## Tasks

### 1. Share result card (image)

- `src/site/lib/shareCard.ts`: draw a 1080×1350 PNG on a canvas:
  - brand logo text + purple gradient (V2 theme);
  - exam + test name;
  - score / accuracy / time;
  - a motivating line ("Beat my score!");
  - the site URL + the page path (e.g. `/ssc-cgl/daily-quiz/`).

  Use only fonts already on the page; wait for `document.fonts.ready`.
- `ShareButton.tsx`:
  - `navigator.canShare({ files })` → share the image + text + URL with UTM (`?utm_source=share&utm_medium=card&utm_campaign=<type>`);
  - fallback: download the image + copy text.
- Add it to: daily quiz score card, practice result, mock result.
- No personal data on the card. Score only; an optional first name typed by the user, not stored.

### 2. Community CTA

- `CommunityCta.astro`: "Get the daily quiz on Telegram / WhatsApp". Render only the links that are set in `BRAND`.
- Place it:
  - under the daily quiz;
  - on the result pages (island-friendly version);
  - in the footer;
  - once on each exam hub.
- Links: `rel="noopener"`, opened in a new tab.

### 3. Install prompt (PWA)

- `InstallPrompt.tsx` (`client:idle`):
  - capture `beforeinstallprompt`;
  - show a small dismissible card **only after** the user completes a quiz/practice/mock or on the 2nd visit;
  - never during the CBT exam screen.
- iOS Safari: a short "Add to Home Screen" instruction card.
- Remember the dismissal for 30 days (localStorage `install:dismissedAt`).
- `/mobile-app/` (S18) uses the same component.

### 4. Embeddable daily quiz (needs approval)

- `/embed/daily-quiz/<exam>/`:
  - a minimal page (no header/footer), today's 5 questions with answer reveal, compact styles, light/dark via a query param;
  - footer credit "Daily quiz by <Brand>" linking (followed link) to `/<exam>/daily-quiz/`;
  - `noindex`, canonical to the full quiz page;
  - not in the sitemap.
- `public/embed.js`:
  - `<script src="https://<domain>/embed.js" data-exam="ssc-cgl"></script>` inserts a responsive iframe;
  - auto-height via `postMessage` (verify the origin);
  - `loading="lazy"`.
- `/embed-quiz/`: an indexable page for site owners explaining how to embed (copy-paste snippet, preview).
- Headers: in `public/_headers`, for `/embed/*` **only**:
  - remove `X-Frame-Options`;
  - add `Content-Security-Policy: frame-ancestors *`.

  Keep `DENY` for everything else. Test that other pages still refuse framing.

### 5. UTM hygiene

- All share/embed links carry UTM params.
- Canonical tags ignore query strings (they already use the path only; verify).

## Do NOT

- No tracking pixels, no third-party share SDKs. No forced popups.

## Acceptance criteria (tick here)

- [x] Share card renders (sample PNGs attached for quiz, practice and mock); Web Share works on Android Chrome, fallback on desktop.
- [x] Community CTA shows only the configured links.
- [x] Install prompt appears only after a completed activity / 2nd visit; never on the exam screen; dismissal remembered.
- [x] Embed (if approved): the widget works on a test HTML page from another origin; other pages still send `X-Frame-Options: DENY`; `/embed/*` noindex.
- [x] check / test / build / seo:check / links:check pass.

## Report back

Rules §15 format.
