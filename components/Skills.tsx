"use client";

import { skills } from "@/config/content";
import { translations } from "@/config/translations";
import { useLanguage } from "@/hooks/useLanguage";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SectionHeader from "./ui/SectionHeader";

const marqueeItems = [...skills.languages, ...skills.automation, ...skills.devops];

export default function Skills() {
  const { ref, isVisible } = useScrollAnimation();
  const { lang } = useLanguage();
  const t = translations[lang].skills;

  const categories = [
    { label: t.languages, items: skills.languages },
    { label: t.frameworks, items: skills.frameworks },
    { label: t.automation, items: skills.automation },
    { label: t.data, items: skills.data },
    { label: t.devops, items: skills.devops },
  ];

  return (
    <section id="skills" ref={ref} className="relative overflow-hidden pb-24 pt-4 md:pb-36">
      {/* Infinite marquee band */}
      <div
        aria-hidden
        className="relative mb-24 -rotate-1 overflow-hidden border-y border-accent/30 bg-accent py-4 md:mb-36"
      >
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {marqueeItems.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center font-display text-3xl uppercase tracking-wide text-ink md:text-5xl"
                >
                  <span className="px-6">{item}</span>
                  <span className="text-2xl">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <SectionHeader
          index="05"
          title={t.title}
          subtitle={lang === "es" ? "Tecnologías y herramientas que domino" : "Technologies and tools I master"}
        />

        <div>
          {categories.map((cat, i) => (
            <div
              key={cat.label}
              className={`grid gap-4 border-t border-light-border dark:border-white/10 py-8 last:border-b md:grid-cols-[220px_1fr] md:items-center md:gap-12 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <h3 className="flex items-baseline gap-3">
                <span className="text-xs text-accent-strong">0{i + 1}</span>
                <span className="font-display text-3xl uppercase tracking-wide text-gray-900 dark:text-bone">
                  {cat.label}
                </span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className="cursor-default rounded-full border border-light-border dark:border-white/10 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-ink"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
