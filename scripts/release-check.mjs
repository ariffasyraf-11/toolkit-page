import {readdir,readFile,stat,mkdir,writeFile} from 'node:fs/promises';
import {join,relative,sep} from 'node:path';
import {gzipSync} from 'node:zlib';
import {routes,httpsOrigin,assertPage,assertSeo,assertHeaders} from './deployment-shared.mjs';
const root='dist';
const origin=process.env.SITE_URL?httpsOrigin(process.env.SITE_URL):undefined;
const preview=process.env.PUBLIC_PREVIEW==='true';
async function walk(dir){const out=[];for(const entry of await readdir(dir,{withFileTypes:true})){const p=join(dir,entry.name);if(entry.isDirectory())out.push(...await walk(p));else out.push(p);}return out;}
const paths=await walk(root);
const pages=routes.map(p=>p==='/'?'index.html':p.slice(1)+'index.html');
const required=[...pages,'404.html','robots.txt','sitemap.xml','_headers','third-party-notices.txt'];
for(const path of required)await stat(join(root,path));
for(const [i,path] of pages.entries())assertPage(await readFile(join(root,path),'utf8'),routes[i],origin,preview);
assertPage(await readFile(join(root,'404.html'),'utf8'),'/404.html',origin,preview,true);
assertSeo(await readFile(join(root,'sitemap.xml'),'utf8'),await readFile(join(root,'robots.txt'),'utf8'),origin,preview);
const rules=await readFile(join(root,'_headers'),'utf8');
const [global,assets]=rules.split('/_astro/*');
if(!global.startsWith('/*')||!assets?.includes('Cache-Control: public, max-age=31536000, immutable'))throw Error('Static header rules mismatch');
const headers=new Headers(global.split('\n').filter(l=>/^\s+[^:]+:/.test(l)).map(l=>{const i=l.indexOf(':');return [l.slice(0,i).trim(),l.slice(i+1).trim()];}));
assertHeaders(headers,'_headers');
let total=0,js=0,css=0,jsGzip=0,cssGzip=0;
const assetsReport=[];
for(const path of paths){const size=(await stat(path)).size;total+=size;const name=relative(root,path).split(sep).join('/');if(/\.(js|css)$/.test(path)){const gzip=gzipSync(await readFile(path)).length;if(path.endsWith('.js')){js+=size;jsGzip+=gzip;}else{css+=size;cssGzip+=gzip;}assetsReport.push({path:name,bytes:size,gzipBytes:gzip});}}
const budgets={totalBytes:650*1024,javascriptBytes:350*1024,cssBytes:100*1024};
const report={requiredFiles:required.length,totalFiles:paths.length,totalBytes:total,javascriptBytes:js,cssBytes:css,javascriptGzipBytes:jsGzip,cssGzipBytes:cssGzip,seoMode:preview?'preview':origin?'production-configured':'unconfigured',origin:origin??null,seoRoutes:routes.length,budgets,assets:assetsReport.sort((a,b)=>b.bytes-a.bytes)};
await mkdir('release-reports',{recursive:true});await writeFile('release-reports/build-performance.json',JSON.stringify(report,null,2));
console.log(JSON.stringify({...report,assets:undefined},null,2));
for(const [key,limit] of Object.entries(budgets))if(report[key]>limit)throw Error(key+' exceeds provisional release budget '+limit);
