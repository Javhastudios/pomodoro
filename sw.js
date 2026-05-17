const CACHE = 'pomodoro-v1';
const FILES = [
  './Pomodoro.html',
  './manifest.json',
  './icon_pomodoro.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(FILES))
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
