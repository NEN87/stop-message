// Stop Message Generator offline application shell. Does NOT cache incident data or external maps.
const VERSION='v1.1';
const PREFIX='smg-shell-'+self.registration.scope+'-';
const CACHE=PREFIX+VERSION;
const appURL=new URL('./index.html',self.registration.scope).href;
const rootURL=new URL('./',self.registration.scope).href;
const assets=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'].map(x=>new URL(x,self.registration.scope).href);
const assetSet=new Set(assets);
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(assets);
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const {request}=event;
 if(request.method!=='GET')return;
 const u=new URL(request.url);
 // Only cache the application's known static files. No incident information, analytics, APIs or Google Maps.
 if(u.origin!==new URL(rootURL).origin||u.search)return;
 if(request.mode==='navigate'&&(u.href===rootURL||u.href===appURL)){
  event.respondWith((async()=>{
   try{const response=await fetch(request,{cache:'no-store'});if(response.ok)return response;}catch{}
   return (await caches.match(appURL,{cacheName:CACHE}))||Response.error();
  })());
  return;
 }
 if(assetSet.has(u.href)){
  event.respondWith((async()=>await caches.match(u.href,{cacheName:CACHE})||fetch(request))());
 }
});
