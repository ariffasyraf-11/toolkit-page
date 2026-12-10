import { test, expect } from '@playwright/test';
const marker='utilitykit-private-synthetic-734';
const cases=[
  ['word-counter','Input text',marker,'',''],
  ['case-converter','Input text',marker,'','Output text'],
  ['text-cleaner','Input text',marker,'','Output text'],
  ['json-formatter','Input text',JSON.stringify({private:marker}),'Format JSON','Output JSON'],
  ['csv-viewer','Input text','name,id\n'+marker+',001','Preview CSV',''],
  ['csv-to-json','Input text','name,id\n'+marker+',001','Convert to JSON','Output JSON'],
  ['qr-code-generator','Text or URL','https://example.invalid/'+marker,'Generate QR code',''],
  ['password-generator','Password length','16','Generate password','Generated output'],
  ['uuid-generator','UUID count','2','Generate UUIDs','Generated output'],
  ['base64','Input text',marker,'Encode','Output'],
  ['url-encoder','Input text',marker+' &','Encode','Output'],
  ['hash-generator','Input text',marker,'Generate hash','Output'],
] as const;
const desktopSmoke = new Set(['case-converter','text-cleaner','json-formatter','csv-to-json','base64','url-encoder','hash-generator','qr-code-generator','password-generator','csv-viewer']);
for(const [slug,label,input,action,output] of cases){
  test(slug+' keeps synthetic inputs and generated results local'+(desktopSmoke.has(slug)?' @desktop-smoke':'')+(slug==='qr-code-generator'?' @mobile-smoke':''),async({page,context})=>{
    const unexpected:string[]=[];
    const origin='http://127.0.0.1:4321';
    context.on('request',r=>{
      const u=new URL(r.url());
      if(['http:','https:'].includes(u.protocol)&&(u.origin!==origin||r.method()!=='GET'||r.url().includes(marker)||r.postData()))unexpected.push(r.method()+' '+r.url());
    });
    await page.goto('/tools/'+slug+'/');
    await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
    await page.getByLabel(label,{exact:true}).fill(input);
    if(action)await page.getByRole('button',{name:action,exact:true}).click();
    if(output){
      const result=page.getByLabel(output,{exact:true});
      await expect(result).toBeVisible();
      await expect(result).toHaveValue(slug==='password-generator'?/^.{16}$/:slug==='uuid-generator'?/^[0-9a-f-]{36}\n[0-9a-f-]{36}$/:/[\s\S]+/);
    }
    if(slug==='word-counter')await expect(page.getByText('Words',{exact:true}).locator('..')).toContainText('1');
    if(slug==='csv-viewer')await expect(page.getByRole('cell',{name:marker})).toBeVisible();
    if(slug==='qr-code-generator')await expect(page.getByRole('img',{name:'Generated QR code'})).toHaveAttribute('src',/^data:image\/png;base64,/);
    const download=page.getByRole('button',{name:/^Download (text|JSON|PNG)$/});
    if(await download.count()){
      const event=page.waitForEvent('download');
      await download.click();
      expect((await event).suggestedFilename()).toMatch(/\.(txt|json|png)$/);
    }
    const generated=output?await page.getByLabel(output,{exact:true}).inputValue():'';
    const stored=await page.evaluate(()=>({local:{...localStorage},session:{...sessionStorage},cookie:document.cookie}));
    expect(Object.keys(stored.local).filter(k=>k!=='utilitykit.preferences.v1')).toEqual([]);
    expect(Object.keys(stored.session)).toEqual([]);
    expect(stored.cookie).toBe('');
    const serialized=JSON.stringify(stored);
    expect(serialized).not.toContain(marker);
    if(generated.length>12)expect(serialized).not.toContain(generated);
    await page.reload();
    await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
    if(label==='Input text'||label==='Text or URL')await expect(page.getByLabel(label,{exact:true})).toHaveValue('');
    if(slug==='qr-code-generator')await expect(page.getByRole('img',{name:'Generated QR code'})).toHaveCount(0);
    if(slug==='csv-viewer')await expect(page.getByRole('table')).toHaveCount(0);
    if(output==='Generated output')await expect(page.getByLabel(output,{exact:true})).toHaveCount(0);
    else if(output)await expect(page.getByLabel(output,{exact:true})).toHaveValue('');
    expect(unexpected).toEqual([]);
  });
}
test('oversized text and file inputs produce controlled errors',async({page})=>{
  await page.goto('/tools/word-counter/');
  await page.getByLabel('Input text').fill('x'.repeat(256*1024+1));
  await expect(page.getByRole('alert')).toContainText('256 KiB');
  await page.getByRole('button',{name:'Reset',exact:true}).click();
  await expect(page.getByRole('alert')).toHaveCount(0);
  await page.goto('/tools/json-formatter/');
  await page.locator('input[type=file]').setInputFiles({name:'large.json',mimeType:'application/json',buffer:Buffer.alloc(5*1024*1024+1)});
  await expect(page.getByRole('alert')).toContainText('5 MiB');
});
