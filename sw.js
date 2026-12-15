const CACHE='gym-bro-shell-v2';
const IMAGE_CACHE='gym-bro-images-v1';
const CORE=['./','./index.html','./training.html','./manifest.webmanifest','./icon.svg'];

// صور مكتبة التمارين: تُحمّل مرة عند تثبيت التطبيق، ثم تُعرض من الكاش بدون إنترنت.
const EXERCISE_IMAGES=[
  'https://images.unsplash.com/photo-1534368270820-9de3d8053204?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80'
];

self.addEventListener('install',event=>event.waitUntil((async()=>{
  const shell=await caches.open(CACHE);
  await shell.addAll(CORE);
  const images=await caches.open(IMAGE_CACHE);
  await Promise.allSettled(EXERCISE_IMAGES.map(async url=>{
    const response=await fetch(url,{mode:'no-cors'});
    if(response.ok||response.type==='opaque') await images.put(url,response);
  }));
  await self.skipWaiting();
})()));

self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>![CACHE,IMAGE_CACHE].includes(key)).map(key=>caches.delete(key)));
  await self.clients.claim();
})()));

self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET') return;
  const url=new URL(req.url);

  // تخزين صور التمارين الخارجية بعد أول تحميل، واستخدام النسخة المحفوظة أوفلاين.
  if(req.destination==='image'&&url.hostname==='images.unsplash.com'){
    event.respondWith((async()=>{
      const cache=await caches.open(IMAGE_CACHE);
      const saved=await cache.match(req);
      if(saved) return saved;
      try{
        const response=await fetch(req);
        if(response.ok||response.type==='opaque') await cache.put(req,response.clone());
        return response;
      }catch{
        return new Response('',{status:504,statusText:'Image unavailable offline'});
      }
    })());
    return;
  }

  if(url.origin!==self.location.origin) return;
  event.respondWith((async()=>{
    const cached=await caches.match(req);
    if(cached) return cached;
    try{
      const response=await fetch(req);
      if(response.ok){
        const copy=response.clone();
        const cache=await caches.open(CACHE);
        await cache.put(req,copy);
      }
      return response;
    }catch{
      return caches.match('./index.html');
    }
  })());
});
