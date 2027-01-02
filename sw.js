const CACHE = "100kes-krd-v120";
const BASE = self.registration.scope;
const INDEX = new URL("./index.html", BASE).href;
const ROOT = new URL("./", BASE).href;

const CORE = [
  ROOT,
  INDEX,
  new URL("./manifest.webmanifest", BASE).href,
  new URL("./icon.svg", BASE).href
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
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
    const keys = await caches.keys();
    const appPrefix = "100kes-krd-";
    await Promise.all(keys.filter(key => key.startsWith(appPrefix) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", event => {
  if (event.data === "SKIP_WAITING") {
    event.waitUntil(self.skipWaiting());
  }
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);

    if (request.mode === "navigate") {
      try {
        const networkPromise = fetch(request).then(async response => {
          if (response.ok) await cache.put(INDEX, response.clone());
          return response;
        });
        const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error("Navigation timeout")), 3500));
        try {
          return await Promise.race([networkPromise, timeoutPromise]);
        } catch (timeoutOrNetworkError) {
          return (await cache.match(INDEX)) || (await cache.match(ROOT)) || Response.error();
        }
      } catch (err) {
        return (await cache.match(INDEX))
          || (await cache.match(ROOT))
          || Response.error();
      }
    }

    const cached = await cache.match(request);
    if (cached) return cached;

    try {
      const network = await fetch(request);
      if (network.ok) await cache.put(request, network.clone());
      return network;
    } catch (err) {
      return Response.error();
    }
  })());
});