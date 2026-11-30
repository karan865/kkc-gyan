# 06 — Build & Deploy on Cloudflare Pages (free) with the `.in` domain

Steps marked **👤 OWNER** need the owner's browser login (Cloudflare / GitHub / domain registrar). The AI agent prepares everything else and then asks the owner to do those steps, giving the exact values.

---

## 1. Build output

```bash
cd Astro-App
npm ci
npm run build        # runs prebuild → build:data, then astro build → dist/
npm run preview      # local check of dist/
```

`package.json` scripts:

```json
{
  "scripts": {
    "dev": "astro dev",
    "build:data": "node scripts/build-data.mjs",
    "prebuild": "npm run build:data",
    "build": "astro build",
    "preview": "astro preview",
    "test": "vitest run",
    "check": "astro check && tsc --noEmit"
  },
  "engines": { "node": ">=22" }
}
```

Add `.nvmrc` with `22` (Cloudflare reads it), and `.gitignore` with `node_modules/`, `dist/`, `.astro/`, `.wrangler/`, `.env*`.

No Cloudflare adapter is needed — the site is pure static (`output: 'static'`). **Do not** install `@astrojs/cloudflare` (that is for SSR).

Cloudflare Pages free-plan limits to respect: 500 builds/month, 20,000 files per deployment, 25 MiB max per file. Our output is ~60 files, largest ~1.5 MB.

## 2. Put the web app in a Git repository

The repo root `1.SSC-CGL-APP/` is not a Git repo (only `mobile/` has its own `.git`). Make **`Astro-App/` its own repository**:

```bash
cd Astro-App
git init -b main
git add .
git commit -m "Initial Astro web app"
```

👤 OWNER: create an empty **private** GitHub repo (e.g. `ssc-practice-web`), then:

```bash
git remote add origin https://github.com/<owner>/ssc-practice-web.git
git push -u origin main
```

(`Docs/` is part of the repo — fine; it is not served because it's outside `public/` and `src/pages/`.)

## 3. Create the Cloudflare Pages project (Git integration — recommended)

👤 OWNER, in https://dash.cloudflare.com:

1. **Workers & Pages → Create → Pages → Import an existing Git repository** (pick the **Pages** tab, not Workers).
2. Connect GitHub, choose the repo.
3. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/` (the repo *is* `Astro-App`)
   - Environment variable: `NODE_VERSION = 22`
4. **Save and Deploy** → you get `https://<project>.pages.dev`. Test it fully.

Every push to `main` deploys production; other branches get preview URLs.

Alternative (no GitHub): direct upload from the PC

```bash
npx wrangler login                          # 👤 OWNER approves in browser
npx wrangler pages project create ssc-practice --production-branch main
npm run build && npx wrangler pages deploy dist --project-name ssc-practice
```

(Direct-upload projects cannot later be switched to Git integration — prefer Git.)

## 4. Connect the `.in` domain

Two cases — check where the domain's DNS is managed.

### 4a. Recommended: move DNS to Cloudflare (free plan)

👤 OWNER:
1. Cloudflare dashboard → **Add a domain** → enter `YOUR-DOMAIN.in` → choose **Free** plan.
2. Cloudflare shows **two nameservers** (e.g. `xxx.ns.cloudflare.com`, `yyy.ns.cloudflare.com`).
3. At the registrar where the `.in` domain was bought (GoDaddy / Hostinger / BigRock / Namecheap …) → Domain → **Nameservers → Custom** → paste both Cloudflare nameservers, remove the old ones. Turn **DNSSEC off** at the registrar before switching (re-enable later from Cloudflare).
4. Wait until Cloudflare shows the zone as **Active** (minutes to 24 h).
5. Workers & Pages → your Pages project → **Custom domains → Set up a custom domain** → `YOUR-DOMAIN.in` → Cloudflare creates the DNS record automatically → **Activate**.
6. Repeat for `www.YOUR-DOMAIN.in`.
7. Redirect `www` → apex: **Rules → Redirect Rules → Create** → "Redirect from WWW to root" template (or custom: hostname equals `www.YOUR-DOMAIN.in` → dynamic `concat("https://YOUR-DOMAIN.in", http.request.uri.path)`, 301, preserve query string).
8. **SSL/TLS** → mode **Full**; **Edge Certificates** → *Always Use HTTPS* ON, *Automatic HTTPS Rewrites* ON. (Certificate for the Pages custom domain is issued automatically.)

### 4b. Keep DNS at the registrar (only `www` possible)

Apex domains on Pages need the zone on Cloudflare. If the owner refuses to change nameservers, add the custom domain `www.YOUR-DOMAIN.in` in Pages, then at the registrar create `CNAME www → <project>.pages.dev`, and use the registrar's URL-forwarding for the apex → `https://www.YOUR-DOMAIN.in`. Option 4a is simpler and better.

After the domain works, set `site: 'https://YOUR-DOMAIN.in'` in `astro.config.mjs` (sitemap/canonical URLs) and redeploy.

## 5. `public/_headers` and `public/_redirects`

`public/_headers`:

```
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Frame-Options: DENY

/_astro/*
  Cache-Control: public, max-age=31536000, immutable

/data/*
  Cache-Control: public, max-age=3600, stale-while-revalidate=86400
  Access-Control-Allow-Origin: *
```

(Question files are fetched with `?v=<hash>`, so a 1-hour cache is safe and new data appears quickly.)

Optional CSP once everything works (adjust for Google Fonts):
`Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data:; script-src 'self'; connect-src 'self'`
(react-native-web injects `<style>` tags ⇒ `'unsafe-inline'` for styles is required.)

`public/_redirects` (old/short paths):

```
/app        /home     301
/subjects   /home     301
/mock-test  /mock     301
```

Astro's `src/pages/404.astro` becomes `404.html`, which Cloudflare Pages serves automatically for unknown paths.

## 6. SEO & sharing basics (Stage 8)

- Per-page `<title>` and `<meta name="description">` in `AppLayout.astro` props; canonical URL from `Astro.site`.
- Open Graph/Twitter tags with `public/og-image.png` (1200×630, made from the logo on `#0f172a`).
- `npx astro add sitemap` → `sitemap-index.xml`; `public/robots.txt`:
  ```
  User-agent: *
  Allow: /
  Disallow: /mock/test
  Disallow: /result
  Sitemap: https://YOUR-DOMAIN.in/sitemap-index.xml
  ```
- Mark `/mock/test`, `/mock/result`, `/mock/review`, `/result`, `/practice` as `noindex` (user-state pages).
- 👤 OWNER (optional): add the domain to Google Search Console (DNS TXT verification via Cloudflare DNS) and submit the sitemap.
- 👤 OWNER (optional): Cloudflare **Web Analytics** (free, cookieless) → enable for the Pages project.

## 7. Post-deploy verification (agent + owner)

- `https://YOUR-DOMAIN.in` loads over HTTPS, `www` redirects to apex, `http` redirects to `https`.
- Full user journey works on a real phone (Chrome Android) and desktop: onboarding → exam → practice → result → mock (complete one SSC and one JPSC mock) → review → revision → plan → performance.
- Reload in the middle of a mock test resumes correctly.
- Lighthouse mobile scores meet `05 §8`.
- `/data/questions/*.json` are served with `content-encoding: br` or `gzip`.

## 8. Updating the site later

Edit/add question files in `data-src/` → `npm run build:data` → check `data-src/BUILD_REPORT.md` → commit → `git push` → Cloudflare redeploys in ~1–2 minutes. Question IDs are stable, so users keep their progress.
