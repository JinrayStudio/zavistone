'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Language, translations } from '@/lib/i18n/translations';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: typeof translations.en;
}

const STORAGE_KEY = 'zavi_lang';
const COOKIE_KEY = 'zavi_lang';

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  toggleLang: () => {},
  t: translations.en,
});

function isLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'ko';
}

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

/** Resolve the preferred language: ?lang= → localStorage → cookie → browser → en */
function resolveInitialLang(): Language {
  if (typeof window === 'undefined') return 'en';

  const query = new URLSearchParams(window.location.search).get('lang');
  if (isLanguage(query)) return query;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(saved)) return saved;
  } catch {
    /* storage blocked — fall through */
  }

  const cookie = readCookie(COOKIE_KEY);
  if (isLanguage(cookie)) return cookie;

  const browserLang = navigator.language?.toLowerCase() || '';
  return browserLang.startsWith('ko') ? 'ko' : 'en';
}

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLangState] = useState<Language>('en');

  useEffect(() => {
    const initial = resolveInitialLang();
    if (initial !== 'en') {
      queueMicrotask(() => setLangState(initial));
    }
  }, []);

  const setLang = useCallback((newLang: Language) => {
    if (!isLanguage(newLang)) return;
    setLangState(newLang);
    try {
      localStorage.setItem(STORAGE_KEY, newLang);
    } catch {
      /* storage blocked — cookie still records the choice */
    }
    document.cookie = `${COOKIE_KEY}=${newLang}; path=/; max-age=31536000; SameSite=Lax`;
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'ko' : 'en');
  }, [lang, setLang]);

  const currentTranslations = translations[lang] || translations.en;

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: currentTranslations,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
