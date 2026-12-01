export const EXAM_PREF_KEY = '@selected_exam_slug';
export const CHOOSER_DISMISS_KEY = 'examfocus:dismissedAt';
export const SESSION_PV_KEY = 'examfocus:pv';
export const FOCUS_CHANGE_EVENT = 'examfocus:change';
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export function getFocusExam(): string | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    const val = localStorage.getItem(EXAM_PREF_KEY);
    if (!val || val === 'all') return null;
    return val;
  } catch {
    return null;
  }
}

export function setFocusExam(slug: string | null): void {
  if (typeof localStorage === 'undefined') return;
  try {
    if (slug === null) {
      localStorage.setItem(EXAM_PREF_KEY, 'all');
    } else {
      localStorage.setItem(EXAM_PREF_KEY, slug);
    }
  } catch {
    // ignore storage errors
  }

  if (typeof document !== 'undefined') {
    document.documentElement.dataset.exam = slug ?? 'all';
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(FOCUS_CHANGE_EVENT, { detail: { slug } }));
  }
}

export function hasExplicitFocusPref(): boolean {
  if (typeof localStorage === 'undefined') return false;
  try {
    return localStorage.getItem(EXAM_PREF_KEY) !== null;
  } catch {
    return false;
  }
}

export function dismissChooser(): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(CHOOSER_DISMISS_KEY, String(Date.now()));
  } catch {
    // ignore
  }
}

export function isChooserDismissed(now = Date.now()): boolean {
  if (typeof localStorage === 'undefined') return false;
  try {
    const ts = Number(localStorage.getItem(CHOOSER_DISMISS_KEY) || '0');
    return Boolean(ts && now - ts < SEVEN_DAYS_MS);
  } catch {
    return false;
  }
}

export function getChooserDelayMs(pathname: string, sessionPageViews: number, isSearchLanding = false): number | null {
  if (pathname.includes('/app/mock/test')) return null;
  if (isSearchLanding && sessionPageViews === 1) return null;
  if (sessionPageViews >= 2) {
    return 0;
  }
  if (pathname === '/') return 4000;
  if (pathname.startsWith('/app/')) return 1500;
  return 8000;
}

export function isSearchEngineReferrer(referrer: string): boolean {
  if (!referrer) return false;
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    return /(^|\.)(google|bing|duckduckgo|yahoo|yandex)\./.test(host);
  } catch {
    return false;
  }
}

export function generateFocusCss(examSlugs: string[]): string {
  return examSlugs
    .map(
      (slug) =>
        `html[data-exam="${slug}"] [data-exam-scope]:not([data-exam-scope~="${slug}"]):not([data-exam-scope~="common"]){display:none!important}`,
    )
    .join('\n');
}
