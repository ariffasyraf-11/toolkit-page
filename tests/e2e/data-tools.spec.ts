import { test, expect } from '@playwright/test';
import {gotoReady} from './ready';
test('JSON formatter validates and formats',async ({page})=>{
  await gotoReady(page,'/tools/json-formatter/');
  await page.getByLabel('Input text').fill('{"x":1}');
  await page.getByRole('button',{name:'Format JSON'}).click();
  await expect(page.getByLabel('Output JSON')).toHaveValue('{\n  "x": 1\n}');
  await page.getByLabel('Input text').fill('{');
  await page.getByRole('button',{name:'Format JSON'}).click();
  await expect(page.getByRole('alert')).toBeVisible();
});
test('CSV preview and conversion',async ({page})=>{
  await gotoReady(page,'/tools/csv-viewer/');
  await page.getByLabel('Input text').fill('name,id\nApple,001');
  await page.getByRole('button',{name:'Preview CSV'}).click();
  await expect(page.getByRole('cell',{name:'001'})).toBeVisible();
  await gotoReady(page,'/tools/csv-to-json/');
  await page.getByLabel('Input text').fill('name,id\nApple,001');
  await page.getByRole('button',{name:'Convert to JSON'}).click();
  await expect(page.getByLabel('Output JSON')).toHaveValue('[\n  {\n    "name": "Apple",\n    "id": "001"\n  }\n]');
});
