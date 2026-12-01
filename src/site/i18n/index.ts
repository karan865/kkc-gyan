import { en, type I18nKey } from './en';
import { hi } from './hi';

export type Lang = 'en' | 'hi';

export function t(lang: Lang, key: I18nKey): string {
  return lang === 'hi' ? hi[key] : en[key];
}

export function alternatesFor(enPath: string, hiPath: string, siteOrigin = 'https://kkcgyan.in') {
  return [
    { hreflang: 'en' as const, href: `${siteOrigin}${enPath}` },
    { hreflang: 'hi' as const, href: `${siteOrigin}${hiPath}` },
    { hreflang: 'x-default' as const, href: `${siteOrigin}${enPath}` },
  ];
}
