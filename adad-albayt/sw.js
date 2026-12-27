const CACHE = "adad-albayt-v3";

const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./favicon.svg",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./assets/style.css",
  "./assets/app.js",
  "./assets/ibm-plex-sans-arabic-arabic-400-normal.woff2",
  "./assets/ibm-plex-sans-arabic-arabic-600-normal.woff2",
  "./assets/ibm-plex-sans-arabic-arabic-700-normal.woff2",
  "./assets/ibm-plex-sans-arabic-latin-400-normal.woff2",
  "./assets/ibm-plex-sans-arabic-latin-600-normal.woff2",
  "./assets/ibm-plex-sans-arabic-latin-700-normal.woff2",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL).catch(() => undefined)),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => undefined);
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});
