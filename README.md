# Pedro Alves — portfolio

Single-page portfolio in English, built with Next.js App Router, React and TypeScript. Editorial black-and-white design with local technology marks. No unnecessary backend or database.

## Run locally

Requirements: Node.js 22.16+ and npm. From the project directory:

```bash
npm install
npm run dev
```

Open http://localhost:3000. On the first install, npm generates `package-lock.json`; review and commit it. Future installations and CI should use `npm ci`.

### Import the upstream brand marks

```bash
npm run assets:sync
npm run assets:check
```

All 31 technologies already have local marks. This optional operation refreshes Hermes Agent and OpenClaw from upstream and Java/AWS from Devicon. Inspect the resulting SVGs and commit them. The website uses local files only. Hermes currently uses an antialiased raster rendition of the LobeHub brand SVG, embedded in SVG; OpenClaw uses its static upstream favicon; Odysseus uses the upstream tray mark. See `docs/BRANDS.md`.

### Configure contact and publication

Copy `.env.example` to `.env.local` (`Copy-Item .env.example .env.local` in PowerShell). Set `NEXT_PUBLIC_CONTACT_EMAIL` to your public address; no address was assumed. Set `NEXT_PUBLIC_SITE_URL` to the real origin. When the content is ready, set `NEXT_PUBLIC_SITE_INDEXABLE=true` to enable indexing. Draft mode is the default; robots rules are not access control.

### Quality gates

```bash
npm run assets:check
npm run check
npx playwright install chromium
npm run test:e2e
```

`check` runs ESLint, strict TypeScript checking, Node unit tests and the production build. The Playwright suite covers responsive layout, contact links, keyboard navigation and icon loading. The initial offline handoff executed the Node tests but could not install Next.js dependencies, run the actual Next.js build or run its Playwright tests; see `docs/VALIDATION.md`.

## Editing

- `src/content/profile.ts`: identity, shared professional stack and bilingual About / experience content.
- `src/content/translations.ts`: English and Brazilian Portuguese interface strings.
- `src/app/[locale]/`: static locale routes, document language, localized metadata and SEO alternates.
- `src/content/projects.ts`: add/reorder real projects; the three current project visuals are concepts, not product screenshots. Replace SVGs under `public/projects/` with verified screenshots when available. Update `visualLabel` and `visualAlt` accordingly.
- `src/content/toolkit.json`: the five approved categories. Each technology has a stable ID and a practice/roadmap marker. The section explicitly describes the roadmap; review markers before publishing and never imply mastery that has not been demonstrated.
- `src/app/globals.css`: visual tokens, layout and responsive styling.
- `docs/PROJECTS.md`: proposed scope and validation criteria for the two new planned projects.
- `docs/ARCHITECTURE.md`: system design, tradeoffs and extension strategy.
- `AGENTS.md`: maintenance instructions for Codex or another coding assistant.

## Deploy

Import the repository into Vercel, choose the detected Next.js preset and configure the environment variables. Run the quality gates before deployment. No secrets or API keys are required. Do not publish real employer screenshots or internal data.

## Languages

`/` redirects to `/en`. `/pt-BR` is the fully localized Brazilian Portuguese route. The header switches between both routes and preserves the current section hash on normal clicks. Shared project and technology identities are not duplicated; project-specific copy and UI labels are localized. Both versions have localized metadata, document language and sitemap alternates. The two new projects are labeled planned and have no fabricated repository or demo links. MySQL remains in the learning roadmap, not in the professional stack.
