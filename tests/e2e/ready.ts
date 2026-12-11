import { expect, type Page } from '@playwright/test';

// Astro's SSR marker alone can disappear before React's first committed render.
export async function waitForReady(page: Page) {
  await expect(page.locator('astro-island').first()).toBeAttached();
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
  if(/^\/tools\/[^/]+\/?$/.test(new URL(page.url()).pathname)){
    await expect(page.locator('[data-utility-controls]')).toBeEnabled();
    await expect(page.locator('.tool-workspace section[aria-busy]')).toHaveAttribute('aria-busy','false');
  }
}
export async function gotoReady(page: Page,path: string) {
  await page.goto(path);
  await waitForReady(page);
}
