const C='talabiyat-v32';
const F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
// النسخة المخزنة أولاً لفتح فوري، والتحديث في الخلفية
self.addEventListener('fetch',e=>{
  // ملفات أداة القراءة تُحفظ لتعمل دون إنترنت
  if(e.request.url.startsWith('https://cdn.jsdelivr.net/npm/')){
    e.respondWith(caches.open('ocr-v1').then(async c=>{
      const hit=await c.match(e.request);
      if(hit)return hit;
      const r=await fetch(e.request);
      if(r.ok||r.type==='opaque')await c.put(e.request,r.clone());
      return r;
    }));
    return;
  }
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{
    if(r.ok)await (await caches.open(C)).put(e.request,r.clone());
    return r;
  });
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||net));
});
