import * as React from 'react';

export type Theme = 'light' | 'dark' | 'system';

interface ThemeContextValue {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<Theme>(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage && typeof window.localStorage.getItem === 'function') {
        const stored = window.localStorage.getItem('pref:theme') as Theme;
        if (stored === 'light' || stored === 'dark' || stored === 'system') return stored;
      }
    } catch {
      // ignore
    }
    return 'light';
  });

  const [resolvedTheme, setResolvedTheme] = React.useState<'light' | 'dark'>('light');

  const applyTheme = React.useCallback((t: Theme) => {
    let resolved: 'light' | 'dark' = 'light';
    if (t === 'system') {
      resolved =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light';
    } else {
      resolved = t;
    }
    setResolvedTheme(resolved);
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = resolved;
      document.documentElement.style.colorScheme = resolved;
    }
  }, []);

  React.useEffect(() => {
    applyTheme(theme);

    const onStorage = (e: StorageEvent) => {
      if (e.key === 'pref:theme' && e.newValue) {
        const next = e.newValue as Theme;
        setThemeState(next);
        applyTheme(next);
      }
    };

    const media =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-color-scheme: dark)')
        : null;

    const onMediaChange = () => {
      if (theme === 'system') {
        applyTheme('system');
      }
    };

    window.addEventListener('storage', onStorage);
    media?.addEventListener('change', onMediaChange);

    return () => {
      window.removeEventListener('storage', onStorage);
      media?.removeEventListener('change', onMediaChange);
    };
  }, [theme, applyTheme]);

  const setTheme = (t: Theme) => {
    setThemeState(t);
    applyTheme(t);
    try {
      localStorage.setItem('pref:theme', t);
      window.dispatchEvent(new CustomEvent('site:prefs', { detail: { theme: t } }));
    } catch {
      // non-fatal
    }
  };

  const toggleTheme = () => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark';
    setTheme(next);
  };

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
