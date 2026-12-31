# Atelier Solen

An editorial-style digital brochure for Atelier Solen, a fictional architectural lighting and bespoke luminaire studio. The site presents the studio's design philosophy, selected work, services, materials, process, collaborator testimonials, and commission inquiry options.

## Features

- Responsive, single-page brochure with section navigation and active-section indication.
- Project gallery with category filters and detailed project dialogs, including previous/next navigation.
- Expandable service descriptions with inquiry links.
- Material swatches, studio process, and testimonial carousel.
- Commission inquiry drawer with service and budget selections, plus a contact form in the page.
- Local-only form interactions: submissions show an on-screen confirmation but are not sent to a server. The footer dispatch form behaves the same way.
- Project photography is bundled locally from `src/assets`.

## Requirements

- Node.js and npm (use a current Node.js release compatible with Vite 6).

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite to view the brochure.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Run TypeScript project checks and create a production build in `dist/`. |
| `npm run preview` | Serve the production build locally for preview. Run `npm run build` first. |

## Project structure

```text
src/
  assets/       Local project and hero photography
  components/   Page sections, project dialog, and inquiry drawer
  data/         Brochure content for projects, services, materials, and testimonials
  hooks/        Viewport and active-section behavior
  App.tsx       Page composition and shared interaction state
  index.css     Tailwind theme and global styles
  main.tsx      React application entry point
```

Most brochure copy and structured content lives in [`src/data/brochureData.ts`](src/data/brochureData.ts); shared content shapes are defined in [`src/types.ts`](src/types.ts). Replace those entries and the bundled images to adapt the sample brochure.

## Technology

React 19, TypeScript, Vite 6, Tailwind CSS 4, and Lucide icons.

## Scope

This repository contains a front-end brochure concept. It does not include an API, database, email delivery, or newsletter service; inquiry and subscription confirmations are demo interactions only.
