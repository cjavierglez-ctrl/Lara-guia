// Guarda toda la app en el iPad para que funcione sin cobertura.
// Sube VERSION cada vez que cambien textos, audios o código.
const VERSION = "lara-guia-v19";
const ARCHIVOS = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "data/ruta-teide.js",
  "manifest.webmanifest",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png"
  // Cuando haya audios grabados, añadirlos aquí: "audio/p0-es.mp3", …
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) =>
      hit || fetch(e.request).then((r) => {
        if (r.ok && new URL(e.request.url).origin === location.origin) {
          const copia = r.clone();
          caches.open(VERSION).then((c) => c.put(e.request, copia));
        }
        return r;
      }).catch(() => caches.match("index.html"))
    )
  );
});
