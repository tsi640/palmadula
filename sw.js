'use strict';

const CACHE_VERSION = 'sardinien-2026-v1.0.1';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './leaflet-fallback.css',
  './app.js',
  './manifest.webmanifest',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
  './assets/hero-sardinia.svg',
  './assets/palmadula.svg',
  './assets/argentiera.svg',
  './assets/porto-ferro.svg',
  './assets/la-pelosa.svg',
  './assets/stintino.svg',
  './assets/capo-caccia.svg',
  './assets/neptune.svg',
  './assets/mugoni.svg',
  './assets/alghero.svg',
  './assets/lazzaretto.svg',
  './assets/punta-giglio.svg',
  './assets/castelsardo.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_VERSION).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_VERSION).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  if (url.hostname.includes('tile.openstreetmap.org')) {
    event.respondWith(caches.open(CACHE_VERSION).then(async cache => {
      const cached = await cache.match(event.request);
      if (cached) return cached;
      try {
        const response = await fetch(event.request);
        cache.put(event.request, response.clone());
        return response;
      } catch {
        return new Response('', { status: 503, statusText: 'Offline' });
      }
    }));
    return;
  }

  if (url.hostname === 'api.open-meteo.com') {
    event.respondWith(fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE_VERSION).then(cache => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match(event.request)));
    return;
  }

  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok || response.type === 'opaque') {
      const copy = response.clone();
      caches.open(CACHE_VERSION).then(cache => cache.put(event.request, copy));
    }
    return response;
  }).catch(async () => {
    if (event.request.mode === 'navigate') return caches.match('./index.html');
    return new Response('', { status: 503, statusText: 'Offline' });
  })));
});
