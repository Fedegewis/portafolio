"use client";

import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { profile, heroStats } from "@/config/content";
import { translations } from "@/config/translations";
import { useLanguage } from "@/hooks/useLanguage";
import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { lang } = useLanguage();
  const t = translations[lang].hero;
  const stats = translations[lang].stats;
  const statLabels = [stats.timeReduced, stats.apis, stats.dataProcessed];
  const [firstName, lastName] = profile.name.split(" ");

  useEffect(() => {
    setMounted(true);
  }, []);

  // Spotlight that follows the cursor, written to CSS vars to avoid re-renders
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  const anim = mounted ? "animate-rise-in" : "opacity-0";
  const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-ink text-bone flex flex-col"
      style={{ ["--mx" as string]: "70%", ["--my" as string]: "40%" }}
    >
      {/* Background layers */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-diagonal" />
        <div className="absolute -top-1/4 -right-1/4 h-[70vh] w-[70vh] rounded-full bg-ember/30 blur-[140px] animate-drift" />
        <div className="absolute -bottom-1/3 left-[-10%] h-[60vh] w-[60vh] rounded-full bg-ember-soft/15 blur-[160px] animate-drift-slow" />
        <div
          className="absolute inset-0 transition-[background] duration-300"
          style={{
            background:
              "radial-gradient(500px circle at var(--mx) var(--my), rgba(255,107,53,0.12), transparent 60%)",
          }}
        />
        <div className="absolute inset-0 bg-grain opacity-[0.07] mix-blend-overlay" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-between px-6 pt-28 pb-10 md:px-12 md:pt-32">
        {/* Top meta row */}
        <div
          style={delay(0)}
          className={`${anim} flex flex-wrap items-center justify-between gap-4 font-grotesk text-xs uppercase tracking-[0.2em] text-bone/60`}
        >
          <span className="inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
            </span>
            {t.available}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin size={14} className="text-ember" />
            {t.location}
          </span>
        </div>

        {/* Giant name */}
        <h1 className="my-10 font-display uppercase leading-[0.82] tracking-tight select-none">
          <span className="block overflow-hidden">
            <span
              style={delay(150)}
              className={`${anim} block text-chrome text-[21vw] md:text-[16vw]`}
            >
              {firstName}
            </span>
          </span>
          <span className="block overflow-hidden">
            <span
              style={delay(300)}
              className={`${anim} block text-[21vw] md:text-[16vw] text-transparent [-webkit-text-stroke:1px_rgba(236,232,225,0.55)] md:text-right`}
            >
              {lastName}
            </span>
          </span>
        </h1>

        {/* Bottom row: pitch + CTAs */}
        <div
          style={delay(500)}
          className={`${anim} grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end`}
        >
          <div className="max-w-xl">
            <p className="mb-3 font-grotesk text-sm text-ember">{t.quickIntro}</p>
            <p className="font-grotesk text-xl md:text-2xl font-semibold uppercase leading-tight text-bone">
              {t.tagline}
            </p>
            <p className="mt-3 font-grotesk text-sm text-bone/50">{t.titleEs}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-ember px-7 py-3.5 font-grotesk text-sm font-semibold text-ink transition-all duration-300 hover:bg-ember-soft hover:shadow-[0_0_40px_rgba(255,107,53,0.45)]"
            >
              <Download size={16} />
              {t.cta}
            </a>
            <a
              href="#contact"
              className="group pill-glass inline-flex items-center gap-2 px-7 py-3.5 font-grotesk text-sm font-medium text-bone transition-colors duration-300 hover:border-ember/60 hover:text-ember"
            >
              {t.getInTouch}
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        {/* Stats strip */}
        <div
          style={delay(700)}
          className={`${anim} mt-12 grid grid-cols-3 border-t border-white/10 pt-6`}
        >
          {heroStats.map((stat, i) => (
            <div key={i} className={`${i > 0 ? "border-l border-white/10 pl-4 md:pl-8" : ""}`}>
              <div className="font-display text-4xl md:text-6xl leading-none text-bone">
                {stat.value}
              </div>
              <div className="mt-2 font-grotesk text-[11px] md:text-xs uppercase tracking-[0.15em] text-bone/50">
                {statLabels[i]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
