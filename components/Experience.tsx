"use client";

import { experience } from "@/config/content";
import { translations } from "@/config/translations";
import { useLanguage } from "@/hooks/useLanguage";
import { useEffect, useRef, useState } from "react";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const { lang } = useLanguage();
  const t = translations[lang].experience;
  const jobs = t.jobs || experience;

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

  return (
    <section id="experience" className="section-padding bg-light/50 dark:bg-dark/50">
      <div ref={ref} className={`max-w-4xl mx-auto transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-accent font-mono text-sm">02.</span>
          <h2 className="section-title text-gray-900 dark:text-white">{t.title}</h2>
        </div>
        <p className="section-subtitle dark:text-gray-400 text-gray-600">{t.subtitle}</p>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-purple-500 to-transparent" />

          <div className="space-y-8">
            {jobs.map((job: any, index: number) => (
              <div key={index} className={`relative pl-16 transition-all duration-700 delay-${(index + 1) * 100} ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                <div
                  className="absolute left-6 top-4 w-4 h-4 rounded-full border-2 z-10"
                  style={{ borderColor: experience[index]?.color || "#6366f1", backgroundColor: "var(--light)" }}
                />
                <div className="absolute left-7 top-5 w-px h-full bg-light-border dark:bg-dark-border" />

                <div className="card card-hover group bg-light-card dark:bg-dark-card border-light-border dark:border-dark-border">
                  <div className="flex flex-col md:flex-row md:items-start justify-between mb-4 gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="text-xs font-medium px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: `${experience[index]?.color || "#6366f1"}20`, color: experience[index]?.color || "#6366f1" }}
                        >
                          {job.company}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-accent transition-colors">
                        {job.role}
                      </h3>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-500 whitespace-nowrap">{job.period}</span>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">{job.description}</p>

                  <div className="p-3 bg-accent/5 border border-accent/10 rounded-lg mb-4">
                    <p className="text-sm text-accent-light">
                      <span className="font-semibold">{t.keyResult}:</span> {job.highlight}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {experience[index]?.technologies.map((tech: string) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-light dark:bg-dark text-gray-600 dark:text-gray-400 text-xs rounded-lg border border-light-border dark:border-dark-border hover:border-accent/30 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}