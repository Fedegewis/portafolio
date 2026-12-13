"use client";

import Image from "next/image";
import { projects } from "@/config/content";
import { translations } from "@/config/translations";
import { useLanguage } from "@/hooks/useLanguage";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ArrowUpRight, Github, Video } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";

export default function Projects() {
  const { ref, isVisible } = useScrollAnimation();
  const { lang } = useLanguage();
  const t = translations[lang].projects;
  const projectItems = t.items || projects;

  return (
    <section id="projects" ref={ref} className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="04" title={t.title} subtitle={t.subtitle} />

        <div className="space-y-6">
          {projectItems.map((project: any, index: number) => {
            const data = projects[index];
            return (
              <article
                key={index}
                className={`card card-hover group relative overflow-hidden p-8 md:p-12 transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Oversized outlined index in the corner */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[10rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,107,53,0.25)] transition-transform duration-700 group-hover:-translate-y-2 md:text-[14rem]"
                >
                  0{index + 1}
                </span>

                <div className="relative">
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <span className="eyebrow text-accent-strong">{project.category}</span>
                    {data.highlight && (
                      <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-ink">
                        {t.featured}
                      </span>
                    )}
                  </div>

                  <h3 className="mb-6 font-display text-5xl uppercase leading-[0.9] text-gray-900 dark:text-bone md:text-7xl">
                    {project.name}
                  </h3>

                  {project.impact && (
                    <p className="mb-6 max-w-3xl border-l-2 border-accent pl-4 text-gray-900 dark:text-bone">
                      <span className="eyebrow mr-2 text-accent-strong">{t.impact}</span>
                      {project.impact}
                    </p>
                  )}

                  <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:gap-12">
                    <div>
                      {data.image && (
                        <div className="mb-6 overflow-hidden rounded-2xl border border-light-border dark:border-white/10">
                          <Image
                            src={data.image}
                            alt={`Proyecto: ${project.name}`}
                            width={800}
                            height={450}
                            className="h-auto w-full object-cover"
                          />
                        </div>
                      )}
                      <p className="leading-relaxed text-gray-600 dark:text-gray-400">{project.description}</p>
                    </div>

                    <div>
                      {(project.technicalDetails || data.technicalDetails) && (
                        <div className="mb-6">
                          <h4 className="eyebrow mb-3">{t.technicalDetails || "Technical Details"}</h4>
                          <ul>
                            {(Object.values(project.technicalDetails || data.technicalDetails) as string[]).filter(Boolean).map((value) => (
                              <li
                                key={value}
                                className="border-t border-light-border dark:border-white/10 py-2.5 text-sm text-gray-700 dark:text-gray-300"
                              >
                                {value}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className="flex flex-wrap gap-2">
                        {data.technologies.map((tech: string) => (
                          <span key={tech} className="tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {(data.demoUrl || data.videoUrl || data.repoUrl || data.github || data.live) && (
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      {(data.live || data.demoUrl) && (
                        <a
                          href={(data.live || data.demoUrl)!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary"
                        >
                          {data.live ? t.viewLive : "Demo"} <ArrowUpRight size={14} />
                        </a>
                      )}
                      {data.videoUrl && (
                        <a href={data.videoUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                          <Video size={14} /> Video
                        </a>
                      )}
                      {(data.repoUrl || data.github) && (
                        <a
                          href={(data.repoUrl || data.github)!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-ghost"
                        >
                          <Github size={14} /> {t.viewSource}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
