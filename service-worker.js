const CACHE_NAME = "ecotox-cache-v1";

const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./matrices.html",
  "./plankton.html",
  "./plankton_template_campi.pdf",
  "./pdf-lib.min.js",
  "./logo_miramar.png",
  "./logo_medproact.png",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

// INSTALL: pre-cache risorse
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// ACTIVATE: pulizia vecchie cache
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
});

// FETCH: strategia cache-first
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).catch(() => cached);
    })
  );
});
