// पाक्षिक मैगज़ीन: README देखें। NM=node_modules PH=<फ़ोटो फ़ोल्डर> node build.js ank-01
const{chromium}=require('playwright'),fs=require('fs'),path=require('path'),QR=require('qrcode');const R=path.join(__dirname,'../../');
const id=process.argv[2]||'ank-01',D=require('./'+id+'.js'),X=require('./'+id+'-more.js'),EX=require('./'+id+'-exam.js');global.window={};eval(fs.readFileSync(R+'src/jobs.js','utf8'));
const NM=process.env.NM||'node_modules',PH=process.env.PH||'photos';
const pic=f=>'data:image/jpeg;base64,'+fs.readFileSync(path.join(PH,f)).toString('base64');
(async()=>{const logo='data:image/svg+xml;base64,'+fs.readFileSync(R+'src/logo.svg').toString('base64');
const qr=await QR.toString('https://www.youtube.com/@Naukaritak78',{type:'svg',margin:1,color:{dark:'#021a4a'}});
const ff=(n,d,w)=>['devanagari','latin'].map(s=>`@font-face{font-family:'${n}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`${NM}/@fontsource/${d}/files/${d}-${s}-${w}-normal.woff2`).toString('base64')});unicode-range:${s==='latin'?'U+0000-00FF,U+20B9,U+2013':'U+0900-097F,U+200C-200D,U+25CC'}}`).join('');
const css=ff('B','baloo-2',800)+ff('B','baloo-2',700)+ff('A','anek-devanagari',500)+ff('A','anek-devanagari',600)+ff('A','anek-devanagari',800)+`
@page{size:794px 1123px;margin:0}*{box-sizing:border-box;margin:0;padding:0}body{font:500 16px/1.38 A;color:#1a2230;-webkit-print-color-adjust:exact}
.p{width:794px;height:1123px;position:relative;overflow:hidden;background:#fff;page-break-after:always}
.hd{position:absolute;left:32px;right:32px;top:20px;height:36px;display:flex;align-items:center;justify-content:space-between;border-bottom:3px double #8c1d18;font:600 14px/1 A;color:#4a5a70}
.hd span:first-child{display:flex;align-items:center;gap:8px;font:800 18px/1 B;color:#021a4a}.hd img{width:26px}
.ft{position:absolute;left:0;right:0;bottom:0;height:34px;background:#021a4a;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:4px 32px 0;font:700 16px/1 B}
.c{position:absolute;top:68px;height:1010px;width:355px}.c1{left:32px}.c2{left:407px}.p.two:before{content:"";position:absolute;left:397px;top:70px;bottom:46px;width:1px;background:#c9d2de}
.band{color:#fff;font:800 23px/1.15 B;padding:9px 12px 3px;margin-bottom:9px}
.it{padding-bottom:9px;margin-bottom:9px;border-bottom:1px solid #d9dfe8}.it h3{font:800 18.5px/1.22 A;margin-bottom:3px}
.it li{list-style:none;padding-left:14px;position:relative;margin-bottom:2px}.it li:before{content:"";position:absolute;left:1px;top:.56em;width:6px;height:6px;background:var(--c)}
small{font:500 11.5px/1 A;color:#76839a;white-space:nowrap}
figure{margin:3px 0 6px}figure img{display:block;width:100%;height:170px;object-fit:cover}figcaption{font:500 12.5px/1.3 A;color:#4a5a70;padding-top:4px}
.q{background:#fff4dc;border-left:5px solid #ff8a0c;padding:9px 12px 6px;margin-bottom:12px;font-size:15px}.q b.t{display:block;font:800 17px/1.2 A;color:#8c1d18;margin-bottom:2px}.q b{font-weight:800}
.full{position:absolute;left:32px;right:32px;top:70px}h1{font:800 32px/1.12 B;margin-bottom:10px;padding-top:4px}
table{width:100%;border-collapse:collapse;margin-bottom:10px}td,th{text-align:left;padding:7px 7px 4px;border:1px solid #cdd6e2;vertical-align:top;line-height:1.3}th{background:#021a4a;color:#fff;font-weight:600}
.m{margin-bottom:9px;font-size:15px}.m b{display:block;font-weight:800;line-height:1.28}.m div{display:grid;grid-template-columns:1fr 1fr;column-gap:8px;line-height:1.36}
.ex{background:#eef4ff;border-left:5px solid #0a63c2;padding:8px 10px 4px;margin-bottom:9px}.ex i{font:800 14px/1 A;color:#b8001f;white-space:nowrap}
.ans{border:2px solid #8c1d18;padding:7px 13px 3px;font-size:13.5px;line-height:1.42}.ans b{font-weight:800;color:#8c1d18}.ans span{white-space:nowrap}
`;
const key=(o,t)=>{const k=Object.keys(o).find(k=>t.startsWith(k));return k&&o[k]},used=new Set();
for(const o of[X.x,X.ph])for(const k in o)if(!D.sec.some(s=>s.i.some(i=>i[0].startsWith(k))))throw Error('यह शीर्षक नहीं मिला: '+k);
const item=c=>([t,d,k])=>{const f=key(X.ph,t),li=[...d.split(/(?<=।)\s+/),...(key(X.x,t)||[])];
return`<div class="it" style="--c:${c}"><h3 style="color:${c}">${t}</h3>${f?`<figure><img src="${pic(f[0])}" style="${f[2]||''}"><figcaption>${f[1]} (फ़ोटो: PIB)</figcaption></figure>`:''}<ul>${li.map((x,i)=>`<li>${x}${k&&i===li.length-1?` <small>PIB ${k}</small>`:''}</li>`).join('')}</ul></div>`};
const one=i=>{const x=D.one[i],n=x.lastIndexOf(': ');return`<div>${x.slice(0,n)}: <b>${x.slice(n+2)}</b></div>`};
// बहने वाली सामग्री: हर टुकड़ा दो कॉलम में क्रम से भरता है
const F=[];const band=(t,c)=>`<div class="band" data-t="${t}" data-keep="1" style="background:${c}">${t}</div>`;
F.push(band('15 दिन एक नज़र में','#8c1d18'),...D.time.map(([a,b])=>`<div class="it" style="padding-bottom:5px;margin-bottom:6px"><b style="font-weight:800;color:#8c1d18">${a}:</b> ${b}</div>`));
const eco=()=>{F.push(band('अर्थव्यवस्था के आँकड़े','#00697a'),`<table><tr><th>सूचक</th><th style="width:92px">आँकड़ा</th></tr>${D.eco.map(([a,b,c,k])=>`<tr><td><b style="font-weight:800">${b.replace('अरब डॉलर, ','')}</b><br><span style="font-size:14px">${c}</span> <small>PIB ${k}</small></td><td><b style="font:800 21px/1.1 B;color:#0a3f9c">${a}</b>${/अरब डॉलर/.test(b)?'<br>अरब डॉलर':''}</td></tr>`).join('')}</table>`,`<div class="q"><b class="t">याद रखें</b>CPI, IIP, PLFS और ISP के आँकड़े सांख्यिकी मंत्रालय (MoSPI) जारी करता है। CPI का आधार वर्ष 2024 है, IIP और कोर उद्योग का 2022-23. नवंबर के आँकड़े अनंतिम हैं।</div>`)};
D.sec.forEach((s,i)=>{F.push(band(s.t,s.c),...s.i.map(item(s.c)),`<div class="q"><b class="t">परीक्षा के लिए</b>${X.q[i].map(one).join('')}</div>`);if(i===2)eco();if(i===7)F.push(band('महत्वपूर्ण दिवस','#0a63c2'),`<table>${D.days.map(([a,b])=>`<tr><td style="width:96px"><b style="font-weight:800;color:#0a63c2">${a}</b></td><td>${b}</td></tr>`).join('')}</table>`)});
F.push(band('अभ्यास: 20 MCQ','#7b1fa2'),...D.mcq.map(([q,o],k)=>`<div class="m"><b>${k+1}. ${q}</b><div>${o.map((x,i)=>`<span>(${'कखगघ'[i]}) ${x}</span>`).join('')}</div></div>`));
F.push(band('PYQ टाइप सवाल','#8c1d18'),`<p style="font-size:14px;color:#4a5a70;margin-bottom:7px">UPSSSC और PCS के विषयों पर बने अभ्यास सवाल, किसी खास पुराने पेपर से नहीं। उत्तर आखिरी पेज पर।</p>`,...D.pyq.map(([q,a],k)=>`<div class="it" style="padding-bottom:4px;margin-bottom:5px">${k+1}. ${q}</div>`));
const exq=EX.map(([t,q,o],i)=>`<div class="m ex" data-i="${i}" data-t2="${t.split(' ')[0]}"><b><u style="text-decoration:none" class="xn"></u> ${q.replace(/(\d)\. (\S+)/g,'<span style="white-space:nowrap">$1. $2</span>')} <i>(${t})</i></b><div>${o.map((x,j)=>`<span>(${'कखगघ'[j]}) ${x}</span>`).join('')}</div></div>`).join('');
const ans=(L,f)=>L.map((m,i)=>`<span>${i+1}-${f(m)}</span>`).join(', ');
const MM='जनवरी,फ़रवरी'.split(','),dt=s=>`${+s.slice(8)} ${MM[+s.slice(5,7)-1]}`,J=i=>{const j=window.JOBS.find(x=>x.id===i);if(!j||!j.tb)throw Error('पूरी जानकारी वाली भर्ती नहीं: '+i);return j};
const hd=`<div class="hd"><span><img src="${logo}">नौकरी तक</span><span>करंट अफेयर्स, ${D.no}: ${D.per}</span></div>`,ft='<div class="ft"><b>naukritak.online</b><i style="font:600 14px/1 A" class="n"></i></div>';
const last=`<section class="p">${hd}<div class="full"><h1 style="color:#0a7d3e">चालू भर्तियाँ</h1><table><tr><th>भर्ती</th><th style="width:70px">पद</th><th>योग्यता</th><th style="width:104px">अंतिम तारीख</th></tr>${D.jobs.map(J).map(j=>`<tr><td><b style="font-weight:800;color:#0a3f9c">${j.short||j.title}</b></td><td><b style="font-weight:800">${j.posts.toLocaleString('en-IN')}</b></td><td style="font-size:15px">${j.qual.split('।')[0]}</td><td><b style="color:#b8001f">${dt(j.last)}</b></td></tr>`).join('')}</table><p style="color:#4a5a70;font-size:15px">आवेदन से पहले आधिकारिक विज्ञापन ज़रूर पढ़ें। पूरी जानकारी और सीधे लिंक: naukritak.online</p>
<div style="font:800 25px/1.15 B;color:#8c1d18;margin:7px 0 4px">सभी उत्तर</div><div class="ans"><p><b>परीक्षा में आए सवाल:</b> <span id="xa" style="white-space:normal"></span></p><p><b>अभ्यास के 20 MCQ:</b> ${ans(D.mcq,m=>'कखगघ'[m[2]])}</p><p><b>PYQ टाइप सवाल:</b> ${ans(D.pyq,m=>m[1])}</p></div></div>
<div style="position:absolute;left:32px;right:32px;bottom:50px;display:flex;gap:22px;align-items:center;background:#021a4a;color:#fff;padding:16px 20px"><div style="background:#fff;width:110px;padding:5px;flex:none">${qr}</div><div><div style="font:800 25px/1.2 B">youtube.com/@Naukaritak78</div><div style="font:600 17px/1.4 A;color:#ffd35c">अगला अंक: ${D.next}</div><div style="font:500 13.5px/1.42 A;color:#bcd0f0;margin-top:3px">तथ्य और फ़ोटो: पत्र सूचना कार्यालय (PIB), भारत सरकार। विज्ञप्ति संख्या खबर के साथ है। जहाँ संख्या नहीं है, वहाँ समाचार स्रोतों से मिलाया गया है। परीक्षा के कुछ सवाल छोटे करके लिखे हैं। यह नौकरी तक का अपना प्रकाशन है, सरकार का नहीं।</div></div></div>${ft}</section>`;
const cv=X.cover;
const st=i=>`<div style="display:flex;flex-direction:column;background:#fff"><img src="${pic(cv[i][0])}" style="width:100%;height:142px;object-fit:cover;display:block;${cv[i][2]||''}"><div style="font:800 17.5px/1.22 A;color:#021a4a;padding:8px 10px 3px">${cv[i][1]}</div></div>`;
// कवर: ऊपर वेबसाइट का नाम, बीच में पूरी चौड़ाई की फ़ोटो, नीचे खबरें और संपादन
const cover=`<section class="p" style="background:#021a4a;color:#fff">
<div style="height:206px;padding:22px 32px 0"><div style="display:flex;align-items:center;gap:20px"><img src="${logo}" style="width:104px;height:104px;flex:none"><div style="font:800 76px/1 B;padding-top:12px;white-space:nowrap">naukritak<span style="color:#ffc21f">.online</span></div></div>
<div style="display:flex;justify-content:space-between;align-items:baseline;border-top:2px solid #ffc21f;margin-top:12px;padding-top:9px"><b style="font:800 36px/1.1 B;color:#ffc21f">करंट अफेयर्स</b><span style="font:600 21px/1.1 A">${D.no} | ${D.per}</span></div></div>
<div style="position:relative;height:506px;overflow:hidden"><img src="${pic(cv[0][0])}" style="width:100%;height:100%;object-fit:cover;display:block;${cv[0][2]||''}"><div style="position:absolute;left:0;right:0;bottom:0;padding:56px 32px 10px;background:linear-gradient(#021a4a00,#021a4af2 68%)"><div style="font:800 37px/1.16 B;white-space:nowrap;color:#ffd84d">${cv[0][1]}</div></div><div style="position:absolute;left:32px;top:26px;width:168px;height:168px;border-radius:50%;background:#021a4a;border:6px solid #ffc21f;text-align:center;padding-top:20px"><div style="font:800 66px/.95 B;color:#ffc21f">${EX.length}</div><div style="font:800 19px/1.15 A">परीक्षा में<br>आए सवाल</div></div></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:12px 32px 0">${st(1)}${st(2)}${st(3)}</div>
<div style="padding:14px 32px 0;display:grid;grid-template-columns:1fr 1fr;column-gap:28px">${D.hl2.filter(x=>x.split(' ')[0]!==cv[0][1].split(' ')[0]).slice(0,6).map(x=>`<div style="font:600 18px/1.25 A;padding:5px 0 2px"><span style="display:inline-block;width:9px;height:9px;background:#ffc21f;margin-right:10px"></span>${x}</div>`).join('')}</div>
<div style="position:absolute;left:0;right:0;bottom:0;height:78px;background:#ffc21f;color:#2a1200;padding:12px 32px 0"><div style="font:800 23px/1.15 A">UPSC, UPPCS, UPSSSC की तैयारी के लिए, उत्तर के साथ</div><div style="display:flex;justify-content:space-between;font:600 15.5px/1.3 A;padding-top:3px"><span>${D.by||'संकलन और संपादन: नौकरी तक'}</span><span>फ़ोटो: PIB, भारत सरकार (रंग सुधारे गए)</span></div></div></section>`;
const b=await chromium.launch(),p=await b.newPage({viewport:{width:794,height:1123},deviceScaleFactor:1.5});
await p.setContent(`<!DOCTYPE html><html lang="hi"><meta charset="utf-8"><title>नौकरी तक करंट अफेयर्स, ${D.no}</title><style>${css}</style>${cover}<div id="flow"></div>${last}<div id="src" style="width:355px">${F.join('')}</div><div id="pool" style="width:355px">${exq}</div>`);await p.evaluate(()=>document.fonts.ready);
const info=await p.evaluate(([hd,ft,ans])=>{const src=document.querySelector('#src'),fl=document.querySelector('#flow'),H=1010,E=[...src.children],toc=[];let col=null,n=0,pg=1;
const next=()=>{if(n%2===0){const s=document.createElement('section');s.className='p two';s.innerHTML=hd+'<div class="c c1"></div><div class="c c2"></div>'+ft;fl.appendChild(s);pg++;fl.cur=s}col=fl.cur.querySelector(n%2?'.c2':'.c1');n++};
const h=e=>{const q=getComputedStyle(e);return e.offsetHeight+parseFloat(q.marginBottom)};let y=H+1;const gaps=[],pool=[...document.querySelectorAll('#pool .ex')],ord=[];
// कॉलम की खाली जगह में परीक्षा के सवाल भरें
const add=e=>{ord.push(+e.dataset.i);e.querySelector('.xn').textContent=ord.length+'.';y+=h(e);col.appendChild(e)};
const fill=()=>{for(;col;){const i=pool.findIndex(e=>y+h(e)-9<=H);if(i<0)break;add(pool.splice(i,1)[0])}};
// जो टुकड़ा पूरा न आए, उसे बिंदु या पंक्ति पर तोड़ें
const split=(e,room)=>{const L=e.querySelector('ul,tbody');if(!L||L.children.length<3)return null;const b=e.cloneNode(true),M=b.querySelector('ul,tbody');b.querySelectorAll('h3,figure').forEach(x=>x.remove());M.innerHTML='';e.after(b);
while(L.children.length>2&&h(e)-10>room)M.prepend(L.lastElementChild);
if(h(e)-10>room||!M.children.length){L.append(...M.children);b.remove();return null}e.style.borderBottom='0';e.style.paddingBottom='0';return b};
const put=(e,nx)=>{const top=e.dataset.keep?(nx.querySelector('figure')?260:110):0;let need=h(e)+top,rest=null;if(y+need-10>H){if(!e.dataset.keep)rest=split(e,H-y);if(!rest){fill();gaps.push(Math.round(H-y));next();y=0}}
const hh=h(e);if(e.dataset.t)toc.push([e.dataset.t,pg]);y+=hh;col.appendChild(e);if(rest){next();y=0;put(rest)}};
E.forEach((e,i)=>put(e,E[i+1]));if(pool.length){const b=document.createElement('div');b.className='band';b.style.background='#0a63c2';b.dataset.t='परीक्षा में आए सवाल';b.textContent=b.dataset.t;src.appendChild(b);if(y+h(b)+110>H){next();y=0}toc.push([b.dataset.t,pg]);y+=h(b);col.appendChild(b);fill();while(pool.length){next();y=0;fill()}}src.remove();document.querySelector('#pool').remove();document.querySelector('#xa').textContent=ord.map((i,n)=>(n+1)+'\u2011'+'कखगघ'[ans[i]]).join(', ');
document.querySelectorAll('.n').forEach((x,i)=>x.textContent='पेज '+(i+2));
// कॉलम की बची जगह खबरों के बीच बराबर बाँटें
document.querySelectorAll('.c').forEach(c=>{const k=[...c.children];if(k.length<2)return;const l=k[k.length-1],f=[...c.querySelectorAll('figure img')];let r=H-(l.offsetTop+l.offsetHeight);if(r>40&&f.length){const a=Math.min(r/f.length,250-170);f.forEach(x=>x.style.height=x.offsetHeight+a+'px');r=H-(l.offsetTop+l.offsetHeight)}const g=k.slice(0,-1).filter(e=>!e.dataset.t);if(r>0&&g.length&&r/g.length<60)g.forEach(e=>e.style.marginBottom=parseFloat(getComputedStyle(e).marginBottom)+r/g.length+'px')});
return{toc,gaps,ord:ord.length,pages:document.querySelectorAll('.p').length,last:Math.round(H-y),over:[...document.querySelectorAll('.c')].filter(c=>c.scrollHeight>H+6||c.scrollWidth>356).length}},[hd,ft,EX.map(e=>e[3])]);
console.log(JSON.stringify(info));
await p.pdf({path:D.file,width:'794px',height:'1123px',printBackground:true});
for(const f of fs.readdirSync('.'))if(/^m\d\d\.png$/.test(f))fs.unlinkSync(f);
const k=await p.$$('.p');for(let i=0;i<k.length;i++)await k[i].screenshot({path:`m${String(i+1).padStart(2,'0')}.png`});await b.close()})()
