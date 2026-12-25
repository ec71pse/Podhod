'use strict';
// Use a per-project cache because multiple Pages sites can share one origin.
const prefix = 'podhod:' + self.registration.scope + ':';
const cacheName = prefix + 'release-1';
const shell = ['./index.html', './style.css', './app.js', './manifest.webmanifest',
               './apple-touch-icon.png', './icon-192.png', './icon-512.png'];
const absolute = path => new URL(path, self.registration.scope).href;
const allowed = new Set(shell.map(absolute));
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(shell.map(path => new Request(absolute(path), {cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(n => n.startsWith(prefix) && n !== cacheName).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if(event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  url.hash = '';
  const key = url.href === absolute('./') ? absolute('./index.html') : url.href;
  if(!allowed.has(key)) return;
  event.respondWith((async () => {
    const hit = await (await caches.open(cacheName)).match(key);
    return hit || fetch(event.request);
  })());
});
