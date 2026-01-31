const CACHE_NAME = 'smaran-cards-v2';
// Detect base path from service worker location
const BASE_PATH = self.location.pathname.replace(/sw\.js$/, '');
const urlsToCache = [
    BASE_PATH || '/',
    `${BASE_PATH}index.html`,
    `${BASE_PATH}manifest.json`,
    `${BASE_PATH}cards.json`,
    `${BASE_PATH}icon-192.png`,
    `${BASE_PATH}icon-512.png`,
    `${BASE_PATH}vendor/react.production.min.js`,
    `${BASE_PATH}vendor/react-dom.production.min.js`,
    `${BASE_PATH}vendor/babel.min.js`,
    `${BASE_PATH}vendor/lucide.min.js`
];

// Install service worker
self.addEventListener('install', event => {
    console.log('[SW] Installing with base path:', BASE_PATH);
    console.log('[SW] Caching:', urlsToCache);

    // Skip waiting to activate immediately
    self.skipWaiting();

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })
            .then(() => {
                // Cache Tailwind separately with no-cors mode
                return caches.open(CACHE_NAME).then(cache => {
                    return cache.add(new Request('https://cdn.tailwindcss.com', {
                        mode: 'no-cors'
                    })).catch(err => {
                        console.warn('[SW] Tailwind CDN cache failed (non-critical):', err);
                    });
                });
            })
            .catch(err => console.error('[SW] Cache failed:', err))
    );
});

// Fetch from cache
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) {
                    return response;
                }

                // Clone the request
                const fetchRequest = event.request.clone();

                return fetch(fetchRequest).then(response => {
                    // Check if valid response
                    if (!response || response.status !== 200 || response.type !== 'basic') {
                        return response;
                    }

                    // Clone the response
                    const responseToCache = response.clone();

                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(event.request, responseToCache);
                    });

                    return response;
                }).catch(err => {
                    console.error('[SW] Fetch failed:', err);
                    // Try to return cached version as fallback
                    return caches.match(event.request);
                });
            })
    );
});

// Update service worker
self.addEventListener('activate', event => {
    console.log('[SW] Activating...');

    // Take control of all pages immediately
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('[SW] Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            console.log('[SW] Activated!');
            return self.clients.claim();
        })
    );
});
