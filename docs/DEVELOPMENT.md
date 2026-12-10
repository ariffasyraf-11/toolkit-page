# Development
main is production-only. Create a new feature/phase-N-description branch from the approved main commit for each phase. Never commit directly to main. Open a PR, review and validate before merging with explicit approval. If phases overlap, branch from the prerequisite phase and target it until merged, then retarget main. No automatic merges. Use npm, TypeScript strict, ESLint, Prettier, Vitest and Playwright. Run checks and update documentation with every phase. Keep the committed npm-generated lockfile aligned with package.json. Use npm ci in CI and for clean local installs. Review dependency updates and rerun audit and tests.

Maintain [the external dependency and API register](EXTERNAL-DEPENDENCIES.md) when adding or changing packages, plugins, browser APIs, remote services or build infrastructure. Review resolved dependencies, licensing, security and data flows before release.

## Dependency commands
- npm ci: fresh clones, CI, clean reinstalls and changed lockfiles.
- npm install <package> / npm install -D <package>: intentional dependency additions.
- npm update / npm uninstall <package>: intentional dependency maintenance.
- npm audit --audit-level=high: required security gate; review all reported severities.
- Commit manifest and npm-generated lockfile together after reviewing changes. Do not hand-edit resolved entries, use --force or bypass peer checks. Run npm ci, checks, lint, tests, build, release check and browser tests before merge.

Phase 7.3A requires Node 22.23.4 or newer in the Node 22 line for locked Astro; keep .nvmrc at 22. Use a current patched Node 22 release. The validated lockfile is committed; permanent CI uses npm ci --engine-strict to reject unsupported engines.
