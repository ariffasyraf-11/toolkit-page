# UtilityKit (toolkit-page)

A browser-first toolkit designed for static Astro deployment on Cloudflare Pages. Phase 5 includes all 12 MVP tools across four categories.

## Live application

[Open UtilityKit](https://toolkit-page-2pr.pages.dev) — owner-confirmed Cloudflare Pages address. This is the sole committed literal production URL; the live release acceptance status is tracked separately. See [deployment configuration policy](docs/DEPLOYMENT.md#deployment-configuration-policy).

## Local setup
Use Node.js 22 (at least 22.23.4; match the committed lockfile).
```sh
npm ci
npm run dev
npm run check
npm run lint
npm test
npm run build
npx playwright install chromium firefox webkit
npm run test:e2e
```
The npm-generated package-lock.json is committed. Use npm ci for reproducible installs; update the lockfile only with intentional dependency changes.

See [architecture](docs/ARCHITECTURE.md), [development](docs/DEVELOPMENT.md), [deployment](docs/DEPLOYMENT.md), [roadmap](docs/ROADMAP.md) and [tool standards](docs/TOOL-STANDARDS.md).

## Dependency management

Use `npm ci` for a fresh clone, clean reinstall or after pulling a changed lockfile. It installs the committed versions without rewriting the lockfile. Use `npm install <package>` or `npm install -D <package>` when intentionally adding dependencies; `npm update` and `npm uninstall <package>` are also supported. Review and commit both package.json and package-lock.json when changed, then run audit and tests. Normal local development only needs `npm run dev` after installation.

## Text utilities
Text is processed in the browser. Word counts use whitespace-separated tokens; character counts use Unicode code points, not grapheme clusters. Case conversion uses simple Unicode-aware rules, not linguistic title casing. Text Cleaner normalizes line endings to LF. Live text inputs are limited to 256 KiB UTF-8. Inputs are not stored.

## Data utilities
JSON formatting/minification uses native JSON parsing (large numbers follow JavaScript precision). CSV uses Papa Parse, requires unique nonblank headers and equal row widths, preserves strings, supports delimiter selection, UTF-8 files up to 5 MiB, 500 CSV columns, 100,000 data rows and 50-row CSV Viewer previews. Generated text output is bounded at 10,485,760 UTF-16 code units after serialization. JSON rejects nonfinite numeric results; large integers and duplicate keys retain native JavaScript limitations. Processing and downloads are local.

## Generators
QR codes use qrcode and support PNG download at 256, 512 or 1024 pixels. Passwords use rejection-sampled Web Crypto randomness, 8–128 characters and selected character groups. UUIDs use crypto.randomUUID (1–100 per batch). Secure contexts are required for browser crypto features. No generated values are persisted.

## Developer utilities
Base64 supports standard padded UTF-8 text (not binary file conversion); URL tools support component and full URI modes, not form-urlencoded plus conversion. SHA-256 and SHA-512 support text or files up to 5 MiB using Web Crypto in secure contexts. Hashing and encoding are not encryption. No new dependencies are required for these utilities.

## External dependencies and APIs
See [external dependency and API register](docs/EXTERNAL-DEPENDENCIES.md) for the audited package inventory, browser APIs, infrastructure and release controls. No remote utility-processing API is configured.

## User experience (Phase 6)
Search and filter all 12 utilities, save favorites, revisit recent tools and select a light, dark or system theme. Only preference metadata is stored locally. See [user experience](docs/USER-EXPERIENCE.md).

## Release candidate (Phase 7)
See [release checklist](docs/RELEASE.md) and [deployment guide](docs/DEPLOYMENT.md). Run npm run build and npm run release:check. Set SITE_URL only to the verified production HTTPS origin. No release tag or live deployment is assumed.

See [dependency security review](docs/SECURITY-REVIEW.md) for the Phase 7 audit and remediation status.

The maintainer merged the validated Phase 7 release candidate into main after workflow #14 passed. This is not final public release acceptance. Remaining license, maintenance, hosting and quality checks are tracked in [RELEASE.md](docs/RELEASE.md). No final version tag is created by the RC merge.

## Source copyright and third-party software
Original UtilityKit source retains existing copyright. No new open-source license is granted. Third-party software remains subject to its own license terms. Production builds generate third-party notices; see [licensing review](docs/LICENSE-COMPLIANCE.md).

## Browser validation
Standard `npm run test:e2e` runs the balanced five-environment suite (69 executions). Full release validation runs all 175: PowerShell `$env:UTILITYKIT_EXTENDED='true'; npm run test:e2e` (then remove the environment variable); POSIX `UTILITYKIT_EXTENDED=true npm run test:e2e`. See [accessibility](docs/ACCESSIBILITY.md) and [release requirements](docs/RELEASE.md).

## Production readiness
See [deployment](docs/DEPLOYMENT.md) for static SEO/header checks, provisional build budgets, operator-run live checks and optional browser lab measurements. The public deployment is linked below; CI uses a reserved synthetic origin. Custom domain/DNS, Workers migration, storage and other optional infrastructure are out of scope; see the deployment guide. Actual deployment acceptance remains separate.
