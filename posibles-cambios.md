# Plan de Cambios — Portfolio Federico Gewisgold

Basado en las 4 recomendaciones del reclutador IT, hay **11 cambios organizados en 4 fases**:

---

## Fase 1 — Hero más fuerte (Prioridad ALTA)

| # | Cambio | Archivo a modificar | Detalle |
|---|---|---|---|
| 1 | **Subtítulo dual** | `config/content.ts` | Agregar versión en español: "Desarrollador Backend & Automation" |
| 2 | **Stats más impactantes** | `config/content.ts` | Reemplazar stats actuales por métricas con impacto real (ej: "40–60% tiempo manual reducido", "3+ APIs integradas") |
| 3 | **CTA para recluiters** | `components/Hero.tsx` | Cambiar "View my work" → "Descargar CV" (con link a PDF en /public) |

---

## Fase 2 — Sección Problem → Solution → Result (Prioridad ALTA)

| # | Cambio | Archivo a modificar | Detalle |
|---|---|---|---|
| 4 | **Formatear n8n workflows** | `config/content.ts` + `N8nShowcase.tsx` | Agregar campos `problem`, `solution`, `result` a cada workflow |
| 5 | **Cards con formato visual** | `N8nShowcase.tsx` | Mostrar: Problema → Solución → Resultado con badges de color |

---

## Fase 3 — Contenido estratégico (Prioridad MEDIA)

| # | Cambio | Archivo a modificar | Detalle |
|---|---|---|---|
| 6 | **Métricas en experiencia** | `config/content.ts` | Ya está ✓ — el highlight ya muestra el impacto (40–60%) |
| 7 | **SEO keywords** | `config/content.ts` | Agregar: CI/CD, Docker, metodología ágil en experience |
| 8 | **Destacar inglés B1/B2** | `components/Contact.tsx` | Ya está ✓ — aparece en idiomas |
| 9 | **Education status** | `config/content.ts` | Cambiar "En curso" → "Tramo final — Graduación: Dic 2026" |

---

## Fase 4 — Enhancements UX/UI (Prioridad BAJA)

| # | Cambio | Archivo a modificar | Detalle |
|---|---|---|---|
| 10 | **Botón language switch** | `Navbar.tsx` | Toggle ES/EN en navbar (requiere i18n o estado simple) |
| 11 | **Agregar third workflow** | `config/content.ts` + `N8nShowcase.tsx` | Dashboard de monitoreo (error tracking → Slack/Telegram) — lo armás en n8n primero y después lo sumamos |

---

## Recomendaciones del Reclutador IT (documento original)

### 1. Elementos imprescindibles de tu CV para el Portafolio

- **Métricas de Impacto**: En Marktube mencionás una reducción del 40–60% en tiempo manual. No digas solo "hice automatizaciones", decí "ahorré X horas/dinero mediante la automatización".
- **Especialización Clara**: Tu perfil se define como Backend & Automation. Asegúrate de que el Hero diga exactamente eso en inglés y español.
- **El Proyecto de IA y WhatsApp**: Este proyecto es tendencia global. Debe tener un lugar privilegiado, con un video corto demostrando cómo el asistente gestiona un turno en tiempo real.

### 2. Análisis de Mejora (Perspectiva Reclutador IT)

- **Europa**: Valoran arquitectura y calidad del código. Añade enlaces directos al código en GitHub de tus pipelines de datos y menciona metodología ágil o CI/CD (Jenkins/Git).
- **Argentina**: Se valora mucho la versatilidad y resolución rápida de problemas operativos. Resalta tu capacidad de integrar sistemas diversos (APIs, SQL, NoSQL).
- **Certificaciones y Educación**: Indica claramente que estás en el tramo final de la Ingeniería en Informática en la UADE.
- **Idiomas**: Si buscás en Europa, destacar tu Inglés B1/B2. Si podés, añadí un botón para cambiar el idioma del portafolio a inglés.

### 3. Ideas para agregar (Enfoque en n8n y Automatización)

- **Dashboard de Monitoreo**: Un flujo de n8n que recolecte errores de una API y los envíe a un canal de Slack o Telegram.
- **Pipeline de Enriquecimiento de Leads**: Un flujo que tome un email, busque información en LinkedIn y guarde un perfil completo en una base de datos.
- **Sección de "Problema vs. Solución"**: En lugar de solo mostrar capturas de pantalla, usa este formato:

```
Problema: El equipo de ventas perdía 10 horas semanales cargando datos.
Solución: Creé un flujo en n8n que sincroniza automáticamente Google Sheets con el CRM.
Resultado: Error humano reducido a cero.
```

### 4. Recomendaciones Técnicas para la Web

- **Optimización de Carga**: Al estar en Vercel, asegúrate de que las imágenes de tus proyectos estén comprimidas. Un portafolio lento es una "red flag" para un desarrollador backend.
- **Pruebas de concepto (PoC)**: Si podés, dejá una versión funcional de tu asistente de citas o de tu scraper de empleos para que el reclutador pueda "jugar" con la herramienta.
- **Stack Tecnológico Visual**: Usá iconos claros para Python, AWS, Docker y n8n. Son las "keywords" que los algoritmos de selección y los reclutadores técnicos buscan primero.

---

## Imágenes necesarias (pendientes)

| Ubicación | Para qué | Cómo |
|---|---|---|
| `/public/workflows/whatsapp-preview.png` | Card de AI WhatsApp Assistant | Screenshot del workflow en n8n |
| `/public/workflows/client-search-preview.png` | Card de Client Search | Screenshot del workflow en n8n |
| `/public/projects/whatsapp-project.png` | Project card del WhatsApp | Demo o screenshot de la app |
| `/public/projects/job-scraping-project.png` | Project card del Job Scraping | Screenshot de la plataforma |
| `/public/favicon.ico` | Favicon del sitio | Tu logo o iniciales |
| `/public/Federico_Gewisgold_CV.pdf` | Botón "Descargar CV" | Tu CV en PDF |

---

*Documento creado: 9 de Mayo 2026*
*Última actualización pendiente — ejecutar cambios cuando estén aprobados*