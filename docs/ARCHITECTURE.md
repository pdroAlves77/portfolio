# Architecture and system design

## Goals

A maintainable, accessible, content-driven portfolio with fast initial rendering, local assets and an easy path for adding future projects. Avoid speculative infrastructure: this site has no user accounts, private state, CRUD operations, API keys or persistence requirements.

## Component and deployment diagram

```mermaid
flowchart TD
  Visitor[Visitor / Browser] --> CDN[Vercel edge / cached output]
  CDN --> Page[Next.js App Router / static locale routes]
  Page --> Layout[Header + layout + metadata]
  Page --> Sections[Hero / Work / About / Experience / Contact]
  Page --> Toolkit[Server toolkit section]
  Sections --> Content[Typed profile and projects]
  Toolkit --> Catalog[Toolkit JSON + local asset resolver]
  Toolkit --> Tabs[Client-only accessible tabs]
  Tabs --> Assets[Local SVG marks]
  Sections --> Assets
  Contact[Contact links] --> External[Email / LinkedIn / GitHub]
```

Content is read locally during rendering. The toolkit resolver runs server-side and substitutes a local neutral icon when an upstream logo has not been imported. The browser only receives serializable technology metadata, not filesystem access. Toolkit selection is the only local React state; the language switch uses native locale links and a small client handler to preserve the URL fragment. No third-party network request is needed to display the page.

## Boundaries

```text
src/
  app/                       routing, metadata, global CSS, robots/sitemap
  components/
    layout/                  shared navigation
    ui/                      composable section headings, links, arrow
  content/                   profile, projects, toolkit catalog
  features/portfolio/
    components/              feature presentation and toolkit interaction
    model.ts                 typed toolkit contract
    toolkit.ts               server-only local asset resolution
  lib/                       pure navigation and contact validation helpers
public/                      local brand marks and project visuals
scripts/                     explicit asset checks/imports
tests/                      pure unit checks and browser regression specs
docs/                       design decisions and validation notes
```

Dependency direction: app -> feature and shared UI -> content/model and pure helpers. Shared UI does not import project content. Content is independent from React. `ToolkitTabs` owns transient selection state locally; no global state library or React Context is needed. Data structures use stable IDs rather than array indices as React keys.

## Decision records

| Decision | Why | Tradeoff |
|---|---|---|
| Next.js App Router, React, TypeScript | Familiar stack, static rendering, typed content, built-in SEO conventions | Framework dependency; keep client boundary small |
| CSS variables + semantic component classes | Explicit contrast, minimal dependencies, no Tailwind requirement | Maintain CSS ownership via documented class names |
| Local content, not CMS | One author, infrequent edits, version-controlled history | Edit and deploy to publish; add CMS only if editorial workflow requires it |
| Local SVG assets | Predictable logos without CDN failures | Maintain asset provenance; optional import step for new brands |
| No backend or database | No business need for a server beyond framework rendering | A future contact form needs validation, spam prevention and privacy review |
| Native links and ARIA tabs | Straightforward navigation and accessible keyboard interaction | Test responsive and keyboard states |
| No client animation library | CSS transitions and reduced-motion support suffice | Add animation only for a concrete UX benefit |

## Quality and security

Strict typing, ESLint, content/asset validation, unit tests and Playwright coverage. Use a generated lockfile, review npm advisories, commit the lock and run CI before publishing. Explicit security response headers, no `dangerouslySetInnerHTML`, no secrets, no trackers, and no third-party scripts. Configure a Content Security Policy as a deployment-specific enhancement if new external services are introduced; don't claim strict CSP is implemented. Contact uses normal mailto/HTTPS links, with `noopener noreferrer` on external tabs. Metadata, sitemap and robots are configurable. Robots is not access control.

## Evolution

Add a project with both locale copies in `src/content/projects.ts`; the UI iterates over localized content. If longer case studies become necessary, introduce `/work/[slug]` with static params and dedicated typed content instead of adding route scaffolding now. Add a backend only for requirements that justify it. Consider a CMS only when editing source files becomes a real bottleneck. Replace illustrative assets with real approved project images.

## Internationalization decision

Use `/en` and `/pt-BR` under a dynamic root layout with static params and an English default redirect. Server-render both languages; no duplicated page trees, client translation bundle, machine translation API, global locale context or cookie is needed. `Locale` is validated at the route boundary; typed content catalogs provide complete translations. The header uses ordinary links with localized document navigation. A small client enhancement preserves the section hash and query. The canonical and hreflang metadata are derived per locale when the public URL is configured; sitemap lists both versions. This is appropriate for a small bilingual portfolio and allows deep links to be shared independently.
