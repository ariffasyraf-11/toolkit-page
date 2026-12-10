import {readdir,readFile,writeFile,mkdir,unlink} from 'node:fs/promises';
import {join,relative,sep} from 'node:path';
const root='dist';
async function walk(dir){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())out.push(...await walk(p));else out.push(p);}return out;}
const paths=await walk(root);
const published=new Set(paths.map(p=>relative(root,p).split(sep).join('/')));
const reports=paths.filter(p=>p.endsWith(sep+'third-party-bundle-inventory.json'));
if(!reports.length)throw Error('No bundle inventory emitted');
const entries=new Map();
function merge(entry){const key=entry.name+'@'+entry.version;const prior=entries.get(key);if(prior){prior.files=[...new Set([...prior.files,...entry.files])];for(const n of entry.notices)if(!prior.notices.some(x=>x.name===n.name&&x.text===n.text))prior.notices.push(n);}else entries.set(key,entry);}
for(const report of reports){for(const entry of JSON.parse(await readFile(report,'utf8'))){entry.files=entry.files.filter(f=>published.has(f));if(entry.files.length)merge(entry);}await unlink(report);}
if(!entries.size)throw Error('No contributors matched published bundle files');
// Tailwind is imported in global.css; include its license conservatively for generated CSS.
const css=[...published].filter(p=>p.endsWith('.css'));
if(css.length){
 const dir='node_modules/tailwindcss';
 const pkg=JSON.parse(await readFile(join(dir,'package.json'),'utf8'));
 const notices=[];
 for(const name of (await readdir(dir,{withFileTypes:true})).filter(e=>e.isFile()&&/^(licen[cs]e|copying|notice|copyright)([._-]|$)/i.test(e.name)).map(e=>e.name))notices.push({name,text:await readFile(join(dir,name),'utf8')});
 merge({name:pkg.name,version:pkg.version,license:pkg.license??null,files:css,notices});
}
const inventory=[...entries.values()].sort((a,b)=>a.name.localeCompare(b.name));
await mkdir('release-reports',{recursive:true});
await writeFile('release-reports/distribution.json',JSON.stringify(inventory,null,2));
let notices='UtilityKit — Third-party notices\n\nOriginal UtilityKit source retains existing copyright; no new open-source license is granted. Third-party components retain their own license terms. Notices reproduced from installed packages matched to published JavaScript assets, plus Tailwind CSS attribution. Virtual or embedded contributors may require additional review.\n';
for(const entry of inventory){notices+='\n'+entry.name+' '+entry.version+' — '+(entry.license??'UNKNOWN')+'\n';for(const n of entry.notices)notices+='\n'+n.name+'\n'+n.text+'\n';}
await writeFile(join(root,'third-party-notices.txt'),notices);
const review=inventory.filter(e=>!e.license||!e.notices.some(n=>n.text.trim())||!/^(MIT|ISC|BSD-2-Clause|BSD-3-Clause|Apache-2.0|0BSD|Unlicense)$/.test(e.license)).map(e=>({name:e.name,version:e.version,license:e.license,hasNotice:e.notices.some(n=>n.text.trim())}));
await writeFile('release-reports/license-review.json',JSON.stringify(review,null,2));
console.log(JSON.stringify({contributors:inventory.length,reviewRequired:review},null,2));
if(review.length)throw Error('Third-party notices require review; do not publish automatically');
