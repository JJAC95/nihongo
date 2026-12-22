// Offline support. Each release is one complete, versioned set of files: a phone runs on the old set
// until the new set has fully downloaded, so it never mixes old and new files.
// Bump VERSION on every release: changing this file is also what tells phones an update exists.
const VERSION = 5;
const CACHE = 'nihongo-v' + VERSION;
// Every file the app needs offline. Add new files here.
const FILES = ['./', 'index.html', 'app.js', 'srs.js', 'kana.js', 'katakana.js', 'grammar.js', 'talk.js', 'manifest.json', 'icons/192.png', 'icons/512.png'];

self.addEventListener('install', e => {
  // cache: 'reload' skips the browser's own HTTP cache, so this really is the new version.
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => clients.claim())));

// Saved copy first; the network only for anything not in the set.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
