// Preserve the public site's asset-first routing using Pages directory URLs.
const HOME_PAGES = new Set(['/th/', '/zh/', '/en/']);
const EXTENSION = /\.[a-z0-9]+$/i;
const INDEX_ALIAS = /^\/(?:index|(?:en|th|zh)\/index)\.html$/;

function withHeaders(response, pathname) {
  const headers = new Headers(response.headers);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  if (response.status === 200 || response.status === 304) {
    if (HOME_PAGES.has(pathname)) {
      headers.set('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');
      if (response.status === 200) headers.set('Content-Type', 'text/html');
    } else if (pathname === '/sitemap.xml') {
      headers.set('Cache-Control', 'public, max-age=3600');
      if (response.status === 200) headers.set('Content-Type', 'application/xml');
    } else if (headers.get('Content-Type')?.startsWith('text/html') || (response.status === 304 && pathname.endsWith('/'))) {
      headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
    }
  }
  if (response.status === 404) {
    if (pathname.endsWith('/') || pathname.endsWith('.html')) headers.delete('Cache-Control');
    if (/^\/[^/]+\/?$/.test(pathname)) {
      headers.set('Location', '/th/');
      headers.delete('Content-Type');
    } else {
      headers.set('Content-Type', 'text/html');
    }
  }
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname, hostname } = url;
    if (pathname === '/_worker.js' || pathname === '/_routes.json') {
      return withHeaders(new Response(null, { status: 404 }), pathname);
    }
    if (pathname === '/') {
      return withHeaders(new Response(null, {
        status: 302,
        headers: { Location: '/th/' + url.search, 'Content-Type': 'text/plain;charset=UTF-8' },
      }), pathname);
    }

    const needsSlash = !EXTENSION.test(pathname) && !pathname.endsWith('/');
    const page = needsSlash ? pathname + '/' : pathname;
    const home = HOME_PAGES.has(page);
    const www = hostname.startsWith('www.');
    const alias = INDEX_ALIAS.test(pathname);
    // Previously prerendered pages and ordinary files bypassed Astro middleware.
    // Resolve /page, /page/, /page.html and /page/index.html without a redirect.
    let response;
    if (!home && !alias && pathname !== '/sitemap.xml') {
      const asset = new URL(url);
      // Pages redirects explicit index.html requests. Fetch the directory instead.
      if (page.endsWith('/')) asset.pathname = page;
      else if (page.endsWith('/index.html')) asset.pathname = page.slice(0, -10);
      else if (/^\/(en|zh|th)\/.+\.html$/.test(page)) asset.pathname = page.slice(0, -5) + '/';
      response = await env.ASSETS.fetch(new Request(asset, request));
      if (response.status !== 404) return withHeaders(response, asset.pathname);
    }
    if (www || needsSlash) {
      if (www) url.hostname = hostname.slice(4);
      url.pathname = page;
      return Response.redirect(url.toString(), 301);
    }
    if (alias) return withHeaders(new Response(null, { status: 404 }), pathname);
    return withHeaders(response ?? await env.ASSETS.fetch(new Request(url, request)), pathname);
  },
};
