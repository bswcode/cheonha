/* 켤 때마다 새 버전을 먼저 찾고, 인터넷이 없으면 저장해 둔 것으로 연다 */
const V='27.01.01.2342',C='cheonha-'+V,FILES=['./','./index.html','./manifest.webmanifest','./icon2-180.png','./icon2-192.png','./icon2-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cheonha-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin||u.pathname.endsWith('version.json'))return;
 if(r.mode=='navigate'){e.respondWith((async()=>{const c=await caches.open(C),old=await c.match('./index.html'),net=fetch('./index.html',{cache:'no-cache'}).then(async x=>{if(!x.ok)throw 0;await c.put('./index.html',x.clone());return x});
  if(!old)return net;e.waitUntil(net.catch(()=>{}));return Promise.race([net.catch(()=>old.clone()),new Promise(f=>setTimeout(()=>f(old.clone()),4000))])})());return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
