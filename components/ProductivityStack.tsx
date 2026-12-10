"use client";

import { translations } from "@/config/translations";
import { useLanguage } from "@/hooks/useLanguage";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Workflow, Activity, Container, Cloud } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";

const toolCategories = [
  {
    icon: Cloud,
    categoryKey: "infrastructure" as const,
    tools: ["AWS", "VPS", "EC2", "S3", "RDS", "Lambda"],
  },
  {
    icon: Workflow,
    categoryKey: "orchestration" as const,
    tools: ["n8n", "Pipelines", "Webhooks", "Cron Jobs", "Message Queues"],
  },
  {
    icon: Activity,
    categoryKey: "monitoring" as const,
    tools: ["Error Tracking", "Slack Alerts", "Telegram Bots", "Log Monitoring", "Health Checks"],
  },
  {
    icon: Container,
    categoryKey: "devops" as const,
    tools: ["Docker", "CI/CD", "Jenkins", "Git", "Vercel", "GitHub Actions"],
  },
];

export default function ProductivityStack() {
  const { ref, isVisible } = useScrollAnimation();
  const { lang } = useLanguage();
  const t = translations[lang].productivity;

  return (
    <section id="productivity" ref={ref} className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="04" title={t.title} subtitle={t.subtitle} />

        <p className="mb-12 max-w-2xl text-lg text-gray-600 dark:text-gray-400">{t.description}</p>

        {/* Bento grid: 1px gaps over a border-colored background draw the dividers */}
        <div className="grid overflow-hidden rounded-3xl border border-light-border dark:border-white/10 bg-light-border dark:bg-white/10 gap-px md:grid-cols-2">
          {toolCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={category.categoryKey}
                className={`group relative bg-light-card dark:bg-ink p-8 md:p-10 transition-all duration-700 hover:bg-light dark:hover:bg-ink-soft ${
                  isVisible ? "opacity-100" : "opacity-0"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="mb-8 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/30 text-accent-strong transition-colors duration-300 group-hover:bg-accent group-hover:text-ink">
                    <Icon size={20} />
                  </div>
                  <span className="font-display text-5xl leading-none text-gray-200 dark:text-white/10">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mb-5 font-display text-3xl uppercase tracking-wide text-gray-900 dark:text-bone">
                  {t[category.categoryKey]}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.tools.map((tool) => (
                    <span key={tool} className="tag">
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
