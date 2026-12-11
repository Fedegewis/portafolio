"use client";

import { profile, education, languages } from "@/config/content";
import { translations } from "@/config/translations";
import { useLanguage } from "@/hooks/useLanguage";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Mail, Linkedin, Github, ArrowUpRight, Download } from "lucide-react";

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const { lang } = useLanguage();
  const t = translations[lang].contact;
  const bigWord = lang === "es" ? "Hablemos" : "Let's talk";
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${encodeURIComponent(
    "Hola Federico, me gustaría contactarte"
  )}`;

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden bg-light text-gray-900 dark:bg-ink dark:text-bone">
      {/* Background, same language as the hero */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-diagonal" />
        <div className="absolute -bottom-1/3 left-1/2 h-[70vh] w-[70vh] -translate-x-1/2 rounded-full bg-ember/20 dark:bg-ember/25 blur-[160px] animate-drift" />
        <div className="absolute inset-0 bg-grain opacity-[0.05] mix-blend-multiply dark:opacity-[0.07] dark:mix-blend-overlay" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-28 md:px-12 md:py-40">
        <div
          className={`text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="font-grotesk text-xs uppercase tracking-[0.25em] text-gray-600 dark:text-bone/60">{t.subtitle}</span>

          <h2 className="my-6 select-none font-display uppercase leading-[0.8] text-[22vw] md:text-[15vw]">
            <span className="text-chrome">{bigWord}</span>
          </h2>

          <p className="mx-auto mb-10 max-w-xl text-gray-600 dark:text-bone/70">{t.description}</p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={gmailUrl} className="btn-primary px-7 py-3.5">
              <Mail size={16} />
              {t.emailMe}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-glass inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium transition-colors hover:border-ember/60 hover:text-accent-strong"
            >
              <Linkedin size={16} /> {t.linkedin}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-glass inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium transition-colors hover:border-ember/60 hover:text-accent-strong"
            >
              <Github size={16} /> {t.github}
            </a>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-glass inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium transition-colors hover:border-ember/60 hover:text-accent-strong"
            >
              <Download size={16} /> CV
            </a>
          </div>
        </div>

        {/* Info strip */}
        <div className="mt-24 grid gap-px overflow-hidden rounded-3xl border border-light-border bg-light-border dark:border-white/10 dark:bg-white/10 md:grid-cols-3">
          <div className="bg-light-card dark:bg-ink/90 p-6 md:p-8">
            <h3 className="font-grotesk text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-bone/50 mb-4">{t.contactInfo}</h3>
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center justify-between gap-2 py-1.5 text-gray-900 dark:text-bone transition-colors hover:text-accent-strong"
            >
              <span className="break-all">{profile.email}</span>
              <ArrowUpRight size={14} className="shrink-0 opacity-50 group-hover:opacity-100" />
            </a>
            <a
              href={`tel:${profile.phone}`}
              className="group flex items-center justify-between gap-2 py-1.5 text-gray-900 dark:text-bone transition-colors hover:text-accent-strong"
            >
              <span>+54 11 6432-9613</span>
              <ArrowUpRight size={14} className="shrink-0 opacity-50 group-hover:opacity-100" />
            </a>
            <p className="py-1.5 text-gray-600 dark:text-bone/60">{profile.location}</p>
          </div>

          <div className="bg-light-card dark:bg-ink/90 p-6 md:p-8">
            <h3 className="font-grotesk text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-bone/50 mb-4">
              {lang === "es" ? "Educación" : "Education"}
            </h3>
            <p className="font-medium text-gray-900 dark:text-bone">{education.degree}</p>
            <p className="text-sm text-gray-600 dark:text-bone/60">{education.institution}</p>
            <p className="mt-2 text-xs text-accent-strong">{education.status}</p>
          </div>

          <div className="bg-light-card dark:bg-ink/90 p-6 md:p-8">
            <h3 className="font-grotesk text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-bone/50 mb-4">
              {lang === "es" ? "Idiomas" : "Languages"}
            </h3>
            {languages.map((l, i) => (
              <p key={i} className="flex items-baseline justify-between gap-2 py-1.5">
                <span className="text-gray-900 dark:text-bone">{l.name}</span>
                <span className="text-xs text-gray-500 dark:text-bone/50">{l.level}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
