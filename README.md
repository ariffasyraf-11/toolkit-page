# UtilityKit (toolkit-page)

A browser-first toolkit hosted as static Astro output on Cloudflare Pages. Phase 1 provides a foundation and searchable directory, not working utilities.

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
