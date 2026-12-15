// Guarda toda la app en el iPad para que funcione sin cobertura.
// Sube VERSION cada vez que cambien textos, audios o código.
const VERSION = "lara-guia-v26";
// La lista de canciones está en data/musica.js.
importScripts("data/musica.js");
const MUSICA = (self.LARA_MUSICA || []).map((c) => c.archivo);
const ARCHIVOS = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "data/ruta-teide.js",
  "data/musica.js",
  "fonts/fraunces.woff2",
  "fonts/inter.woff2",
  "manifest.webmanifest",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png"
  // Cuando haya audios grabados, añadirlos aquí: "audio/p0-es.mp3", …
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) =>
    // Primero la app; la música aparte, para que una canción que falle no impida guardar la app.
    // cache: "reload" para no coger copias viejas guardadas por el navegador.
    c.addAll(ARCHIVOS.map((u) => new Request(u, { cache: "reload" })))
      .then(() => Promise.all(MUSICA.map((m) => c.match(m).then((ya) => ya || caches.match(m)).then((ya) => ya ? c.put(m, ya) : c.add(new Request(m, { cache: "reload" }))).catch(() => {}))))
  ).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

// Safari pide la música «a trozos» (cabecera Range): se responden los trozos desde la copia guardada.
async function trozo(req) {
  const hit = await caches.match(req.url, { ignoreSearch: true });
  if (!hit) return fetch(req);
  const blob = await hit.blob();
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get("range") || "");
  const ini = m && m[1] ? parseInt(m[1], 10) : 0;
  const fin = m && m[2] ? parseInt(m[2], 10) : blob.size - 1;
  return new Response(blob.slice(ini, fin + 1), {
    status: 206,
    headers: {
      "Content-Type": hit.headers.get("Content-Type") || "audio/mpeg",
      "Content-Range": `bytes ${ini}-${fin}/${blob.size}`,
      "Content-Length": String(fin - ini + 1),
      "Accept-Ranges": "bytes"
    }
  });
}

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  if (e.request.headers.has("range")) { e.respondWith(trozo(e.request)); return; }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) =>
      hit || fetch(e.request).then((r) => {
        if (r.status === 200 && new URL(e.request.url).origin === location.origin) {
          const copia = r.clone();
          caches.open(VERSION).then((c) => c.put(e.request, copia));
        }
        return r;
      }).catch(() => caches.match("index.html"))
    )
  );
});
