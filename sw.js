// Solo guarda la página y las librerías; nunca datos de Supabase
const C = "rider-3.0";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || !(u.origin === location.origin || /jsdelivr|cdnjs|fonts\.g/.test(u.host))) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copia = r.clone(); caches.open(C).then(c => c.put(e.request, copia)); } return r; }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
