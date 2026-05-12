"use client";

import { skills } from "@/config/content";
import { translations } from "@/config/translations";
import { useLanguage } from "@/hooks/useLanguage";
import { useEffect, useRef, useState } from "react";

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const { lang } = useLanguage();
  const t = translations[lang].skills;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const categories = [
    { label: t.languages, icon: "💻", items: skills.languages, color: "#6366f1" },
    { label: t.frameworks, icon: "⚛️", items: skills.frameworks, color: "#8b5cf6" },
    { label: t.tools, icon: "🔧", items: skills.tools, color: "#10b981" },
    { label: t.concepts, icon: "🧠", items: skills.concepts, color: "#f59e0b" },
  ];

  return (
    <section id="skills" className="section-padding">
      <div ref={ref} className={`max-w-5xl mx-auto transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-accent font-mono text-sm">03.</span>
          <h2 className="section-title text-gray-900 dark:text-white">{t.title}</h2>
        </div>
        <p className="section-subtitle dark:text-gray-400 text-gray-600">{lang === "es" ? "Tecnologías y herramientas que domino" : "Technologies and tools I master"}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat, catIndex) => (
            <div
              key={cat.label}
              className={`card card-hover bg-light-card dark:bg-dark-card border-light-border dark:border-dark-border transition-all duration-700 delay-${catIndex * 100} ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{cat.icon}</span>
                <h3
                  className="text-sm font-semibold uppercase tracking-wider"
                  style={{ color: cat.color }}
                >
                  {cat.label}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill, i) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-light-card dark:bg-dark text-gray-700 dark:text-gray-300 text-sm rounded-xl border border-light-border dark:border-dark-border hover:border-accent/30 hover:bg-accent/5 transition-all duration-200 cursor-default"
                    style={{ animationDelay: `${i * 50}ms` }}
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