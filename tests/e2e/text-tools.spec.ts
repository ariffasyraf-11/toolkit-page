import { test, expect } from '@playwright/test';
import {gotoReady} from './ready';
test('word counter updates on input', async ({page}) => {
  await gotoReady(page,'/tools/word-counter/');
  await page.getByLabel('Input text').fill('one two three');
  await expect(page.getByText('Words',{exact:true}).locator('..')).toContainText('3');
  await page.getByRole('button',{name:'Clear',exact:true}).click();
  await expect(page.getByLabel('Input text')).toHaveValue('');
});
test('case converter and cleaner produce output', async ({page}) => {
  await gotoReady(page,'/tools/case-converter/');
  await page.getByLabel('Input text').fill('Hello World');
  await expect(page.getByLabel('Output text')).toHaveValue('HELLO WORLD');
  await page.getByLabel('lowercase',{exact:true}).check();
  await expect(page.getByLabel('Output text')).toHaveValue('hello world');
  await gotoReady(page,'/tools/text-cleaner/');
  await page.getByLabel('Input text').fill(' a   b \n\n c ');
  await expect(page.getByLabel('Output text')).toHaveValue('a b\nc');
});
