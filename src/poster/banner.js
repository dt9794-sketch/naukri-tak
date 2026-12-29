const{chromium}=require('playwright'),fs=require('fs'),QR=require('qrcode');const R=require('path').join(__dirname,'../../');
(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,serviceWorkers:'block',reducedMotion:'reduce'});
await c.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='naukritak.online')return r.abort();const f=R+(u.pathname==='/'?'index.html':u.pathname.slice(1));fs.existsSync(f)?r.fulfill({path:f}):r.abort()});
const p=await c.newPage();await p.goto('https://naukritak.online/',{waitUntil:'domcontentloaded'});await p.waitForTimeout(800);await p.screenshot({path:'site.png'});
const logo='data:image/svg+xml;base64,'+fs.readFileSync(R+'src/logo.svg').toString('base64'),site='data:image/png;base64,'+fs.readFileSync('site.png').toString('base64');
const qr=await QR.toString('https://naukritak.online/',{type:'svg',margin:1,errorCorrectionLevel:'M',color:{dark:'#021a4a'}});
const ff=(n,d,w)=>['devanagari','latin'].map(s=>`@font-face{font-family:'${n}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/${d}/files/${d}-${s}-${w}-normal.woff2`).toString('base64')});unicode-range:${s==='latin'?'U+0000-00FF,U+20B9,U+2013':'U+0900-097F,U+200C-200D,U+25CC'}}`).join('');
const css=ff('B','baloo-2',800)+ff('B','baloo-2',700)+ff('A','anek-devanagari',600)+ff('A','anek-devanagari',800)+`
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;position:relative;overflow:hidden;font:600 36px/1.35 A;color:#0b2146}
.hd{display:flex;align-items:center;gap:22px}.hd img{width:128px}.hd b{font:800 60px/1 B;letter-spacing:1px;display:block}.hd span{font:700 32px/1.2 B}
.qr{background:#fff;border-radius:26px;padding:16px;text-align:center}.qr svg{display:block;width:100%}.qr p{font:800 27px/1.25 A;margin-top:8px;color:#021a4a}
.url{font:800 62px/1 B}`;
const wave=(a,b2)=>`<svg viewBox="0 0 1080 260" preserveAspectRatio="none" style="position:absolute;left:0;bottom:0;width:1080px;height:215px"><path d="M0 36Q270 -26 540 26T1080 10V260H0Z" fill="${a}"/><path d="M0 62Q270 14 540 56T1080 40V260H0Z" fill="${b2}"/></svg>`;
const ic={s:'M4 21V10l8-6 8 6v11h-5v-6H9v6z',c:'M6 2h9l5 5v15H6zM9 12h8v2H9zM9 16h8v2H9z',t:'M12 3 1 9l11 6 9-5v7h2V9zM5 13v4l7 4 7-4v-4l-7 4z',r:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',a:'M3 5h18v14H3zM6 8v5h4V8zM12 9h6v2h-6zM12 13h6v2h-6z',k:'M9 16 5 12l-2 2 6 6L21 8l-2-2z'};
const A=`<style>${css}body{background:linear-gradient(160deg,#031c52,#0a3fa8 62%,#0b56cf);color:#fff}
.f{display:flex;align-items:center;gap:20px;font:800 41px/1.2 A;margin-bottom:19px}.f i{flex:none;width:68px;height:68px;border-radius:20px;display:grid;place-items:center;background:var(--c)}.f svg{width:42px;fill:#fff}
.ph{position:absolute;right:64px;top:446px;width:352px;height:666px;border:12px solid #050b1c;border-radius:50px;overflow:hidden;background:#fff;transform:rotate(4deg);box-shadow:0 0 0 4px #ffb347,0 34px 60px #0009}.ph img{width:100%;display:block}</style>
<svg style="position:absolute;inset:0" width="1080" height="1350"><circle cx="1010" cy="330" r="330" fill="#ffffff10"/><circle cx="1010" cy="330" r="220" fill="#ffffff10"/><circle cx="40" cy="1010" r="240" fill="#ffffff0b"/></svg>
<div style="position:absolute;left:60px;top:50px" class="hd"><img src="${logo}"><div><b>NAUKRITAK</b><span style="color:#ffc04d">नौकरी तक</span></div></div>
<h1 style="position:absolute;left:60px;top:214px;font:800 112px/1.12 B">खोज से लेकर<br><span style="color:#ffc21f">नौकरी तक</span></h1>
<div style="position:absolute;left:0;top:496px;background:#f26a00;padding:17px 36px 5px 60px;border-radius:0 22px 22px 0;font:800 42px/1.25 A">हर जानकारी, आसान हिंदी में</div>
<div style="position:absolute;left:60px;top:608px">${[['s','सरकारी नौकरी','#0a8a43'],['c','संविदा नौकरी','#d14a00'],['t','10वीं पास नौकरी','#1f6bff'],['a','एडमिट कार्ड','#8425b5'],['r','रिजल्ट','#d3104f'],['k','उत्तर कुंजी','#008089']].map(([i,t,k])=>`<div class="f" style="--c:${k}"><i><svg viewBox="0 0 24 24"><path d="${ic[i]}"/></svg></i><span style="padding-top:10px">${t}</span></div>`).join('')}</div>
<div class="ph"><img src="${site}"></div>
<div style="position:absolute;left:0;right:0;bottom:0;height:200px;background:#fff;color:#021a4a;border-radius:44px 44px 0 0"></div>
<div style="position:absolute;left:60px;bottom:48px;color:#021a4a"><div style="font:800 32px/1.3 A;color:#d14a00">आज ही खोलिए, दोस्तों को भी भेजिए</div><div class="url" style="margin-top:8px;font-size:72px">naukritak.online</div></div>
<div class="qr" style="position:absolute;right:56px;bottom:22px;width:236px;box-shadow:0 0 0 5px #f26a00;padding:12px"><div style="width:180px;margin:auto">${qr}</div><p style="margin-top:2px;font-size:25px">स्कैन करके खोलें</p></div>`;
const row=([n,p,l])=>`<div class="r"><div><b>${n}</b><small>${l}</small></div><em>${p}<u>पद</u></em></div>`;
const B=`<style>${css}body{background:#fffaf1}
.r{display:flex;justify-content:space-between;align-items:center;background:#fff;border-radius:22px;padding:13px 16px 7px 26px;margin-bottom:10px;border-left:11px solid var(--c);box-shadow:0 5px 16px #0b214619}.r b{display:block;font:800 39px/1.2 A;color:#0b2146}.r small{font:600 29px/1.3 A;color:#c01616}
.r em{font:800 46px/1 B;color:#fff;background:var(--c);border-radius:16px;padding:14px 18px 8px;min-width:194px;text-align:center}.r u{font:600 28px/1 A;text-decoration:none;margin-left:9px}
.pl{display:inline-block;color:#fff;background:var(--c);font:800 36px/1.2 A;padding:13px 28px 5px;border-radius:16px;margin:0 0 10px}</style>
<div style="position:absolute;inset:0 0 auto;height:300px;background:linear-gradient(120deg,#e65300,#ff9d1c);border-radius:0 0 0 120px"></div>
<div style="position:absolute;left:60px;top:38px;color:#fff" class="hd"><img src="${logo}" style="width:112px"><div><b style="font-size:54px">NAUKRITAK</b><span>naukritak.online</span></div></div>
<div style="position:absolute;right:56px;top:66px;background:#021a4a;color:#ffd35c;border-radius:18px;padding:17px 26px 6px;font:800 34px/1.2 A">29 दिसंबर 2026</div>
<h1 style="position:absolute;left:60px;top:160px;color:#fff;font:800 100px/1.1 B;white-space:nowrap">अभी चालू बड़ी भर्तियाँ</h1>
<div style="position:absolute;left:60px;right:60px;top:324px">
<div style="--c:#0b4fc4"><span class="pl">12वीं और स्नातक</span>${[['UP रोडवेज परिचालक (संविदा)','4,087','12वीं पास, CCC | अंतिम: 8 जनवरी'],['UP पुलिस कांस्टेबल','2,954','12वीं पास | अंतिम: 10 जनवरी'],['UP पुलिस सब इंस्पेक्टर','1,668','स्नातक | अंतिम: 4 जनवरी']].map(row).join('')}</div>
<div style="--c:#0a7d3e;margin-top:16px"><span class="pl">10वीं + ITI (अप्रेंटिस)</span>${[['पश्चिम रेलवे अप्रेंटिस','6,473','अंतिम: 23 जनवरी'],['पूर्व रेलवे अप्रेंटिस','3,304','अंतिम: 21 जनवरी']].map(row).join('')}</div></div>
${wave('#9cc7ff','#0b3a9c')}
<div style="position:absolute;left:60px;bottom:34px;color:#fff"><div style="font:800 32px/1.3 A;color:#ffd35c">योग्यता, उम्र, शुल्क और फ़ॉर्म का लिंक</div><div class="url" style="margin-top:6px;font-size:68px">naukritak.online</div></div>
<div class="qr" style="position:absolute;right:50px;bottom:22px;width:196px;padding:10px;box-shadow:0 0 0 5px #ff8a0c"><div style="width:148px;margin:auto">${qr}</div><p style="font-size:22px;margin-top:4px">स्कैन करके खोलें</p></div>`;
const q=await(await b.newContext({viewport:{width:1080,height:1350},deviceScaleFactor:2})).newPage();
for(const[n,h]of[['naukritak-banner-1',A],['naukritak-banner-2',B]]){await q.setContent('<!DOCTYPE html><meta charset=utf-8>'+h);await q.evaluate(()=>document.fonts.ready);await q.screenshot({path:n+'.png'})}
await b.close()})()
