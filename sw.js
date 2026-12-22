/* Offline support. Network first, so a fresh copy is used whenever there is a connection;
   the cached copy is the fallback on the train. Bump the version here and in index.html with every release,
   so the page, the code and the content files always come from the same one. */
const CACHE = 'cfa27-v4';
const CORE = ['./', 'index.html', 'css/app.css?v=4', 'js/core.js?v=4', 'js/progress.js?v=4', 'js/ui.js?v=4', 'assets/skyline.svg', 'assets/apple-touch-icon.png', 'assets/icon-192.png', 'assets/icon-512.png', 'manifest.webmanifest', 'assets/favicon.svg',
  'data/01-quant.js?v=4', 'data/02-economics.js?v=4', 'data/03-corporate-finance.js?v=4', 'data/04-fsa.js?v=4', 'data/05-equities.js?v=4',
  'data/06-fixed-income.js?v=4', 'data/07-derivatives.js?v=4', 'data/08-alternatives.js?v=4', 'data/09-portfolio.js?v=4', 'data/10-ethics.js?v=4',
  'assets/fonts/ibm-plex-sans-latin-400-normal.woff2', 'assets/fonts/ibm-plex-sans-latin-500-normal.woff2', 'assets/fonts/ibm-plex-sans-latin-600-normal.woff2',
  'assets/fonts/ibm-plex-sans-greek-400-normal.woff2', 'assets/fonts/ibm-plex-sans-greek-600-normal.woff2', 'assets/fonts/ibm-plex-serif-latin-400-normal.woff2', 'assets/fonts/ibm-plex-serif-latin-600-normal.woff2',
  'assets/fonts/ibm-plex-mono-latin-400-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
/* Cache storage is shared by every site on this address (all of <user>.github.io), so only this app's own old caches are removed. */
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf('cfa27-') === 0 && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(e.request);
      if (response.ok) {
        const copy = response.clone();
        e.waitUntil(cache.put(e.request, copy).catch(() => {}));
        return response;
      }
      if (response.status < 500) return response;
      return (await cache.match(e.request, { ignoreSearch: true })) || response;
    } catch {
      return (await cache.match(e.request, { ignoreSearch: true })) ||
        (e.request.mode === 'navigate' && await cache.match('index.html')) || Response.error();
    }
  })());
});
