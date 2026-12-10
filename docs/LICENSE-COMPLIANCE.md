# Phase 7.2 licensing and distribution review

Baseline: Phase 7.1 merge f9bb6aca74cc2e914c484ecd3601e304713076ad; workflow #19 passed. Maintainer decision (10 December 2026): retain existing copyright without granting a new open-source license to original UtilityKit source. No root open-source LICENSE is added. This does not override existing third-party rights. Third-party license obligations apply regardless.

## Evidence and scope
CI installs the locked tree, records installed package license metadata, and collects actual rendered JavaScript module contributors from the build. The distribution script copies available package license/copyright/notice texts into dist/third-party-notices.txt and records contributor and exception reports in release-reports. The About page links to notices. Review emitted client evidence against actual assets, verify completeness (including virtual modules, CSS, static assets and embedded notices), and review licenses that are missing, complex or non-permissive. The inventory is not legal clearance; package metadata alone does not establish obligations. Build-only packages are not automatically distributed. Do not assume devDependencies are excluded from output.

## Outstanding acceptance
- Inspect current CI artifacts and review generated notice accuracy/completeness.
- Confirm production build generates notices and deployed link works.
- Review CSS/assets and license obligations not covered by JS module attribution.
- Resolve or explicitly document all review exceptions, with legal advice where appropriate.
- [x] Maintainer source-license decision recorded; no new grant.
- Preserve Phase 7.3A/B/C and final release gates. No final tag.

Notice generation runs in the Astro build completion hook, not only CI, so ordinary npm run build and Cloudflare static builds produce the same public notice file. Intermediate bundle evidence is removed from dist and saved in ignored release-reports. Build fails if no module evidence is emitted. CI must verify the integration before acceptance.

## Workflow #21 evidence and follow-up (10 December 2026)
Workflow 48482507787 passed; artifact 16371665491 reports 494 installed entries with declared metadata, 12 package/version contributors all MIT and with notice text, zero automatic exceptions, 21 required output files and 12 browser tests. However, the contributor report included prerender-entry and server chunks, which are not necessarily shipped. Filter against final dist paths, include Tailwind CSS conservatively because global.css imports it, fail on missing/complex contributor notices, and verify the public link in browser tests. Reinspect new evidence before merge. Inspect embedded/virtual contributions and actual CSS/static assets separately; no legal clearance claimed. Installed tree includes MPL, LGPL, CC-BY and other licenses; their presence alone does not prove distribution. Fresh audit reports four moderate affected packages along Astro -> svgo -> css-select -> css-what, three underlying css-what advisories. See SECURITY-REVIEW.md. Final release remains blocked pending review/remediation and live checks.

## Workflow #22 distribution review
Workflow 48483432518 passed on cc788fd00710a2cbe31cc8359b0f53ae47ea17bc. Artifact 16370424780 reviewed: published contributors @astrojs/react 5.0.7, dijkstrajs 1.0.3, papaparse 5.7.1, qrcode 1.5.4, react 19.3.1, react-dom 19.3.1, scheduler 0.28.0, tailwindcss 4.3.5. All eight declare MIT and have nonempty license text; automated exception list empty. 21 output files, 506789 total bytes, 291210 JS bytes, 13 browser tests including notice accessibility. This verifies the recorded inventory, not completeness of all generated/virtual modules or legal clearance. Review actual published notice and host in Phase 7.3C; recheck after dependency changes. Original copyright decision retained. Four moderate audit findings remain under review.

Workflow #23 registry investigation completed successfully. No supported patch identified for current Astro/SVGO ranges; proposed temporary risk R-7.2-01 in SECURITY-REVIEW.md requires explicit approval. Ordinary CI restored; final locked CI pending. Licensing findings remain unchanged, subject to final distribution completeness and live notice review.

Maintainer accepted bounded RC risk R-7.2-01 on 10 December 2026. Workflow #24 passed on the pre-decision commit; current-head validation remains required. Third-party notice completeness, live deployment and final security reassessment remain outstanding; the risk decision is not legal clearance or final release acceptance.
