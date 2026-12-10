"use client";

import { experience } from "@/config/content";
import { translations } from "@/config/translations";
import { useLanguage } from "@/hooks/useLanguage";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SectionHeader from "./ui/SectionHeader";

export default function Experience() {
  const { ref, isVisible } = useScrollAnimation();
  const { lang } = useLanguage();
  const t = translations[lang].experience;
  const jobs = t.jobs || experience;

  return (
    <section id="experience" ref={ref} className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="02" title={t.title} subtitle={t.subtitle} />

        <ol>
          {jobs.map((job: any, index: number) => (
            <li
              key={index}
              className={`group grid gap-6 border-t border-light-border dark:border-white/10 py-10 last:border-b md:grid-cols-[220px_1fr] md:gap-12 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <div className="flex flex-row items-baseline justify-between gap-2 md:flex-col md:justify-start">
                <span className="font-display text-3xl leading-none text-gray-900 dark:text-bone md:text-4xl">
                  {job.company}
                </span>
                <span className="eyebrow">{job.period}</span>
              </div>

              <div>
                <h3 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-bone transition-colors group-hover:text-accent-strong md:text-3xl">
                  {job.role}
                </h3>
                <p className="mb-6 max-w-3xl leading-relaxed text-gray-600 dark:text-gray-400">
                  {job.description}
                </p>

                <div className="mb-6 max-w-3xl border-l-2 border-accent pl-4">
                  <span className="eyebrow text-accent-strong">{t.keyResult}</span>
                  <p className="mt-1 text-gray-900 dark:text-bone">{job.highlight}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {experience[index]?.technologies.map((tech: string) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
