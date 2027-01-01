const CACHE='react-ab5e988bb4';
const CORE=['./','./index.html','./manifest.webmanifest','./favicon.svg','./icon-192.png','./icon-512.png','./icon-192-maskable.png','./icon-512-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{
    try{const u=new URL(req.url);if(res&&res.status===200&&(u.origin===location.origin||/jsdelivr|googleapis|gstatic/.test(u.host))){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}}catch(_){}
    return res;
  }).catch(()=>req.mode==='navigate'?caches.match('./index.html'):undefined)));
});
