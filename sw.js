self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open('gp-max-v2').then(c => c.addAll(['./index.html'])));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  e.respondWith(caches.match('./index.html').then(r => r || fetch(e.request)));
});
