# Pedro Alves | Portfolio

[English](https://portfolio-tau-two-xx9jy0iqnr.vercel.app/en) · [Português do Brasil](https://portfolio-tau-two-xx9jy0iqnr.vercel.app/pt-BR)

My portfolio as a software developer. It brings together the interfaces I build for reviewing and editing data at work and the projects I use to practice backend development. Built with Next.js, React, and TypeScript.

## Projects

- **[Mundo Pet](https://github.com/pdroAlves77/agendamento-pet):** a pet shop booking prototype that checks for conflicting appointments and saves bookings in the browser.
- **[Billing System](https://github.com/pdroAlves77/billing-system):** a charge tracking project with a local Java 21, Spring Boot, and PostgreSQL backend. The [public demo](https://billing-system-demo-xi.vercel.app/) runs separately in the browser and uses simulated charges.
- **Enterprise AI Copilot:** a planned assistant for searching internal documents and answering questions with sources. The portfolio shows a concept, not a live demo.

## Run locally

Requires Node.js 22.16+ and npm.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The site opens in English by default; Brazilian Portuguese is at `/pt-BR`.

## Check changes

```bash
npm run assets:check
npm run check
npx playwright install chromium
npm run test:e2e
```

`npm run check` runs linting, type checking, unit tests, and the production build. Playwright covers navigation, responsive layouts, and language switching.

## Content and deployment

Edit profile, project, and translation content in [`src/content/`](src/content/). Project images live in [`public/projects/`](public/projects/).

The `main` branch deploys to Vercel. The portfolio itself needs no database or API keys. See [`.env.example`](.env.example) for optional site settings.
