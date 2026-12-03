# Phase 7.1 dependency and CI modernization

Baseline: merged Phase 7 RC, f9c3266e0d2818f3c53c2b8bcb3e24d8de4a64d2. Workflow #14 passed. Scope: tooling only, no new utilities or hosting configuration.

- Update checkout/setup-node/upload-artifact from v4 to v5; retain read-only CI permissions and Node 22 application runtime.
- Replace deprecated tseslint.config helper with equivalent flat configuration array.
- Preserve npm ci and security gate; cache npm downloads, not node_modules.
- Review ESLint supported major and typescript-eslint peer compatibility before updating manifest/lockfile. Do not force dependency resolution. Keep existing lockfile until a compatible replacement is generated and verified.
- Review remaining transitive Node API deprecation warnings; document upstream limitations rather than suppress warnings.
- Validate every change with full CI; require approval before merging.

Phase 7.2 licensing and Phase 7.3 live quality checks remain outstanding. No final release tag.

## Workflow 15 and second migration
Workflow 47056792077 passed every step, zero vulnerabilities, 12 browser tests, 495034 total bytes, 291210 JS bytes. Deprecated config helper and checkout/setup-node runtime warnings gone. Upload-artifact v5 still used Node 20; upgrade to v6 (Node 24). ESLint 9.39.5 remains unsupported in runner output. ESLint 10.16.0 is selected within supported major 10; typescript-eslint 8.74.0 baseline supports ESLint 10 per upstream compatibility documentation (https://typescript-eslint.io/users/dependency-versions/). ESLint 10 requires Node 22.13+ on Node 22 (https://eslint.org/docs/latest/use/migrate-to-10.0.0). Raise minimum accordingly; retain Node 22 CI. Temporary CI step resolves npm lockfile without scripts or force, then tests using npm ci with engine enforcement. Artifact lockfile must be committed and ordinary immutable CI restored before approval. Remaining punycode and url.parse warnings appear during action setup/report collection; trace upstream rather than hide. No assumption they are application bugs.

## Workflow 16 and locked baseline
Workflow 47057180719 passed every step using Node 22.23.5, ESLint 10.16.0 and typescript-eslint 8.74.0 with a deduplicated compatible ESLint tree; audit zero at all severities, 12 browser tests, 495034 total bytes and 291210 JS bytes. No unsupported ESLint, deprecated config helper or Node 20 action runtime warning remains. Artifact 15696130044 contains lockfile v3 (307088 bytes, SHA-256 bcfa21478706357dd13b56b06d23847493e24c613ce8c8d0aec92218853c88ff). Imported on the feature branch at 98b1fc3097f94d8e4eaca0c0c9554f47ccb89330; temporary write-enabled importer removed and ordinary CI restored to npm ci --engine-strict, with read-only permissions. Final CI must pass before approval. Remaining DEP0040 (punycode) and DEP0169 (url.parse) appeared in action/setup/report tooling logs; exact upstream caller not established, so track as upstream maintenance, not suppress or force unrelated upgrades. These warnings did not fail CI or audit. Final license review and live hosting verification remain separate gates.
