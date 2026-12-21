/* Offline support. Network first, so a fresh copy is used whenever there is a connection;
   the cached copy is the fallback on the train. Bump the version when files are renamed. */
const CACHE = 'cfa27-v1';
const CORE = ['./', 'index.html', 'css/app.css', 'js/core.js', 'js/ui.js', 'manifest.webmanifest', 'assets/favicon.svg',
  'data/01-quant.js', 'data/02-economics.js', 'data/03-corporate-finance.js', 'data/04-fsa.js', 'data/05-equities.js',
  'data/06-fixed-income.js', 'data/07-derivatives.js', 'data/08-alternatives.js', 'data/09-portfolio.js', 'data/10-ethics.js',
  'assets/fonts/ibm-plex-sans-latin-400-normal.woff2', 'assets/fonts/ibm-plex-sans-latin-500-normal.woff2', 'assets/fonts/ibm-plex-sans-latin-600-normal.woff2',
  'assets/fonts/ibm-plex-sans-greek-400-normal.woff2', 'assets/fonts/ibm-plex-sans-greek-600-normal.woff2', 'assets/fonts/ibm-plex-serif-latin-400-normal.woff2', 'assets/fonts/ibm-plex-serif-latin-600-normal.woff2',
  'assets/fonts/ibm-plex-mono-latin-400-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
/* Cache storage is shared by every site on this address (all of <user>.github.io), so only this app's own old caches are removed. */
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf('cfa27-') === 0 && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
