export const profile = {
  name: "Federico Gewisgold",
  // TODO: cambiar a "Ingeniero en Informática" cuando se reciba (dic 2026)
  title: "Estudiante avanzado de Ing. en Informática | Automatización de Procesos & Backend Developer",
  titleEs: "Estudiante avanzado de Ing. en Informática | Automatización de Procesos & Backend Developer",
  tagline: "Transforming complex processes into automated, scalable solutions.",
  location: "Buenos Aires, Argentina",
  email: "fedegewis@gmail.com",
  phone: "+541164329613",
  linkedin: "https://www.linkedin.com/in/federico-gewisgold-8729b5187",
  github: "https://github.com/Fedegewis",
  n8n: "https://pruebas-n8n.iyqacw.easypanel.host/home/workflows",
  cvUrl: "/Federico_Gewisgold_CV.pdf",
};

// Labels live in translations.stats (years, timeReduced, degree), in this order
export const heroStats = [
  { value: "4+", key: "years" },
  { value: "40–60%", key: "timeReduced" },
  { value: "UADE", key: "degree" },
] as const;

export const about = {
  summary: `Software Developer con experiencia en desarrollo backend, optimización de procesos e integración de sistemas y APIs. Especializado en el diseño e implementación de pipelines de datos y sistemas que optimizan procesos operativos mediante Python y JavaScript.`,
};

export const experience = [
  {
    company: "Marktube Group",
    role: "Backend & Automation Developer",
    period: "Oct 2024 — Present",
    description:
      "Diseñé e implementé pipelines de datos para automatizar flujos entre múltiples sistemas, mejorando la disponibilidad y consistencia de los datos. Implementé pipelines de web scraping para recolectar, procesar y estructurar datos desde múltiples fuentes de forma automatizada. Diseñé integraciones con +3 APIs externas para sincronizar datos entre sistemas. Aplicación de metodología ágil (Scrum) en sprints de dos semanas.",
    highlight: "Optimicé procesos operativos, reduciendo aproximadamente un 40–60% el tiempo manual en tareas repetitivas. Despliegue de pipelines en contenedores Docker para ambientes de producción.",
    technologies: ["Python", "JavaScript", "REST APIs", "Data Pipelines", "Web Scraping", "n8n", "OpenAI", "Docker", "CI/CD", "Metodología Ágil"],
    color: "#6366f1",
  },
  {
    company: "Product Minds",
    role: "Junior Solution Architect",
    period: "Ene 2024 — Abr 2024",
    description:
      "Participé en el diseño e implementación de soluciones utilizando React, Node.js y AWS. Colaboré en migraciones cloud y adaptación de sistemas a entornos AWS. Desarrollé dashboards para monitoreo y visualización de métricas operativas. Trabajo colaborativo con equipos multifuncionales siguiendo prácticas ágiles.",
    highlight: "Diseño de soluciones técnicas con equipos técnicos y de negocio.",
    technologies: ["React", "Node.js", "AWS", "Cloud Migration", "Dashboards", "Docker", "Metodología Ágil"],
    color: "#8b5cf6",
  },
  {
    company: "Vivatia",
    role: "Backend Developer",
    period: "Sep 2021 — Dic 2023",
    description:
      "Desarrollé y mantuve aplicaciones web utilizando Java, Angular y SQL. Diseñé y optimicé consultas SQL para procesamiento eficiente de datos. Participé en procesos de despliegue utilizando Git y pipelines CI/CD con Jenkins.",
    highlight: "Colaboración con equipos de QA para mejorar la estabilidad y rendimiento del software.",
    technologies: ["Java", "Angular", "SQL", "Git", "Jenkins", "CI/CD", "Metodología Ágil"],
    color: "#10b981",
  },
];

export const skills = {
  languages: ["Python", "JavaScript", "TypeScript", "Java", "SQL"],
  frameworks: ["React", "Node.js", "Next.js", "Angular", "Tailwind CSS"],
  automation: ["n8n", "OpenAI API", "AI Integrations", "Webhooks", "Workflow Automation"],
  data: ["Data Pipelines", "Web Scraping", "REST APIs", "PostgreSQL", "MySQL"],
  devops: ["AWS", "Docker", "Git", "Jenkins", "CI/CD", "GitHub Actions", "Vercel"],
};

export const n8nWorkflows = [
  {
    id: "whatsapp-ai-assistant",
    name: "AI WhatsApp Assistant",
    subtitle: "Gestión automatizada de turnos y consultas",
    description:
      "Asistente conversacional con IA para automatizar la gestión de turnos y consultas vía WhatsApp. Integraciones con OpenAI, Google Sheets y APIs externas.",
    problem: "El equipo de atención perdía 10+ horas semanales gestionando turnos manualmente vía WhatsApp.",
    solution: "Creé un flujo en n8n con OpenAI que automatiza la gestión de turnos, confirma disponibilidad y agenda.",
    result: "Tiempo de respuesta reducido a segundos. 40% menos carga operativa.",
    technologies: ["n8n", "OpenAI", "WhatsApp API", "Google Sheets"],
    status: "active",
    link: "https://pruebas-n8n.iyqacw.easypanel.host/home/workflows",
    image: "/workflows/whatsapp-preview.png",
    metrics: [
      { label: "Turnos automatizados", value: "—" },
      { label: "Respuestas IA", value: "—" },
    ],
  },
  {
    id: "client-search-proposals",
    name: "Client Search & Proposal Sender",
    subtitle: "Búsqueda de leads y envío automatizado",
    description:
      "Workflow automatizado para búsqueda de clientes potenciales y envío de propuestas. Pipeline de datos para normalización y procesamiento de información de leads.",
    problem: "El equipo de ventas invertía 5 horas diarias en búsqueda manual de leads y redacción de propuestas.",
    solution: "Pipeline de n8n que busca leads, normaliza datos y envía propuestas automáticas personalizadas.",
    result: "3+ horas diarias ahorradas. 50+ propuestas enviadas semanalmente.",
    technologies: ["n8n", "REST APIs", "Data Pipelines", "Email Automation"],
    status: "active",
    link: "https://pruebas-n8n.iyqacw.easypanel.host/home/workflows",
    image: "/workflows/client-search-preview.png",
    metrics: [
      { label: "Leads procesados", value: "—" },
      { label: "Propuestas enviadas", value: "—" },
    ],
  },
  {
    id: "error-monitoring-dashboard",
    name: "Error Monitoring Dashboard",
    subtitle: "Monitoreo de errores en tiempo real",
    description:
      "Dashboard de monitoreo que recolecta errores de APIs y sistemas, notificando automáticamente a Slack/Telegram para respuesta inmediata.",
    problem: "Los errores en producción se detectaban horas después, causando impacto negativo en usuarios y tiempo de resolución.",
    solution: "Flujo de n8n que monitorea logs, detecta errores y envía alertas inmediatas a canales de Slack/Telegram.",
    result: "En desarrollo. Objetivo: detectar errores de producción en minutos en lugar de horas.",
    technologies: ["n8n", "Slack API", "Telegram Bot", "Error Tracking"],
    status: "development",
    link: "https://pruebas-n8n.iyqacw.easypanel.host/home/workflows",
    image: null,
    metrics: [
      { label: "Errores detectados", value: "—" },
      { label: "Alertas enviadas", value: "—" },
    ],
  },
];

export const projects = [
  {
    id: "job-scraping",
    name: "Job Scraping & Data Pipeline Platform",
    category: "Data Engineering / Python",
    impact: "1000+ ofertas procesadas/mes | 80% tiempo reducido en búsqueda manual",
    description:
      "Plataforma de scraping y procesamiento de datos para recolectar ofertas laborales desde múltiples fuentes. Diseñé e implementé pipelines de datos en Python para normalización, procesamiento y almacenamiento de información, mejorando la disponibilidad, acceso y reutilización de los datos.",
    technicalDetails: {
      ipRotation: "Rotación de IPs con proxy pool para evitar bloqueos",
      frequency: "Ejecución programada cada 6 horas via Cron + Docker",
      errorHandling: "Retry logic con exponential backoff y alertas de fallos",
      storage: "MySQL con índices optimizados para búsquedas rápidas",
    },
    repoUrl: null,
    demoUrl: null,
    videoUrl: null,
    technologies: ["Python", "Web Scraping", "Data Pipelines", "MySQL", "REST APIs", "Proxy Rotation", "Docker", "Cron"],
    github: null,
    live: null,
    image: null,
    highlight: true,
    accentColor: "#10b981",
    emoji: "📊",
  },
  {
    id: "menteactiva",
    name: "MenteActiva",
    category: "Proyecto Final / Ingeniería",
    impact: "SUS 84.5/100 (Grado A) con 30 usuarios reales | WCAG 2.2 AA | IA adaptativa <200 ms",
    description:
      "Plataforma web gamificada de estimulación y seguimiento cognitivo adaptativo para adultos mayores (+60). Simula actividades avanzadas de la vida diaria con dificultad adaptativa mediante IA local (Ollama + Llama 3), cumpliendo WCAG 2.2 AA y la Ley 25.326 de Protección de Datos Personales. Proyecto final de Ingeniería en Informática en UADE, desarrollado junto con Florencia Chao.",
    technicalDetails: null,
    repoUrl: null,
    demoUrl: null,
    videoUrl: null,
    technologies: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Knex", "JWT", "Ollama", "REST API"],
    github: null,
    live: null,
    image: null,
    highlight: true,
    accentColor: "#f59e0b",
    emoji: "🧠",
  },
];

export const education = {
  degree: "Ingeniería en Informática",
  institution: "UADE — Universidad Argentina de la Empresa",
  period: "Ago 2019 — Dic 2026",
  status: "Tramo final — Graduación: Dic 2026",
};

export const languages = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "Intermedio (B1/B2)" },
];