const CACHE_NAME = "ecotox-cache-v2";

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

// INSTALL: pre-cache
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS_TO_CACHE))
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

// FETCH
self.addEventListener("fetch", event => {
  const req = event.request;

  // Lasciamo stare metodi non-GET
  if (req.method !== "GET") return;

  // Navigazioni tra pagine (click sui link, location.href, ecc.)
  if (req.mode === "navigate") {
    event.respondWith(
      caches.match(req).then(cached => {
        if (cached) return cached;
        // se non abbiamo quella pagina, almeno torniamo alla home
        return caches.match("./index.html");
      })
    );
    return;
  }

  // Per il resto: cache-first
  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).catch(() => cached);
    })
  );
});
