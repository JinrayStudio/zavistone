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
    const saved = localStorage.getItem('zavi_lang') as Language;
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
    localStorage.setItem('zavi_lang', newLang);
    document.cookie = `zavi_lang=${newLang}; path=/; max-age=31536000; SameSite=Lax`;
  };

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
