// Offline support. build.mjs writes the list of all files into FILES and a version into CACHE, so
// this file changes with every new version and the browser installs it again.
// - On install every file goes into the cache: Yantra works offline after the first visit.
// - With a connection the server is always asked first, the cache only answers when offline.
const CACHE = 'yantra-dev';
const FILES = [];

self.addEventListener('install', (e) => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(FILES.map((f) => new Request(f, { cache: 'no-cache' })));
  await self.skipWaiting();
})()));

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const key of await caches.keys()) if (key.startsWith('yantra-') && key !== CACHE) await caches.delete(key);
  await self.clients.claim();
})()));

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith((async () => {
    try {
      return await fetch(e.request, { cache: 'no-cache' });
    } catch (err) {
      const hit = await caches.match(e.request, { cacheName: CACHE, ignoreVary: true, ignoreSearch: e.request.mode === 'navigate' });
      if (hit) return hit;
      throw err;
    }
  })());
});
