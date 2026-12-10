import { test, expect } from '@playwright/test';
import {gotoReady,waitForReady} from './ready';
test('Base64 and URL conversion',async ({page})=>{
  await gotoReady(page,'/tools/base64/');
  await page.getByLabel('Input text').fill('hello');
  await page.getByRole('button',{name:'Encode',exact:true}).click();
  await expect(page.getByLabel('Output',{exact:true})).toHaveValue('aGVsbG8=');
  await page.getByRole('radio',{name:'Decode'}).check();
  await page.getByLabel('Input text').fill('aGVsbG8=');
  await page.getByRole('button',{name:'Decode',exact:true}).click();
  await expect(page.getByLabel('Output',{exact:true})).toHaveValue('hello');
  await gotoReady(page,'/tools/url-encoder/');
  await page.getByLabel('Input text').fill('a b&c');
  await page.getByRole('button',{name:'Encode',exact:true}).click();
  await expect(page.getByLabel('Output',{exact:true})).toHaveValue('a%20b%26c');
});
test('SHA hash from text and file',async ({page})=>{
  // Hold the tool module until the SSR controls have been checked.
  let releaseModule!: ()=>void;
  const moduleGate=new Promise<void>(resolve=>{releaseModule=resolve;});
  const modulePattern='**/_astro/DeveloperTool.*.js';
  await page.route(modulePattern,async route=>{await moduleGate;await route.continue();});
  try{
    await page.goto('/tools/hash-generator/',{waitUntil:'commit'});
    await expect(page.getByLabel('Input text')).toBeDisabled();
    await expect(page.getByRole('button',{name:'Generate hash'})).toBeDisabled();
    await expect(page.getByText('Preparing utility. JavaScript is required for local processing.',{exact:true})).toBeVisible();
  }finally{releaseModule();}
  await waitForReady(page);
  await page.unroute(modulePattern);
  await expect(page.getByLabel('Input text')).toBeEnabled();
  await expect(page.getByRole('button',{name:'Generate hash'})).toBeEnabled();
  await page.getByLabel('Input text').fill('abc');
  await expect(page.getByLabel('Input text')).toHaveValue('abc');
  await page.getByRole('button',{name:'Generate hash'}).click();
  const expected='ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';
  await expect(page.getByLabel('Output',{exact:true})).toHaveValue(expected);
  await page.getByRole('radio',{name:'file'}).check();
  await expect(page.getByLabel('Output',{exact:true})).toHaveValue('');
  await page.getByLabel('Select file').setInputFiles({name:'abc.txt',mimeType:'text/plain',buffer:Buffer.from('abc')});
  await page.getByRole('button',{name:'Generate hash'}).click();
  await expect(page.getByLabel('Output',{exact:true})).toHaveValue(expected);
});
