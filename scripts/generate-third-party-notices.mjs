import {readdir,readFile,writeFile,mkdir,unlink} from 'node:fs/promises';
import {join} from 'node:path';
const root='dist';
async function walk(dir){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())out.push(...await walk(p));else out.push(p);}return out;}
const paths=await walk(root);
const reports=paths.filter(p=>p.endsWith('/third-party-bundle-inventory.json'));
if(!reports.length)throw Error('No client bundle inventory emitted');
const entries=new Map();
for(const report of reports){for(const entry of JSON.parse(await readFile(report,'utf8'))){const key=entry.name+'@'+entry.version;const prior=entries.get(key);if(prior){prior.files=[...new Set([...prior.files,...entry.files])];for(const n of entry.notices)if(!prior.notices.some(x=>x.name===n.name&&x.text===n.text))prior.notices.push(n);}else entries.set(key,entry);}await unlink(report);}
const inventory=[...entries.values()].sort((a,b)=>a.name.localeCompare(b.name));
if(!inventory.length)throw Error('Empty client bundle inventory');
await mkdir('release-reports',{recursive:true});
await writeFile('release-reports/distribution.json',JSON.stringify(inventory,null,2));
let notices='UtilityKit — Third-party notices\n\nNotices reproduced from installed packages identified in generated JavaScript chunks. This does not grant a license to UtilityKit source code. Generated CSS, copied assets and non-JS contributors require separate review.\n';
for(const entry of inventory){notices+='\n'+entry.name+' '+entry.version+' — '+(entry.license??'UNKNOWN')+'\n';for(const n of entry.notices)notices+='\n'+n.name+'\n'+n.text+'\n';}
await writeFile(join(root,'third-party-notices.txt'),notices);
const review=inventory.filter(e=>!e.license||!e.notices.length||!/^(MIT|ISC|BSD-2-Clause|BSD-3-Clause|Apache-2.0|0BSD|Unlicense)$/.test(e.license)).map(e=>({name:e.name,version:e.version,license:e.license,hasNotice:!!e.notices.length}));
await writeFile('release-reports/license-review.json',JSON.stringify(review,null,2));
console.log(JSON.stringify({contributors:inventory.length,reviewRequired:review},null,2));
