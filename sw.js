// इंटरनेट हो तो हमेशा ताज़ा पेज, न हो तो आखिरी सहेजी हुई कॉपी
const C='nt-104',CORE=['/','/index.html','/jobs.js','/style.css','/logo.svg','/view.js','/fonts/anek-lat.woff2','/fonts/anek-dev.woff2','/offline.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.pdf'))return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok&&!x.redirected){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x}).catch(async()=>{if(r.mode==='navigate'){await new Promise(k=>setTimeout(k,1200));try{return await fetch(r)}catch(e){}}return await caches.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await caches.match('/offline.html'):Response.error())}))});
