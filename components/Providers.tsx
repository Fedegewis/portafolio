"use client";

import { LangProvider } from "@/hooks/useLanguage";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LangProvider>
      {children}
    </LangProvider>
  );
}