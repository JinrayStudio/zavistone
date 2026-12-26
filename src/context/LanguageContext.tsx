'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations } from '@/lib/i18n/translations';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: typeof translations.en;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  toggleLang: () => {},
  t: translations.en,
});

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLangState] = useState<Language>('en');

  useEffect(() => {
    // Check saved preference in localStorage
    const query = new URLSearchParams(location.search).get('lang');
    let saved = query;
    if (query !== 'en' && query !== 'ko') {
      try { saved = localStorage.getItem('zavi_lang'); } catch {}
    }
    if (saved === 'en' || saved === 'ko') {
      queueMicrotask(() => setLangState(saved));
    } else {
      // Auto-detect browser language if Korean, otherwise default to English
      const browserLang = navigator.language?.toLowerCase() || '';
      if (browserLang.startsWith('ko')) {
        queueMicrotask(() => setLangState('ko'));
      }
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try { localStorage.setItem('zavi_lang', newLang); } catch {}
    document.cookie = `zavi_lang=${newLang}; path=/; max-age=31536000; SameSite=Lax`;
  };

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const toggleLang = () => {
    setLang(lang === 'en' ? 'ko' : 'en');
  };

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
