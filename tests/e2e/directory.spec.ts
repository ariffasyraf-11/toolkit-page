import { test, expect } from '@playwright/test';
import {gotoReady,waitForReady} from './ready';
test('homepage and searchable tool directory', async ({ page }) => {
  await gotoReady(page,'/');
  await expect(page.getByRole('heading', {level:1})).toContainText('Everyday tools');
  await page.getByRole('link', {name:'Explore tools'}).click();
  await waitForReady(page);
  await page.getByRole('searchbox').fill('JSON Formatter');
  await expect(page.getByText('JSON Formatter', {exact:true})).toBeVisible();
  await expect(page.getByText('Word Counter', {exact:true})).toHaveCount(0);
});
