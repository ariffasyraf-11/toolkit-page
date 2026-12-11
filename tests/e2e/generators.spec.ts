import { test, expect } from '@playwright/test';
import {gotoReady} from './ready';
test('QR generation',async ({page})=>{
  await gotoReady(page,'/tools/qr-code-generator/');
  await page.getByLabel('Text or URL').fill('https://example.com');
  await page.getByRole('button',{name:'Generate QR code'}).click();
  await expect(page.getByRole('img',{name:'Generated QR code'})).toHaveAttribute('src',/^data:image\/png;base64,/);
});
test('password and UUID generation',async ({page})=>{
  await gotoReady(page,'/tools/password-generator/');
  await page.getByLabel('Password length').fill('16');
  await page.getByRole('button',{name:'Generate password'}).click();
  await expect(page.getByLabel('Generated output')).toHaveValue(/^.{16}$/);
  await gotoReady(page,'/tools/uuid-generator/');
  await page.getByLabel('UUID count').fill('2');
  await page.getByRole('button',{name:'Generate UUIDs'}).click();
  await expect(page.getByLabel('Generated output')).toHaveValue(/^[0-9a-f-]{36}\n[0-9a-f-]{36}$/);
});
