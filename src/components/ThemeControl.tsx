import {useEffect} from 'react';
import {usePreferences} from '../lib/usePreferences';
import {updatePreferences,type Theme} from '../lib/preferences';
export default function ThemeControl(){
  const {theme}=usePreferences();
  useEffect(()=>{document.documentElement.dataset.theme=theme;},[theme]);
  return <label className="theme-control"><span className="sr-only">Color theme</span><select aria-label="Color theme" value={theme} onChange={event=>{const next=event.target.value as Theme;document.documentElement.dataset.theme=next;updatePreferences(p=>({...p,theme:next}));}}><option value="system">System theme</option><option value="light">Light</option><option value="dark">Dark</option></select></label>;
}
