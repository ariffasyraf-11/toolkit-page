import {test,expect} from '@playwright/test';
test('category filters, favorites, recent tools and theme persist',async({page})=>{
  await page.goto('/tools/');
  await page.getByRole('button',{name:'Data',exact:true}).click();
  await expect(page.getByRole('link',{name:'JSON Formatter',exact:true})).toBeVisible();
  await expect(page.getByRole('link',{name:'Word Counter',exact:true})).toHaveCount(0);
  await page.getByRole('button',{name:'Favorite JSON Formatter',exact:true}).click();
  await page.getByRole('button',{name:'Favorites (1)',exact:true}).click();
  await page.getByRole('link',{name:'JSON Formatter',exact:true}).click();
  await expect(page.getByRole('button',{name:'★ Saved to favorites'})).toHaveAttribute('aria-pressed','true');
  await page.getByLabel('Color theme').selectOption('dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.goto('/tools/');
  await page.getByRole('button',{name:'Recent (1)',exact:true}).click();
  await expect(page.getByRole('link',{name:'JSON Formatter',exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Clear recent tools'}).click();
  await expect(page.getByText('Visit a tool to see it here.')).toBeVisible();
});
