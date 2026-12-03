import { tools } from '../data/tools';
export type Theme = 'system' | 'light' | 'dark';
export const preferenceKey = 'utilitykit.preferences.v1';
export interface Preferences { theme: Theme; favorites: string[]; recent: string[] }
export const defaults: Preferences = {theme:'system',favorites:[],recent:[]};
const valid = new Set(tools.filter(tool=>tool.available).map(tool=>tool.slug));
function slugs(value: unknown): string[] {
  return Array.isArray(value) ? [...new Set(value.filter((item):item is string=>typeof item==='string'&&valid.has(item)))] : [];
}
export function parsePreferences(raw: string | null): Preferences {
  try {
    const value=JSON.parse(raw ?? '{}');
    if(!value || typeof value!=='object') return {...defaults};
    return {theme:['light','dark','system'].includes(value.theme)?value.theme:'system',favorites:slugs(value.favorites),recent:slugs(value.recent).slice(0,6)};
  } catch { return {...defaults}; }
}
let memory: Preferences = {...defaults};
export function readPreferences(): Preferences {
  try { memory=parsePreferences(window.localStorage.getItem(preferenceKey)); } catch { /* session fallback */ }
  return memory;
}
export function updatePreferences(change:(previous:Preferences)=>Preferences): Preferences {
  memory=change(readPreferences());
  try { window.localStorage.setItem(preferenceKey,JSON.stringify(memory)); } catch { /* session fallback */ }
  window.dispatchEvent(new Event('utilitykit:preferences'));
  return memory;
}
export function toggleFavorite(previous: Preferences, slug: string): Preferences {
  if(!valid.has(slug))return previous;
  return {...previous,favorites:previous.favorites.includes(slug)?previous.favorites.filter(item=>item!==slug):[...previous.favorites,slug]};
}
export function recordVisit(previous:Preferences,slug:string):Preferences {
  if(!valid.has(slug))return previous;
  return {...previous,recent:[slug,...previous.recent.filter(item=>item!==slug)].slice(0,6)};
}
