// Versioned shell. Install atomically, then wait for the user's update action.
const CACHE = "trainfor-v41";
const assets = ["./","./index.html","./app.js?v=2.1.0","./styles.css?v=2.1.0","./manifest.webmanifest?v=2.1.0","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./icon.svg","./ridge.svg"];
const urls = new Set(assets.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll([...urls].map(u=>new Request(u,{cache:"reload"}))))));
self.addEventListener("message",e=>{if(e.data?.type==="SKIP_WAITING")e.waitUntil(self.skipWaiting())});
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  await Promise.all((await caches.keys()).filter(k=>/^(trainfor|mountain-beast)-v\d+$/.test(k)&&k!==CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET")return;
  const u=new URL(r.url); u.hash="";
  if(r.mode==="navigate")u.search="";
  if(!urls.has(u.href))return;
  e.respondWith(caches.open(CACHE).then(async c=>(await c.match(u.href))||fetch(r)));
});
