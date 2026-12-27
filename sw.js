const PREFIX='eqsuite-072-'+encodeURIComponent(self.registration.scope)+'-',CACHE=PREFIX+'nav3';
const ASSETS=["./", "./LEAFLET-LICENSE.txt", "./LEEME.txt", "./LIBERATION-LICENSE.txt", "./LiberationSans-Bold.ttf", "./LiberationSans-Regular.ttf", "./PDFJS-LICENSE.txt", "./QR-LICENSE.txt", "./catalogo_componenti.json", "./eq071.css", "./eq071.js", "./icon-192.png", "./icon-512.png", "./index.html", "./indice_biblioteca.json", "./integrity071.json", "./leaflet.css", "./leaflet.js", "./logo-full.png", "./logo-symbol.png", "./manifest.webmanifest", "./mobile.html", "./pdf-viewer.mjs", "./pdf-worker.mjs", "./qrcode.js", "./studio-icon-192.png", "./studio-icon-512.png", "./studio.html", "./studio.webmanifest", "./sw.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&k.startsWith(PREFIX)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 if(e.request.mode==='navigate'){let page=u.pathname.endsWith('/studio.html')?'./studio.html':u.pathname.endsWith('/mobile.html')?'./mobile.html':'./index.html';e.respondWith(fetch(e.request).then(r=>{if(r.ok){let copy=r.clone();caches.open(CACHE).then(c=>c.put(page,copy))}return r}).catch(()=>caches.open(CACHE).then(c=>c.match(page))));return}
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request).then(r=>r||fetch(e.request))));
});
/* Prepared, not activated. No subscription or permission request in 0.6.13.
   A future authenticated server and explicit opt-in are required. */
const EQ_PUSH_ENABLED=false;
self.addEventListener('push',event=>{
 if(!EQ_PUSH_ENABLED)return;
 event.waitUntil(self.registration.showNotification('EQ Mobile',{body:'Nuova notifica di EQ Mobile',icon:'./icon-192.png',tag:'eq-mobile',data:{url:'./'}}));
});
self.addEventListener('notificationclick',event=>{
 if(!EQ_PUSH_ENABLED)return;
 event.notification.close();
 event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{let same=list.find(c=>c.url.startsWith(self.registration.scope));return same?same.focus():self.clients.openWindow(self.registration.scope)}));
});
