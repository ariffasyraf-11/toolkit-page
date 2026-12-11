import UtilityReady from './UtilityReady';
import { useRef, useState } from 'react';
import QRCode from 'qrcode';
import { generatePassword, generateUuids, type Group } from '../../lib/generators';
import { downloadFile } from '../../lib/download';
type Kind='qr-code-generator'|'password-generator'|'uuid-generator';
const button='rounded-lg border border-current/30 px-4 py-2 disabled:opacity-50';
export default function GeneratorTool({kind}:{kind:Kind}) {
  const [input,setInput]=useState('');
  const [length,setLength]=useState('20');
  const [count,setCount]=useState('1');
  const [groups,setGroups]=useState<Group[]>(['upper','lower','digits','symbols']);
  const [size,setSize]=useState('256');
  const [output,setOutput]=useState('');
  const [error,setError]=useState('');
  const [status,setStatus]=useState('');
  const generation=useRef(0);
  const qr=kind==='qr-code-generator';
  const password=kind==='password-generator';
  function invalidate(){generation.current++;setOutput('');setError('');setStatus('');}
  async function generate(){
    invalidate();const token=generation.current;
    try{
      let value:string;
      if(qr){if(!input.trim())throw new Error('Enter text or a URL.');if(new TextEncoder().encode(input).length>2000)throw new Error('QR input exceeds 2000 UTF-8 bytes.');value=await QRCode.toDataURL(input,{width:Number(size),margin:4,errorCorrectionLevel:'M'});}
      else value=password?generatePassword(Number(length),groups):generateUuids(Number(count)).join('\n');
      if(token===generation.current){setOutput(value);setStatus(qr?'QR code generated.':password?'Password generated.':'UUIDs generated.');}
    }catch(err){if(token===generation.current)setError(err instanceof Error?err.message:'Generation failed.');}
  }
  async function copy(){try{await navigator.clipboard.writeText(output);setStatus('Copied.');}catch{setStatus('Copy unavailable. Select the output manually.');}}
  async function download(){
    if(qr){try{const blob=await (await fetch(output)).blob();downloadFile(blob,'qrcode.png','image/png');}catch{setError('Unable to download QR code.');}}
    else downloadFile(output,password?'password.txt':'uuids.txt','text/plain');
  }
  return <UtilityReady>
    {qr?<><label className="block">Text or URL<textarea autoComplete="off" className="mt-2 w-full rounded border p-3" rows={5} value={input} onChange={e=>{invalidate();setInput(e.target.value);}}/></label><label>Image size<select autoComplete="off" className="ml-2 rounded border p-2" value={size} onChange={e=>{invalidate();setSize(e.target.value);}}>{[256,512,1024].map(n=><option key={n} value={n}>{n} × {n}</option>)}</select></label></>:
      password?<><label className="block">Password length<input autoComplete="off" className="ml-2 rounded border p-2" type="number" min={8} max={128} value={length} onChange={e=>{invalidate();setLength(e.target.value);}}/></label><fieldset><legend className="font-semibold">Character groups</legend>{(['upper','lower','digits','symbols'] as const).map(group=><label key={group} className="flex gap-2"><input autoComplete="off" type="checkbox" checked={groups.includes(group)} onChange={e=>{invalidate();setGroups(old=>e.target.checked?[...old,group]:old.filter(g=>g!==group));}}/>{group}</label>)}</fieldset></>:
      <label className="block">UUID count<input autoComplete="off" className="ml-2 rounded border p-2" type="number" min={1} max={100} value={count} onChange={e=>{invalidate();setCount(e.target.value);}}/></label>}
    <div className="flex flex-wrap gap-2"><button className={button} onClick={()=>void generate()}>{qr?'Generate QR code':password?'Generate password':'Generate UUIDs'}</button><button className={button} onClick={()=>{invalidate();setInput('');setLength('20');setCount('1');setSize('256');setGroups(['upper','lower','digits','symbols']);}}>Reset</button></div>
    {error&&<p role="alert">{error}</p>}
    {output&&(qr?<img src={output} alt="Generated QR code" className="max-w-full h-auto bg-white" width={Number(size)} height={Number(size)}/>:<div><label className="block" htmlFor="generator-output">Generated output</label><textarea autoComplete="off" id="generator-output" readOnly className="mt-2 w-full rounded border p-3 font-mono" rows={5} value={output}/></div>)}
    <div className="flex flex-wrap gap-2">{!qr&&<button className={button} disabled={!output} onClick={()=>void copy()}>Copy output</button>}<button className={button} disabled={!output} onClick={()=>void download()}>{qr?'Download PNG':'Download text'}</button></div>
    {password&&<p className="text-sm opacity-80">Generated using browser cryptographic randomness. Copy or download only on a trusted device. Downloads are unencrypted plaintext files; the clipboard may retain your password.</p>}
    <p role="status">{status}</p>
  </UtilityReady>;
}
