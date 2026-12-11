// Service worker de Scroll útil: funciona sin conexión.
// Muestra lo guardado al instante y actualiza en segundo plano,
// así el contenido nuevo aparece la siguiente vez que abres la app.
const CACHE = 'scrollutil-v1';
const BASE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'contenido/catalogo.json'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(BASE);
    const cat = await (await fetch('contenido/catalogo.json')).json();
    const temas = [...Object.keys(cat.lenguajes), ...Object.keys(cat.frameworks)];
    await c.addAll(temas.map(k => `contenido/${k}.json`));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const propio = url.origin === location.origin;
  const fuentes = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (e.request.method !== 'GET' || (!propio && !fuentes)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const guardada = await c.match(e.request, { ignoreSearch: propio });
    const red = fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; }).catch(() => guardada);
    if (guardada) { e.waitUntil(red); return guardada; }
    return red;
  })());
});
