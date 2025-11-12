/*
 * MS Vitality Service Worker
 * 
 * NOTIFICATION LIMITATIONS:
 * - Water reminders currently only work while the app tab is open
 * - Background notifications require Periodic Background Sync API (experimental)
 * - Push notifications require a backend server for subscription management
 * - For true offline background reminders, consider native app approach
 * 
 * CURRENT IMPLEMENTATION:
 * - Caches app resources for offline access
 * - Enables fast loading and offline functionality
 * - Water reminders scheduled via setInterval in main app context
 */

const CACHE_NAME = 'ms-vitality-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/src/main.tsx',
  '/src/index.css',
  '/favicon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        return response;
      }

      return fetch(event.request).then((response) => {
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }

        const responseToCache = response.clone();

        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });

        return response;
      });
    })
  );
});

self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
