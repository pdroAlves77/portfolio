# Validation — bilingual revision (0.2.0)

- Updated the existing Next.js source; no dependency changes. English and Brazilian Portuguese use server-rendered locale routes, localized catalogs and shared components. The previous 31 local brand assets are preserved.
- `npm test`: 11 tests passed (locale and project consistency, professional stack correction, local assets, contact and keyboard helpers).
- `npm run assets:check`: passed for all 31 technology marks. All three projects have localized illustrative assets.
- All TypeScript sources passed syntax-only transpilation with the installed TypeScript compiler. This is not a dependency-aware typecheck.
- Generated a standalone offline preview from the actual JSX component markup and CSS, with a small preview-specific interaction script. Loaded this preview into Chromium with Playwright and tested both languages at 1440, 900, 768, 390 and 320 px: locale switching, 3 project sections, local project images, all 5 technology tabs and logos, keyboard Home/End and no horizontal overflow or page errors. Reviewed desktop and mobile screenshots. This is not a Next.js build or a real application E2E run.
- npm registry DNS remains blocked (`EAI_AGAIN`); dependencies and package lockfile are not installed/generated. Actual Next.js build, complete TypeScript and ESLint checks, locale routing/SEO integration and app-level Playwright tests are pending. The new E2E tests cover the real locale links and fragment navigation once dependencies are installed.
- Confirm the public email and domain before publishing. The two new projects are explicitly planned; do not present diagrams as real screenshots or remove planned status until work exists. Employment copy distinguishes hands-on work from technologies present in the environment. No confidential client data included.

Run the commands in README in a network-enabled local environment before deployment.
