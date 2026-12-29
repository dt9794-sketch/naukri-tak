const{chromium}=require('playwright'),fs=require('fs'),QR=require('qrcode');const R=require('path').join(__dirname,'../../');
(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:2,serviceWorkers:'block',reducedMotion:'reduce'});
await c.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='naukritak.online')return r.abort();const f=R+(u.pathname==='/'?'index.html':u.pathname.slice(1));fs.existsSync(f)?r.fulfill({path:f}):r.abort()});
const p=await c.newPage();await p.goto('https://naukritak.online/',{waitUntil:'domcontentloaded'});await p.waitForTimeout(800);await p.screenshot({path:'site.png'});
const logo='data:image/svg+xml;base64,'+fs.readFileSync(R+'src/logo.svg').toString('base64'),site='data:image/png;base64,'+fs.readFileSync('site.png').toString('base64');
const qr=await QR.toString('https://www.youtube.com/@Naukaritak78',{type:'svg',margin:1,errorCorrectionLevel:'M',color:{dark:'#021a4a'}});
const ff=(n,d,w)=>['devanagari','latin'].map(s=>`@font-face{font-family:'${n}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/${d}/files/${d}-${s}-${w}-normal.woff2`).toString('base64')});unicode-range:${s==='latin'?'U+0000-00FF,U+20B9,U+2013':'U+0900-097F,U+200C-200D,U+25CC'}}`).join('');
const css=ff('B','baloo-2',800)+ff('B','baloo-2',700)+ff('A','anek-devanagari',600)+ff('A','anek-devanagari',800)+`
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;position:relative;overflow:hidden;font:600 36px/1.35 A;color:#0b2146}
.hd{display:flex;align-items:center;gap:22px}.hd img{width:128px}.hd b{font:800 60px/1 B;letter-spacing:1px;display:block}.hd span{font:700 32px/1.2 B}
.qr{background:#fff;border-radius:26px;padding:16px;text-align:center}.qr svg{display:block;width:100%}.qr p{font:800 27px/1.25 A;margin-top:8px;color:#021a4a}
.url{font:800 62px/1 B}`;
const wave=(a,b2)=>`<svg viewBox="0 0 1080 260" preserveAspectRatio="none" style="position:absolute;left:0;bottom:0;width:1080px;height:215px"><path d="M0 36Q270 -26 540 26T1080 10V260H0Z" fill="${a}"/><path d="M0 62Q270 14 540 56T1080 40V260H0Z" fill="${b2}"/></svg>`;
const ic={s:'M4 21V10l8-6 8 6v11h-5v-6H9v6z',c:'M6 2h9l5 5v15H6zM9 12h8v2H9zM9 16h8v2H9z',t:'M12 3 1 9l11 6 9-5v7h2V9zM5 13v4l7 4 7-4v-4l-7 4z',r:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',a:'M3 5h18v14H3zM6 8v5h4V8zM12 9h6v2h-6zM12 13h6v2h-6z',k:'M9 16 5 12l-2 2 6 6L21 8l-2-2z'};

const yt='<svg viewBox="0 0 24 17" style="width:62px;flex:none"><rect width="24" height="17" rx="4.6" fill="#f00"/><path d="M9.6 4.8v7.4l6.3-3.7z" fill="#fff"/></svg>';
const foot=(t)=>`<div style="position:absolute;left:0;right:0;bottom:0;height:196px;background:#021a4a;border-top:9px solid #ff8a0c"></div><div style="position:absolute;left:52px;bottom:18px;color:#fff"><div style="font:800 32px/1.3 A;color:#ffd35c">${t}</div><div style="display:flex;align-items:center;gap:18px;margin-top:6px">${yt}<b style="font:800 50px/1.1 B;padding-top:6px">youtube.com/@Naukaritak78</b></div><div style="font:700 30px/1.2 B;margin-top:4px;color:#bcd4ff">naukritak.online</div></div>
<div class="qr" style="position:absolute;right:40px;bottom:20px;width:206px;padding:10px;box-shadow:0 0 0 5px #ff8a0c"><div style="width:156px;margin:auto">${qr}</div><p style="font-size:23px;margin-top:4px">चैनल खोलें</p></div>`;
const top=(bg,d)=>`<div style="position:absolute;inset:0 0 auto;height:182px;background:${bg}"></div><div style="position:absolute;left:52px;top:30px;color:#fff" class="hd"><img src="${logo}" style="width:120px"><div><b style="font-size:58px">NAUKRITAK</b><span style="font-size:34px;color:#ffd35c">करेंट अफेयर्स</span></div></div><div style="position:absolute;right:48px;top:58px;background:#fff;color:#021a4a;border-radius:18px;padding:17px 26px 6px;font:800 36px/1.2 A">${d}</div>`;
const card=(t,c,l)=>`<div style="flex:1;background:#fff;border-radius:24px;overflow:hidden;box-shadow:0 6px 18px #0b21461f"><div style="background:${c};color:#fff;font:800 33px/1.2 A;padding:15px 24px 5px">${t}</div><div style="padding:14px 24px 8px;font:800 35px/1.42 A">${l}</div></div>`;
const A=`<style>${css}body{background:linear-gradient(#e6f4ff,#c9e6ff)}.g{color:#0a63c2}.sm{font:600 29px/1.35 A;color:#33475f}</style>${top('linear-gradient(120deg,#053a8f,#0a86d1)','28 दिसंबर 2026')}
<h1 style="position:absolute;left:52px;right:52px;top:206px;font:800 84px/1.12 B;color:#0a3f9c">7वाँ राष्ट्रीय <span style="color:#d14a00">जल पुरस्कार</span></h1>
<div style="position:absolute;left:52px;right:52px;top:314px;font:600 35px/1.35 A">राष्ट्रपति द्रौपदी मुर्मू ने नई दिल्ली के विज्ञान भवन में पुरस्कार दिए। वर्ष 2025 के लिए कुल <b style="color:#d14a00;font-weight:800">69 विजेता</b>।</div>
<div style="position:absolute;left:52px;right:52px;top:428px;background:#0a3f9c;color:#fff;border-radius:28px;padding:22px 28px 24px"><div style="font:800 37px/1.2 A;color:#ffd35c;padding-top:4px">जल संसाधन प्रबंधन: सबसे अच्छे राज्य</div><div style="display:flex;gap:16px;margin-top:12px">${[['1','उत्तर प्रदेश','#ffc21f'],['2','हरियाणा','#dfe6ee'],['3','गुजरात','#e9a56b']].map(([n,s,k])=>`<div style="flex:${n==='1'?1.45:1};background:${k};color:#0b2146;border-radius:20px;display:flex;align-items:center;gap:14px;padding:12px 16px"><b style="font:800 62px/1 B;padding-top:12px">${n}</b><span style="font:800 ${n==='1'?43:38}px/1.1 A;padding-top:9px">${s}</span></div>`).join('')}</div></div>
<div style="position:absolute;left:52px;right:52px;top:660px;display:flex;gap:20px">${card('जल जीवन मिशन','#0a7d3e','प्रथम: तमिलनाडु')}${card('जल संचय जनभागीदारी','#8425b5','प्रथम: आंध्र प्रदेश')}</div>
<div style="position:absolute;left:52px;right:52px;top:822px;display:flex;gap:20px">${card('UP: उत्तरी क्षेत्र में प्रथम','#d14a00','<span class="sm">जिले</span><br>ललितपुर, अलीगढ़, चित्रकूट<br><span class="sm">नगर निगम</span><br>गोरखपुर, गाज़ियाबाद')}${card('UP: उत्तरी क्षेत्र में द्वितीय','#0a63c2','<span class="sm">जिले</span><br>मुज़फ़्फ़रनगर<br>जालौन')}</div>
${foot('करेंट अफेयर्स और नौकरी की खबर')}`;
const it=(n,c,q2,a,m)=>`<div style="display:flex;background:#fff;border-radius:24px;overflow:hidden;margin-bottom:15px;box-shadow:0 6px 18px #0b21461c"><div style="background:${c};color:#fff;width:84px;flex:none;display:grid;place-items:center;font:800 58px/1 B;padding-top:12px">${n}</div><div style="padding:14px 22px 7px"><div style="font:600 32px/1.28 A;color:#33475f">${q2}</div><div style="font:800 40px/1.25 A;color:${c}">${a}</div><div style="font:600 28px/1.3 A;color:#33475f">${m}</div></div></div>`;
const B=`<style>${css}body{background:#fff6ec}</style>${top('linear-gradient(120deg,#c22c00,#ff8a0c)','29 दिसंबर 2026')}
<h1 style="position:absolute;left:52px;top:204px;font:800 74px/1.1 B;color:#021a4a;white-space:nowrap">परीक्षा के 5 ज़रूरी सवाल</h1>
<div style="position:absolute;left:52px;right:52px;top:306px">
${it(1,'#0a63c2','7वें राष्ट्रीय जल पुरस्कार में जल संसाधन प्रबंधन में पहला राज्य?','उत्तर प्रदेश','हरियाणा दूसरे और गुजरात तीसरे स्थान पर')}
${it(2,'#c2185b','एक साल में 1,000 महिला T20I रन बनाने वाली पहली खिलाड़ी?','शेफाली वर्मा','26 दिसंबर को दक्षिण अफ़्रीका के ख़िलाफ़, बेनोनी में')}
${it(3,'#0a7d3e','28 दिसंबर को राज्यसभा ने रेलवे का कौन सा विधेयक पास किया?','रेलवे (संशोधन) विधेयक, 2026','रेल अधिनियम, 1989 में बदलाव के लिए')}
${it(4,'#7b1fa2','2026 की आखिरी "मन की बात" कौन सी कड़ी थी?','141वीं कड़ी','27 दिसंबर 2026 को प्रसारित')}
${it(5,'#c24400','भारत में अब कुल कितने रामसर स्थल हैं?','103 रामसर स्थल','2026 में 7 नए जुड़े, सुखना और सौज झील भी शामिल')}</div>
${foot('करेंट अफेयर्स और नौकरी की खबर')}`;
const q=await(await b.newContext({viewport:{width:1080,height:1350},deviceScaleFactor:2})).newPage();
for(const[n,h]of[['current-affairs-1',A],['current-affairs-2',B]]){await q.setContent('<!DOCTYPE html><meta charset=utf-8>'+h);await q.evaluate(()=>document.fonts.ready);await q.screenshot({path:n+'.png'})}
await b.close()})()
