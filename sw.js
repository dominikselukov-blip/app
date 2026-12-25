// Дневник открывается без интернета: свежая версия из сети, а без связи сохранённая.
const C='dnevnik-v2',FONT=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k!=C&&k.startsWith('dnevnik-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const keep=async(q,r,k)=>{if(r.ok||r.type=='opaque'){const c=await caches.open(C);await c.put(k||q,r.clone())}return r};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||q.url.includes('.apk'))return;
 if(q.mode=='navigate')e.respondWith(fetch(q).then(r=>keep(q,r,'./')).catch(()=>caches.match('./')));
 else if(FONT.test(q.url)||q.url.startsWith(self.registration.scope))e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>keep(q,r))))});
