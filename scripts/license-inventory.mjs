import {readFile,readdir} from 'node:fs/promises';
import {join} from 'node:path';
const result=[];
async function visit(root){
  let entries;try{entries=await readdir(root,{withFileTypes:true});}catch(error){if(error.code==='ENOENT')return;throw error;}
  for(const entry of entries){
    if(!entry.isDirectory()||entry.name.startsWith('.'))continue;
    const path=join(root,entry.name);
    if(entry.name.startsWith('@')){await visit(path);continue;}
    let manifest;try{manifest=JSON.parse(await readFile(join(path,'package.json'),'utf8'));}catch(error){if(error.code==='ENOENT')continue;throw error;}
    result.push({name:manifest.name,version:manifest.version,license:manifest.license??manifest.licenses??null,path});
    await visit(join(path,'node_modules'));
  }
}
await visit('node_modules');
result.sort((a,b)=>a.path.localeCompare(b.path));
console.log(JSON.stringify(result,null,2));
