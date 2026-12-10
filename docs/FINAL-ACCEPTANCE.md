# Phase 7.4 — Final release acceptance evidence
Status: IN PROGRESS, not final release approval. Baseline main 2b534afebd6aa88be58c58b7d49f0b749e67602a, PR #12 / workflow #37: 27 unit + 69 browser executions, 21 outputs, 516681 bytes total, 293552 JS, 17276 CSS. Four moderate affected dependency entries, eight distribution contributors, no automated licensing exceptions per CI summary. No new dependencies or infrastructure. Existing project copyright and R-7.2-01 conditions unchanged.

## Evidence gates
| Gate | Evidence required | Status |
| --- | --- | --- |
| Standard current-head CI | 96 executions, immutable install, audit, build, SEO, budgets, license reports | #41 passed on a8b8595; decision commit revalidation pending |
| Extended current-head CI | 175 browser + 27 unit, production and preview build, reports | #3 passed on a8b8595; decision commit revalidation pending |
| Local lab performance | Existing script, 18 navigations; review results (not real-user CWV) | Baseline reviewed in #3; live and target-device checks pending |
| Actual deployment | Pages deployment ID, deployed commit, UTC time, production/preview environment settings | Operator evidence pending |
| Live HTTP | live-check output for exact deployed commit, HTTPS redirect, headers, 404, SEO/cache/notice | Pending |
| Live utility privacy | synthetic data only, all 12 tools, downloads/clipboard, network/storage, no unexpected payloads | Pending |
| Manual accessibility | actual Android/iOS, desktop keyboard/zoom/forced colors, NVDA/VoiceOver; record issues | Pending |
| Real target-device performance | lab metrics and actual device; Lighthouse optional, no field CWV claim without evidence | Pending |
| Hosting privacy | operator review of logs/analytics and preview access | Pending |
| Security | current audit IDs, compatible patch review, upstream warnings and explicit final risk decision if unresolved | R-7.4-01 approved conditionally; validity, fresh final audit and warnings review pending |
| Licensing | final production distribution, notice completeness/live attribution and transitive obligations | Automated inventory passed; final obligations/live attribution pending |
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
R-7.2-01 remains RC-only, limited to original three advisories, expires earliest compatible fix, changed severity/exposure, 10 January 2027 or final acceptance. Refresh registry evidence and inspect current audit; do not force downgrade or grant new exception. On 10 December 2026 the maintainer separately approved R-7.4-01 under Option B for the three original moderate advisories only, subject to the controls, weekly review and earliest-expiry conditions in SECURITY-REVIEW.md, no later than 10 January 2027. Reconfirm validity and scope before final release; remediate or obtain a new explicit decision if invalidated or expired. This is not final release approval. Do not infer acceptance from passing high/critical audit.

## CI policy
Standard CI unchanged. Extended validation remains manual for normal development and additionally runs on the named final-release PR only. It records production reports separately before preview build overwrites report paths; existing local browser measurement script runs before preview rebuild. No live host calls in automatic PR CI, no new npm packages. Final versioned candidate must be revalidated; no tag or package version change before final acceptance.

Sanitize recorded evidence before committing: refer to README.md for the public origin and redact literal deployment URLs, private preview URLs, secrets and sensitive user data from copied reports. Preserve deployment commit/ID, timestamps, pass/fail results and relevant measurements. Full evidence may be kept privately by the operator. No acceptance requirement is waived.

## Automated evidence — 10 December 2026
Commit 9bddf9c62862a19acc7965845c168619bc748663: standard #40 (48500437130) passed 27 unit + 69 browser; extended #2 (48500437159) passed 27 unit + 175 browser, production/preview SEO and budgets, local lab performance and registry evidence. Verified archives 16380377223 and 16379448264 against API SHA-256. Lockfile SHA-256 9f734e57647cb4340db386043a8e169be7fe191dd44210b4859452c4f46e6efb. Production 516681 bytes, preview 514898 bytes, JS 293552, CSS 17276; both 21 required files, 37 total. Preview check asserts noindex on pages, no canonical, empty sitemap, robots disallow and no sitemap reference; actual preview host unverified. Production and preview inventory each eight MIT contributors with nonempty notice text and no automated exceptions; 494 installed entries reviewed by inventory, final obligations/live notice still open.

Local lab artifact browser-performance.json contains all 18 navigations. Median LCP (ms), initial observed CLS, load (ms), resource transfer bytes: desktop home 44/0.003652/31.2/80158; JSON 40/0.003666/30/88903; QR 40/0.003666/25/90034; Pixel 7 emulation home 44/0/28.4/80158; JSON 36/0/26.2/88903; QR 36/0/23.6/90034. Unthrottled localhost Chromium, not actual mobile hardware or production, INP not measured; no field CWV claim. No additional performance package required.

Earlier extended #1 failed one WebKit release smoke (174/175 browser); archive 16380236410 trace shows JSON input populated then cleared around initial component initialization, output remained empty. Missing hydration wait is a likely synchronization cause, not proof of absence of a user-facing early-interaction issue. #2 passed unchanged. Add existing astro-island[ssr] readiness assertion before input in all three representative utility navigations, plus input value assertions; preserve original output and no-external-request checks, no retries/skips. Revalidate both suites on corrected head. Actual-device checks should include early interaction under slow loading. Final gates remain open; no release approval or tag.


## Corrected-head validation and conditional risk decision — 10 December 2026
Standard #41 (48501412066) and extended #3 (48501412151) passed on a8b8595cc3e670a36cad260c928d0672cefe6a2b: 27/27 unit tests in each, 69/69 standard and 175/175 extended browser executions, including 35/35 Desktop WebKit. The hydration readiness and added input assertions retained original output/network checks, no retries or skips. Early interaction under slow loading remains a manual check. Production and preview builds passed SEO, headers and budgets; 516681 and 514898 total bytes respectively, JS 293552, CSS 17276; 21 required files each. Local performance report contains 18 navigations, median LCP desktop home/JSON/QR 60/56/56 ms, mobile emulation 56/44/48 ms; unthrottled localhost, not field or live performance. Eight identified MIT distribution contributors with notices, no automated exceptions; final licensing remains open. Audit/registry evidence and artifact identities recorded in SECURITY-REVIEW.md. The maintainer approved conditional R-7.4-01, not release or merge approval. All other gates above remain in force. Fresh standard/extended checks are required for this decision commit and final versioned tree. No version or tag change.
