"use client";

import { translations } from "@/config/translations";
import { useLanguage } from "@/hooks/useLanguage";

export default function Footer() {
  const { lang } = useLanguage();
  const t = translations[lang].footer;

  return (
    <footer className="py-8 text-center border-t border-light-border dark:border-dark-border">
      <p className="text-gray-500 dark:text-gray-600 text-sm">
        © {new Date().getFullYear()} Federico Gewisgold. {t.builtWith}
      </p>
    </footer>
  );
}