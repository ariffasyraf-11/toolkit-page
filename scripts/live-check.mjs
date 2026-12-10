import {routes,httpsOrigin,assertPage,assertSeo,assertHeaders} from './deployment-shared.mjs';
const origin=httpsOrigin(process.argv[2]??'');
const preview=process.argv.includes('--preview');
async function get(path,status=200){
  const response=await fetch(new URL(path,origin),{redirect:'manual',signal:AbortSignal.timeout(20000)});
  if(response.status!==status)throw Error(path+': expected '+status+', got '+response.status);
  return response;
}
let asset;
for(const path of routes){
  const response=await get(path);assertHeaders(response.headers,path);
  if(!response.headers.get('content-type')?.includes('text/html'))throw Error(path+': expected HTML');
  const html=await response.text();assertPage(html,path,origin,preview);
  asset??=html.match(/(?:src|href)=["'](\/_astro\/[^"']+\.(?:js|css))["']/)?.[1];
}
const missing=await get('/utilitykit-deployment-check-not-found-734/',404);
assertHeaders(missing.headers,'404');assertPage(await missing.text(),'/404.html',origin,preview,true);
assertSeo(await (await get('/sitemap.xml')).text(),await (await get('/robots.txt')).text(),origin,preview);
if(!asset)throw Error('No fingerprinted asset found');
const assetResponse=await get(asset);
if(!/\bimmutable\b/i.test(assetResponse.headers.get('cache-control')??'')||!/(?:^|,\s*)max-age=31536000\b/i.test(assetResponse.headers.get('cache-control')??''))throw Error('Asset cache policy mismatch');
await assetResponse.body?.cancel();
const notice=await (await get('/third-party-notices.txt')).text();
if(!notice.includes('no new open-source license is granted')||!notice.includes('react '))throw Error('Third-party notice missing');
console.log(JSON.stringify({origin,mode:preview?'preview':'production',routes:routes.length,notFoundStatus:404,asset,securityHeaders:'passed',seo:'passed',notice:'present',checkedAt:new Date().toISOString()},null,2));
