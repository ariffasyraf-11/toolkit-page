import type { APIRoute } from 'astro';
export const GET: APIRoute = ({site}) => {
  const preview=import.meta.env.PUBLIC_PREVIEW==='true';
  const body=preview?'User-agent: *\nDisallow: /\n':'User-agent: *\nAllow: /\n'+(site?'Sitemap: '+new URL('/sitemap.xml',site).href+'\n':'');
  return new Response(body,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
};
