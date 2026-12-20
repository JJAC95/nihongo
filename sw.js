// Offline support: serve saved copies first, refresh them in the background.
// ponytail: new versions show on the *second* open after a deploy; add an "update ready" prompt if that bites.
const CACHE = 'nihongo';
// Keep this list in step with the app's files, or that file won't be there offline on first install.
const FILES = ['./', 'index.html', 'app.js', 'srs.js', 'kana.js', 'manifest.json', 'icons/192.png', 'icons/512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(clients.claim()));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const saved = await cache.match(e.request);
    const fresh = fetch(e.request)
      .then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; })
      .catch(() => saved);
    e.waitUntil(fresh);
    return saved || fresh;
  }));
});
