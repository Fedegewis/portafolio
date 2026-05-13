"use client";

import { projects } from "@/config/content";
import { translations } from "@/config/translations";
import { useLanguage } from "@/hooks/useLanguage";
import { ExternalLink, Github, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const { lang } = useLanguage();
  const t = translations[lang].projects;
  const projectItems = t.items || projects;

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
    <section id="projects" className="section-padding">
      <div ref={ref} className={`max-w-5xl mx-auto transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-accent font-mono text-sm">05.</span>
          <h2 className="section-title text-gray-900 dark:text-white">{t.title}</h2>
        </div>
        <p className="section-subtitle dark:text-gray-400 text-gray-600">{t.subtitle}</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projectItems.map((project: any, index: number) => (
            <div
              key={index}
              className={`card card-hover group relative overflow-hidden transition-all duration-700 delay-${(index + 1) * 150} ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} bg-light-card dark:bg-dark-card border-light-border dark:border-dark-border`}
            >
              <div
                className="absolute top-0 left-0 w-full h-1 opacity-60"
                style={{ background: `linear-gradient(to right, ${projects[index].accentColor}, transparent)` }}
              />

              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                    style={{ backgroundColor: `${projects[index].accentColor}15` }}
                  >
                    {projects[index].emoji}
                  </div>
                  <div>
                    <span
                      className="text-xs font-medium px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: `${projects[index].accentColor}15`, color: projects[index].accentColor }}
                    >
                      {project.category}
                    </span>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mt-1 group-hover:text-accent transition-colors">
                      {project.name}
                    </h3>
                  </div>
                </div>

                {projects[index].highlight && (
                  <span className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full font-medium">
                    {t.featured}
                  </span>
                )}
              </div>

              {project.impact && (
                <div className="flex items-center gap-2 mb-4 px-3 py-2 bg-accent/5 border border-accent/20 rounded-lg">
                  <span className="text-xs font-medium text-accent">{t.impact}:</span>
                  <span className="text-xs text-gray-600 dark:text-gray-400">{project.impact}</span>
                </div>
              )}

              <div className="bg-gradient-to-br from-light to-light-card dark:from-dark dark:to-dark-card rounded-xl border border-light-border dark:border-dark-border overflow-hidden mb-6 min-h-[200px] flex items-center justify-center relative">
                {projects[index].image ? (
                  <img
                    src={projects[index].image}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `radial-gradient(circle at 50% 50%, ${projects[index].accentColor}40, transparent 70%)`,
                    }}
                  />
                )}
                {!projects[index].image && (
                  <div className="text-center relative z-10">
                    <div className="text-5xl mb-3">{projects[index].emoji}</div>
                    <p className="text-gray-500 dark:text-gray-500 text-sm">{t.previewImage}</p>
                    <p className="text-gray-400 dark:text-gray-600 text-xs mt-1">{t.addImage}</p>
                  </div>
                )}
              </div>

              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-5">{project.description}</p>

              {projects[index].technicalDetails && (
                <div className="mb-5 p-4 bg-light dark:bg-dark rounded-xl border border-light-border dark:border-dark-border">
                  <h4 className="text-xs font-semibold text-gray-900 dark:text-white mb-3">{t.technicalDetails || "Technical Details"}</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(projects[index].technicalDetails as Record<string, string>).map(([key, value]) => (
                      <div key={key} className="flex items-start gap-2">
                        <span className="text-accent text-xs">•</span>
                        <span className="text-xs text-gray-600 dark:text-gray-400">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-2 mb-6">
                {projects[index].technologies.map((tech: string) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-light dark:bg-dark text-gray-600 dark:text-gray-400 text-xs rounded-lg border border-light-border dark:border-dark-border hover:border-accent/30 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4">
                {projects[index].demo && (
                  <a
                    href={projects[index].demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 border border-purple-500/30 hover:border-purple-500/50 bg-purple-500/10 hover:bg-purple-500/20 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                  >
                    <Play size={14} /> {t.watchDemo}
                  </a>
                )}
                {projects[index].live && (
                  <a
                    href={projects[index].live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white bg-accent hover:bg-accent-light px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:shadow-[0_0_20px_rgba(99,102,241,0.3)]"
                  >
                    {t.viewLive} <ExternalLink size={14} />
                  </a>
                )}
                {projects[index].github && (
                  <a
                    href={projects[index].github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border border-light-border dark:border-dark-border hover:border-accent/30 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                  >
                    <Github size={14} /> {t.viewSource}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}