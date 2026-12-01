import { en, type I18nKey } from './en';
import { hi } from './hi';
import { pageTypeForPath, phaseAllows } from '../seo/launchPhase';

export type Lang = 'en' | 'hi';

export function t(lang: Lang, key: I18nKey): string {
  return lang === 'hi' ? hi[key] : en[key];
}

const HI_TWIN_PAGES = ['', 'syllabus/', 'exam-pattern/', 'eligibility/', 'cut-off/'];

/**
 * Path of the Hindi twin of an English page, or null when no Hindi version is built.
 * Must match the routes under src/pages/hi/ (exam hub + syllabus/pattern/eligibility/cut-off, /ssc/, /jharkhand-gk/).
 */
export function hindiTwinPath(enPath: string, examSlugs: string[]): string | null {
  if (enPath === '/ssc/' || enPath === '/jharkhand-gk/') {
    const twin = `/hi${enPath}`;
    const type = pageTypeForPath(twin);
    return type && phaseAllows(type) ? twin : null;
  }
  const m = enPath.match(/^\/([a-z0-9-]+)\/(.*)$/);
  if (m && examSlugs.includes(m[1]) && HI_TWIN_PAGES.includes(m[2])) {
    const twin = `/hi${enPath}`;
    const type = pageTypeForPath(twin);
    return type && phaseAllows(type) ? twin : null;
  }
  return null;
}

export function alternatesFor(enPath: string, hiPath: string, siteOrigin = 'https://kkcgyan.in') {
  return [
    { hreflang: 'en' as const, href: `${siteOrigin}${enPath}` },
    { hreflang: 'hi' as const, href: `${siteOrigin}${hiPath}` },
    { hreflang: 'x-default' as const, href: `${siteOrigin}${enPath}` },
  ];
}
