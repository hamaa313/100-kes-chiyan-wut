const CACHE="100prsyar-offline-v1";
const BASE=self.registration.scope;
const CORE=[new URL("./",BASE).href,new URL("./index.html",BASE).href,new URL("./manifest.webmanifest",BASE).href,new URL("./icon.svg",BASE).href];
self.addEventListener("install",event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);await self.skipWaiting()})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener("fetch",event=>{const r=event.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;event.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(r);if(hit)return hit;try{const net=await fetch(r);if(net.ok)c.put(r,net.clone());return net}catch(e){if(r.mode==="navigate")return (await c.match(new URL("./index.html",BASE).href))||Response.error();return Response.error()}})())});
