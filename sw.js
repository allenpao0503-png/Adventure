const C='qing-13c6acee',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('qing-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
// 有網路就拿最新版（並更新暫存），沒網路或太久沒回應才用暫存
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  const net=fetch(e.request.url,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(e.request.url.split('?')[0],r.clone());}return r;});
  const old=()=>caches.match(e.request,{ignoreSearch:true});
  const slow=new Promise(ok=>setTimeout(async()=>{const r=await old();if(r)ok(r);},8000));
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(Promise.race([net.then(async r=>r.ok?r:(await old())||r),slow]).catch(async()=>(await old())||Response.error()));});
