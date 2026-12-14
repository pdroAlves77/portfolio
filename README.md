# Pedro Alves | Portfolio

[English](https://portfolio-tau-two-xx9jy0iqnr.vercel.app/en) · [Português do Brasil](https://portfolio-tau-two-xx9jy0iqnr.vercel.app/pt-BR)

My software engineering portfolio, built with Next.js, React, and TypeScript. It covers the work I do on interfaces for reviewing and editing data, the projects I can show, and what I’m building next.

Mundo Pet is a working appointment prototype that stores bookings in the same browser. The payments platform and the AI project are concepts; their images are illustrations, not screenshots from working products.

## Run locally

Requires Node.js 22.16+ and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The root redirects to `/en`; the Brazilian Portuguese version is at `/pt-BR`.

## Update the site

- [Profile and experience](src/content/profile.ts), [projects](src/content/projects.ts), and [translations](src/content/translations.ts) live in `src/content/`.
- [Toolkit](src/content/toolkit.json) distinguishes tools used in practice from topics on my learning roadmap.
- Project visuals are in [public/projects](public/projects). Update the image label and alt text when replacing an illustration with a real screenshot.
- See [architecture](docs/ARCHITECTURE.md), [project scope](docs/PROJECTS.md), and [brand assets](docs/BRANDS.md) for details. `npm run assets:sync` is optional; the site uses local assets.

## Checks

```sh
npm run assets:check
npm run check
npx playwright install chromium
npm run test:e2e
```

`npm run check` runs lint, type checking, unit tests, and the production build. Playwright covers navigation, responsive layouts, and the language switch. See [validation notes](docs/VALIDATION.md).

## Deployment

The `main` branch deploys to Vercel using the Next.js preset. No database or API keys are required. See [`.env.example`](.env.example) for the public contact address, canonical site URL, and indexing switch. The public email is optional; the indexing switch does not restrict who can open the site.
