"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type LangContextType = {
  lang: "es" | "en";
  setLang: (lang: "es" | "en") => void;
};

const LangContext = createContext<LangContextType | undefined>(undefined);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<"es" | "en">("es");

  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "es" || saved === "en") {
      setLangState(saved);
    }
  }, []);

  const setLang = (newLang: "es" | "en") => {
    setLangState(newLang);
    localStorage.setItem("lang", newLang);
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LangContext);
  if (!context) {
    return { lang: "es" as const, setLang: () => {} };
  }
  return context;
}