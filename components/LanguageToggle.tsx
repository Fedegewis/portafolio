"use client";

import { useLanguage } from "@/hooks/useLanguage";

/** Segmented ES / EN switch. `onDark` forces light-on-dark colors (e.g. over the hero). */
export default function LanguageToggle({ onDark = false }: { onDark?: boolean }) {
  const { lang, setLang } = useLanguage();

  const frame = onDark
    ? "border-white/15 bg-white/[0.04]"
    : "border-light-border dark:border-white/15 bg-white/60 dark:bg-white/[0.04]";
  const idle = onDark
    ? "text-bone/60 hover:text-bone"
    : "text-gray-500 dark:text-bone/60 hover:text-gray-900 dark:hover:text-bone";

  return (
    <div
      className={`inline-flex items-center rounded-full border p-1 backdrop-blur-md ${frame}`}
      role="group"
      aria-label="Language"
    >
      {(["es", "en"] as const).map((code) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider transition-colors duration-200 ${
            lang === code ? "bg-bone text-ink" : idle
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
