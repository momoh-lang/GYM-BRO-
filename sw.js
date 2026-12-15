const CACHE='gym-bro-shell-v4';
const IMAGE_CACHE='gym-bro-images-v1';
const VIDEO_CACHE='gym-bro-videos-v1';
const CORE=['./','./index.html','./training.html','./manifest.webmanifest','./icon.svg'];
const EXERCISE_IMAGES=[
 'https://images.unsplash.com/photo-1534368270820-9de3d8053204?auto=format&fit=crop&w=900&q=80',
 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=900&q=80',
 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=900&q=80',
 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80',
 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80'
];
const OFFLINE_VIDEOS=[
 'https://cdn.jsdelivr.net/gh/namnq/workout-free-videos@v2.0.0/media/video/lat-pull-down.mp4',
 'https://cdn.jsdelivr.net/gh/namnq/workout-free-videos@v2.0.0/media/video/dumbbell-bench-press.mp4',
 'https://cdn.jsdelivr.net/gh/namnq/workout-free-videos@v2.0.0/media/video/military-press.mp4',
 'https://cdn.jsdelivr.net/gh/namnq/workout-free-videos@v2.0.0/media/video/standing-barbell-curl.mp4',
 'https://cdn.jsdelivr.net/gh/namnq/workout-free-videos@v2.0.0/media/video/leg-press.mp4',
 'https://upload.wikimedia.org/wikipedia/commons/1/18/Muscle_Strengthening_at_Home_-_Push-ups.webm'
];

self.addEventListener('install',event=>event.waitUntil((async()=>{
 const shell=await caches.open(CACHE);
 await shell.addAll(CORE);
 const images=await caches.open(IMAGE_CACHE);
 await Promise.allSettled(EXERCISE_IMAGES.map(async url=>{
  const response=await fetch(url,{mode:'no-cors'});
  if(response.ok||response.type==='opaque')await images.put(url,response);
 }));
 await self.skipWaiting();
})()));

self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keep=[CACHE,IMAGE_CACHE,VIDEO_CACHE];
 const keys=await caches.keys();
 await Promise.all(keys.filter(key=>!keep.includes(key)).map(key=>caches.delete(key)));
 await self.clients.claim();
})()));

async function serveCachedVideo(request,url){
 const cache=await caches.open(VIDEO_CACHE);
 const saved=await cache.match(url);
 if(!saved)return null;
 const range=request.headers.get('range');
 if(!range)return saved;
 const match=/bytes=(\\d+)-(\\d*)/.exec(range);
 if(!match)return new Response('',{status:416,statusText:'Range Not Satisfiable'});
 const buffer=await saved.arrayBuffer();
 const start=Number(match[1]);
 const end=Math.min(match[2]?Number(match[2]):buffer.byteLength-1,buffer.byteLength-1);
 if(start>=buffer.byteLength||end<start)return new Response('',{status:416,statusText:'Range Not Satisfiable'});
 const headers=new Headers(saved.headers);
 headers.set('Accept-Ranges','bytes');
 headers.set('Content-Range',`bytes ${start}-${end}/${buffer.byteLength}`);
 headers.set('Content-Length',String(end-start+1));
 return new Response(buffer.slice(start,end+1),{status:206,statusText:'Partial Content',headers});
}

self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);

 if(OFFLINE_VIDEOS.includes(req.url)){
  event.respondWith((async()=>{
   const saved=await serveCachedVideo(req,req.url);
   if(saved)return saved;
   try{return await fetch(req);}catch{return new Response('Video not saved for offline use',{status:504,statusText:'Offline video unavailable'});}
  })());
  return;
 }

 if(req.destination==='image'&&url.hostname==='images.unsplash.com'){
  event.respondWith((async()=>{
   const cache=await caches.open(IMAGE_CACHE);
   const saved=await cache.match(req);
   if(saved)return saved;
   try{
    const response=await fetch(req);
    if(response.ok||response.type==='opaque')await cache.put(req,response.clone());
    return response;
   }catch{return new Response('',{status:504,statusText:'Image unavailable offline'});}
  })());
  return;
 }

 if(url.origin!==self.location.origin)return;
 event.respondWith((async()=>{
  const cached=await caches.match(req);
  if(cached)return cached;
  try{
   const response=await fetch(req);
   if(response.ok)await (await caches.open(CACHE)).put(req,response.clone());
   return response;
  }catch{return caches.match('./index.html');}
 })());
});
