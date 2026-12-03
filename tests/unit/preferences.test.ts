import {describe,it,expect} from 'vitest';
import {defaults,parsePreferences,recordVisit,toggleFavorite} from '../../src/lib/preferences';
describe('preferences',()=>{
  it('rejects malformed storage and filters unknown or duplicate slugs',()=>{
    expect(parsePreferences('bad')).toEqual(defaults);
    expect(parsePreferences('null')).toEqual(defaults);
    expect(parsePreferences(JSON.stringify({theme:'bad',favorites:['base64','base64','missing']}))).toEqual({...defaults,favorites:['base64']});
  });
  it('toggles favorites without duplicates',()=>{
    const saved=toggleFavorite(defaults,'base64');
    expect(saved.favorites).toEqual(['base64']);
    expect(toggleFavorite(saved,'base64').favorites).toEqual([]);
  });
  it('orders recents and caps history',()=>{
    const slugs=['base64','hash-generator','url-encoder','csv-viewer','csv-to-json','json-formatter','word-counter'];
    const result=slugs.reduce((p,slug)=>recordVisit(p,slug),defaults);
    expect(result.recent).toHaveLength(6);
    expect(recordVisit(result,'csv-viewer').recent[0]).toBe('csv-viewer');
  });
});
