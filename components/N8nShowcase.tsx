"use client";

import { n8nWorkflows } from "@/config/content";
import { Zap, ExternalLink, Clock, Cpu, MessageSquare, Search, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const icons: Record<string, React.ReactNode> = {
  "whatsapp-ai-assistant": <MessageSquare size={24} />,
  "client-search-proposals": <Search size={24} />,
};

export default function N8nShowcase() {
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
    <section id="n8n" className="section-padding bg-dark/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />

      <div ref={ref} className={`max-w-5xl mx-auto relative z-10 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-accent font-mono text-sm">04.</span>
          <h2 className="section-title">Automation & n8n</h2>
        </div>
        <p className="section-subtitle">Workflows que diseñé e implementé</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {n8nWorkflows.map((workflow, index) => (
            <div
              key={workflow.id}
              className={`card card-hover group transition-all duration-700 delay-${(index + 1) * 150} ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <div className="flex items-start gap-4 mb-5">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${workflow.technologies[0] === "n8n" ? "#6366f1" : "#10b981"}20` }}
                >
                  <span className="text-accent">
                    {icons[workflow.id] ?? <Cpu size={24} />}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white group-hover:text-accent transition-colors">
                      {workflow.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-gray-500">Active</span>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm mt-1">{workflow.subtitle}</p>
                </div>
              </div>

              <div className="relative rounded-xl overflow-hidden mb-5 group-hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] transition-shadow">
                <div className="bg-gradient-to-br from-dark to-dark-card border-2 border-dark-border rounded-xl p-8 min-h-[180px] flex flex-col items-center justify-center">
                  {workflow.image ? (
                    <img
                      src={workflow.image}
                      alt={workflow.name}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : (
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-accent/10 flex items-center justify-center">
                        <Zap className="text-accent" size={28} />
                      </div>
                      <p className="text-gray-500 text-sm max-w-xs">
                        Screenshot del workflow
                      </p>
                      <p className="text-gray-600 text-xs mt-1">
                        Agregar captura en /public/workflows/
                      </p>
                    </div>
                  )}
                </div>

                <div className="absolute top-3 right-3 px-2 py-1 bg-dark/80 backdrop-blur-sm rounded-lg text-xs text-gray-400">
                  n8n workflow
                </div>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed mb-5">{workflow.description}</p>

              <div className="grid grid-cols-2 gap-3 mb-5">
                {workflow.metrics.map((metric, i) => (
                  <div key={i} className="bg-dark rounded-xl p-3 text-center border border-dark-border">
                    <div className="text-xl font-bold text-white">{metric.value}</div>
                    <div className="text-xs text-gray-500">{metric.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mb-5">
                {workflow.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-dark text-gray-400 text-xs rounded-lg border border-dark-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={workflow.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent text-sm font-medium hover:text-accent-light transition-colors group/link"
              >
                View workflow
                <ExternalLink size={14} className="group-hover/link:translate-x-0.5 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}