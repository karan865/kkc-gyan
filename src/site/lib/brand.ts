import { BRAND_NAME, BRAND_TAGLINE, SITE_URL } from './brand-config.mjs';

/** Single source of truth for brand + site identity. Never hard-code these anywhere else. */
export const BRAND = {
  name: BRAND_NAME,
  logo: ['KKC', 'Gyan'] as const, // two-tone logo text, part 2 in var(--brand)
  tagline: BRAND_TAGLINE,
  siteUrl: SITE_URL, // no trailing slash
  locale: 'en_IN',
  contactEmail: 'amaryadavgya5@gmail.com',
  owner: {
    name: 'Karan Kumar Yadav',
    role: 'Software Engineer',
    bio: 'Software Engineer',
    since: '2026-02-12',
  },
  telegramUrl: '', // filled in S19
  whatsappUrl: '', // filled in S19
  playStoreUrl: '', // filled in S18
  googleSiteVerification: '', // filled in S14
  analyticsToken: '', // filled in S14 (Cloudflare Web Analytics), empty = no script
  disclaimer:
    'Independent free practice platform. Not affiliated with SSC, JPSC or any government body.',
} as const;

export const titleWithBrand = (t: string) => {
  if (t.length + BRAND.name.length + 3 <= 60) return `${t} | ${BRAND.name}`;
  // Leave long page titles intact so the source template can be corrected explicitly.
  return t;
};
