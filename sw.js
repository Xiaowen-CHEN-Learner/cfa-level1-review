/* Offline support. Network first, so a fresh copy is used whenever there is a connection;
   the cached copy is the fallback on the train. Bump the version when files are renamed. */
const CACHE = 'cfa27-v2';
const CORE = ['./', 'index.html', 'css/app.css?v=2', 'js/core.js?v=2', 'js/progress.js?v=2', 'js/ui.js?v=2', 'assets/skyline.svg', 'assets/apple-touch-icon.png', 'assets/icon-192.png', 'assets/icon-512.png', 'manifest.webmanifest', 'assets/favicon.svg',
  'data/01-quant.js', 'data/02-economics.js', 'data/03-corporate-finance.js', 'data/04-fsa.js', 'data/05-equities.js',
  'data/06-fixed-income.js', 'data/07-derivatives.js', 'data/08-alternatives.js', 'data/09-portfolio.js', 'data/10-ethics.js',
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
