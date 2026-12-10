# Phase 7.4 — Final release acceptance evidence
Status: IN PROGRESS, not final release approval. Baseline main 2b534afebd6aa88be58c58b7d49f0b749e67602a, PR #12 / workflow #37: 27 unit + 69 browser executions, 21 outputs, 516681 bytes total, 293552 JS, 17276 CSS. Four moderate affected dependency entries, eight distribution contributors, no automated licensing exceptions per CI summary. No new dependencies or infrastructure. Existing project copyright and R-7.2-01 conditions unchanged.

## Evidence gates
| Gate | Evidence required | Status |
| --- | --- | --- |
| Standard current-head CI | 96 executions, immutable install, audit, build, SEO, budgets, license reports | Pending |
| Extended current-head CI | 175 browser + 27 unit, production and preview build, reports | Pending |
| Local lab performance | Existing script, 18 navigations; review results (not real-user CWV) | Pending |
| Actual deployment | Pages deployment ID, deployed commit, UTC time, production/preview environment settings | Operator evidence pending |
| Live HTTP | live-check output for exact deployed commit, HTTPS redirect, headers, 404, SEO/cache/notice | Pending |
| Live utility privacy | synthetic data only, all 12 tools, downloads/clipboard, network/storage, no unexpected payloads | Pending |
| Manual accessibility | actual Android/iOS, desktop keyboard/zoom/forced colors, NVDA/VoiceOver; record issues | Pending |
| Real target-device performance | lab metrics and actual device; Lighthouse optional, no field CWV claim without evidence | Pending |
| Hosting privacy | operator review of logs/analytics and preview access | Pending |
| Security | current audit IDs, compatible patch review, upstream warnings and explicit final risk decision if unresolved | Pending |
| Licensing | final production distribution, notice completeness/live attribution and transitive obligations | Pending |
| Final acceptance | explicit maintainer approval, version/changelog and verified final versioned tree, then tag | Pending |

## Operator evidence (copy/paste results, no secrets)
Confirmed origin: see the live application link in [README.md](../README.md). Substitute the real origin for the example below when running checks. No custom domain/DNS, Workers/Wrangler, functions, storage, authentication or paid integrations required. On 10 December 2026 direct web retrieval of homepage, robots.txt, sitemap.xml, notices and missing route was unavailable; no actual HTTP status or outage established.
- Cloudflare Pages deployment ID / commit / timestamp:
- Production SITE_URL and PUBLIC_PREVIEW status; preview variable/access policy:
- Hosting logging/analytics and privacy review:
- Run `node scripts/live-check.mjs https://your-project.pages.dev` after confirming deployed candidate; attach output. Check HTTP redirect separately.
- Run `node scripts/browser-performance.mjs https://your-project.pages.dev` after Chromium installation; attach report and representative actual-device measurements.
- For each utility, record input/output correctness, reload, network/storage, relevant download and clipboard behavior. Use synthetic input only. Record QR scan on another device.
- Manual device and assistive technology: use ACCESSIBILITY.md checklist; record OS/browser, date, pass/fail and issues.
- Review actual live attribution and provider privacy settings.

## Security decision boundary
R-7.2-01 remains RC-only, limited to original three advisories, expires earliest compatible fix, changed severity/exposure, 10 January 2027 or final acceptance. Refresh registry evidence and inspect current audit; do not force downgrade or grant new exception. If unresolved, obtain separate explicit final release risk decision or remediate. Do not infer acceptance from passing high/critical audit.

## CI policy
Standard CI unchanged. Extended validation remains manual for normal development and additionally runs on the named final-release PR only. It records production reports separately before preview build overwrites report paths; existing local browser measurement script runs before preview rebuild. No live host calls in automatic PR CI, no new npm packages. Final versioned candidate must be revalidated; no tag or package version change before final acceptance.

Sanitize recorded evidence before committing: refer to README.md for the public origin and redact literal deployment URLs, private preview URLs, secrets and sensitive user data from copied reports. Preserve deployment commit/ID, timestamps, pass/fail results and relevant measurements. Full evidence may be kept privately by the operator. No acceptance requirement is waived.
