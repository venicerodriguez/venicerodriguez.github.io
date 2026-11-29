/* the door's own worker: after the first opening the site opens with no connection (the sealed parts are kept by the door itself) */
const C="famshell-6up-public-1",SHELL=["./","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.indexOf("famshell-6up-public-")===0&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const scope=new URL("./",location.href).pathname;if(u.pathname.indexOf(scope)!==0)return;const rel=u.pathname.slice(scope.length);
 if(r.mode==="navigate"&&(rel===""||rel==="index.html")){      /* the door: from the network when it answers within 4 seconds, else the copy kept here */
  const net=fetch(r).then(x=>{if(x&&x.ok){const y=x.clone();caches.open(C).then(c=>c.put("./",y))}return x});
  e.respondWith(Promise.race([net,new Promise((res,rej)=>setTimeout(rej,4000))]).catch(()=>caches.open(C).then(c=>c.match("./")).then(x=>x||net)));return}
 if(SHELL.indexOf(rel)>0)e.respondWith(caches.open(C).then(c=>c.match(rel).then(x=>x||fetch(r).then(y=>{if(y&&y.ok)c.put(rel,y.clone());return y}))))});
