// C और CORE build.js भरता है (फ़ाइलों के हिसाब से अपने आप बदलता है), हाथ से न बदलें
const C='nt-eb9cf4b1',CORE=["/fonts/anek-dev.woff2?v=1d9d18f1","/fonts/anek-lat.woff2?v=f20ec373","/style.css?v=ed576fe3","/jobs.js?v=9988b22f","/view.js?v=312f4d0d","/bell.js?v=25cac7fe","/logo.svg","/offline.html"],P='nt-pages';
// पेज P में रहते हैं और नए अपडेट पर नहीं मिटते, इसलिए नेटवर्क रुके तो आखिरी कॉपी खुलती है
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C&&k!==P&&k.startsWith('nt-'))await caches.delete(k);await self.clients.claim();const p=await caches.open(P);if(!await p.match('/'))await get('/').catch(()=>{})})()));
const wait=ms=>new Promise(k=>setTimeout(k,ms)),live={};
const key=u=>{const x=new URL(u,location.origin);return x.pathname==='/index.html'?'/':x.pathname};
// एक पेज लाना: झटका लगे, सर्वर 5xx दे या पेज अधूरा आए तो फिर कोशिश। पेज पूरा पढ़कर सादे रूप में रखते हैं और हर बार नया Response बनाते हैं:
// पहले वही Response दोबारा दिया जाता था और 8 सेकंड के timeout के बाद टूटकर ERR_FAILED देता था (31-12-2026 को ठीक किया)
const full=async x=>{const b=await x.arrayBuffer(),h={'content-type':x.headers.get('content-type')||'text/html; charset=utf-8'},g=x.headers.get('etag');if(g)h.etag=g;return{b,h,s:x.status,ok:x.ok&&!x.redirected}},mk=o=>new Response(o.b.slice(0),{status:o.s,headers:o.h});
const load=async k=>{for(const[i,ms]of[300,800,1500,0].entries()){const a=new AbortController,t=setTimeout(()=>a.abort(),i<3?8000:20000);try{const x=await fetch(i<2?k:k+'?t='+Date.now(),{cache:i<2?'no-cache':'no-store',signal:a.signal});if(x.status<500){const o=await full(x);clearTimeout(t);if(o.ok)try{const c=await caches.open(P);await c.put(k,mk(o));c.keys().then(a=>a.length>160&&Promise.all(a.filter(r=>key(r.url)!=='/').slice(0,a.length-160).map(r=>c.delete(r)))).catch(()=>{})}catch(e){}return o}}catch(e){}clearTimeout(t);if(ms)await wait(ms)}throw Error('net')};
const get=u=>{const k=key(u);if(live[k]&&Date.now()-live[k].t<20000)return live[k].p;const p=load(k),o=live[k]={t:Date.now(),p},z=()=>{if(live[k]===o)delete live[k]};p.catch(z);setTimeout(z,20000);return p};
// कुछ भी बिगड़े तो भी ब्राउज़र का ERR_FAILED पेज न आए
const last=()=>caches.match('/offline.html').catch(()=>{}).then(x=>x||new Response('<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta http-equiv="refresh" content="3"><h2>पेज खुल रहा है...</h2>',{headers:{'content-type':'text/html; charset=utf-8'}}));
const same=(a,b)=>{if(a.byteLength!==b.byteLength)return false;a=new Uint8Array(a);b=new Uint8Array(b);return a.every((v,i)=>v===b[i])};
const page=async e=>{const k=key(e.request.url),net=get(e.request.url);net.catch(()=>{});let old;try{const h=await(await caches.open(P)).match(k);if(h)old=await full(h)}catch(x){}
 if(!old)return mk(await Promise.race([net,wait(15000).then(()=>{throw Error('dheema')})]));
 const x=await Promise.race([net.catch(()=>old),wait(500)]);if(x)return mk(x);
 // नेटवर्क धीमा: सहेजी कॉपी तुरंत, ताज़ा पेज आते ही खुले पेज को ख़बर
 e.waitUntil(net.then(async n=>{if(n.ok&&!same(n.b,old.b))(await self.clients.get(e.resultingClientId))?.postMessage('nt-naya')}).catch(()=>{}));return mk(old)};
const file=async(e,r,u)=>{let c,h;try{c=await caches.open(C);h=await c.match(r)}catch(x){return fetch(r)}if(h&&u.searchParams.has('v'))return h;
 const n=fetch(r).then(x=>{if(x.ok&&!x.redirected&&x.status===200)e.waitUntil(c.put(r,x.clone()).catch(()=>{}));return x});if(h){e.waitUntil(n.catch(()=>{}));return h}
 return n.catch(async()=>await caches.match(r,{ignoreSearch:true})||wait(500).then(()=>fetch(r)))};
self.addEventListener('message',e=>{const d=e.data||{};if(d.nt==='lao')e.waitUntil(get(d.u).catch(()=>{}));if(d.nt==='sab')e.waitUntil((async()=>{const c=await caches.open(P);for(const u of d.u)if(!await c.match(key(u))){try{await get(u)}catch(x){return}await wait(150)}})().catch(()=>{}))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||/\.pdf$|^\/push\/|^\/sw\.js|\.apk$/.test(u.pathname))return;
 e.respondWith(r.mode==='navigate'?page(e).catch(last):file(e,r,u))});
