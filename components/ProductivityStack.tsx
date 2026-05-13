"use client";

import { translations } from "@/config/translations";
import { useLanguage } from "@/hooks/useLanguage";
import { useEffect, useRef, useState } from "react";
import { Server, Workflow, Activity, Container, Cloud, Zap, Shield, Database, Globe } from "lucide-react";

const toolCategories = [
  {
    icon: Cloud,
    categoryKey: "infrastructure" as const,
    color: "#f97316",
    tools: ["AWS", "VPS", "EC2", "S3", "RDS", "Lambda"],
  },
  {
    icon: Workflow,
    categoryKey: "orchestration" as const,
    color: "#6366f1",
    tools: ["n8n", "Pipelines", "Webhooks", "Cron Jobs", "Message Queues"],
  },
  {
    icon: Activity,
    categoryKey: "monitoring" as const,
    color: "#10b981",
    tools: ["Error Tracking", "Slack Alerts", "Telegram Bots", "Log Monitoring", "Health Checks"],
  },
  {
    icon: Container,
    categoryKey: "devops" as const,
    color: "#8b5cf6",
    tools: ["Docker", "CI/CD", "Jenkins", "Git", "Vercel", "GitHub Actions"],
  },
];

export default function ProductivityStack() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const { lang } = useLanguage();
  const t = translations[lang].productivity;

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
    <section id="productivity" className="section-padding bg-light/50 dark:bg-dark/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-10" />

      <div ref={ref} className={`max-w-5xl mx-auto relative z-10 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
        <div className="text-center mb-12">
          <div className="flex items-center gap-3 mb-4 justify-center">
            <span className="text-accent font-mono text-sm">03.5</span>
            <h2 className="section-title text-gray-900 dark:text-white">{t.title}</h2>
          </div>
          <p className="section-subtitle dark:text-gray-400 text-gray-600">{t.subtitle}</p>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mt-4">
            {t.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {toolCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div
                key={category.categoryKey}
                className={`card card-hover bg-light-card dark:bg-dark-card border-light-border dark:border-dark-border transition-all duration-700 delay-${(index + 1) * 100} ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${category.color}20` }}
                  >
                    <IconComponent size={24} style={{ color: category.color }} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {t[category.categoryKey]}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 bg-light dark:bg-dark text-gray-600 dark:text-gray-400 text-sm rounded-lg border border-light-border dark:border-dark-border"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}