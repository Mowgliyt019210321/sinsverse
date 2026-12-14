// Toujours la version en ligne ; la copie enregistrée ne sert que hors connexion.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{
  if(e.request.mode!=="navigate")return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open("sinsverse").then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)));
});
