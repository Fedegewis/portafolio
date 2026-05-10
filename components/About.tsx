"use client";

import { about } from "@/config/content";
import { useEffect, useRef, useState } from "react";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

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
    <section id="about" className="section-padding relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-accent/5 to-transparent pointer-events-none" />

      <div ref={ref} className={`max-w-4xl mx-auto transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-accent font-mono text-sm">01.</span>
          <h2 className="section-title">About me</h2>
        </div>
        <p className="section-subtitle">Conóceme un poco más</p>

        <div className="grid md:grid-cols-[1fr_300px] gap-12 items-start">
          <div className="space-y-6">
            <p className="text-gray-400 text-lg leading-relaxed">{about.summary}</p>
            <p className="text-gray-400 leading-relaxed">
              Tengo experiencia en el diseño e implementación de pipelines de datos, web scraping a escala y
              automatización de procesos mediante n8n. Me especializo en la integración de sistemas y APIs externas,
              siempre enfocado en la escalabilidad y eficiencia.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Actualmente estoy completando mi carrera de Ingeniería en Informática en UADE mientras trabajo en
              proyectos de automatización y desarrollo backend.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-4">Lo que hago</h3>
              <ul className="space-y-3">
                {[
                  "Backend Development",
                  "Workflow Automation (n8n)",
                  "Data Pipelines & Web Scraping",
                  "API Integration",
                  "Cloud Solutions (AWS)",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-400 text-sm">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}