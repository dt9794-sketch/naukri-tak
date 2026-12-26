// सार्वजनिक वेबसाइट बनाता है:  node src/build.js   अपना डोमेन हो तो: SITE=https://aapka-domain.in node src/build.js
const fs=require('fs'),path=require('path');global.window={};require('./jobs.js');
// admin panel (Claude वाला पेज) में किए बदलाव: src/admin.json = {"jobs":{id:{...}|{"hidden":true}},"wa":"https://..."}
const adminFile=path.join(__dirname,'admin.json'),adm=fs.existsSync(adminFile)?JSON.parse(fs.readFileSync(adminFile,'utf8')):{};
{const m=new Map(window.JOBS.map(j=>[j.id,j]));for(const[id,j]of Object.entries(adm.jobs||{}))j.hidden?m.delete(id):m.set(id,{...j,id});window.JOBS=[...m.values()];if(adm.wa!==undefined)window.WHATSAPP=adm.wa}
if(window.WHATSAPP&&!/^https:\/\/([\w-]+\.)*(whatsapp\.com|wa\.me)\//.test(window.WHATSAPP))throw Error('गलत WhatsApp लिंक');
const{JOBS,UPDATES,CHECKED,WHATSAPP}=window,SITE=(process.env.SITE||'https://naukritak.online').replace(/\/$/,''),out=path.join(__dirname,'..');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),num=n=>Number(n).toLocaleString('en-IN');
const M='जनवरी,फ़रवरी,मार्च,अप्रैल,मई,जून,जुलाई,अगस्त,सितंबर,अक्टूबर,नवंबर,दिसंबर'.split(','),dt=s=>{const[y,m,d]=s.split('-');return +d+' '+M[m-1]+' '+y};
const T={sarkari:'सरकारी',samvida:'संविदा',private:'प्राइवेट'},today=new Date(Date.now()+198e5).toISOString().slice(0,10);
for(const j of JOBS)if(!/^[a-z0-9-]+$/.test(j.id)||!T[j.type]||!/^https:/.test(j.url))throw Error('गलत डेटा: '+j.id);
fs.rmSync(out+'/job',{recursive:true,force:true});fs.mkdirSync(out+'/job',{recursive:true});
let h=fs.readFileSync(__dirname+'/index.html','utf8');
const swap=(a,b)=>{if(!h.includes(a))throw Error('index.html में नहीं मिला: '+a);h=h.split(a).join(b)};
const css=h.match(/<style>([\s\S]*?)<\/style>/)[1];
const icon='<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 32 32%27%3E%3Crect width=%2732%27 height=%2732%27 rx=%276%27 fill=%27%230b2a6f%27/%3E%3Cpath d=%27M7 12h18v13H7zM12 12V8h8v4%27 fill=%27none%27 stroke=%27white%27 stroke-width=%272.5%27/%3E%3C/svg%3E">';
const links=p=>`<p><a href="${p}about.html">हमारे बारे में</a> &nbsp; <a href="${p}disclaimer.html">अस्वीकरण</a> &nbsp; <a href="${p}privacy.html">गोपनीयता नीति</a></p>`;
const meta=(t,d,u)=>`<meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(d)}"><meta property="og:type" content="website">${SITE?`<link rel="canonical" href="${SITE}/${u}"><meta property="og:url" content="${SITE}/${u}">`:''}${icon}`;
// होम पेज
const HT='नौकरी तक: सरकारी, संविदा और प्राइवेट नौकरी',HD='सरकारी, संविदा और प्राइवेट नौकरी के ऑनलाइन फ़ॉर्म, अंतिम तिथि, एडमिट कार्ड और रिजल्ट की जानकारी हिंदी में।';
h=h.replace(/<meta name="claude:search".*\n/,'').replace('<title>नौकरी तक</title>',`<title>${HT}</title>`).replace(/<meta name="description".*\n/,`<meta name="description" content="${HD}">${meta(HT,HD,'')}\n`);
swap('href="#job-${esc(j.id)}"','href="job/${esc(j.id)}.html"');swap("'#job-'+j.id","'job/'+j.id+'.html'");swap("h[0]==='#'?","h.startsWith('job/')?");
for(const k in T)swap(`<ul id="b-${k}"></ul>`,`<ul id="b-${k}">${JOBS.filter(j=>j.type===k&&(!j.last||j.last>=today)).map(j=>`<li><a href="job/${j.id}.html">${esc(j.title)}</a></li>`).join('')}</ul>`);
for(const k in UPDATES)swap(`<ul id="u-${k}"></ul>`,`<ul id="u-${k}">${UPDATES[k].map(([a,b,u])=>`<li><a href="${esc(u)}">${esc(a)}</a>${esc(b)}</li>`).join('')}</ul>`);
swap('<p id="chk"></p>',links('')+'<p id="chk"></p>');
fs.writeFileSync(out+'/index.html',h);fs.writeFileSync(out+'/jobs.js','// src/build.js से बनी फ़ाइल, सीधे न बदलें\n'+['CHECKED','JOBS','WHATSAPP','TILES','UPDATES'].map(k=>`window.${k} = ${JSON.stringify(window[k],null,1)};\n`).join(''));fs.copyFileSync(__dirname+'/flag.svg',out+'/flag.svg');fs.writeFileSync(out+'/style.css',css);
// बाकी पेज
const page=(p,u,t,d,body)=>fs.writeFileSync(`${out}/${u}`,`<!DOCTYPE html>
<html lang="hi"><head><meta charset="utf-8"><title>${esc(t)}</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${esc(d)}">${meta(t,d,u)}
<link href="https://fonts.googleapis.com/css2?family=Anek+Devanagari:wght@400;500;600;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="${p}style.css"></head><body>
<header><a class="mast" href="${p}index.html"><img src="${p}flag.svg" width="330" height="270" alt="लहराता तिरंगा"><div><b>नौकरी तक</b><span>सरकारी, संविदा और प्राइवेट नौकरी</span></div></a><div class="bar"><div class="in"><nav style="display:flex;width:auto;padding:0"><a style="border:0" href="${p}index.html">होम</a>${Object.entries(T).map(([k,v])=>`<a style="border:0" href="${p}index.html#${k}">${v}</a>`).join('')}</nav></div></div></header>
<main id="detail" class="in">${body}</main>
<footer><div class="in"><a class="logo" href="${p}index.html">नौकरी तक</a><p>यह एक स्वतंत्र सूचना वेबसाइट है। इसका किसी सरकारी विभाग या कंपनी से संबंध नहीं है।</p>${links(p)}<p>सूची आखिरी बार ${dt(CHECKED)} को जाँची गई।</p></div></footer></body></html>`);
for(const j of JOBS){
 const rows=[['कुल पद',j.posts&&num(j.posts)],['आवेदन शुरू',j.start&&dt(j.start)],['अंतिम तिथि',j.last?dt(j.last)+(j.time?', '+j.time:''):'स्रोत में नहीं दी गई'],['योग्यता',j.qual],['उम्र',j.age||'विज्ञापन में देखें'],['आवेदन शुल्क',j.fee||'विज्ञापन में देखें'],['वेतन',j.pay],['चयन',j.sel],['राज्य',j.state],['ज़रूरी बात',j.note]].filter(r=>r[1]);
 const name=(j.type==='private'?j.org+' ':'')+j.title,t=`${name}${j.posts?` ${num(j.posts)} पद`:''}: योग्यता, अंतिम तिथि | नौकरी तक`,d=`${name}, ${j.org}। ${j.posts?num(j.posts)+' पद। ':''}योग्यता: ${j.qual}।${j.last?' अंतिम तिथि '+dt(j.last)+'।':''}`;
 page('../',`job/${j.id}.html`,t,d,`<a class="back" href="../index.html#jobs">सभी नौकरियाँ</a><div class="top"><div><span class="k ${j.type}">${T[j.type]}</span><h1>${esc(j.title)}</h1><p>${esc(j.org)}</p></div><div class="d" id="left"></div></div><dl>${rows.map(r=>`<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl><div class="act"><a class="btn" href="${esc(j.url)}" target="_blank" rel="noopener">आधिकारिक वेबसाइट खोलें</a><a class="btn o" id="ws" href="#" target="_blank" rel="noopener">WhatsApp पर भेजें</a></div><p class="m" style="margin-top:14px">जानकारी का स्रोत: <a href="${esc(j.src||j.url)}" target="_blank" rel="noopener">${esc(new URL(j.src||j.url).hostname)}</a></p>
<script>{const l="${j.last||''}",e=document.getElementById('left');if(l){const n=Math.round((Date.parse(l)-Date.parse(new Date(Date.now()+198e5).toISOString().slice(0,10)))/864e5);e.className='d '+(n>0?'':'w ')+(n<6?'hot':'');e.innerHTML=n>0?'<b>'+n+'</b>दिन बाकी':n===0?'<b>आज आखिरी दिन</b>':'<b>आवेदन बंद</b>'}document.getElementById('ws').href='https://wa.me/?text='+encodeURIComponent(document.querySelector('h1').textContent+${JSON.stringify(j.last?'\nअंतिम तिथि: '+dt(j.last):'')}+'\\n'+location.href)}</script>`)}
const text=(u,t,ps)=>page('',u,t+' | नौकरी तक',ps[0],`<h1>${t}</h1>${ps.map(p=>`<p style="max-width:70ch;margin-top:14px">${p}</p>`).join('')}`);
text('about.html','हमारे बारे में',['नौकरी तक पर सरकारी, संविदा और प्राइवेट नौकरियों की जानकारी आसान हिंदी में मिलती है।','हर भर्ती के साथ आधिकारिक वेबसाइट और जानकारी के स्रोत का लिंक दिया जाता है। हम आवेदन नहीं भरवाते और किसी नौकरी के लिए पैसे नहीं लेते।']);
text('disclaimer.html','अस्वीकरण',['नौकरी तक एक स्वतंत्र सूचना वेबसाइट है। यह किसी सरकारी विभाग, आयोग या कंपनी की वेबसाइट नहीं है।','यहाँ की जानकारी समाचार और नौकरी वेबसाइटों तथा विभागों की सूचनाओं से ली जाती है। इसमें गलती हो सकती है या बाद में बदलाव हो सकता है।','आवेदन से पहले तारीख, योग्यता, उम्र और शुल्क मूल विज्ञापन में ज़रूर मिलाएँ। अंतर होने पर मूल विज्ञापन ही मान्य है।']);
text('privacy.html','गोपनीयता नीति',['यह वेबसाइट आपसे नाम, फ़ोन नंबर या ईमेल नहीं माँगती।','आप जो भर्तियाँ सहेजते हैं, उनकी सूची केवल आपके ब्राउज़र में रहती है। ब्राउज़र का डेटा मिटाने पर वह सूची भी मिट जाती है।','अक्षर (फ़ॉन्ट) Google Fonts से आते हैं, इसलिए आपका ब्राउज़र Google के सर्वर से जुड़ता है। होस्टिंग कंपनी भी सामान्य सर्वर लॉग रख सकती है।','बाहरी वेबसाइटों के लिंक खोलने पर उनकी अपनी गोपनीयता नीति लागू होती है।']);
const root=new URL(SITE+'/').pathname;page(root,'404.html','पेज नहीं मिला | नौकरी तक','यह पेज नहीं मिला',`<h1>यह पेज नहीं मिला</h1><p><a href="${root}index.html">होम पेज पर जाएँ</a></p>`);
// अपना डोमेन हो तो GitHub Pages के लिए CNAME फ़ाइल
const host=new URL(SITE).hostname;if(!host.endsWith('.github.io'))fs.writeFileSync(out+'/CNAME',host+'\n');
fs.writeFileSync(out+'/robots.txt','User-agent: *\nAllow: /\n'+(SITE?`Sitemap: ${SITE}/sitemap.xml\n`:''));
if(SITE)fs.writeFileSync(out+'/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['','about.html','disclaimer.html','privacy.html',...JOBS.map(j=>`job/${j.id}.html`)].map(u=>`<url><loc>${SITE}/${u}</loc></url>`).join('')+'</urlset>\n');
console.log('वेबसाइट तैयार:',JOBS.length,'भर्ती पेज');
