import React, { createContext, useContext, useState, useCallback } from "react";
import { Locale, translations } from "./translations";

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = sessionStorage.getItem("nevona.locale");
      if (saved === "en" || saved === "uz" || saved === "ru" || saved === "kr") return saved;
    } catch { /* Storage can be disabled in private browsing. */ }
    return "uz";
  });

  React.useEffect(() => {
    document.documentElement.lang = locale === "kr" ? "ko" : locale;
    try {
      sessionStorage.setItem("nevona.locale", locale);
    } catch { /* Language switching still works without storage. */ }
  }, [locale]);

  const t = useCallback(
    (key: string) => translations[locale][key] || key,
    [locale]
  );

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
