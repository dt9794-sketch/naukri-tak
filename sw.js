// C और CORE build.js भरता है (फ़ाइलों के हिसाब से अपने आप बदलता है), हाथ से न बदलें
const C='nt-23d0916a',CORE=["/fonts/anek-dev.woff2?v=1d9d18f1","/fonts/anek-lat.woff2?v=f20ec373","/style.css?v=ed576fe3","/jobs.js?v=4f86989a","/view.js?v=0cd91605","/bell.js?v=35c88bcd","/logo.svg","/offline.html"],P='nt-pages';
// पेज P में रहते हैं और नए अपडेट पर नहीं मिटते, इसलिए नेटवर्क रुके तो आखिरी कॉपी खुलती है
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C&&k!==P&&k.startsWith('nt-'))await caches.delete(k);await self.clients.claim();const p=await caches.open(P);if(!await p.match('/'))await get('/').catch(()=>{})})()));
const wait=ms=>new Promise(k=>setTimeout(k,ms)),live={};
const key=u=>{const x=new URL(u,location.origin);return x.pathname==='/index.html'?'/':x.pathname};
// एक पेज लाना: झटका लगे या सर्वर 5xx दे तो 3 बार और कोशिश; एक ही पेज दो बार नहीं मँगाता
const get=u=>{const k=key(u);if(live[k]&&Date.now()-live[k].t<20000)return live[k].p.then(x=>x.clone());
 const p=(async()=>{for(const ms of[300,1000,2500,0]){try{const x=await fetch(k,{cache:'no-cache'});if(x.status<500){if(x.ok&&!x.redirected){const c=await caches.open(P);await c.put(k,x.clone());c.keys().then(a=>a.length>80&&Promise.all(a.filter(r=>key(r.url)!=='/').slice(0,a.length-80).map(r=>c.delete(r))))}return x}}catch(e){if(!ms)throw e}if(ms)await wait(ms)}throw Error('server')})();
 const o=live[k]={t:Date.now(),p};p.catch(()=>{if(live[k]===o)delete live[k]});setTimeout(()=>{if(live[k]===o)delete live[k]},20000);return p.then(x=>x.clone())};
const page=async e=>{const k=key(e.request.url),old=await(await caches.open(P)).match(k),net=get(e.request.url);
 if(!old)return net.catch(()=>caches.match('/offline.html'));
 const x=await Promise.race([net.catch(()=>old),wait(1500)]);if(x)return x;
 // नेटवर्क धीमा: सहेजी कॉपी तुरंत, ताज़ा पेज आते ही खुले पेज को ख़बर
 e.waitUntil(net.then(async n=>{if(n.ok&&n.headers.get('etag')!==old.headers.get('etag'))(await self.clients.get(e.resultingClientId))?.postMessage('nt-naya')}).catch(()=>{}));return old.clone()};
const file=async(e,r,u)=>{const c=await caches.open(C),h=await c.match(r);if(h&&u.searchParams.has('v'))return h;
 const n=fetch(r).then(x=>{if(x.ok&&!x.redirected&&x.status===200)e.waitUntil(c.put(r,x.clone()));return x});if(h){e.waitUntil(n.catch(()=>{}));return h}
 return n.catch(async()=>await caches.match(r,{ignoreSearch:true})||wait(500).then(()=>fetch(r)))};
self.addEventListener('message',e=>{if(e.data&&e.data.nt==='lao')e.waitUntil(get(e.data.u).catch(()=>{}))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||/\.pdf$|^\/push\/|^\/sw\.js|\.apk$/.test(u.pathname))return;
 e.respondWith(r.mode==='navigate'?page(e):file(e,r,u))});
