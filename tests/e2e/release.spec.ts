import {test,expect} from '@playwright/test';
test('release pages, metadata and navigation',async({page})=>{
  await page.goto('/');
  await expect(page.locator('meta[name=description]')).toHaveAttribute('content',/.+/);
  await page.getByRole('link',{name:'Privacy',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Privacy information'})).toBeVisible();
  await page.getByRole('link',{name:'About',exact:true}).click();
  await expect(page.getByRole('heading',{name:'About UtilityKit'})).toBeVisible();
  await page.goto('/404.html');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content',/noindex/);
});
test('representative utility processing makes no remote requests',async({page})=>{
  const external:string[]=[];
  page.on('request',request=>{const url=new URL(request.url());if(['http:','https:'].includes(url.protocol)&&url.hostname!=='127.0.0.1')external.push(url.href);});
  await page.goto('/tools/json-formatter/');
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
  await page.getByLabel('Input text').fill('{"private":"sample"}');
  await expect(page.getByLabel('Input text')).toHaveValue('{"private":"sample"}');
  await page.getByRole('button',{name:'Format JSON'}).click();
  await expect(page.getByLabel('Output JSON')).toHaveValue(/sample/);
  await page.goto('/tools/qr-code-generator/');
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
  await page.getByLabel('Text or URL').fill('https://example.invalid/private');
  await expect(page.getByLabel('Text or URL')).toHaveValue('https://example.invalid/private');
  await page.getByRole('button',{name:'Generate QR code'}).click();
  await expect(page.getByRole('img',{name:'Generated QR code'})).toBeVisible();
  await page.goto('/tools/hash-generator/');
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
  await page.getByLabel('Input text').fill('abc');
  await expect(page.getByLabel('Input text')).toHaveValue('abc');
  await page.getByRole('button',{name:'Generate hash'}).click();
  await expect(page.getByLabel('Output',{exact:true})).toHaveValue(/^[a-f0-9]{64}$/);
  expect(external).toEqual([]);
});

test('public third-party notices are accessible and include core browser libraries',async({page,request})=>{
  await page.goto('/about/');
  await expect(page.getByRole('link',{name:'Third-party software notices'})).toHaveAttribute('href','/third-party-notices.txt');
  const response=await request.get('/third-party-notices.txt');
  expect(response.ok()).toBeTruthy();
  const body=await response.text();
  for(const name of ['react ','react-dom ','papaparse ','qrcode ','tailwindcss '])expect(body).toContain(name);
  expect(body).toContain('Copyright');
  expect(body).toContain('no new open-source license is granted');
});
