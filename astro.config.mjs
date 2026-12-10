import { defineConfig } from 'astro/config';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { distributionInventory } from './scripts/distribution-inventory.mjs';
const raw = process.env.SITE_URL;
let site;
if (raw) {
  const url = new URL(raw);
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    throw new Error('SITE_URL must be a production HTTPS origin without a path, credentials, query or fragment.');
  }
  // Cloudflare preview builds must not declare themselves production.
  site = url.origin;
}
export default defineConfig({
  site,
  output: 'static',
  integrations: [react(), { name: 'utilitykit-third-party-notices', hooks: { 'astro:build:done': () => { execFileSync(process.execPath, [fileURLToPath(new URL('./scripts/generate-third-party-notices.mjs', import.meta.url))], { cwd: fileURLToPath(new URL('.', import.meta.url)), stdio: 'inherit' }); } } }],
  vite: { plugins: [tailwindcss(), distributionInventory()] },
});
