const CACHE='block-evolution-3d-app-v1';
const BASE=new URL('./',self.location.href);
const INDEX=new URL('index.html',BASE).href;
const ASSETS=['manifest.webmanifest','app-icon-192.png','app-icon-512.png'].map(p=>new URL(p,BASE).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll([INDEX,...ASSETS])).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('block-evolution-3d-app-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{let u=new URL(event.request.url);if(event.request.method!=='GET'||u.origin!==BASE.origin)return;if(event.request.mode==='navigate'&&(u.pathname===BASE.pathname||u.pathname===new URL(INDEX).pathname)){event.respondWith((async()=>{try{const resp=await fetch(event.request);if(resp.ok){const cache=await caches.open(CACHE);await cache.put(INDEX,resp.clone())}return resp}catch(err){const cached=await caches.match(INDEX);return cached||new Response('Bitte öffne das Spiel einmal online.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}})());return}if(ASSETS.includes(u.href))event.respondWith(caches.match(event.request).then(c=>c||fetch(event.request)))});
