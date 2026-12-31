// रोज़ का करंट अफेयर्स पोस्टर, 1080x1350. नया सादा डिज़ाइन (उपयोगकर्ता, 30-12-2026: "attractive और simple look")
// रोज़ केवल D बदलें। photo.jpg काम वाले फ़ोल्डर में रखें: उसी खबर की PIB फ़ोटो, नीचे "फ़ोटो: PIB"
const D={date:'31 दिसंबर 2026',pos:'50% 8%',
hero:['बिना रुके टोल कटने (MLFF) वाला देश का 10वाँ टोल प्लाज़ा कहाँ शुरू हुआ?','बदरपुर, दिल्ली-आगरा मार्ग'],
news:[['संसद के शीतकालीन सत्र 2026 में दोनों सदनों से कितने विधेयक पास हुए?','7 विधेयक (सत्र 21 से 30 दिसंबर)'],['देश की पहली हाइड्रोजन ट्रेन "नमो ग्रीन रेल" किस रेलखंड पर चलती है?','जींद-सोनीपत, हरियाणा']],
pyq:[['दुधवा राष्ट्रीय उद्यान उत्तर प्रदेश के किस जिले में है?','लखीमपुर खीरी'],['विटामिन C का रासायनिक नाम क्या है?','एस्कॉर्बिक अम्ल']]};
const{chromium}=require('playwright'),fs=require('fs'),QR=require('qrcode');const R=require('path').join(__dirname,'../../');
(async()=>{const logo='data:image/svg+xml;base64,'+fs.readFileSync(R+'src/logo.svg').toString('base64'),photo='data:image/jpeg;base64,'+fs.readFileSync('photo.jpg').toString('base64');
const qr=await QR.toString('https://www.youtube.com/@Naukaritak78',{type:'svg',margin:1,errorCorrectionLevel:'M',color:{dark:'#021a4a'}});
const ff=(n,d,w)=>['devanagari','latin'].map(s=>`@font-face{font-family:'${n}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/${d}/files/${d}-${s}-${w}-normal.woff2`).toString('base64')});unicode-range:${s==='latin'?'U+0000-00FF,U+20B9,U+2013':'U+0900-097F,U+200C-200D,U+25CC'}}`).join('');
// नीचे QR के बगल में केवल एक भर्ती (उपयोगकर्ता, 29-12-2026)। दिखाई गई भर्ती कम से कम 7 दिन बाद ही दोबारा; बीच में केवल तब, जब उसकी अंतिम तारीख आज या कल हो। jobs-shown.json में हिसाब; उसी दिन दोबारा चलाने पर वही भर्ती रहती है
global.window={};eval(fs.readFileSync(R+'src/jobs.js','utf8'));const day=n=>new Date(Date.now()+5.5*36e5+n*864e5).toISOString().slice(0,10),MM='जनवरी,फ़रवरी,मार्च,अप्रैल,मई,जून,जुलाई,अगस्त,सितंबर,अक्टूबर,नवंबर,दिसंबर'.split(','),SF=__dirname+'/jobs-shown.json',SH=fs.existsSync(SF)?JSON.parse(fs.readFileSync(SF)):[];
const open=window.JOBS.filter(j=>j.type!=='private'&&j.posts&&j.start&&j.start<=day(0)&&j.last>=day(0)&&!/अप्रेंटिस/.test(j.title)).sort((a,b)=>b.posts-a.posts),sd=j=>SH.filter(x=>x[0]===j.id).map(x=>x[1]).sort().pop()||'',PM=new Date(Date.now()+5.5*36e5).getUTCHours()>=14,/* शाम के पोस्टर में सुबह वाली भर्ती नहीं */t0=SH.filter(x=>x[1]===day(0))[PM?1:0];
const J=(t0&&open.find(j=>j.id===t0[0]))||open.find(j=>sd(j)&&sd(j)<day(-1)&&j.last<=day(1))||open.find(j=>sd(j)<=day(-7)&&j.last>=day(2));if(!J)throw Error('दिखाने लायक भर्ती नहीं मिली');
if(!t0){SH.push([J.id,day(0)]);fs.writeFileSync(SF,JSON.stringify(SH)+'\n')}console.log('भर्ती:',J.id,J.posts,J.last);
const lastD=`${+J.last.slice(8)} ${MM[+J.last.slice(5,7)-1]}`;
const yt='<svg viewBox="0 0 24 17" style="width:50px;flex:none"><rect width="24" height="17" rx="4.6" fill="#f00"/><path d="M9.6 4.8v7.4l6.3-3.7z" fill="#fff"/></svg>';
const row=([q,a])=>`<div class="r"><p>${q}</p><b>${a}</b></div>`;
const H=`<!DOCTYPE html><meta charset=utf-8><style>${ff('B','baloo-2',800)+ff('B','baloo-2',700)+ff('A','anek-devanagari',600)+ff('A','anek-devanagari',800)}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;overflow:hidden;background:#fff;font:600 30px/1.25 A;color:#0b2146;display:flex;flex-direction:column}
.top{height:118px;flex:none;display:flex;align-items:center;gap:18px;padding:0 48px}.top img{width:92px}.top b{font:800 50px/1 B;padding-top:12px;flex:1}.top span{font:800 34px/1 A;color:#c24400;padding-top:8px}
.ph{height:410px;flex:none;position:relative;background:url(${photo}) ${D.pos}/cover}.ph i{position:absolute;right:14px;top:12px;font:600 20px/1 A;color:#fff;background:#021a4ab3;padding:8px 10px 4px}
.h{background:#021a4a;color:#fff;padding:20px 48px 12px;flex:none}.h p{font-size:33px;color:#c9dcff}.h b{font:800 70px/1.12 A;color:#ffd35c}
.l{flex:1;display:flex;flex-direction:column}.r{flex:1;display:flex;flex-direction:column;justify-content:center;padding:12px 48px 0}.r p{font-size:31px;color:#3d4f66}.r b{font:800 45px/1.16 A;color:#0a3f9c}.n .r+.r{border-top:2px solid #dde5ef}.n,.y{flex:1;display:flex;flex-direction:column;position:relative}
.y{background:#fff1cc}.y .r b{color:#a83200}.y .r+.r{border-top:2px solid #ecd48f}.y em{position:absolute;right:48px;top:0;background:#a83200;color:#fff;font:800 25px/1 A;padding:12px 16px 7px}
.j{flex:none;height:84px;background:#0a7d3e;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:8px 48px 0;font:800 36px/1 A;white-space:nowrap}
.f{flex:none;height:150px;display:flex;align-items:center;justify-content:space-between;padding:0 48px}.f div.q{width:128px}</style>
<div class="top"><img src="${logo}"><b><span style="color:#c24400;font:inherit">नौकरी तक</span> करंट अफेयर्स</b><span>${D.date}</span></div>
<div class="ph"><i>फ़ोटो: PIB</i></div><div class="h"><p>${D.hero[0]}</p><b>${D.hero[1]}</b></div>
<div class="l"><div class="n">${D.news.map(row).join('')}</div><div class="y"><em>PYQ टाइप</em>${D.pyq.map(row).join('')}</div></div>
<div class="j"><span>${J.last<=day(1)?'आखिरी मौका: ':'भर्ती: '}${J.short||J.title}, ${J.posts.toLocaleString('en-IN')} पद</span><span style="color:#ffe28a">अंतिम तारीख ${lastD}</span></div>
<div class="f"><div><div style="font:800 46px/1.1 B;color:#021a4a">naukritak.online</div><div style="display:flex;align-items:center;gap:14px;font:700 31px/1 B;color:#3d4f66">${yt}<span style="padding-top:8px">youtube.com/@Naukaritak78</span></div></div><div class="q">${qr}</div></div>`;
const b=await chromium.launch(),q=await(await b.newContext({viewport:{width:1080,height:1350},deviceScaleFactor:2})).newPage();
await q.setContent(H);await q.evaluate(()=>document.fonts.ready);
console.log('जाँच:',await q.evaluate(()=>({h:document.body.scrollHeight,over:[...document.querySelectorAll('p,.j,.r b,.h b')].filter(e=>e.scrollWidth>e.clientWidth+1).length,rows:[...document.querySelectorAll('.r')].map(e=>e.offsetHeight)})));
await q.screenshot({path:'current-affairs-2.png'});await b.close()})()
