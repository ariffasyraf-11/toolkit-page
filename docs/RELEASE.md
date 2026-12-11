# Release candidate and final public release acceptance

Phase 7 is a release candidate (RC), not a certified final public release. On 3 December 2026 the maintainer approved merging the validated RC into main while retaining the remaining final acceptance requirements. A merge may trigger production deployment; it is not final release acceptance or permission to create a version tag.

## Gate A — Release candidate merge
- [x] Commit npm-generated package-lock.json and require npm ci.
- [x] Verify locked dependency installation, high/critical audit gate, type checks, lint, unit tests, build, release output verification and browser tests on the application baseline.
- [x] Workflow #13 (47037920359), commit e33f346df5b806d4d600b2c455ed0d4e76c53162: zero reported npm vulnerabilities, 12/12 browser tests, 20 required output files, 495034 total bytes and 291210 JS bytes.
- [x] Record dependency/license inventory and known limitations in SECURITY-REVIEW.md.
- [x] Explicit maintainer approval to merge as an RC, not final release.
- [x] Workflow #14 (47039229290) passed on 9c5d68aa2f09d449c63c8f39157fa050bdba6ae6; PR #7 merged to main at f9c3266e0d2818f3c53c2b8bcb3e24d8de4a64d2. No checks bypassed.

- [x] Phase 7.2 PR #9 merged at 3b67c16d434e23cc5b4b83fc4ae05c3509123cc7 after workflow #25 and bounded RC approval.

## Gate B — Final public release acceptance (outstanding)
Complete and record evidence before declaring v1.0.0 or creating the final release tag:
- [x] Maintainer decision 10 December 2026: retain existing copyright; no new open-source license granted.
- [ ] Review transitive package licenses, distributed bundles, required notices/attribution and supply-chain risks; resolve obligations. Workflow #22 reviewed eight MIT contributors with notices and no automatic exceptions; verify completeness and live notice in final acceptance. Inventory is not legal clearance.
- [x] Phase 7.1 direct tooling modernization: workflow #19 passed and PR #8 merged at f9bb6aca74cc2e914c484ecd3601e304713076ad.
- [ ] Review remaining upstream API deprecation warnings again at final acceptance.
- [x] Node engine minimum reconciled to >=22.23.4; immutable CI #30 passed and PR #10 merged at ffafa004c4163176ca7fe4b99bf92fb64f329ff3.
- [ ] Configure production SITE_URL (owner-confirmed origin linked in README.md; live configuration unverified), verify canonical URLs, sitemap and robots. Set PUBLIC_PREVIEW=true for previews and consider access controls.
- [ ] Verify actual Cloudflare deployment, HTTPS, response headers/CSP, real HTTP 404 status, clipboard/downloads and live network behavior for all utilities. Review host logging/analytics and privacy notice with operator.
- [ ] Run extended-validation.yml on the final release candidate (all 175 browser executions plus 27 unit tests at current baseline), and perform manual mobile, cross-browser and keyboard/accessibility acceptance testing. Balanced intermediate CI is not a replacement.
- [ ] Review bundle measurements and benchmark target-device performance; establish appropriate budgets.
- [x] Bounded RC risk acceptance R-7.2-01 approved by maintainer on 10 December 2026; workflow #23 found no compatible patch. See SECURITY-REVIEW.md.
- [ ] Reassess R-7.2-01 weekly during release work and on changed exposure/severity or compatible patch; original RC expiry unchanged (no later than 10 January 2027 or final release acceptance). RC exception does not transfer to final release.
- [x] Separate conditional final release risk decision R-7.4-01 approved 10 December 2026 for only the three existing moderate advisories. See SECURITY-REVIEW.md; no authorization to merge or release.
- [ ] Reconfirm R-7.4-01 scope, controls and validity on final versioned candidate, review at least weekly (next due no later than 17 December 2026), immediately on changed exposure/severity or compatible patch; expiry no later than 10 January 2027, no automatic renewal. Remediate or obtain a new explicit decision if invalidated/expired. High/critical findings remain blocking.
- [ ] Recheck security audit and licenses against the final locked tree; record evidence and obtain explicit final release approval.
- [ ] Update version/changelog and create the official release tag only after final acceptance.

## Validation and maintenance
npm run release:check verifies expected files, static SEO/header configuration and provisional asset budgets; it reports uncompressed and estimated gzip sizes, not browser performance. Phase 7.3C adds operator-run live checks and optional lab measurements; Pages Git integration and default origin are owner-confirmed; live hosting behavior remains unverified. Phase 7.3A local preview privacy regressions for all 12 tools passed in workflow #30 (27 unit and 26 browser tests); live production verification remains required. Phase 7.3B expands browser and accessibility coverage; actual-device and assistive-technology acceptance remain open. Standard CI exports audit, dependency tree, lockfile and license inventory and fails on high/critical audit findings. Compare advisory scope on each run; repeat detailed investigation when findings, dependencies, distribution or exposure change, at required risk-review intervals, or before final release. Extended release validation is manually dispatched on the final candidate. Zero reported vulnerabilities is not a security guarantee. See [SECURITY-REVIEW.md](SECURITY-REVIEW.md) and [DEPLOYMENT.md](DEPLOYMENT.md).

Keep follow-up implementation on separate branches with reviewed PRs; main remains the deployment branch. No hosting settings or release tag are changed by RC approval.

- Phase 7.3B PR #11 merged at 0de48292b505d8d36e4c971bf2713ed74a3ede5c following #34 (27 unit, 69 browser executions); full matrix #33 retry passed 175/175. Standalone extended workflow still required on final candidate.

## Phase 7.3C scope decision
Cloudflare Pages default domain is sufficient. Custom domain/DNS, Workers migration, Wrangler, server-side functions, storage bindings, authentication, paid security/analytics services and additional performance packages are not required. See DEPLOYMENT.md for the explicit infrastructure exclusions. Workflow #36 passed on 228ce78d (96 standard executions); live acceptance is still open, and no final gate is waived. Direct web retrieval of the supplied origin was unavailable; no live results claimed.

## Phase 7.4 acceptance process
PR #12 merged at 2b534afebd6aa88be58c58b7d49f0b749e67602a after #37 passed 96 standard executions. Use FINAL-ACCEPTANCE.md to record evidence, not assumptions. The owner-confirmed Pages origin is linked in [README.md](../README.md); direct retrieval on 10 December was unavailable from the assistant web tool, not proof of outage. No final release approval or version/tag change is implied. Separate conditional risk decision R-7.4-01 is recorded in SECURITY-REVIEW.md; it does not extend R-7.2-01. All Gate B items remain required. Candidate review may merge separately only with explicit approval; version and tag follow final acceptance and verification of final versioned tree.

Deployment URL policy: the actual public link is maintained only in README.md; use reusable example origins in instructions and sanitized evidence in tracked acceptance documents. See DEPLOYMENT.md. Live acceptance still requires the real deployed origin and exact candidate evidence.


Corrected-head standard #41 and extended #3 passed on a8b8595cc3e670a36cad260c928d0672cefe6a2b (96 and 202 executions respectively), including hydration regression, production/preview SEO, local lab baseline and upstream registry evidence. See FINAL-ACCEPTANCE.md. Fresh current-head checks remain required after recording the decision; final versioned validation, all live/manual checks, licensing and separate final approval remain outstanding.

## Phase 7.4 — Practical RC acceptance sequence (11 December 2026)
Maintainer confirmed existing public website accessibility in a browser and successful Cloudflare deployment in the dashboard. This is operator-reported availability only; exact deployment identity, environment configuration and live acceptance remain open. Standard #43 and extended #5 passed on 1e0d9ff (96 and 202 executions); see FINAL-ACCEPTANCE.md for evidence. Prepare PR #13 for separate explicit RC merge approval, subject to successful fresh current-head validation. Confirm environment configuration, then consolidate comprehensive live acceptance on the corrected candidate after an approved RC merge/deployment rather than duplicate checks on the older production baseline. All Gate B requirements remain mandatory, including preview verification, actual-device/accessibility/privacy/performance, licensing, security validity, final versioned-tree validation and separate final approval. No merge or tag authorized; no change to risk controls, expiry, scope or infrastructure. Maintain centralized URL policy.
