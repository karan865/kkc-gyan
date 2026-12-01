import { describe, it, expect, beforeEach } from 'vitest';
import {
  EXAM_PREF_KEY,
  FOCUS_CHANGE_EVENT,
  generateFocusCss,
  getChooserDelayMs,
  isSearchEngineReferrer,
  getFocusExam,
  setFocusExam,
  dismissChooser,
  isChooserDismissed,
} from '../src/site/lib/examFocus';

const store = new Map<string, string>();
Object.defineProperty(globalThis, 'localStorage', {
  value: {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => store.set(k, String(v)),
    removeItem: (k: string) => store.delete(k),
    clear: () => store.clear(),
  },
  configurable: true,
});

const winTarget = new EventTarget();
Object.defineProperty(globalThis, 'window', {
  value: {
    addEventListener: (t: string, fn: EventListener) => winTarget.addEventListener(t, fn),
    removeEventListener: (t: string, fn: EventListener) => winTarget.removeEventListener(t, fn),
    dispatchEvent: (e: Event) => winTarget.dispatchEvent(e),
  },
  configurable: true,
});

describe('examFocus', () => {
  beforeEach(() => {
    store.clear();
  });

  it('gets, sets, and clears (all) focus exam', () => {
    expect(getFocusExam()).toBeNull();
    setFocusExam('ssc-cgl');
    expect(getFocusExam()).toBe('ssc-cgl');
    expect(localStorage.getItem(EXAM_PREF_KEY)).toBe('ssc-cgl');

    setFocusExam(null);
    expect(getFocusExam()).toBeNull();
    expect(localStorage.getItem(EXAM_PREF_KEY)).toBe('all');
  });

  it('dispatches examfocus:change event on setFocusExam', () => {
    let received: string | null | undefined;
    const handler = (e: Event) => {
      received = (e as CustomEvent<{ slug: string | null }>).detail.slug;
    };
    window.addEventListener(FOCUS_CHANGE_EVENT, handler);
    setFocusExam('jpsc');
    window.removeEventListener(FOCUS_CHANGE_EVENT, handler);
    expect(received).toBe('jpsc');
  });

  it('remembers chooser dismissal for 7 days', () => {
    expect(isChooserDismissed()).toBe(false);
    dismissChooser();
    expect(isChooserDismissed()).toBe(true);
    const eightDaysLater = Date.now() + 8 * 24 * 60 * 60 * 1000;
    expect(isChooserDismissed(eightDaysLater)).toBe(false);
  });

  it('computes chooser delay by page type and session views', () => {
    expect(getChooserDelayMs('/app/mock/test/', 1)).toBeNull();
    expect(getChooserDelayMs('/', 1)).toBe(4000);
    expect(getChooserDelayMs('/', 1, true)).toBeNull();
    expect(getChooserDelayMs('/ssc-cgl/', 2, true)).toBe(0);
    expect(getChooserDelayMs('/app/dashboard/', 1)).toBe(1500);
    expect(getChooserDelayMs('/ssc-cgl/syllabus/', 1)).toBe(8000);
    expect(getChooserDelayMs('/ssc-cgl/syllabus/', 2)).toBe(0);
  });

  it('recognizes supported search engines for landing-view protection', () => {
    expect(isSearchEngineReferrer('https://www.google.com/search?q=ssc')).toBe(true);
    expect(isSearchEngineReferrer('https://duckduckgo.com/?q=jpsc')).toBe(true);
    expect(isSearchEngineReferrer('https://example.com/')).toBe(false);
    expect(isSearchEngineReferrer('not a URL')).toBe(false);
  });

  it('generates CSS rules for live exams', () => {
    const css = generateFocusCss(['ssc-cgl', 'jpsc']);
    expect(css).toContain('html[data-exam="ssc-cgl"]');
    expect(css).toContain('html[data-exam="jpsc"]');
    expect(css).toContain(':not([data-exam-scope~="common"])');
  });
});
