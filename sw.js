// Offline support for Mummy Where Are You 搵媽媽. Bump CACHE (and APP_VERSION in index.html) on every release.
// Pages: network first (revalidated), cache fallback. Icons: cache first within a version.
var CACHE = 'mummy-where-are-you-v2.2';
var FILES = ['./', './index.html', './manifest.json', './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './audio/bgm-soft-park.mp3', './audio/wrong-m4.mp3', './audio/letter-A.mp3', './audio/letter-B.mp3', './audio/letter-C.mp3', './audio/letter-D.mp3', './audio/letter-E.mp3', './audio/letter-F.mp3', './audio/letter-G.mp3', './audio/letter-H.mp3', './audio/letter-I.mp3', './audio/letter-J.mp3', './audio/letter-K.mp3', './audio/letter-L.mp3', './audio/letter-M.mp3', './audio/letter-N.mp3', './audio/letter-O.mp3', './audio/letter-P.mp3', './audio/letter-Q.mp3', './audio/letter-R.mp3', './audio/letter-S.mp3', './audio/letter-T.mp3', './audio/letter-U.mp3', './audio/letter-V.mp3', './audio/letter-W.mp3', './audio/letter-X.mp3', './audio/letter-Y.mp3', './audio/letter-Z.mp3'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  var cacheFirst = /\.png$|\.svg$|\.mp3$/.test(url.pathname);
  if (cacheFirst) {
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (m) {
      return m || fetch(e.request).then(function (r) {
        if (r && r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
        return r;
      });
    }));
    return;
  }
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(function (r) {
    if (r && r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
    return r;
  }).catch(function () {
    return caches.match(e.request, { ignoreSearch: true }).then(function (m) { return m || caches.match('./index.html'); });
  }));
});
