// Offline support for Mummy Where Are You 搵媽媽. Bump CACHE (and APP_VERSION in index.html) on every release.
// Pages: network first (revalidated), cache fallback. Icons/audio: cache first within a version.
var CACHE = 'mummy-where-are-you-v3.18';
var FILES = ['./', './index.html', './manifest.json', './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png', './icon-maskable-512.png',
  './audio/bgm-soft-park.mp3',
  './audio/cue-A.mp3', './audio/cue-B.mp3', './audio/cue-C.mp3', './audio/cue-D.mp3', './audio/cue-E.mp3', './audio/cue-F.mp3',
  './audio/cue-G.mp3', './audio/cue-H.mp3', './audio/cue-I.mp3', './audio/cue-J.mp3', './audio/cue-K.mp3', './audio/cue-L.mp3',
  './audio/cue-M.mp3', './audio/cue-N.mp3', './audio/cue-O.mp3', './audio/cue-P.mp3', './audio/cue-Q.mp3', './audio/cue-R.mp3',
  './audio/cue-S.mp3', './audio/cue-T.mp3', './audio/cue-U.mp3', './audio/cue-V.mp3', './audio/cue-W.mp3', './audio/cue-X.mp3',
  './audio/cue-Y.mp3', './audio/cue-Z.mp3', './audio/cue-mgoi.mp3', './audio/mum-reunion.mp3'];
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
