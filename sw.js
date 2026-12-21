/* Service worker: la app funciona sin conexión */
const VERSION = "ruleta-citas-v3";
const FUENTES = "ruleta-citas-fuentes-v1";
const ARCHIVOS = [
  "./", "./index.html", "./style.css", "./script.js", "./manifest.json",
  "./icon.svg", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png",
  "./juegos/", "./juegos/index.html", "./juegos/app.css", "./juegos/datos.js", "./juegos/dibujos.js", "./juegos/app.js",
  "./juegos/manifest.json", "./juegos/icon.svg", "./juegos/icon-192.png", "./juegos/icon-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== VERSION && k !== FUENTES).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const conTiempo = (promesa, ms) => new Promise((ok, mal) => {
  const t = setTimeout(() => mal(new Error("timeout")), ms);
  promesa.then((r) => { clearTimeout(t); ok(r); }, (err) => { clearTimeout(t); mal(err); });
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Fuentes de Google: primero la copia guardada
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(
      caches.open(FUENTES).then((c) => c.match(req).then((r) => r || fetch(req).then((resp) => {
        if (resp.ok || resp.type === "opaque") c.put(req, resp.clone());
        return resp;
      }).catch(() => new Response("", { status: 503 }))))
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Archivos de la app: primero la red (para recibir cambios) y, si no hay conexión, la copia guardada
  e.respondWith(
    conTiempo(fetch(req), 4000)
      .then((resp) => {
        if (resp.ok) { const copia = resp.clone(); caches.open(VERSION).then((c) => c.put(req, copia)); }
        return resp;
      })
      .catch(() => caches.match(req, { ignoreSearch: true })
        .then((r) => r || (req.mode === "navigate" ? caches.match("./index.html") : Response.error())))
  );
});
