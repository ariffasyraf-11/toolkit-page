import { test, expect } from '@playwright/test';
test('Base64 and URL conversion',async ({page})=>{
  await page.goto('/tools/base64/');
  await page.getByLabel('Input text').fill('hello');
  await page.getByRole('button',{name:'Encode',exact:true}).click();
  await expect(page.getByLabel('Output',{exact:true})).toHaveValue('aGVsbG8=');
  await page.getByRole('radio',{name:'Decode'}).check();
  await page.getByLabel('Input text').fill('aGVsbG8=');
  await page.getByRole('button',{name:'Decode',exact:true}).click();
  await expect(page.getByLabel('Output',{exact:true})).toHaveValue('hello');
  await page.goto('/tools/url-encoder/');
  await page.getByLabel('Input text').fill('a b&c');
  await page.getByRole('button',{name:'Encode',exact:true}).click();
  await expect(page.getByLabel('Output',{exact:true})).toHaveValue('a%20b%26c');
});
test('SHA hash from text and file',async ({page})=>{
  await page.goto('/tools/hash-generator/');
  await page.getByLabel('Input text').fill('abc');
  await page.getByRole('button',{name:'Generate hash'}).click();
  const expected='ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';
  await expect(page.getByLabel('Output',{exact:true})).toHaveValue(expected);
  await page.getByRole('radio',{name:'file'}).check();
  await page.getByLabel('Select file').setInputFiles({name:'abc.txt',mimeType:'text/plain',buffer:Buffer.from('abc')});
  await page.getByRole('button',{name:'Generate hash'}).click();
  await expect(page.getByLabel('Output',{exact:true})).toHaveValue(expected);
});
