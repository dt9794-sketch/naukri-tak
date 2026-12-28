// इंटरनेट हो तो हमेशा ताज़ा पेज, न हो तो आखिरी सहेजी हुई कॉपी
const C='nt-35',CORE=['/','/index.html','/jobs.js','/style.css','/logo.svg','/view.js','/offline.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok&&!x.redirected){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x}).catch(async()=>await caches.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await caches.match('/offline.html'):Response.error())))});
