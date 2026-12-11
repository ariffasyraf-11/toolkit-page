import UtilityReady from './UtilityReady';
import { useRef, useState } from 'react';
import { encodeBase64, decodeBase64, convertUrl, hashBytes, hashText, type HashAlgorithm } from '../../lib/developer';
import { boundedOutput } from '../../lib/limits';
import { downloadFile } from '../../lib/download';
type Kind = 'base64' | 'url-encoder' | 'hash-generator';
const button = 'rounded-lg border border-current/30 px-4 py-2 disabled:opacity-50';
const maxSize = 5 * 1024 * 1024;
export default function DeveloperTool({kind}: {kind: Kind}) {
  const [input,setInput]=useState('');
  const [output,setOutput]=useState('');
  const [mode,setMode]=useState<'encode'|'decode'>('encode');
  const [component,setComponent]=useState(true);
  const [algorithm,setAlgorithm]=useState<HashAlgorithm>('SHA-256');
  const [file,setFile]=useState<File|null>(null);
  const [source,setSource]=useState<'text'|'file'>('text');
  const [error,setError]=useState('');
  const [status,setStatus]=useState('');
  const generation=useRef(0);
  const fileRef=useRef<HTMLInputElement>(null);
  const hash=kind==='hash-generator';
  function invalidate(){generation.current++;setOutput('');setError('');setStatus('');}
  async function process(){
    invalidate();const token=generation.current;
    try {
      let value:string;
      if(hash&&source==='file'){
        if(!file)throw new Error('Select a file first.');
        if(file.size>maxSize)throw new Error('File exceeds 5 MiB.');
        value=await hashBytes(new Uint8Array(await file.arrayBuffer()),algorithm);
      } else {
        if(new Blob([input]).size>maxSize)throw new Error('Input exceeds 5 MiB.');
        value=hash?await hashText(input,algorithm):kind==='base64'?(mode==='encode'?encodeBase64(input):decodeBase64(input)):convertUrl(input,mode,component);
      }
      if(token===generation.current){setOutput(boundedOutput(value));setStatus('Processed successfully.');}
    }catch(err){if(token===generation.current)setError(err instanceof Error?err.message:'Processing failed.');}
  }
  async function copy(){try{await navigator.clipboard.writeText(output);setStatus('Copied.');}catch{setStatus('Copy unavailable. Select the output manually.');}}
  function reset(){invalidate();setInput('');setMode('encode');setComponent(true);setAlgorithm('SHA-256');setSource('text');setFile(null);if(fileRef.current)fileRef.current.value='';}
  return <UtilityReady>
    {hash?<><label className="block">Hash algorithm<select autoComplete="off" className="ml-2 rounded border p-2" value={algorithm} onChange={e=>{invalidate();setAlgorithm(e.target.value as HashAlgorithm);}}><option>SHA-256</option><option>SHA-512</option></select></label><fieldset className="flex gap-4"><legend>Input source</legend>{(['text','file'] as const).map(item=><label key={item}><input autoComplete="off" type="radio" name="source" checked={source===item} onChange={()=>{invalidate();setSource(item);}}/> {item}</label>)}</fieldset></>:
    <fieldset className="flex gap-4"><legend>Operation</legend>{(['encode','decode'] as const).map(item=><label key={item}><input autoComplete="off" type="radio" name="mode" checked={mode===item} onChange={()=>{invalidate();setMode(item);}}/> {item==='encode'?'Encode':'Decode'}</label>)}</fieldset>}
    {kind==='url-encoder'&&<label className="block"><input autoComplete="off" type="checkbox" checked={component} onChange={e=>{invalidate();setComponent(e.target.checked);}}/> Encode/decode URL component (uncheck for full URI)</label>}
    {hash&&source==='file'?<label className="block">Select file (up to 5 MiB)<input autoComplete="off" ref={fileRef} type="file" className="block max-w-full" onChange={e=>{invalidate();setFile(e.target.files?.[0]??null);}}/></label>:
    <label className="block">Input text<textarea autoComplete="off" className="mt-2 w-full rounded border p-3 font-mono" rows={8} value={input} onChange={e=>{invalidate();setInput(e.target.value);}}/></label>}
    <div className="flex flex-wrap gap-2"><button className={button} onClick={()=>void process()}>{hash?'Generate hash':mode==='encode'?'Encode':'Decode'}</button><button className={button} onClick={reset}>Reset</button></div>
    {error&&<p role="alert" className="rounded border border-red-500 p-3">{error}</p>}
    <div><label htmlFor="developer-output" className="block">Output</label><textarea autoComplete="off" id="developer-output" readOnly className="mt-2 w-full rounded border p-3 font-mono" rows={6} value={output}/></div>
    <div className="flex gap-2 flex-wrap"><button className={button} disabled={!output} onClick={()=>void copy()}>Copy output</button><button className={button} disabled={!output} onClick={()=>downloadFile(output,kind+'.txt','text/plain')}>Download text</button></div>
    <p className="text-sm opacity-80">{hash?'Hashes are not encryption and plain SHA hashes are not suitable for password storage.':kind==='base64'?'Standard padded Base64 for UTF-8 text. Encoding is not encryption.':'URL component mode escapes reserved characters; full URI mode preserves URI delimiters. Plus signs are not converted to spaces.'}</p>
    <p role="status">{status}</p>
  </UtilityReady>;
}
