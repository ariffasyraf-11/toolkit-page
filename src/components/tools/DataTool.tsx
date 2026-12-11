import UtilityReady from './UtilityReady';
import { useRef, useState } from 'react';
import { csvToJson, formatJson, parseCsv, type CsvTable } from '../../lib/data';
import { boundedOutput } from '../../lib/limits';
import { downloadFile } from '../../lib/download';
type Kind = 'json-formatter' | 'csv-viewer' | 'csv-to-json';
const maxSize = 5 * 1024 * 1024;
const button = 'rounded-lg border border-current/30 px-4 py-2 disabled:opacity-50';
export default function DataTool({kind}: {kind: Kind}) {
  const [input,setInput] = useState('');
  const [output,setOutput] = useState('');
  const [table,setTable] = useState<CsvTable|null>(null);
  const [delimiter,setDelimiter] = useState('');
  const [indent,setIndent] = useState('2');
  const [error,setError] = useState('');
  const [status,setStatus] = useState('');
  const [page,setPage] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);
  const generation = useRef(0);
  const json = kind === 'json-formatter';
  function invalidate() { generation.current++; setOutput('');setTable(null);setError('');setStatus('');setPage(0); }
  function change(value:string) { invalidate();setInput(value); }
  async function loadFile(file?: File) {
    if (!file) return;
    invalidate();
    const token = generation.current;
    setInput('');
    if (file.size > maxSize) { setError('File exceeds the 5 MiB limit.'); return; }
    try { const value = await file.text(); if (token === generation.current) change(value); }
    catch { if (token === generation.current) setError('Unable to read file.'); }
  }
  function process() {
    invalidate();
    try {
      if (new Blob([input]).size > maxSize) throw new Error('Input exceeds the 5 MiB limit.');
      if (json) setOutput(boundedOutput(formatJson(input, indent === 'minify' ? null : Number(indent))));
      else { const parsed = parseCsv(input,delimiter); if(kind === 'csv-to-json') setOutput(boundedOutput(csvToJson(parsed))); else setTable(parsed); }
      setStatus('Processed successfully.');
    } catch (err) { setError(err instanceof Error ? err.message : 'Unable to process input.'); }
  }
  async function copy() {
    try { await navigator.clipboard.writeText(output);setStatus('Copied to clipboard.'); }
    catch { setStatus('Copy unavailable. Select the output and copy manually.'); }
  }
  return <UtilityReady>
    <label className="block">Select {json?'JSON':'CSV'} file (up to 5 MiB)
      <input autoComplete="off" ref={fileRef} type="file" accept={json?'.json,application/json':'.csv,.tsv,text/csv,text/plain'} className="mt-2 block max-w-full" onChange={e=>{void loadFile(e.target.files?.[0]);e.target.value='';}} />
    </label>
    <label className="block font-semibold" htmlFor="data-input">Input text</label>
    <textarea autoComplete="off" id="data-input" aria-invalid={!!error} aria-describedby={error?'data-error':json?'json-limitations':undefined} className="w-full rounded-lg border border-current/30 p-4 font-mono" rows={9} value={input} onChange={e=>change(e.target.value)} />
    {json && <p id="json-limitations" className="text-sm">Formatting uses JavaScript numbers: large integers may lose precision, duplicate keys retain the last value, and numeric notation or key order may change. Keep the original for exact data preservation.</p>}
    <label className="block">{json?'Output format':'Delimiter'}
      {json?<select autoComplete="off" className="ml-3 rounded border p-2" value={indent} onChange={e=>{invalidate();setIndent(e.target.value);}}><option value="2">2 spaces</option><option value="4">4 spaces</option><option value="minify">Minified</option></select>:
      <select autoComplete="off" className="ml-3 rounded border p-2" value={delimiter} onChange={e=>{invalidate();setDelimiter(e.target.value);}}><option value="">Auto detect</option><option value=",">Comma</option><option value=";">Semicolon</option><option value={'\t'}>Tab</option><option value="|">Pipe</option></select>}
    </label>
    <div className="flex flex-wrap gap-2">
      <button className={button} onClick={process}>{json?'Format JSON':kind==='csv-viewer'?'Preview CSV':'Convert to JSON'}</button>
      <button className={button} onClick={()=>change(json?'{"name":"UtilityKit","active":true}':'name,quantity\nApple,2\nOrange,3')}>Load example</button>
      <button className={button} onClick={()=>{change('');setDelimiter('');setIndent('2');if(fileRef.current)fileRef.current.value='';}}>Reset</button>
    </div>
    {error && <p id="data-error" role="alert" className="rounded border border-red-500 p-3">{error}</p>}
    {table && <div className="space-y-3">
      <p>{table.rows.length} rows · {table.headers.length} columns</p>
      <div className="overflow-x-auto" role="region" aria-label="CSV preview" tabIndex={0}><table className="w-full border-collapse text-sm"><caption className="sr-only">CSV data preview</caption><thead><tr>{table.headers.map(header=><th scope="col" key={header} className="border p-2 text-left">{header}</th>)}</tr></thead><tbody>{table.rows.slice(page*50,page*50+50).map((row,i)=><tr key={page*50+i}>{row.map((cell,j)=><td key={j} className="border p-2 whitespace-pre-wrap">{cell}</td>)}</tr>)}</tbody></table></div>
      <div className="flex flex-wrap items-center gap-3"><button className={button} disabled={page===0} onClick={()=>setPage(p=>p-1)}>Previous</button><span aria-live="polite">Page {page+1} of {Math.max(1,Math.ceil(table.rows.length/50))}</span><button className={button} disabled={(page+1)*50>=table.rows.length} onClick={()=>setPage(p=>p+1)}>Next</button></div>
    </div>}
    {kind!=='csv-viewer' && <div><label htmlFor="data-output" className="mb-2 block font-semibold">Output JSON</label><textarea autoComplete="off" id="data-output" readOnly value={output} className="w-full rounded-lg border border-current/30 p-4 font-mono" rows={9}/><div className="mt-2 flex flex-wrap gap-2"><button className={button} disabled={!output} onClick={copy}>Copy JSON</button><button className={button} disabled={!output} onClick={()=>downloadFile(output,'output.json','application/json')}>Download JSON</button></div></div>}
    <p role="status">{status}</p>
  </UtilityReady>;
}
