# Phase 7.3A utility reliability and security
Baseline: PR #9 merged at 3b67c16d434e23cc5b4b83fc4ae05c3509123cc7, workflow #25 passed. No new tools, remote services or dependencies intended.

## Controls and limitations
Live text tools reject input beyond 256 KiB UTF-8 (chosen conservative initial budget; benchmark on real devices in 7.3C). Counts use whitespace and Unicode code points, not linguistic segmentation or graphemes. Data/developer inputs retain 5 MiB; CSV max 500 columns and 100,000 rows; generated text cap 10 Mi UTF-16 code units after serialization (not a peak-memory bound). Synchronous parsing can still block on complex input; measure before introducing workers. JSON rejects nonfinite numbers; native precision, duplicate key and ordering limitations disclosed in UI. CSV-to-JSON retains strings and avoids rendering redundant table. Base64 preserves BOM, rejects malformed UTF-8 and invalid Unicode on encode. Password downloads are plaintext; no strength or uniform-combination guarantee. QR checks matrix generation, not independent scan verification.

## Test scope
New unit regressions cover all twelve utilities and shared boundaries. Browser privacy tests exercise each utility with synthetic inputs, local downloads where available, storage checks, reload and request monitoring. Local preview does not enforce Cloudflare headers or prove live privacy, clipboard permission behavior, actual device performance or cross-browser support. No real sensitive inputs used. Keep 7.3B/C and final gates open.

## Dependency and security
Root Node minimum raised to 22.23.4 to match locked Astro. Temporary lockfile generation in CI must be removed after exact generated lockfile is committed; verify no unintended dependency resolution changes. Existing bounded R-7.2-01 exception remains limited and expires as documented. Reassess on new advisory, compatible patch, exposure change or final acceptance; no new exception. CSP remains compatibility-first; live testing and tightening investigation in 7.3C.
