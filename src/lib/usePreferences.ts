import {useEffect,useState} from 'react';
import {defaults,readPreferences} from './preferences';
export function usePreferences(){
  const [preferences,setPreferences]=useState(defaults);
  useEffect(()=>{
    const refresh=()=>setPreferences(readPreferences());
    refresh();
    window.addEventListener('utilitykit:preferences',refresh);
    window.addEventListener('storage',refresh);
    return ()=>{window.removeEventListener('utilitykit:preferences',refresh);window.removeEventListener('storage',refresh);};
  },[]);
  return preferences;
}
