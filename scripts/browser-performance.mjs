import {chromium,devices} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const origin=new URL(process.argv[2]??'http://127.0.0.1:4321');
if(origin.origin!==origin.href.replace(/\/$/,'')||!(origin.protocol==='https:'||origin.origin==='http://127.0.0.1:4321'))throw Error('Use HTTPS origin or local preview');
const browser=await chromium.launch();
const results=[];
try{
  for(const profile of ['Desktop Chrome','Pixel 7']){
    for(const path of ['/','/tools/json-formatter/','/tools/qr-code-generator/']){
      for(let run=1;run<=3;run++){
        const context=await browser.newContext({...devices[profile]});
        try{
          const page=await context.newPage();
          await page.addInitScript(()=>{
            globalThis.__ukMetrics={lcp:null,cls:0};
            try{new PerformanceObserver(list=>{for(const e of list.getEntries())globalThis.__ukMetrics.lcp=e.startTime;}).observe({type:'largest-contentful-paint',buffered:true});}catch{}
            try{new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)globalThis.__ukMetrics.cls+=e.value;}).observe({type:'layout-shift',buffered:true});}catch{}
          });
          const response=await page.goto(new URL(path,origin).href,{waitUntil:'load',timeout:30000});
          if(!response?.ok()||new URL(page.url()).origin!==origin.origin)throw Error('Unexpected navigation result');
          await page.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));
          await page.waitForTimeout(1000);
          const metrics=await page.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0];return {...globalThis.__ukMetrics,domContentLoadedMs:n.domContentLoadedEventEnd,loadMs:n.loadEventEnd,resourceTransferBytes:performance.getEntriesByType('resource').reduce((sum,e)=>sum+e.transferSize,0)};});
          results.push({profile,path,run,...metrics});
        }finally{await context.close();}
      }
    }
  }
}finally{await browser.close();}
const report={origin:origin.origin,checkedAt:new Date().toISOString(),method:'Three fresh-context unthrottled Chromium lab navigations per route/profile; mobile emulation only; CLS is observed initial shifts, not full-session CWV; INP not measured',results};
await mkdir('release-reports',{recursive:true});await writeFile('release-reports/browser-performance.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
