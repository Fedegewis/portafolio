"use client";

import { MapPin, ArrowDown, Download } from "lucide-react";
import { profile, heroStats } from "@/config/content";
import { translations } from "@/config/translations";
import { useLanguage } from "@/hooks/useLanguage";
import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const t = translations[lang].hero;

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30 dark:opacity-30" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/20 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: "1s" }} />

      <div ref={ref} className="max-w-5xl mx-auto text-center relative z-10">
        <div className={`transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm text-accent-light">{t.available}</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            {profile.name.split(" ")[0]}{" "}
            <span className="bg-gradient-to-r from-accent to-purple-400 bg-clip-text text-transparent">
              {profile.name.split(" ")[1]}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-2">
            {profile.title}
          </p>
          <p className="text-lg md:text-xl text-gray-500 dark:text-gray-500 max-w-2xl mx-auto mb-6">
            {lang === "es" ? profile.titleEs : profile.title}
          </p>

          <p className="text-base text-gray-500 dark:text-gray-500 max-w-xl mx-auto mb-12">
            {t.tagline}
          </p>

          <div className="flex items-center justify-center gap-2 text-gray-500 dark:text-gray-500 mb-12">
            <MapPin size={16} className="text-accent" />
            <span className="text-sm">{t.location}</span>
          </div>

          <div className="flex items-center justify-center gap-4 mb-16">
            <a
              href="#contact"
              className="px-8 py-3.5 bg-accent hover:bg-accent-light text-white rounded-xl font-medium transition-all duration-200 hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:-translate-y-0.5"
            >
              {t.getInTouch}
            </a>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 border border-light-border dark:border-dark-border text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-light-card dark:hover:bg-dark-card hover:border-accent/30 transition-all duration-200 flex items-center gap-2"
            >
              <Download size={18} />
              {t.cta}
            </a>
          </div>
        </div>

        <div className={`grid grid-cols-3 gap-6 max-w-2xl mx-auto transition-all duration-1000 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          {heroStats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
              <div className="text-xs md:text-sm text-gray-500 dark:text-gray-500">
                {i === 0 ? translations[lang].stats.timeReduced : i === 1 ? translations[lang].stats.apis : translations[lang].stats.dataProcessed}
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-20 transition-all duration-1000 delay-500 ${mounted ? "opacity-100" : "opacity-0"}`}>
          <a href="#about" className="text-gray-400 dark:text-gray-600 hover:text-accent transition-colors inline-block animate-bounce">
            <ArrowDown size={24} />
          </a>
        </div>
      </div>
    </section>
  );
}