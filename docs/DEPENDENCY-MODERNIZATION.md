# Phase 7.1 dependency and CI modernization

Baseline: merged Phase 7 RC, f9c3266e0d2818f3c53c2b8bcb3e24d8de4a64d2. Workflow #14 passed. Scope: tooling only, no new utilities or hosting configuration.

- Update checkout/setup-node/upload-artifact from v4 to v5; retain read-only CI permissions and Node 22 application runtime.
- Replace deprecated tseslint.config helper with equivalent flat configuration array.
- Preserve npm ci and security gate; cache npm downloads, not node_modules.
- Review ESLint supported major and typescript-eslint peer compatibility before updating manifest/lockfile. Do not force dependency resolution. Keep existing lockfile until a compatible replacement is generated and verified.
- Review remaining transitive Node API deprecation warnings; document upstream limitations rather than suppress warnings.
- Validate every change with full CI; require approval before merging.

Phase 7.2 licensing and Phase 7.3 live quality checks remain outstanding. No final release tag.
