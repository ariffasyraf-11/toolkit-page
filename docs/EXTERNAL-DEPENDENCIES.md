# External dependencies, integrations and API register

## Current baseline (Phase 7.1 merged)
Node 22 (minimum 22.13), Astro 7.4.14, React 19.3.1, Vitest 5.1.2, ESLint 10.16.0, typescript-eslint 8.74.0; exact versions in package-lock.json. CI uses checkout/setup-node v5, upload-artifact v6 and npm ci --engine-strict. Workflow #19 passed, PR #8 merged. Historical tables below are not current installation instructions. Phase 7.2 adds build distribution evidence and notices, with no new npm packages or runtime APIs.

Audit baseline: Phase 5 commit 538e0bc417625d4ead4ff6fca97df093c1ce587d, 1 December 2026. Scope: tracked application source, package manifest, build configuration and CI. This is a static source audit, not a runtime network trace, security scan, license verification or transitive dependency inventory.

## External services and infrastructure

| Service | Purpose | Status | User input transmitted? |
| --- | --- | --- | --- |
| GitHub | Source repository and pull requests | Used | No tool input |
| GitHub Actions | Install, check, lint, test and build | Configured | No live user input |
| npm registry (or configured registry) | Dependency installation at build time | Required for installs | No live user input |
| Playwright browser distribution and OS package repositories | CI Chromium and system dependencies | Used by CI install step | No live user input |
| Cloudflare Pages | Static hosting and optional branch previews | Planned; connection/deployment unverified | Ordinary hosting request metadata; no tool payload sent by application code |

No external REST/GraphQL API, remote conversion service, authentication, payment, analytics, third-party font or CDN script, database, storage binding, API secret or environment variable is configured in the reviewed source. Hosting providers may independently log requests. Build tools may have their own telemetry or network behavior; not audited here.

## Declared application packages

These are manifest ranges, not verified installed versions. Framework packages are bundled/build dependencies, not remote APIs.

| Package | Range | Phase | Purpose |
| --- | --- | --- | --- |
| astro | ^6.0.0 | 1 | Static framework |
| @astrojs/react | ^5.0.0 | 1 | React integration |
| react | ^19.0.0 | 1 | Interactive UI |
| react-dom | ^19.0.0 | 1 | React rendering |
| tailwindcss | ^4.0.0 | 1 | Styling |
| @tailwindcss/vite | ^4.0.0 | 1 | Vite build plugin |
| papaparse | ^5.5.3 | 3 | Local CSV parser |
| qrcode | ^1.5.4 | 4 | Local QR generator |

References: [Astro](https://docs.astro.build/), [React](https://react.dev/), [Tailwind](https://tailwindcss.com/), [Papa Parse](https://www.papaparse.com/docs), [qrcode](https://github.com/soldair/node-qrcode).

## Development packages and plugins

| Package | Range | Purpose |
| --- | --- | --- |
| @astrojs/check | ^0.9.0 | Astro type checks |
| typescript | ~5.9.0 | Type checking |
| @types/react | ^19.0.0 | React types |
| @types/react-dom | ^19.0.0 | React DOM types |
| vitest | ^3.2.0 | Unit tests |
| @playwright/test | ^1.51.0 | Browser tests |
| eslint | ^9.0.0 | Lint |
| typescript-eslint | ^8.0.0 | TypeScript lint plugin |
| prettier | ^3.0.0 | Formatting |
| prettier-plugin-astro | ^0.14.0 | Astro formatter plugin |
| @types/papaparse | ^5.3.16 | CSV library types |
| @types/qrcode | ^1.5.5 | QR library types |

Node 22 (minimum 22.12), npm, Vite (through Astro), GitHub Actions checkout@v4 and setup-node@v4, ubuntu-latest runner and Chromium are used for development/build/CI. No shadcn/ui, Lucide, Wrangler, Cloudflare SSR adapter or other proposed packages are currently declared.

## Utility processing map

| Phase | Utility | Processing mechanism |
| --- | --- | --- |
| 2 | Word Counter | Native JavaScript string/array/regex operations |
| 2 | Case Converter | Native JavaScript Unicode case/regex operations |
| 2 | Text Cleaner | Native JavaScript string/regex operations |
| 3 | JSON Formatter | JSON.parse/stringify |
| 3 | CSV Viewer | Papa.parse on local text |
| 3 | CSV to JSON | Papa.parse and JSON.stringify |
| 4 | QR Code Generator | qrcode.toDataURL |
| 4 | Password Generator | crypto.getRandomValues |
| 4 | UUID Generator | crypto.randomUUID |
| 5 | Base64 Encoder / Decoder | TextEncoder, TextDecoder, btoa, atob |
| 5 | URL Encoder / Decoder | encodeURI/decodeURI, encodeURIComponent/decodeURIComponent |
| 5 | Hash Generator | crypto.subtle.digest (SHA-256/SHA-512), TextEncoder, File.arrayBuffer |

Shared browser APIs: File.text/arrayBuffer for user-selected local files; Blob, URL.createObjectURL/revokeObjectURL and DOM anchor download for local exports; navigator.clipboard.writeText for user-triggered copying; setTimeout for URL cleanup. Clipboard access, randomUUID and subtle.digest require appropriate browser support and secure contexts (HTTPS or localhost); clipboard can be denied. No browser storage is currently used for tool inputs. Explicit downloads and clipboard copies leave data under user/device control.

## Network and privacy findings

The only application fetch call identified is in GeneratorTool.tsx: fetch(output) converts the locally generated QR data:image/png URL to a Blob for download. It is not a remote request; output in that branch comes from QRCode.toDataURL. Papa.parse receives a string, with no remote download option. QR text containing a URL is encoded rather than visited. Application navigation is internal. CSS imports the installed Tailwind package, not a remote stylesheet. No external endpoint was identified in the reviewed application source.

These findings do not prove that all transitive dependencies are secure or that hosting/build infrastructure makes no external requests. Verify browser network behavior on the production build, including representative inputs and downloads, before release.

## Maintenance and release controls

- Generate and commit package-lock.json from a verified install; use npm ci thereafter. The lockfile is missing at the audit baseline, so resolved versions, transitive inventory and reproducibility remain unverified.
- Review npm audit results and dependency licenses (including transitive packages) before release; document exceptions. No vulnerability-free or license-compliance claim is made by this audit.
- Consider immutable action SHA pins and a dependency update policy. Current CI uses major-version tags and npm install.
- For every new package/plugin/API, record purpose, version, owner/provider, affected tools, local versus remote execution, transmitted data, credentials, costs/limits, license/security review and fallback behavior. Do not add remote processing of user data without explicit design approval and updated privacy disclosures.
- Add a production browser network regression check and review hosting analytics/telemetry settings separately. Reassess this register whenever the manifest, build pipeline, hosting setup or tool integrations change.

This audit does not modify application behavior. Phases 3–5 remain separate and must be merged in dependency order after approval and validation.

## Phase 6 addendum
No new npm dependency or external service. Browser-native localStorage stores only theme, favorite tool slugs and up to six recent tool slugs. DOM events synchronize preference components and storage events handle other tabs. Tool payloads are not persisted. The original Phase 5 audit remains a baseline; hosting and transitive dependency review remain outstanding.

## Phase 7 addendum
No new application packages or remote utility APIs. CI adds npm audit and npm ls reporting via npm and artifact upload via GitHub Actions. SITE_URL and PUBLIC_PREVIEW are optional public build settings, not secrets. Resolved lockfile, review of audit and licenses, actual hosting/network validation remain release gates.

## Phase 7 security remediation
Initial audit recommends Astro ^7.4.14 and Vitest ^5.1.2, now proposed in the manifest. See [security review](SECURITY-REVIEW.md). Earlier tables are historical baseline ranges. No new remote runtime integration. CI generates a lockfile and license inventory for review.

## Locked dependency baseline
Workflow #10 reported zero vulnerabilities; the exact npm-generated lockfile was committed by the verified import workflow. CI now requires npm ci; the temporary import workflow is removed. See SECURITY-REVIEW.md for audit provenance and remaining license obligations.

## Phase 7.1 modernization
GitHub Actions checkout, setup-node and upload-artifact move from v4 to v5 (Node 24 action runtime). Node 22 remains the application runtime. npm caching uses the committed lockfile. ESLint flat config no longer calls the deprecated typescript-eslint helper. ESLint major upgrade and locked compatibility validation are pending; no new application APIs.

Phase 7.1 follow-up: upload-artifact v6 targets Node 24; ESLint ^10.16.0 and typescript-eslint ^8.74.0 selected, Node 22 minimum raised to 22.13. Actual resolved tree and audit pending migration CI. No runtime package ranges changed.

Workflow #16 verified ESLint 10.16.0, typescript-eslint 8.74.0 and Node 22.23.5; zero reported vulnerabilities. Exact generated lockfile imported; permanent engine-strict npm ci restored. Final current-head validation and license review pending. Transitive Node API warnings remain tracked.

## Phase 7.3A baseline
Node minimum raised to 22.23.4; exact npm-generated lockfile verified and committed, no resolved dependencies changed. No new external API or package. Phase 7.3A expands local privacy regression coverage to all twelve tools; final CI and live host verification remain outstanding.
