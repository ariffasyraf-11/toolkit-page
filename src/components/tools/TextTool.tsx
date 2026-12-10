import UtilityReady from './UtilityReady';
import { useState } from 'react';
import { MAX_LIVE_TEXT_BYTES } from '../../lib/limits';
import { cleanText, convertCase, textStats, type CaseMode, type CleanOptions } from '../../lib/text';
type Kind = 'word-counter' | 'case-converter' | 'text-cleaner';
const defaults: CleanOptions = {trimLines:true, collapseSpaces:true, removeBlankLines:true};
const modes: {value: CaseMode; label: string}[] = [
  {value:'upper', label:'UPPERCASE'}, {value:'lower', label:'lowercase'},
  {value:'title', label:'Title Case'}, {value:'sentence', label:'Sentence case'},
];
const examples = { 'word-counter':'Everyday tools, in one place.', 'case-converter':'hello world. welcome to UtilityKit!', 'text-cleaner':'  hello    world  \n\n  another   line  ' };
const button = 'rounded-lg border border-current/30 px-4 py-2 disabled:opacity-50';
export default function TextTool({kind}: {kind: Kind}) {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<CaseMode>('upper');
  const [options, setOptions] = useState<CleanOptions>(defaults);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const output = kind === 'case-converter' ? convertCase(input,mode) : kind === 'text-cleaner' ? cleanText(input,options) : input;
  const stats = textStats(input);
  function changeInput(value:string) { if(new TextEncoder().encode(value).length > MAX_LIVE_TEXT_BYTES){setError('Text exceeds the 256 KiB live-processing limit.');return;} setError('');setInput(value); setStatus(''); }
  async function copy() {
    try { await navigator.clipboard.writeText(output); setStatus('Copied to clipboard.'); }
    catch { setStatus('Copy unavailable. Select the text and copy manually.'); }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([output], {type:'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url; link.download = kind + '.txt'; link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus('Download requested.');
  }
  function reset() { changeInput(''); setMode('upper'); setOptions(defaults); }
  return <UtilityReady>
    <label className="block font-semibold" htmlFor="tool-input">Input text</label>
    <textarea autoComplete="off" id="tool-input" aria-invalid={!!error} aria-describedby={error?'text-limit text-error':'text-limit'} className="w-full rounded-lg border border-current/30 p-4" rows={9} value={input} onChange={e=>changeInput(e.target.value)} placeholder="Enter or paste text here" />
    <div className="flex flex-wrap gap-2">
      <button className={button} onClick={()=>changeInput(examples[kind])}>Load example</button>
      <button className={button} onClick={()=>changeInput('')}>Clear</button>
      <button className={button} onClick={reset}>Reset</button>
    </div>
    <p id="text-limit" className="text-sm">Live text input limit: 256 KiB (UTF-8). Word counts use whitespace; characters count Unicode code points, not visual graphemes.</p>
    {error && <p id="text-error" role="alert">{error}</p>}
    {kind === 'word-counter' && <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {Object.entries({'Words':stats.words,'Characters':stats.characters,'Characters without whitespace':stats.withoutWhitespace,'Lines':stats.lines,'Reading time (minutes, 200 wpm)':stats.readingMinutes.toFixed(2)}).map(([label,value])=><div key={label} className="rounded-lg border border-current/20 p-4"><div className="text-sm">{label}</div><div className="text-2xl font-bold">{value}</div></div>)}
    </div>}
    {kind === 'case-converter' && <fieldset className="space-y-2"><legend className="font-semibold">Conversion mode</legend><div className="flex flex-wrap gap-4">{modes.map(item=><label key={item.value} className="flex gap-2"><input autoComplete="off" type="radio" name="case-mode" checked={mode===item.value} onChange={()=>{setMode(item.value);setStatus('');}} />{item.label}</label>)}</div></fieldset>}
    {kind === 'text-cleaner' && <fieldset className="space-y-2"><legend className="font-semibold">Cleaning options</legend>{([['trimLines','Trim line edges'],['collapseSpaces','Collapse spaces and tabs'],['removeBlankLines','Remove blank lines']] as const).map(([key,label])=><label key={key} className="flex gap-2"><input autoComplete="off" type="checkbox" checked={options[key]} onChange={e=>{setOptions(previous=>({...previous,[key]:e.target.checked}));setStatus('');}} />{label}</label>)}</fieldset>}
    {kind !== 'word-counter' && <div><label htmlFor="tool-output" className="mb-2 block font-semibold">Output text</label><textarea autoComplete="off" id="tool-output" className="w-full rounded-lg border border-current/30 p-4" readOnly rows={9} value={output}/></div>}
    <div className="flex flex-wrap gap-2"><button className={button} disabled={!output||!!error} onClick={copy}>Copy text</button><button className={button} disabled={!output||!!error} onClick={download}>Download text</button></div>
    <p role="status" className="text-sm">{status}</p>
  </UtilityReady>;
}
