"use client";

import { useLanguage } from "@/hooks/useLanguage";

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <button
      onClick={() => setLang(lang === "es" ? "en" : "es")}
      className="px-3 py-1 text-xs font-medium rounded-lg border border-light-border dark:border-dark-border text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-accent/30 transition-all duration-200"
      aria-label="Toggle language"
    >
      {lang === "es" ? "EN" : "ES"}
    </button>
  );
}