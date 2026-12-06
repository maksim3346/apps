const C='apps-20261206210745';
const F=['./','index.html','icon.png','hop/','hop/index.html','hop/icon.png','hop/manifest.webmanifest','kubiks/','kubiks/index.html','kubiks/icon.png','kubiks/manifest.webmanifest','calc/','calc/index.html','calc/icon.png','calc/manifest.webmanifest','motory/','motory/index.html','motory/icon.png','motory/manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);
    return hit||net;
  })));
});