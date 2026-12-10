import { defineConfig } from 'astro/config';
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
  integrations: [react()],
  vite: { plugins: [tailwindcss(), distributionInventory()] },
});
