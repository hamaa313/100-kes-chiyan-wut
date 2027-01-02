const CACHE = "100prsyar-offline-v110";
const BASE = self.registration.scope;
const INDEX = new URL("./index.html", BASE).href;

const CORE = [
  new URL("./", BASE).href,
  INDEX,
  new URL("./manifest.webmanifest", BASE).href,
  new URL("./icon.svg", BASE).href,

  // If your game uses separate files, uncomment and add them here:
  // new URL("./app.js", BASE).href,
  // new URL("./style.css", BASE).href,
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);

    // Add files one by one so one missing file does not break install.
    await Promise.all(CORE.map(async url => {
      try {
        await cache.add(url);
      } catch (err) {
        console.warn("SW precache failed:", url, err);
      }
    }));

    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

// Allows the page to trigger a new service worker immediately.
self.addEventListener("message", event => {
  if (event.data === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Do not cache cross-origin requests (PeerJS CDN, QR API, etc.).
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);

    // App shell / navigation: network first, fallback to cached index.
    if (request.mode === "navigate") {
      try {
        const network = await fetch(request);

        if (network.ok) {
          await cache.put(INDEX, network.clone());
          return network;
        }

        // Server returned 404/500: still try cached app shell.
        return (await cache.match(INDEX))
          || (await cache.match(new URL("./", BASE).href))
          || network;
      } catch (err) {
        return (await cache.match(INDEX))
          || (await cache.match(new URL("./", BASE).href))
          || Response.error();
      }
    }

    // Same-origin assets: cache first.
    const cached = await cache.match(request);
    if (cached) return cached;

    try {
      const network = await fetch(request);

      if (network.ok) {
        await cache.put(request, network.clone());
      }

      return network;
    } catch (err) {
      return Response.error();
    }
  })());
});
