// Service Worker: legt die App im Handy ab, damit sie ohne Internet startet.
// Die Version setzt handy_bauen.py aus dem Inhalt; ändert er sich, lädt das Handy alles neu.
const NAME="sport-dashboard-",LAGER=NAME+"3f6c45f014",DATEIEN=["./","index.html","manifest.webmanifest","icon-180.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(LAGER).then(c=>c.addAll(DATEIEN.map(d=>new Request(d,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(NAME)&&x!==LAGER).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith(caches.open(LAGER).then(c=>c.match(e.request.mode==="navigate"?"index.html":e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));});
