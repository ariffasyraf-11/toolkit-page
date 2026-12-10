# Static deployment on Cloudflare

## Pages (original hosting target)
Connect ariffasyraf-11/toolkit-page through Git integration. Production branch main; build command npm run build; output directory dist; repository root; Node 22 (>=22.23.4). No SSR adapter, API credentials or storage bindings required. Use feature/* preview branches as desired. The repository does not assume a live project name or URL.

## SEO and preview variables
Set SITE_URL in production build variables to the verified HTTPS origin (for example https://your-project.pages.dev), without a path. Omit until known; canonical tags are omitted and sitemap has no URLs without it. Set the same production SITE_URL in preview if desired and PUBLIC_PREVIEW=true in preview builds only. Preview HTML has noindex and robots disallows crawling; this is not access control. Protect previews with hosting access controls if needed. Production must not set PUBLIC_PREVIEW=true.

## Workers alternative
If using Workers Builds, static assets are still dist. This phase does not add or change Wrangler configuration or migrate hosting. Confirm the existing Workers asset configuration, preview settings and header/404 behavior separately.

## Validation
Build with npm run build and npm run release:check. Verify all routes, HTTPS, headers, canonical URLs, sitemap, robots, 404 HTTP status, downloads, clipboard and local processing on the deployed origin. Cloudflare Pages reads public/_headers copied into dist. CSP permits inline scripts/styles for Astro/theme compatibility and data/blob for local QR/download behavior; this is not a strict nonce-based CSP. Test headers on the actual host. See RELEASE.md for outstanding gates. Roll back using the host's previous successful deployment if needed.

## Release candidate deployment
The approved Phase 7 RC may deploy from main after merge. Verify the actual deployment before final public release acceptance; do not treat a successful GitHub workflow or automatic deployment as final acceptance. The operator must supply the verified production origin and complete the hosting checks in RELEASE.md. No hosting migration or settings change is implied by RC merge.
