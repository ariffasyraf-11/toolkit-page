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

## Balanced development validation (Phase 7.3B)
Standard CI (ci.yml) runs on PRs/main pushes/manual dispatch, on Ubuntu 24.04 LTS: immutable install, high/critical audit, check, lint, unit tests, build, output verification, 69 browser executions and manifest/lockfile diff check. Extended validation (extended-validation.yml) is manually dispatched with all 175 browser executions and the same security/build checks. All seven known Firefox privacy regression cases are mandatory in both. Review audit summary and advisory scope each run; detailed investigation only if findings/dependencies/distribution/exposure change, risk review is due, or at final acceptance. Do not waive high/critical or new unapproved moderate findings. See ACCESSIBILITY.md and RELEASE.md. Actual device and assistive technology testing remains required.

## Deployment-specific configuration
Keep the actual public application URL only in README.md. Use reusable example origins elsewhere, the SITE_URL environment variable for builds, and a reserved synthetic origin in CI. Keep credentials and private preview URLs out of Git; sanitize acceptance evidence before committing. See DEPLOYMENT.md for the configuration policy. Preserve Git history and existing release gates.
