const C='talabiyat-v13';
const F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
// النسخة المخزنة أولاً لفتح فوري، والتحديث في الخلفية
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{
    if(r.ok)await (await caches.open(C)).put(e.request,r.clone());
    return r;
  });
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||net));
});
