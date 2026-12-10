export const slugs=['word-counter','case-converter','text-cleaner','json-formatter','csv-viewer','csv-to-json','qr-code-generator','password-generator','uuid-generator','base64','url-encoder','hash-generator'];
export const routes=['/','/tools/','/about/','/privacy/',...slugs.map(s=>'/tools/'+s+'/')];
export const expectedHeaders={
  'x-content-type-options':'nosniff',
  'referrer-policy':'strict-origin-when-cross-origin',
  'x-frame-options':'DENY',
  'permissions-policy':'camera=(), microphone=(), geolocation=()',
};
export const expectedCsp="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' data: blob:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'";
export function httpsOrigin(raw){
  const u=new URL(raw);
  if(u.protocol!=='https:'||u.pathname!=='/'||u.username||u.password||u.search||u.hash)throw Error('Expected an HTTPS origin without credentials, path, query or fragment');
  return u.origin;
}
export function pageMetadata(html){
  const canonical=html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*\bhref=["']([^"']+)["']/i)?.[1];
  const robots=html.match(/<meta\b[^>]*\bname=["']robots["'][^>]*\bcontent=["']([^"']+)["']/i)?.[1]??'';
  return {canonical,noindex:/\bnoindex\b/i.test(robots),description:/<meta\b[^>]*\bname=["']description["'][^>]*\bcontent=["'][^"']+["']/i.test(html)};
}
export function assertPage(html,path,origin,preview=false,notFound=false){
  const m=pageMetadata(html);
  if(!m.description)throw Error(path+': missing description');
  if(m.noindex!==(preview||notFound))throw Error(path+': incorrect robots metadata');
  const expected=origin&&!preview&&!notFound?new URL(path,origin).href:undefined;
  if(m.canonical!==expected)throw Error(path+': canonical mismatch: '+String(m.canonical));
}
export function assertSeo(sitemap,robots,origin,preview=false){
  const locs=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1].replaceAll('&amp;','&'));
  const expected=origin&&!preview?routes.map(path=>new URL(path,origin).href):[];
  if(JSON.stringify([...locs].sort())!==JSON.stringify([...expected].sort()))throw Error('Sitemap routes mismatch');
  if(!sitemap.includes('http://www.sitemaps.org/schemas/sitemap/0.9'))throw Error('Invalid sitemap namespace');
  if(preview){if(!/^Disallow: \/$/m.test(robots)||/^Sitemap:/m.test(robots))throw Error('Preview robots policy mismatch');}
  else {if(!/^Allow: \/$/m.test(robots)||/^Disallow: \/$/m.test(robots))throw Error('Production robots policy mismatch');if(origin&&!robots.includes('Sitemap: '+new URL('/sitemap.xml',origin).href))throw Error('Missing sitemap reference');}
}
export function assertHeaders(headers,path){
  for(const [name,value] of Object.entries(expectedHeaders))if(headers.get(name)?.trim().toLowerCase()!==value.toLowerCase())throw Error(path+': missing or changed '+name);
  const csp=headers.get('content-security-policy')??'';
  const normalize=s=>s.split(';').map(x=>x.trim().replace(/\s+/g,' ')).filter(Boolean).sort().join(';');
  if(normalize(csp)!==normalize(expectedCsp))throw Error(path+': CSP differs from reviewed baseline');
}
