import { BRAND_NAME, BRAND_TAGLINE, SITE_URL } from './brand-config.mjs';

/** Single source of truth for brand + site identity. Never hard-code these anywhere else. */
export const BRAND = {
  name: BRAND_NAME,
  logo: ['KKC', 'Gyan'] as const, // two-tone logo text, part 2 in var(--brand)
  tagline: BRAND_TAGLINE,
  siteUrl: SITE_URL, // no trailing slash
  locale: 'en_IN',
  contactEmail: '', // filled in S03
  telegramUrl: '', // filled in S19
  whatsappUrl: '', // filled in S19
  playStoreUrl: '', // filled in S18
  googleSiteVerification: '', // filled in S14
  analyticsToken: '', // filled in S14 (Cloudflare Web Analytics), empty = no script
  disclaimer:
    'Independent free practice platform. Not affiliated with SSC, JPSC or any government body.',
} as const;

export const titleWithBrand = (t: string) =>
  t.length + BRAND.name.length + 3 <= 65 ? `${t} | ${BRAND.name}` : t;
