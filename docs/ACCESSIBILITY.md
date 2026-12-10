# Phase 7.3B cross-browser and accessibility
Baseline: PR #10 merged at ffafa004c4163176ca7fe4b99bf92fb64f329ff3 after workflow #30 (27 unit, 26 Chromium browser tests). Phase 7.3B targets WCAG 2.2 AA; no certification or full conformance claim.

## Automated matrix
Playwright desktop Chromium, Firefox and WebKit plus Pixel 7 Chromium and iPhone 13 WebKit emulation. All existing browser tests run on all five projects, including twelve utility privacy checks and downloads. Browser binaries installed by CI; no new npm dependencies. Mobile profiles are emulations, not actual devices or installed Safari/Chrome applications. CI has two workers to limit resource pressure; retain traces/screenshots on failures using synthetic test data. New tests cover keyboard skip navigation, focus restoration, error association/recovery, keyboard-accessible CSV region, clipboard denial fallback, generator status without secret announcement, 320/390 CSS pixel reflow across homepage/directory/all utilities, selected theme contrast and favorite target dimensions. These are targeted regressions, not an exhaustive accessibility scan.

## UI controls
Skip link visible on focus and main focus target; keyboard-accessible CSV scrolling with table caption; polite pagination; generator success announcements; text/data validation association; search focus restoration; 44px button targets and responsive select/number input layout; forced-colors focus indicators. No changes to utility algorithms or dependency tree.

## Manual acceptance still required
- Actual Android Chrome and iOS Safari: all tools, downloads, clipboard allow/deny, touch, rotation, zoom, virtual keyboard, QR scan with another device.
- Desktop actual browsers and OS: keyboard-only navigation, focus visibility/order and no traps; high contrast/forced colors, 200% zoom and 320 CSS pixel reflow, text spacing, reduced motion.
- Screen readers: NVDA with Firefox/Chromium, VoiceOver with Safari/iOS; headings, labels, errors, table headers, status messages, search and favorite states. Never announce generated password text automatically.
- Review contrast for all states, non-text controls, disabled state distinction, target spacing, content and semantics. Document issues and evidence; do not claim WCAG compliance from automated tests alone.
- Verify live Cloudflare behavior, CSP, clipboard and downloads in 7.3C; performance and final release requirements remain open.

## Security
Retain immutable npm ci --engine-strict and existing high/critical audit gate. R-7.2-01 remains limited to approved advisories, with weekly review and earliest expiration conditions unchanged. No new exception. Final current-head CI required before merge approval.

## Workflow #32 findings (10 December 2026)
Run 48490664960: 27/27 unit, 168/175 browser executions; desktop Chromium, WebKit and both mobile projects 35/35, Firefox 28/35. All 45 targeted accessibility executions passed. Seven Firefox privacy reload assertions retained values in case converter, text cleaner, JSON formatter, CSV-to-JSON, Base64, URL and hash output textareas; earlier storage/network assertions passed. Consistent with native browser form-state restoration, not proven app persistence. Add autocomplete=off to utility inputs, textareas and selects; retain output assertions and add post-reload text input, QR and CSV preview assertions. Browser behavior must be verified; no claim that autocomplete prevents all browser history, autofill, extensions or OS retention. Failure artifact 16375345517 and dependency artifact 16374927631 available. Build 511318 bytes total, 293134 JS, 21 outputs; eight contributors, zero automated licensing exceptions; audit four moderate findings, high/critical gate passed. No tests skipped and no new dependencies. Final CI pending.
