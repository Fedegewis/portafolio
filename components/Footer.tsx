"use client";

import { ArrowUp } from "lucide-react";
import { translations } from "@/config/translations";
import { useLanguage } from "@/hooks/useLanguage";

export default function Footer() {
  const { lang } = useLanguage();
  const t = translations[lang].footer;

  return (
    <footer className="border-t border-light-border dark:border-white/10 px-6 pb-28 pt-8 md:px-12 md:pb-8 md:pr-28">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs uppercase tracking-[0.15em] text-gray-500 md:flex-row">
        <span className="font-display text-xl tracking-wide text-gray-900 dark:text-bone">
          FG<span className="text-accent">.</span>
        </span>
        <p>
          © {new Date().getFullYear()} Federico Gewisgold — {t.builtWith}
        </p>
        <a href="#" className="group inline-flex items-center gap-2 transition-colors hover:text-accent">
          {lang === "es" ? "Volver arriba" : "Back to top"}
          <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
