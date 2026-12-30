// Macht die Reflektionskarte offline nutzbar.
// Nach Änderungen an den Dateien die Nummer erhöhen.
const CACHE = 'reflektionskarte-1';
const DATEIEN = ['./', 'index.html', 'bilder.js?v=1', 'manifest.webmanifest', 'icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});

// Nur eigene alte Caches löschen: andere Apps unter derselben github.io-Adresse bleiben unberührt.
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('reflektionskarte-') && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const merken = a => {
    if (a.ok) { const k = a.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r, k))); }
    return a;
  };
  if (r.mode === 'navigate') {
    // Seite: erst Netz (damit Updates ankommen), sonst Cache
    e.respondWith(fetch(r).then(merken).catch(() => caches.open(CACHE).then(async c => (await c.match(r)) || c.match('index.html'))));
  } else {
    e.respondWith(caches.open(CACHE).then(c => c.match(r)).then(a => a || fetch(r).then(merken)));
  }
});
