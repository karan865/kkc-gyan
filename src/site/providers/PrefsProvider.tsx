import * as React from 'react';

export interface SitePrefs {
  examAnswerMode: 'strict' | 'auto';
  examFullscreen: boolean;
  examTimerWarnings: boolean;
  textScale: 'normal' | 'large';
  mockFilter: string;
}

const DEFAULT_PREFS: SitePrefs = {
  examAnswerMode: 'strict',
  examFullscreen: true,
  examTimerWarnings: true,
  textScale: 'normal',
  mockFilter: 'all',
};

interface PrefsContextValue {
  prefs: SitePrefs;
  updatePref: <K extends keyof SitePrefs>(key: K, value: SitePrefs[K]) => void;
}

const PrefsContext = React.createContext<PrefsContextValue | undefined>(undefined);

function getStoredPrefs(): SitePrefs {
  try {
    if (typeof window !== 'undefined' && window.localStorage && typeof window.localStorage.getItem === 'function') {
      return {
        examAnswerMode:
          (window.localStorage.getItem('pref:examAnswerMode') as 'strict' | 'auto') || DEFAULT_PREFS.examAnswerMode,
        examFullscreen:
          window.localStorage.getItem('pref:examFullscreen') !== null
            ? window.localStorage.getItem('pref:examFullscreen') === 'true'
            : DEFAULT_PREFS.examFullscreen,
        examTimerWarnings:
          window.localStorage.getItem('pref:examTimerWarnings') !== null
            ? window.localStorage.getItem('pref:examTimerWarnings') === 'true'
            : DEFAULT_PREFS.examTimerWarnings,
        textScale:
          (window.localStorage.getItem('pref:textScale') as 'normal' | 'large') || DEFAULT_PREFS.textScale,
        mockFilter: window.localStorage.getItem('pref:mockFilter') || DEFAULT_PREFS.mockFilter,
      };
    }
  } catch {
    // ignore
  }
  return DEFAULT_PREFS;
}

export function PrefsProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = React.useState<SitePrefs>(getStoredPrefs);

  React.useEffect(() => {
    const onPrefsChange = () => {
      setPrefs(getStoredPrefs());
    };

    window.addEventListener('site:prefs', onPrefsChange);
    window.addEventListener('storage', onPrefsChange);
    return () => {
      window.removeEventListener('site:prefs', onPrefsChange);
      window.removeEventListener('storage', onPrefsChange);
    };
  }, []);

  const updatePref = <K extends keyof SitePrefs>(key: K, value: SitePrefs[K]) => {
    setPrefs((prev) => ({ ...prev, [key]: value }));
    try {
      localStorage.setItem(`pref:${key}`, String(value));
      window.dispatchEvent(new CustomEvent('site:prefs', { detail: { [key]: value } }));
    } catch {
      // ignore
    }
  };

  return (
    <PrefsContext.Provider value={{ prefs, updatePref }}>
      {children}
    </PrefsContext.Provider>
  );
}

export function useSitePrefs() {
  const ctx = React.useContext(PrefsContext);
  if (!ctx) throw new Error('useSitePrefs must be used within PrefsProvider');
  return ctx;
}
