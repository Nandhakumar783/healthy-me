const V='hm-202612201759',CORE=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "img/apple.jpg", "img/chapati.jpg", "img/curdrice.jpg", "img/dosa.jpg", "img/idli.jpg", "img/milk.jpg", "img/oats.jpg", "img/pongal.jpg", "img/ricedal.jpg", "img/sundal.jpg", "img/uthappam.jpg"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  if(r.mode==='navigate'||r.url.endsWith('index.html')){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&(r.url.startsWith(self.location.origin)||r.url.includes('fonts.g'))){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})))});
