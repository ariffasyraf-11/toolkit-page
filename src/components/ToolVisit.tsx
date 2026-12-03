import {useEffect} from 'react';
import {usePreferences} from '../lib/usePreferences';
import {recordVisit,toggleFavorite,updatePreferences} from '../lib/preferences';
export default function ToolVisit({slug}:{slug:string}){
  const {favorites}=usePreferences();
  useEffect(()=>{updatePreferences(p=>recordVisit(p,slug));},[slug]);
  const saved=favorites.includes(slug);
  return <button type="button" className="secondary-action" aria-pressed={saved} onClick={()=>updatePreferences(p=>toggleFavorite(p,slug))}>{saved?'★ Saved to favorites':'☆ Add to favorites'}</button>;
}
