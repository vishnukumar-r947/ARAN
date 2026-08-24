import React, { createContext, useContext, useState, useEffect } from 'react';
import { languages, translations } from '../i18n/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [currentLang, setCurrentLang] = useState(() => {
    try {
      return localStorage.getItem('sentinel_lang') || 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('sentinel_lang', currentLang);
    } catch (e) {
      console.warn(e);
    }
  }, [currentLang]);

  const t = (key, fallback = '') => {
    const langDict = translations[currentLang] || translations.en;
    if (langDict && langDict[key]) {
      return langDict[key];
    }
    // Fallback to English
    if (translations.en && translations.en[key]) {
      return translations.en[key];
    }
    return fallback || key;
  };

  const activeLanguageObj = languages.find(l => l.code === currentLang) || languages[0];

  return (
    <LanguageContext.Provider value={{
      currentLang,
      setLanguage: setCurrentLang,
      t,
      languages,
      activeLanguageObj
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
