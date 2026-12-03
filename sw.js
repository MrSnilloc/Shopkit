/* Shop Kit service worker
   Network first: always try GitHub for the newest files (bypassing the 10-minute cache).
   If there's no connection, or it takes longer than 4 s, use the last saved copy. */
const CACHE = 'shopkit';
const CORE = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];
const WAIT_MS = 4000;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

function saved(url) {
  return caches.match(url, { ignoreSearch: true }).then(r => r || caches.match('./index.html'));
}

function networkFirst(url) {
  return new Promise(resolve => {
    let done = false;
    const finish = r => { if (!done && r) { done = true; resolve(r); } };
    const timer = setTimeout(() => saved(url).then(finish), WAIT_MS);       // slow signal: use saved copy
    fetch(url, { cache: 'no-cache' })
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(url, copy)); }
        clearTimeout(timer); finish(res);
      })
      .catch(() => { clearTimeout(timer); saved(url).then(r => { if (!done) { done = true; resolve(r || Response.error()); } }); });
  });
}

function cacheFirst(req) {                                                  // Google Fonts never change
  return caches.match(req).then(r => r || fetch(req).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
  }));
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) e.respondWith(networkFirst(url.origin + url.pathname));
  else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(cacheFirst(req));
});
