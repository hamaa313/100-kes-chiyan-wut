const CACHE="100prsyar-offline-v30";
const BASE=self.registration.scope;
const INDEX=new URL("./index.html",BASE).href;
const CORE=[new URL("./",BASE).href,INDEX,new URL("./manifest.webmanifest",BASE).href,new URL("./icon.svg",BASE).href];
self.addEventListener("install",event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);/* Wait until all open game tabs close before activating an update. */})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);/* Do not take control of active game tabs mid-session. */})()));
self.addEventListener("fetch",event=>{const r=event.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;event.respondWith((async()=>{const c=await caches.open(CACHE);if(r.mode==="navigate"){try{const net=await fetch(r);if(net.ok)await c.put(INDEX,net.clone());return net}catch(e){return (await c.match(INDEX))||(await c.match(new URL("./",BASE).href))||Response.error()}}const hit=await c.match(r);if(hit)return hit;try{const net=await fetch(r);if(net.ok)await c.put(r,net.clone());return net}catch(e){return Response.error()}})())});
