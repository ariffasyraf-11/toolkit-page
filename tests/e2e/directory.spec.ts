import { test, expect } from '@playwright/test';
test('homepage and searchable tool directory', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', {level:1})).toContainText('Everyday tools');
  await page.getByRole('link', {name:'Explore planned tools'}).click();
  await page.getByRole('searchbox').fill('JSON Formatter');
  await expect(page.getByText('JSON Formatter', {exact:true})).toBeVisible();
  await expect(page.getByText('Word Counter', {exact:true})).toHaveCount(0);
});
