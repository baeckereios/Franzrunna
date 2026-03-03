// ═══════════════════════════════════════════════════════════════
// FranzRunna – sw.js (Service Worker)
// Cached alle App-Dateien für Offline-Nutzung.
// Version hochzählen (CACHE_NAME) wenn neue Dateien hinzukommen!
// ═══════════════════════════════════════════════════════════════

const CACHE_NAME = 'franzrunna-v1';

const FILES_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './vocab.js',
  './phrases.js',
  './game.js',
  './app.js',
  './manifest.json',
  // Google Fonts werden gecached wenn online, aber Fallbacks sind im CSS definiert
];

// Installation: Alle Dateien cachen
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(FILES_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

// Activation: Alte Caches löschen
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Fetch: Cache-first Strategie
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(cached => cached || fetch(event.request))
      .catch(() => caches.match('./index.html'))
  );
});
