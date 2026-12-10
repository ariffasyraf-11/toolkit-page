import {useRef,useState} from 'react';
import {categories,tools,type Category,type Tool} from '../data/tools';
import {descriptions} from '../data/descriptions';
import {usePreferences} from '../lib/usePreferences';
import {toggleFavorite,updatePreferences} from '../lib/preferences';
type Filter='All'|Category|'Favorites'|'Recent';
const marks:Record<Category,string>={Text:'Aa',Data:'▤',Generators:'✳',Developer:'</>'};
function ToolCard({tool,saved}:{tool:Tool;saved:boolean}){
  return <li className="tool-card"><div className="flex items-start justify-between gap-3"><span className="category-mark" aria-hidden="true">{marks[tool.category]}</span><button type="button" className="favorite-button" aria-label={'Favorite '+tool.name} aria-pressed={saved} onClick={()=>updatePreferences(p=>toggleFavorite(p,tool.slug))}>{saved?'★':'☆'}</button></div><h3 className="font-semibold text-lg"><a className="tool-link" href={'/tools/'+tool.slug+'/'}>{tool.name}</a></h3><p className="muted text-sm leading-relaxed">{descriptions[tool.slug]}</p><span className="text-xs muted">{tool.category} · Local processing</span></li>;
}
export default function ToolDirectory(){
  const searchRef=useRef<HTMLInputElement>(null);
  const [query,setQuery]=useState('');
  const [filter,setFilter]=useState<Filter>('All');
  const {favorites,recent}=usePreferences();
  const search=query.trim().toLowerCase();
  const available=tools.filter(t=>t.available);
  const filtered=available.filter(t=>(filter==='All'||filter===t.category||(filter==='Favorites'&&favorites.includes(t.slug))||(filter==='Recent'&&recent.includes(t.slug)))&&[t.name,t.category,descriptions[t.slug]??'',t.slug].join(' ').toLowerCase().includes(search));
  if(filter==='Recent')filtered.sort((a,b)=>recent.indexOf(a.slug)-recent.indexOf(b.slug));
  function cards(items:readonly Tool[]){return <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(tool=><ToolCard key={tool.slug} tool={tool} saved={favorites.includes(tool.slug)}/>)}</ul>;}
  return <section className="space-y-6">
    <div className="surface p-4 sm:p-5 space-y-4"><label className="block font-medium" htmlFor="tool-search">Search tools</label><input ref={searchRef} id="tool-search" type="search" className="w-full" placeholder="Try CSV, password or SHA-256" value={query} onChange={event=>setQuery(event.target.value)}/>
    <div role="group" aria-label="Filter tools" className="flex flex-wrap gap-2">{(['All',...categories,'Favorites','Recent'] as const).map(item=><button key={item} type="button" className="filter-button" aria-pressed={filter===item} onClick={()=>setFilter(item)}>{item}{item==='Favorites'?' ('+favorites.length+')':item==='Recent'?' ('+recent.length+')':''}</button>)}</div>
    <div className="flex items-center justify-between gap-3"><p role="status" className="muted text-sm">{filtered.length} {filtered.length===1?'tool':'tools'} found</p>{(query||filter!=='All')&&<button type="button" className="text-sm underline" onClick={()=>{setQuery('');setFilter('All');searchRef.current?.focus();}}>Clear filters</button>}</div></div>
    {filtered.length===0?<div className="surface p-6"><p>{filter==='Favorites'&&!query?'Save a tool using its star button.':filter==='Recent'&&!query?'Visit a tool to see it here.':'No matching tools. Try another search.'}</p></div>:filter==='All'&&!query?categories.map(category=><section key={category} className="space-y-3"><h2 className="text-xl font-semibold">{category} tools</h2>{cards(filtered.filter(t=>t.category===category))}</section>):cards(filtered)}
    {(favorites.length>0||recent.length>0)&&<div className="flex flex-wrap gap-4 text-sm"><button type="button" className="underline" onClick={()=>updatePreferences(p=>({...p,recent:[]}))}>Clear recent tools</button><button type="button" className="underline" onClick={()=>updatePreferences(p=>({...p,favorites:[]}))}>Clear favorites</button></div>}
    <p className="muted text-xs">Favorites, recent tool names and theme are saved only in this browser. Tool inputs and results are not saved.</p>
  </section>;
}
