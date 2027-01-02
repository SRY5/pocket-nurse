const CACHE='pocket-nurse-v27-static-1';
const files=['./manifest.webmanifest','./icon-192.png','./icon-512.png','./tailwind.js','./lucide.js','./qrcode.js','./scanner.js','./medical-city.png','./welcome.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('pocket-nurse-v27-static-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 // Cache immutable static assets only. Never cache authenticated application pages, clinical records, SDK or API requests.
 if(e.request.method!=='GET'||u.origin!==location.origin||!files.some(p=>new URL(p,self.registration.scope).pathname===u.pathname))return;
 e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});

self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const t=cs.find(c=>c.url.startsWith(self.registration.scope));return t?t.focus():self.clients.openWindow(self.registration.scope)}))});
