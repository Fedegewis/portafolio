"use client";

import { translations } from "@/config/translations";
import { useLanguage } from "@/hooks/useLanguage";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SectionHeader from "./ui/SectionHeader";
import RevealText from "./ui/RevealText";

export default function About() {
  const { ref, isVisible } = useScrollAnimation();
  const { lang } = useLanguage();
  const t = translations[lang].about;

  return (
    <section id="about" ref={ref} className="section-padding relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-20 h-[50vh] w-[50vh] rounded-full bg-accent/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeader
          index="01"
          title={t.title}
          subtitle={lang === "es" ? "Conóceme un poco más" : "Get to know me better"}
        />

        <RevealText
          text={t.summary}
          className="max-w-5xl text-2xl font-medium leading-snug md:text-4xl md:leading-tight"
        />

        <div
          className={`mt-16 grid gap-12 md:mt-24 md:grid-cols-[1fr_1fr] transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="space-y-6 text-gray-600 dark:text-gray-400 leading-relaxed md:text-lg">
            <p>{t.summary2}</p>
            <p>{t.summary3}</p>
          </div>

          <div>
            <h3 className="eyebrow mb-4">{t.whatIDo}</h3>
            <ul>
              {t.items.map((item, i) => (
                <li
                  key={i}
                  className="group flex items-baseline gap-4 border-t border-light-border dark:border-white/10 py-4 last:border-b"
                >
                  <span className="text-xs text-accent-strong tabular-nums">0{i + 1}</span>
                  <span className="text-lg text-gray-900 dark:text-bone transition-transform duration-300 group-hover:translate-x-1">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
