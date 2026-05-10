# Portfolio - Federico Gewisgold

A clean, minimal portfolio showcasing backend development, automation workflows, and technical expertise.

## Tech Stack

- **Next.js 15** + TypeScript + App Router
- **Tailwind CSS** for styling
- **Lucide React** for icons

## Sections

1. **Hero** — Name, title, tagline
2. **About** — Professional summary
3. **Experience** — 3 roles timeline
4. **Skills** — Tech stack grid
5. **Automation** — n8n workflow showcase
6. **Projects** — Featured projects
7. **Contact** — Email, phone, LinkedIn

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deployments.

## Adding n8n Workflow Screenshots

1. Add your workflow screenshot to `/public`
2. Update `config/content.ts` → `n8nWorkflows[].placeholder`
3. Update the image display in `components/N8nShowcase.tsx`

## Adding GitHub Repos

1. Update `config/content.ts` → add new project entries in `projects` array
2. Or add a new section linking to `github.com/Fedegewis`