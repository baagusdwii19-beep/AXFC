const C='axfc-v2.56';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon-192.png'])).catch(()=>{}));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
// network-first, tapi jika jaringan lambat (>3 dtk) langsung pakai salinan tersimpan agar aplikasi cepat terbuka
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const net=fetch(r).then(x=>{const cp=x.clone();caches.open(C).then(c=>c.put(r,cp));return x;});
const cached=()=>caches.match(r).then(x=>x||caches.match('./'));
e.respondWith(Promise.race([net,new Promise(res=>setTimeout(()=>cached().then(x=>x&&res(x)),3000))]).catch(()=>cached()));});
