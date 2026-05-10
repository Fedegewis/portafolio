export const profile = {
  name: "Federico Gewisgold",
  title: "Backend & Automation Developer",
  tagline: "Transforming complex processes into automated, scalable solutions.",
  location: "Buenos Aires, Argentina",
  email: "fedegewis@gmail.com",
  phone: "+54 11 6432 9613",
  linkedin: "https://www.linkedin.com/in/federico-gewisgold-8729b5187",
  github: "https://github.com/Fedegewis",
  n8n: "https://pruebas-n8n.iyqacw.easypanel.host/home/workflows",
};

export const heroStats = [
  { value: "40–60%", label: "Tiempo manual reducido" },
  { value: "3+", label: "APIs externas integradas" },
  { value: "2", label: "Workflows de automatización" },
];

export const about = {
  summary: `Software Developer con experiencia en desarrollo backend, optimización de procesos e integración de sistemas y APIs. Especializado en el diseño e implementación de pipelines de datos y sistemas que optimizan procesos operativos mediante Python y JavaScript.`,
};

export const experience = [
  {
    company: "Marktube Group",
    role: "Backend & Automation Developer",
    period: "Oct 2024 — Present",
    description:
      "Diseñé e implementé pipelines de datos para automatizar flujos entre múltiples sistemas, mejorando la disponibilidad y consistencia de los datos. Implementé pipelines de web scraping para recolectar, procesar y estructurar datos desde múltiples fuentes de forma automatizada. Diseñé integraciones con +3 APIs externas para sincronizar datos entre sistemas.",
    highlight: "Optimicé procesos operativos, reduciendo aproximadamente un 40–60% el tiempo manual en tareas repetitivas.",
    technologies: ["Python", "JavaScript", "REST APIs", "Data Pipelines", "Web Scraping", "n8n", "OpenAI"],
    color: "#6366f1",
  },
  {
    company: "Product Minds",
    role: "Junior Solution Architect",
    period: "Ene 2024 — Abr 2024",
    description:
      "Participé en el diseño e implementación de soluciones utilizando React, Node.js y AWS. Colaboré en migraciones cloud y adaptación de sistemas a entornos AWS. Desarrollé dashboards para monitoreo y visualización de métricas operativas.",
    highlight: "Diseño de soluciones técnicas con equipos técnicos y de negocio.",
    technologies: ["React", "Node.js", "AWS", "Cloud Migration", "Dashboards"],
    color: "#8b5cf6",
  },
  {
    company: "Vivatia",
    role: "Junior Developer",
    period: "Sep 2021 — Dic 2023",
    description:
      "Desarrollé y mantuve aplicaciones web utilizando Java, Angular y SQL. Diseñé y optimicé consultas SQL para procesamiento eficiente de datos. Participé en procesos de despliegue utilizando Git y pipelines CI/CD con Jenkins.",
    highlight: "Colaboración con equipos de QA para mejorar la estabilidad y rendimiento del software.",
    technologies: ["Java", "Angular", "SQL", "Git", "Jenkins", "CI/CD"],
    color: "#10b981",
  },
];

export const skills = {
  languages: ["Python", "JavaScript", "Java", "SQL", "TypeScript"],
  frameworks: ["React", "Node.js", "Angular", "Next.js", "Tailwind CSS"],
  tools: ["n8n", "Git", "Jenkins", "Docker", "AWS"],
  concepts: [
    "REST APIs",
    "Data Pipelines",
    "Web Scraping",
    "Workflow Automation",
    "CI/CD",
    "AI Integrations",
    "OpenAI API",
    "PostgreSQL",
    "MySQL",
  ],
};

export const n8nWorkflows = [
  {
    id: "whatsapp-ai-assistant",
    name: "AI WhatsApp Assistant",
    subtitle: "Gestión automatizada de turnos y consultas",
    description:
      "Asistente conversacional con IA para automatizar la gestión de turnos y consultas vía WhatsApp. Integraciones con OpenAI, Google Sheets y APIs externas.",
    technologies: ["n8n", "OpenAI", "WhatsApp API", "Google Sheets"],
    status: "active",
    link: "https://pruebas-n8n.iyqacw.easypanel.host/home/workflows",
    image: null,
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
    technologies: ["n8n", "REST APIs", "Data Pipelines", "Email Automation"],
    status: "active",
    link: "https://pruebas-n8n.iyqacw.easypanel.host/home/workflows",
    image: null,
    metrics: [
      { label: "Leads procesados", value: "—" },
      { label: "Propuestas enviadas", value: "—" },
    ],
  },
];

export const projects = [
  {
    id: "whatsapp-ai-assistant",
    name: "AI WhatsApp Assistant",
    category: "Automation / AI",
    description:
      "Desarrollé un asistente conversacional con IA para automatizar la gestión de turnos y consultas vía WhatsApp. Diseñé e implementé integraciones con APIs externas, Google Sheets mediante n8n y OpenAI, optimizando tiempos de respuesta y reduciendo tareas manuales en procesos de atención.",
    technologies: ["n8n", "OpenAI", "WhatsApp API", "Google Sheets", "JavaScript"],
    github: null,
    live: "https://pruebas-n8n.iyqacw.easypanel.host/home/workflows",
    highlight: true,
    accentColor: "#6366f1",
    emoji: "💬",
  },
  {
    id: "job-scraping",
    name: "Job Scraping & Data Pipeline Platform",
    category: "Data Engineering / Python",
    description:
      "Plataforma de scraping y procesamiento de datos para recolectar ofertas laborales desde múltiples fuentes. Diseñé e implementé pipelines de datos en Python para normalización, procesamiento y almacenamiento de información, mejorando la disponibilidad, acceso y reutilización de los datos.",
    technologies: ["Python", "Web Scraping", "Data Pipelines", "MySQL", "REST APIs"],
    github: null,
    live: null,
    highlight: true,
    accentColor: "#10b981",
    emoji: "📊",
  },
];

export const education = {
  degree: "Ingeniería en Informática",
  institution: "UADE — Universidad Argentina de la Empresa",
  period: "Ago 2019 — Dic 2026",
  status: "En curso",
};

export const languages = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "Intermedio (B1/B2)" },
  { name: "Francés", level: "Básico" },
];