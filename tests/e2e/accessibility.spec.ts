import {test,expect,type Page} from '@playwright/test';
const slugs=['word-counter','case-converter','text-cleaner','json-formatter','csv-viewer','csv-to-json','qr-code-generator','password-generator','uuid-generator','base64','url-encoder','hash-generator'];
async function ready(page:Page,path:string){
  await page.goto(path);
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
}
test('keyboard skip link reaches main and focus remains visible @desktop-smoke',async({page})=>{
  await ready(page,'/');
  await page.keyboard.press('Tab');
  const skip=page.getByRole('link',{name:'Skip to content'});
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  await page.keyboard.press('Tab');
  expect(await page.evaluate(()=>document.activeElement?.matches(':focus-visible'))).toBe(true);
});
test('keyboard search and filter clear restore focus',async({page})=>{
  await ready(page,'/tools/');
  const search=page.getByRole('searchbox');
  await search.focus();
  await page.keyboard.type('JSON Formatter');
  await expect(page.getByRole('status')).toHaveText('1 tool found');
  await page.getByRole('button',{name:'Clear filters'}).focus();
  await page.keyboard.press('Enter');
  await expect(search).toBeFocused();
  await expect(search).toHaveValue('');
});
test('keyboard JSON validation and recovery',async({page})=>{
  await ready(page,'/tools/json-formatter/');
  const input=page.getByLabel('Input text',{exact:true});
  await input.fill('{');
  const format=page.getByRole('button',{name:'Format JSON'});
  await format.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(input).toHaveAttribute('aria-invalid','true');
  await input.fill('{"ok":true}');
  await format.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByLabel('Output JSON')).toHaveValue(/"ok": true/);
  await expect(input).toHaveAttribute('aria-invalid','false');
});
test('CSV preview is a named keyboard-focusable region with table headers',async({page})=>{
  await ready(page,'/tools/csv-viewer/');
  await page.getByLabel('Input text').fill('id,name\n001,Apple');
  await page.getByRole('button',{name:'Preview CSV'}).click();
  const region=page.getByRole('region',{name:'CSV preview'});
  await region.focus();
  await expect(region).toBeFocused();
  await expect(region.getByRole('columnheader',{name:'id'})).toBeVisible();
  await expect(region.getByRole('table')).toHaveAccessibleName('CSV data preview');
});
test('clipboard denial produces a readable fallback without losing output @desktop-smoke @mobile-smoke',async({page})=>{
  await page.addInitScript(()=>{
    Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new Error('Denied in test'))}});
  });
  await ready(page,'/tools/case-converter/');
  await page.getByLabel('Input text').fill('local sample');
  await page.getByRole('button',{name:'Copy text'}).click();
  await expect(page.getByRole('status')).toContainText('Copy unavailable');
  await expect(page.getByLabel('Output text')).toHaveValue('LOCAL SAMPLE');
});
test('generator announces success without announcing generated secret',async({page})=>{
  await ready(page,'/tools/password-generator/');
  await page.getByRole('button',{name:'Generate password'}).click();
  const result=page.getByLabel('Generated output');
  await expect(result).toHaveValue(/^.{20}$/);
  await expect(page.getByRole('status')).toHaveText('Password generated.');
});
for(const width of [320,390]){
  test('all utilities reflow at '+width+' CSS pixels @mobile-smoke',async({page})=>{
    await page.setViewportSize({width,height:844});
    for(const path of ['/','/tools/',...slugs.map(s=>'/tools/'+s+'/')]){
      await ready(page,path);
      await expect(page.getByRole('main')).toBeVisible();
      const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
      expect(dimensions.scroll,path).toBeLessThanOrEqual(dimensions.client+1);
      await expect(page.getByRole('heading',{level:1})).toHaveCount(1);
    }
  });
}
test('theme colors remain readable and touch targets are sized @mobile-smoke',async({page})=>{
  await ready(page,'/tools/');
  for(const theme of ['light','dark']){
    await page.getByLabel('Color theme').selectOption(theme);
    await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
    const ratios=await page.evaluate(()=>{
      function lum(color:string){
        const rgb=color.match(/[\d.]+/g)?.slice(0,3).map(Number)??[];
        return rgb.map(v=>{const s=v/255;return s<=0.04045?s/12.92:((s+0.055)/1.055)**2.4;}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
      }
      function ratio(a:string,b:string){const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
      const card=document.querySelector('.tool-card')!;
      const body=getComputedStyle(document.body);
      return [ratio(body.color,body.backgroundColor),ratio(getComputedStyle(card.querySelector('.muted')!).color,getComputedStyle(card).backgroundColor)];
    });
    for(const ratio of ratios)expect(ratio).toBeGreaterThanOrEqual(4.5);
  }
  const favorite=page.getByRole('button',{name:'Favorite Word Counter',exact:true});
  const bounds=await favorite.boundingBox();
  expect(bounds?.width).toBeGreaterThanOrEqual(44);
  expect(bounds?.height).toBeGreaterThanOrEqual(44);
});
