const CACHE_NAME = "grindwave-offline-v3";
const OFFLINE_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./sw.js",
  "./fonts/local-fonts.css",
  "./fonts/press-start-2p-cyrillic-ext.woff2",
  "./fonts/press-start-2p-cyrillic.woff2",
  "./fonts/press-start-2p-greek.woff2",
  "./fonts/press-start-2p-latin-ext.woff2",
  "./fonts/press-start-2p-latin.woff2",
  "./fonts/vt323-latin-ext.woff2",
  "./fonts/vt323-latin.woff2",
  "./fonts/vt323-vietnamese.woff2",
  "./bg/pixel.webp",
  "./bg/cyber.webp",
  "./bg/rain.webp",
  "./bg/vapor.webp",
  "./bg/gameboy.webp",
  "./bg/matrix.webp",
  "./bg/lofi.webp",
  "./bg/forest.webp",
  "./bg/space.webp",
  "./bg/dungeon.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(OFFLINE_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith("grindwave-offline-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(event.request);
        if (cached) return cached;
        if (event.request.mode === "navigate") return caches.match("./index.html");
        return Response.error();
      })
  );
});
