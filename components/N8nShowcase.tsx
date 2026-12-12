"use client";

import Image from "next/image";
import { n8nWorkflows } from "@/config/content";
import { translations } from "@/config/translations";
import { useLanguage } from "@/hooks/useLanguage";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Cpu, MessageSquare, Search, Bell, ArrowRight } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";

const icons: Record<string, React.ReactNode> = {
  "whatsapp-ai-assistant": <MessageSquare size={20} />,
  "client-search-proposals": <Search size={20} />,
  "error-monitoring-dashboard": <Bell size={20} />,
};

const technologies = [
  ["n8n", "OpenAI", "WhatsApp API", "Google Sheets"],
  ["n8n", "REST APIs", "Data Pipelines", "Email Automation"],
  ["n8n", "Slack API", "Telegram Bot", "Error Tracking"],
];

export default function N8nShowcase() {
  const { ref, isVisible } = useScrollAnimation();
  const { lang } = useLanguage();
  const t = translations[lang].n8n;
  const workflowData = t.workflows;

  return (
    <section id="n8n" ref={ref} className="section-padding relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/3 h-[60vh] w-[60vh] rounded-full bg-accent/10 blur-[160px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeader index="03" title={t.title} subtitle={t.subtitle} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {workflowData.map((workflow, index) => {
            const steps = [
              { label: t.problem, text: workflow.problem, tone: "text-gray-500" },
              { label: t.solution, text: workflow.solution, tone: "text-amber-700 dark:text-ember-soft" },
              { label: t.result, text: workflow.result, tone: "text-accent-strong" },
            ];
            const metrics = workflow.metrics.filter((m) => m.value && m.value !== "—");

            return (
              <article
                key={index}
                className={`card card-hover group flex flex-col transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent/30 text-accent-strong transition-colors group-hover:bg-accent group-hover:text-ink">
                      {icons[n8nWorkflows[index].id] ?? <Cpu size={20} />}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-bone">{workflow.name}</h3>
                      <p className="text-sm text-gray-500">{workflow.subtitle}</p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-light-border dark:border-white/10 px-2.5 py-1 text-[11px] uppercase tracking-wider text-gray-500">
                    {n8nWorkflows[index].status === "development" ? (
                      <>
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                        {t.inDevelopment}
                      </>
                    ) : (
                      <>
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
                        {t.active}
                      </>
                    )}
                  </span>
                </div>

                {n8nWorkflows[index].image && (
                  <div className="relative mb-6 overflow-hidden rounded-2xl border border-light-border dark:border-white/10">
                    <Image
                      src={n8nWorkflows[index].image}
                      alt={`Workflow: ${workflow.name}`}
                      width={600}
                      height={340}
                      className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 top-3 rounded-full bg-ink/70 px-2.5 py-1 text-[11px] uppercase tracking-wider text-bone backdrop-blur-sm">
                      n8n workflow
                    </span>
                  </div>
                )}

                <p className="mb-6 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {workflow.description}
                </p>

                {/* Problem → Solution → Result */}
                <ol className="mb-6 space-y-3">
                  {steps.map((step, i) => (
                    <li key={step.label} className="flex gap-3">
                      <span className={`eyebrow w-20 shrink-0 pt-0.5 ${step.tone}`}>{step.label}</span>
                      {i > 0 && <ArrowRight size={12} className="mt-1 hidden shrink-0 text-gray-400" />}
                      <p className="text-sm text-gray-700 dark:text-gray-300">{step.text}</p>
                    </li>
                  ))}
                </ol>

                {metrics.length > 0 && (
                  <div className="mb-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-light-border dark:border-white/10 bg-light-border dark:bg-white/10">
                    {metrics.map((metric, i) => (
                      <div key={i} className="bg-light-card dark:bg-dark-card p-4">
                        <div className="font-display text-4xl leading-none text-gray-900 dark:text-bone">
                          {metric.value}
                        </div>
                        <div className="mt-1 text-xs text-gray-500">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-auto flex flex-wrap gap-2">
                  {technologies[index].map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
