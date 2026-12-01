# UtilityKit (toolkit-page)

A browser-first toolkit hosted as static Astro output on Cloudflare Pages. Phase 3 includes three text tools and three data tools. Six additional utilities are planned.

## Local setup
Use Node.js 22 LTS (at least 22.12).
```sh
npm install
npm run dev
npm run check
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```
Generate and commit package-lock.json after dependency installation has been verified; then use npm ci in CI and local reproducible installs. This initial scaffold does not include a generated lockfile.

See [architecture](docs/ARCHITECTURE.md), [development](docs/DEVELOPMENT.md), [deployment](docs/DEPLOYMENT.md), [roadmap](docs/ROADMAP.md) and [tool standards](docs/TOOL-STANDARDS.md).

## Text utilities
Text is processed in the browser. Word counts use whitespace-separated tokens; character counts use Unicode code points, not grapheme clusters. Case conversion uses simple Unicode-aware rules, not linguistic title casing. Text Cleaner normalizes line endings to LF. Inputs are not stored.

## Data utilities
JSON formatting/minification uses native JSON parsing (large numbers follow JavaScript precision). CSV uses Papa Parse, requires unique nonblank headers and equal row widths, preserves strings, supports delimiter selection, UTF-8 files up to 5 MiB and 50-row previews. Processing and downloads are local.
