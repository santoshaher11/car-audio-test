// Minimal service worker: installable + quick launch, but always serves FRESH html/js/css.
const CACHE = 'car-audio-test-v3';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url;
  const isMedia = /\.(m4a|mp4)$/.test(url);
  // Force a network revalidation for html/js/css so edits show on reload (defeats the
  // 10-min GitHub Pages cache header); let the big media samples cache normally.
  const opts = isMedia ? {} : { cache: 'reload' };
  e.respondWith(
    fetch(e.request, opts).then(r => {
      if (r.ok && new URL(url).origin === location.origin && !isMedia) {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return r;
    }).catch(() => caches.match(e.request))
  );
});
