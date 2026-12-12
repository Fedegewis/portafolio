export const translations = {
  es: {
    nav: {
      about: "Sobre mí",
      experience: "Experiencia",
      skills: "Habilidades",
      n8n: "Automatización",
      projects: "Proyectos",
      contact: "Contacto",
    },
    hero: {
      available: "Disponible · Remoto o híbrido",
      titleEs: "Especialista en Automatización de Procesos & Backend Developer",
      tagline: "Transformando procesos complejos en soluciones automatizadas y escalables.",
      location: "Buenos Aires, Argentina",
      cta: "Descargar CV",
      cta2: "Ver proyectos",
      getInTouch: "Contactarme",
      quickIntro: "4+ años de experiencia · Ingeniería en Informática (UADE)",
      english: "Inglés B1/B2",
    },
    stats: {
      years: "Años de experiencia",
      timeReduced: "Tiempo manual reducido",
      degree: "Ing. en Informática · 2026",
    },
    about: {
      title: "Sobre mí",
      summary: `Software Developer con experiencia en desarrollo backend, optimización de procesos e integración de sistemas y APIs. Especializado en el diseño e implementación de pipelines de datos y sistemas que optimizan procesos operativos mediante Python y JavaScript.`,
      summary2: `
        Tengo experiencia en el diseño e implementación de pipelines de datos, web scraping a escala y
        automatización de procesos mediante n8n. Me especializo en la integración de sistemas y APIs externas,
        siempre enfocado en la escalabilidad y eficiencia.
      `,
      summary3: `
        Actualmente estoy completando mi carrera de Ingeniería en Informática en UADE mientras trabajo en
        proyectos de automatización y desarrollo backend.
      `,
      whatIDo: "Lo que hago",
      items: [
        "Desarrollo Backend",
        "Automatización de workflows (n8n)",
        "Pipelines de datos & Web Scraping",
        "Integración de APIs",
        "Soluciones Cloud (AWS)",
      ],
    },
    experience: {
      title: "Experiencia",
      subtitle: "Mi recorrido profesional",
      keyResult: "Resultado clave",
      jobs: [
        {
          company: "Marktube Group",
          role: "Backend & Automation Developer",
          period: "Oct 2024 — Actualidad",
          description: "Diseñé e implementé pipelines de datos para automatizar flujos entre múltiples sistemas, mejorando la disponibilidad y consistencia de los datos. Implementé pipelines de web scraping para recolectar, procesar y estructurar datos desde múltiples fuentes de forma automatizada. Diseñé integraciones con +3 APIs externas para sincronizar datos entre sistemas.",
          highlight: "Optimicé procesos operativos, reduciendo aproximadamente un 40–60% el tiempo manual en tareas repetitivas.",
        },
        {
          company: "Product Minds",
          role: "Junior Solution Architect",
          period: "Ene 2024 — Abr 2024",
          description: "Participé en el diseño e implementación de soluciones utilizando React, Node.js y AWS. Colaboré en migraciones cloud y adaptación de sistemas a entornos AWS. Desarrollé dashboards para monitoreo y visualización de métricas operativas.",
          highlight: "Colaboré en la migración de sistemas a AWS y desarrollé dashboards para el monitoreo de métricas operativas, trabajando junto a equipos técnicos y de negocio.",
        },
        {
          company: "Vivatia",
          role: "Backend Developer",
          period: "Sep 2021 — Dic 2023",
          description: "Desarrollé y mantuve aplicaciones web utilizando Java, Angular y SQL. Diseñé y optimicé consultas SQL para procesamiento eficiente de datos. Participé en procesos de despliegue utilizando Git y pipelines CI/CD con Jenkins.",
          highlight: "Más de 2 años manteniendo aplicaciones en producción: optimicé consultas SQL y participé en despliegues automatizados con Jenkins (CI/CD).",
        },
      ],
    },
    skills: {
      title: "Habilidades",
      languages: "Lenguajes",
      frameworks: "Frameworks",
      automation: "Automatización & IA",
      data: "Datos & APIs",
      devops: "Cloud & DevOps",
    },
    n8n: {
      title: "Automatización & n8n",
      subtitle: "Workflows que diseñé e implementé",
      active: "Activo",
      inDevelopment: "En desarrollo",
      viewWorkflow: "Ver workflow",
      problem: "Problema",
      solution: "Solución",
      result: "Resultado",
      screenshotPlaceholder: "",
      addScreenshot: "",
      workflows: [
        {
          name: "AI WhatsApp Assistant",
          subtitle: "Gestión automatizada de turnos y consultas",
          description:
            "Asistente conversacional con IA para automatizar la gestión de turnos y consultas vía WhatsApp. Integraciones con OpenAI, Google Sheets y APIs externas.",
          problem: "El equipo de atención perdía 10+ horas semanales gestionando turnos manualmente vía WhatsApp.",
          solution: "Creé un flujo en n8n con OpenAI que automatiza la gestión de turnos, confirma disponibilidad y agenda.",
          result: "Tiempo de respuesta reducido a segundos. 40% menos carga operativa.",
          metrics: [
            { label: "Turnos automatizados", value: "—" },
            { label: "Respuestas IA", value: "—" },
          ],
        },
        {
          name: "Client Search & Proposal Sender",
          subtitle: "Búsqueda de leads y envío automatizado",
          description:
            "Workflow automatizado para búsqueda de clientes potenciales y envío de propuestas. Pipeline de datos para normalización y procesamiento de información de leads.",
          problem: "El equipo de ventas invertía 5 horas diarias en búsqueda manual de leads y redacción de propuestas.",
          solution: "Pipeline de n8n que busca leads, normaliza datos y envía propuestas automáticas personalizadas.",
          result: "3+ horas diarias ahorradas. 50+ propuestas enviadas semanalmente.",
          metrics: [
            { label: "Leads procesados", value: "—" },
            { label: "Propuestas enviadas", value: "—" },
          ],
        },
        {
          name: "Error Monitoring Dashboard",
          subtitle: "Monitoreo de errores en tiempo real",
          description:
            "Dashboard de monitoreo que recolecta errores de APIs y sistemas, notificando automáticamente a Slack/Telegram para respuesta inmediata.",
          problem: "Los errores en producción se detectaban horas después, causando impacto negativo en usuarios y tiempo de resolución.",
          solution: "Flujo de n8n que monitorea logs, detecta errores y envía alertas inmediatas a canales de Slack/Telegram.",
          result: "En desarrollo. Objetivo: detectar errores de producción en minutos en lugar de horas.",
          metrics: [
            { label: "Errores detectados", value: "—" },
            { label: "Alertas enviadas", value: "—" },
          ],
        },
      ],
    },
    projects: {
      title: "Proyectos Destacados",
      subtitle: "De la idea a producción",
      featured: "Destacado",
      viewLive: "Ver sitio",
      viewSource: "Código",
      previewImage: "Vista previa",
      addImage: "Agregar imagen en /public/projects/",
      impact: "Impacto",
      watchDemo: "Ver demo",
      technicalDetails: "Detalles Técnicos",
      items: [
        {
          name: "Job Scraping & Data Pipeline Platform",
          category: "Ingeniería de Datos / Python",
          impact: "1000+ ofertas procesadas/mes | 80% tiempo reducido en búsqueda manual",
          description: "Plataforma de scraping y procesamiento de datos para recolectar ofertas laborales desde múltiples fuentes. Diseñé e implementé pipelines de datos en Python para normalización, procesamiento y almacenamiento de información, mejorando la disponibilidad, acceso y reutilización de los datos.",
          technicalDetails: {
            ipRotation: "Rotación de IPs con proxy pool para evitar bloqueos",
            frequency: "Ejecución programada cada 6 horas via Cron + Docker",
            errorHandling: "Retry logic con exponential backoff y alertas de fallos",
            storage: "MySQL con índices optimizados para búsquedas rápidas",
          },
          demo: null,
        },
        {
          name: "MenteActiva",
          category: "Proyecto Final / Ingeniería",
          impact: "SUS 84.5/100 (Grado A) con 30 usuarios reales | WCAG 2.2 AA | IA adaptativa <200 ms",
          description: "Plataforma web gamificada de estimulación y seguimiento cognitivo adaptativo para adultos mayores (+60). Simula actividades avanzadas de la vida diaria con dificultad adaptativa mediante IA local (Ollama + Llama 3), cumpliendo WCAG 2.2 AA y la Ley 25.326 de Protección de Datos Personales. Proyecto final de Ingeniería en Informática en UADE, desarrollado junto con Florencia Chao.",
          demo: null,
        },
      ],
    },
    contact: {
      title: "Contacto",
      subtitle: "¿Te interesa trabajar juntos?",
      description:
        "Estoy siempre abierto a nuevas oportunidades, proyectos interesantes y colaboraciones.",
      contactInfo: "Información de contacto",
      educationLang: "Educación & Idiomas",
      linkedin: "LinkedIn",
      github: "GitHub",
      emailMe: "Email",
    },
    footer: {
      builtWith: "Hecho con Next.js + Tailwind.",
    },
  },
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      skills: "Skills",
      n8n: "Automation",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      available: "Available · Remote or hybrid",
      titleEs: "Process Automation Specialist & Backend Developer",
      tagline: "Transforming complex processes into automated, scalable solutions.",
      location: "Buenos Aires, Argentina",
      cta: "Download CV",
      cta2: "View Projects",
      getInTouch: "Get in touch",
      quickIntro: "4+ years of experience · Computer Engineering (UADE)",
      english: "English B1/B2",
    },
    stats: {
      years: "Years of experience",
      timeReduced: "Manual time reduced",
      degree: "Computer Engineering · 2026",
    },
    about: {
      title: "About me",
      summary: `Software Developer with experience in backend development, process optimization, and systems and APIs integration. Specialized in designing and implementing data pipelines and systems that optimize operational processes using Python and JavaScript.`,
      summary2: `
        I have experience in designing and implementing data pipelines, large-scale web scraping, and
        process automation using n8n. I specialize in integrating systems and external APIs,
        always focused on scalability and efficiency.
      `,
      summary3: `
        Currently completing my degree in Computer Engineering at UADE while working on
        automation and backend development projects.
      `,
      whatIDo: "What I do",
      items: [
        "Backend Development",
        "Workflow Automation (n8n)",
        "Data Pipelines & Web Scraping",
        "API Integration",
        "Cloud Solutions (AWS)",
      ],
    },
    experience: {
      title: "Experience",
      subtitle: "My professional journey",
      keyResult: "Key result",
      jobs: [
        {
          company: "Marktube Group",
          role: "Backend & Automation Developer",
          period: "Oct 2024 — Present",
          description: "Designed and implemented data pipelines to automate flows between multiple systems, improving data availability and consistency. Implemented web scraping pipelines to collect, process, and structure data from multiple sources automatically. Designed integrations with 3+ external APIs to synchronize data between systems. Applied agile methodology (Scrum) in two-week sprints.",
          highlight: "Optimized operational processes, reducing approximately 40–60% of manual time on repetitive tasks. Deployed pipelines in Docker containers for production environments.",
        },
        {
          company: "Product Minds",
          role: "Junior Solution Architect",
          period: "Jan 2024 — Apr 2024",
          description: "Participated in the design and implementation of solutions using React, Node.js, and AWS. Collaborated on cloud migrations and system adaptation to AWS environments. Developed dashboards for monitoring and visualization of operational metrics. Collaborative work with multidisciplinary teams following agile practices.",
          highlight: "Contributed to migrating systems to AWS and built dashboards to monitor operational metrics, working alongside technical and business teams.",
        },
        {
          company: "Vivatia",
          role: "Backend Developer",
          period: "Sep 2021 — Dec 2023",
          description: "Developed and maintained web applications using Java, Angular, and SQL. Designed and optimized SQL queries for efficient data processing. Participated in deployment processes using Git and CI/CD pipelines with Jenkins. Team collaboration following agile methodology.",
          highlight: "2+ years maintaining production applications: optimized SQL queries and took part in automated deployments with Jenkins (CI/CD).",
        },
      ],
    },
    skills: {
      title: "Skills",
      languages: "Languages",
      frameworks: "Frameworks",
      automation: "Automation & AI",
      data: "Data & APIs",
      devops: "Cloud & DevOps",
    },
    n8n: {
      title: "Automation & n8n",
      subtitle: "Workflows I designed and implemented",
      active: "Active",
      inDevelopment: "In development",
      viewWorkflow: "View workflow",
      problem: "Problem",
      solution: "Solution",
      result: "Result",
      screenshotPlaceholder: "",
      addScreenshot: "",
      workflows: [
        {
          name: "AI WhatsApp Assistant",
          subtitle: "Automated appointment and inquiry management",
          description:
            "AI-powered conversational assistant to automate appointment scheduling and inquiries via WhatsApp. Integrations with OpenAI, Google Sheets, and external APIs.",
          problem: "The support team was spending 10+ hours per week managing appointments manually via WhatsApp.",
          solution: "Created an n8n flow with OpenAI that automates appointment management, checks availability, and schedules.",
          result: "Response time reduced to seconds. 40% less operational load.",
          metrics: [
            { label: "Automated appointments", value: "—" },
            { label: "AI responses", value: "—" },
          ],
        },
        {
          name: "Client Search & Proposal Sender",
          subtitle: "Automated lead search and proposal sending",
          description:
            "Automated workflow for searching potential clients and sending proposals. Data pipeline for normalization and processing of lead information.",
          problem: "The sales team spent 5 hours daily on manual lead search and proposal writing.",
          solution: "n8n pipeline that searches leads, normalizes data, and sends personalized automated proposals.",
          result: "3+ hours saved daily. 50+ proposals sent weekly.",
          metrics: [
            { label: "Leads processed", value: "—" },
            { label: "Proposals sent", value: "—" },
          ],
        },
        {
          name: "Error Monitoring Dashboard",
          subtitle: "Real-time error monitoring",
          description:
            "Monitoring dashboard that collects errors from APIs and systems, automatically notifying Slack/Telegram for immediate response.",
          problem: "Production errors were detected hours later, causing negative impact on users and resolution time.",
          solution: "n8n flow that monitors logs, detects errors, and sends immediate alerts to Slack/Telegram channels.",
          result: "In development. Goal: detect production errors in minutes instead of hours.",
          metrics: [
            { label: "Errors detected", value: "—" },
            { label: "Alerts sent", value: "—" },
          ],
        },
      ],
    },
    projects: {
      title: "Featured Projects",
      subtitle: "From idea to production",
      featured: "Featured",
      viewLive: "View live",
      viewSource: "Source",
      previewImage: "Preview image",
      addImage: "Add image in /public/projects/",
      impact: "Impact",
      watchDemo: "Watch demo",
      technicalDetails: "Technical Details",
      items: [
        {
          name: "Job Scraping & Data Pipeline Platform",
          category: "Data Engineering / Python",
          impact: "1000+ job offers processed/mo | 80% time reduced in manual search",
          description: "Scraping and data processing platform to collect job offers from multiple sources. Designed and implemented data pipelines in Python for normalization, processing, and storage of information, improving data availability, access, and reusability.",
          technicalDetails: {
            ipRotation: "IP rotation with proxy pool to avoid blocking",
            frequency: "Scheduled execution every 6 hours via Cron + Docker",
            errorHandling: "Retry logic with exponential backoff and failure alerts",
            storage: "MySQL with optimized indexes for fast searches",
          },
          demo: null,
        },
        {
          name: "MenteActiva",
          category: "Final Project / Engineering",
          impact: "SUS 84.5/100 (Grade A) with 30 real users | WCAG 2.2 AA | Adaptive AI <200 ms",
          description: "Gamified web platform for adaptive cognitive stimulation and monitoring for older adults (60+). Simulates advanced activities of daily living with AI-driven adaptive difficulty (Ollama + Llama 3), meeting WCAG 2.2 AA and Argentina's Data Protection Law (25.326). Computer Engineering final project at UADE, developed together with Florencia Chao.",
          demo: null,
        },
      ],
    },
    contact: {
      title: "Get in touch",
      subtitle: "Interested in working together?",
      description:
        "I'm always open to new opportunities, interesting projects, and collaborations.",
      contactInfo: "Contact information",
      educationLang: "Education & Languages",
      linkedin: "LinkedIn",
      github: "GitHub",
      emailMe: "Email me",
    },
    footer: {
      builtWith: "Built with Next.js + Tailwind.",
    },
  },
};

export type Lang = "es" | "en";
export type TranslationKey = typeof translations.es;