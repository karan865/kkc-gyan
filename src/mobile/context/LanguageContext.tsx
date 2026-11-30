import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type SupportedLanguage = 'both' | 'en' | 'hi';

const STORAGE_KEY = '@preferred_language';

const getItem = (key: string): string | null => {
  try {
    return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
};

const setItem = (key: string, value: string): void => {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Storage write failure is non-critical
  }
};

interface LanguageContextValue {
  language: SupportedLanguage;
  isHindi: boolean;
  isBoth: boolean;
  setLanguage: (lang: SupportedLanguage) => Promise<void>;
  toggleLanguage: () => Promise<void>;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<SupportedLanguage>('both');

  useEffect(() => {
    try {
      const stored = getItem(STORAGE_KEY);
      if (stored === 'both' || stored === 'en' || stored === 'hi') {
        setLanguageState(stored as SupportedLanguage);
      } else {
        setLanguageState('both');
      }
    } catch {
      setLanguageState('both');
    }
  }, []);

  const setLanguage = useCallback(async (newLang: SupportedLanguage) => {
    setLanguageState(newLang);
    setItem(STORAGE_KEY, newLang);
  }, []);

  const toggleLanguage = useCallback(async () => {
    const nextLang: SupportedLanguage =
      language === 'both' ? 'en' : language === 'en' ? 'hi' : 'both';
    await setLanguage(nextLang);
  }, [language, setLanguage]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        isHindi: language === 'hi',
        isBoth: language === 'both',
        setLanguage,
        toggleLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
