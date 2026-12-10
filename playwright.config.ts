import { defineConfig, devices } from '@playwright/test';
const extended = process.env.UTILITYKIT_EXTENDED === 'true';
const desktopSmoke = /@desktop-smoke/;
const mobileSmoke = /@mobile-smoke/;
export default defineConfig({
  testDir: './tests/e2e',
  workers: process.env.CI ? 2 : undefined,
  use: { baseURL: 'http://127.0.0.1:4321', trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', ...(extended ? {} : { grep: desktopSmoke }), use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', ...(extended ? {} : { grep: desktopSmoke }), use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chromium', ...(extended ? {} : { grep: mobileSmoke }), use: { ...devices['Pixel 7'] } },
    { name: 'mobile-webkit', ...(extended ? {} : { grep: mobileSmoke }), use: { ...devices['iPhone 13'] } },
  ],
  webServer: { command: 'npm run preview -- --host 127.0.0.1 --port 4321', url: 'http://127.0.0.1:4321', reuseExistingServer: false },
});
