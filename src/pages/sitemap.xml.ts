import type { APIRoute } from 'astro';
import { siteConfig } from '../config';
import { htmlLang, languagesList } from '../i18n/ui';
import { topicRoutes } from '../data/topicRoutes';
import { expansion } from '../data/expansion';

const base = siteConfig.domain;
const paths = ['', ...Object.keys(topicRoutes), 'explore', ...expansion.map(p => `explore/${p.slug}`), 'sources', 'editorial-policy'];
const urls = languagesList.flatMap(lang => paths.map(path => {
  const suffix = path ? `${path}/` : '';
  return {
    loc: `${base}/${lang}/${suffix}`,
    alts: [
      ...languagesList.map(locale => ({ hreflang: htmlLang[locale], href: `${base}/${locale}/${suffix}` })),
      { hreflang: 'x-default', href: `${base}/en/${suffix}` },
    ],
  };
}));

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
${u.alts.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`).join('\n')}
  </url>`
  )
  .join('\n')}
</urlset>`;

export const GET: APIRoute = () =>
  new Response(xml, {
    headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=3600' },
  });
