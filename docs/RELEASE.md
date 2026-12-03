# Public release checklist
Phase 7 prepares a release candidate, not a verified public deployment.

## Automated gates
- Install dependencies; type check, lint, unit tests, static build and browser tests.
- npm run release:check verifies expected output routes and prints total/JS byte counts (not measured browser performance).
- Browser test observes remote HTTP(S) requests during representative JSON, QR and hash operations on local production preview.
- CI records npm audit JSON and dependency tree as artifacts; review results manually. Audit reporting is not an automatic vulnerability clearance.

## Outstanding release gates
- Lockfile imported from verified workflow #10; CI now requires npm ci. Confirm fresh CI passes on the locked dependency tree.
- Review npm audit findings, transitive package licenses and supply-chain risks; document decisions. No license compliance or vulnerability-free claim.
- Configure verified production SITE_URL (HTTPS origin); test sitemap and canonical metadata. Set PUBLIC_PREVIEW=true for preview environment and protect previews if appropriate.
- Test actual Cloudflare deployment, headers, real HTTP 404 response, network behavior, mobile layout, browser compatibility and keyboard accessibility. Review privacy notice with operator and hosting settings.
- Check bundle report and measure performance on target devices. Set budgets after baseline measurement.
- Only after approval and all release gates: merge, verify production, update changelog/version and create release tag. No tag is created during development.

## Security review checkpoint
See [SECURITY-REVIEW.md](SECURITY-REVIEW.md). Initial audit identified critical/high findings; remediation is proposed and the upgraded build must pass. CI now gates on high/critical vulnerabilities and exports lockfile/license inventory. Lockfile committed; do not merge until fresh npm ci and compatibility/security checks are verified.
