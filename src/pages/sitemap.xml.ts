import type { APIRoute } from 'astro';
import { tools } from '../data/tools';
export const GET: APIRoute = ({site}) => {
  const paths=['/','/tools/','/about/','/privacy/',...tools.filter(t=>t.available).map(t=>'/tools/'+t.slug+'/')];
  const escape=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
  const urls=site&&import.meta.env.PUBLIC_PREVIEW!=='true'?paths.map(path=>'<url><loc>'+escape(new URL(path,site).href)+'</loc></url>').join(''):'';
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
