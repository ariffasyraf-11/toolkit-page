import {readdir,readFile,stat} from 'node:fs/promises';
import {join} from 'node:path';
const root='dist';
async function walk(dir){const out=[];for(const entry of await readdir(dir,{withFileTypes:true})){const p=join(dir,entry.name);if(entry.isDirectory())out.push(...await walk(p));else out.push(p);}return out;}
const paths=await walk(root);
const pages=['index.html','tools/index.html','about/index.html','privacy/index.html','404.html','robots.txt','sitemap.xml','_headers','third-party-notices.txt'];
for(const slug of ['word-counter','case-converter','text-cleaner','json-formatter','csv-viewer','csv-to-json','qr-code-generator','password-generator','uuid-generator','base64','url-encoder','hash-generator'])pages.push('tools/'+slug+'/index.html');
for(const path of pages){await stat(join(root,path));}
let total=0,js=0;
for(const path of paths){const size=(await stat(path)).size;total+=size;if(path.endsWith('.js'))js+=size;}
const sitemap=await readFile(join(root,'sitemap.xml'),'utf8');
if(process.env.SITE_URL&&!sitemap.includes(new URL('/tools/',process.env.SITE_URL).href))throw Error('Sitemap missing production routes');
console.log(JSON.stringify({requiredFiles:pages.length,totalFiles:paths.length,totalBytes:total,javascriptBytes:js},null,2));
