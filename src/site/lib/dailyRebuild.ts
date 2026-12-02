/**
 * True only when the site is rebuilt every day (Cloudflare Pages deploy hook called by
 * .github/workflows/daily-rebuild.yml). Set PUBLIC_DAILY_REBUILD=true in the Cloudflare Pages
 * environment variables once that rebuild has worked. Until then, pages must not promise a new quiz every day.
 */
export const DAILY_REBUILD = import.meta.env.PUBLIC_DAILY_REBUILD === 'true';
