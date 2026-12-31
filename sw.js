const C='ilim-6',F=['./','index.html','manifest.webmanifest','ikon-180.png','ikon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ilim-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.pathname.includes('/storage/')||!(u.origin===location.origin||/(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  e.respondWith(fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x}).catch(async()=>await caches.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await caches.match('./'):undefined)||Response.error()))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(d.b||'İlim Cep',{body:d.m||'Yeni kartınız hazır',icon:'ikon-512.png',tag:d.k||'ilim',lang:'tr',data:d.k||''}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const k=e.notification.data;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async l=>{const w=l.find(x=>x.url.startsWith(self.registration.scope));if(w){w.postMessage({k});return w.focus()}return self.clients.openWindow('./#k-'+encodeURIComponent(k))}))});
