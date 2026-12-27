// सार्वजनिक वेबसाइट बनाता है:  node src/build.js   अपना डोमेन हो तो: SITE=https://aapka-domain.in node src/build.js
const fs=require('fs'),path=require('path');global.window={};require('./jobs.js');require('./view.js');
// admin panel (Claude वाला पेज) में किए बदलाव: src/admin.json = {"jobs":{id:{...}|{"hidden":true}},"wa":"https://..."}
const adminFile=path.join(__dirname,'admin.json'),adm=fs.existsSync(adminFile)?JSON.parse(fs.readFileSync(adminFile,'utf8')):{};
{const m=new Map(window.JOBS.map(j=>[j.id,j]));for(const[id,j]of Object.entries(adm.jobs||{}))j.hidden?m.delete(id):m.set(id,{...j,id});window.JOBS=[...m.values()];if(adm.wa)window.WHATSAPP=adm.wa;if(adm.tg)window.TELEGRAM=adm.tg}
if(window.TELEGRAM&&!/^https:\/\/(t|telegram)\.me\//.test(window.TELEGRAM))throw Error('गलत Telegram लिंक');
if(window.WHATSAPP&&!/^https:\/\/([\w-]+\.)*(whatsapp\.com|wa\.me)\//.test(window.WHATSAPP))throw Error('गलत WhatsApp लिंक');
const{JOBS,UPDATES,CHECKED,WHATSAPP}=window,SITE=(process.env.SITE||'https://naukritak.online').replace(/\/$/,''),out=path.join(__dirname,'..');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),num=n=>Number(n).toLocaleString('en-IN');
const M='जनवरी,फ़रवरी,मार्च,अप्रैल,मई,जून,जुलाई,अगस्त,सितंबर,अक्टूबर,नवंबर,दिसंबर'.split(','),dt=s=>{const[y,m,d]=s.split('-');return +d+' '+M[m-1]+' '+y};
const T={sarkari:'सरकारी',samvida:'संविदा',private:'प्राइवेट'},today=new Date(Date.now()+198e5).toISOString().slice(0,10);
for(const j of JOBS)if(!/^[a-z0-9-]+$/.test(j.id)||!T[j.type]||[j.url,j.apply||j.url,j.pdf||j.url].some(u=>!/^https:\/\//.test(u)))throw Error('गलत डेटा: '+j.id);
fs.rmSync(out+'/job',{recursive:true,force:true});fs.mkdirSync(out+'/job',{recursive:true});
// हर भर्ती सही हिस्से में है या नहीं
{const B={sarkari:['नियमित','शॉर्ट सर्विस कमीशन','अप्रेंटिस ट्रेनिंग','प्रतिनियुक्ति','सीधी भर्ती या प्रतिनियुक्ति'],samvida:['संविदा','तय अवधि','मानदेय'],private:['प्राइवेट कंपनी','अप्रेंटिस ट्रेनिंग']},gov=/\.(gov|nic|ac|edu|bank)\.in\b/;
{const seen={};for(const j of JOBS){if((adm.jobs||{})[j.id])continue;if(!j.josh)throw Error('josh की पंक्ति नहीं है: '+j.id);if(seen[j.josh])throw Error('josh की पंक्ति दोहराई गई: '+j.id+', '+seen[j.josh]);seen[j.josh]=j.id}}
for(const[a,,u]of window.TILES||[])if(!(/^#job-/.test(u)&&JOBS.some(j=>'#job-'+j.id===u))&&!(window.EXAMS||[]).some(x=>`exam/${x.id}.html`===u))throw Error('आने वाली भर्ती का अपना पेज नहीं है: '+a);
if(UPDATES.soon)throw Error('UPDATES.soon हट चुका है, UPDATES.key भरें');for(const[a,b,u]of UPDATES.key||[])if(!b||!/^https:\/\/|^#job-/.test(u))throw Error('Answer Key का लिंक गलत: '+a);
for(const x of window.EXAMS||[])if(!/^[a-z0-9-]+$/.test(x.id)||!x.josh||!x.kind||!x.when||x.links.some(l=>l[1]?!/^https:\/\//.test(l[1]):!l[2]))throw Error('गलत EXAMS: '+x.id);
for(const j of JOBS)for(const k of['result','admit'])if(j[k]&&!(Array.isArray(j[k])&&/^https:\/\/[^/]+\/./.test(j[k][1])&&!/naukritak\.online/.test(j[k][1])))throw Error(k+' का लिंक गलत: '+j.id);
for(const k of['result','admit'])for(const[a,,u]of UPDATES[k]||[]){const m=/^#job-(.+)/.exec(u),j=m&&JOBS.find(x=>x.id===m[1]);if(j&&!j[k])throw Error(k+' भर्ती में नहीं भरा: '+j.id)}
for(const j of JOBS){if(j.cat&&j.cat.p&&!(adm.jobs||{})[j.id]&&Object.values(j.cat.p).reduce((a,b)=>a+b,0)!==j.posts)throw Error('वर्गवार पदों का जोड़ गलत: '+j.id)}
for(const j of JOBS){const own=(adm.jobs||{})[j.id];if(own&&!j.basis)continue;const t=[j.title,j.note,j.sel].join(' ');
if(!(B[j.type]||[]).includes(j.basis)||(j.type==='sarkari'&&/संविदा|तय अवधि|आउटसोर्स/.test(t))||(j.type==='private'&&gov.test(j.url+' '+(j.apply||''))))throw Error('गलत हिस्सा (type/basis): '+j.id)}}
for(const f of fs.readdirSync(out))if(/-naukri\.html$/.test(f))fs.rmSync(out+'/'+f); // सूची वाले पुराने पेज, नीचे फिर बनते हैं
const seo=require('./seo.js')({JOBS,UPDATES,CHECKED,SITE,esc,num,dt,T,today});
let h=fs.readFileSync(__dirname+'/index.html','utf8');
const swap=(a,b)=>{if(!h.includes(a))throw Error('index.html में नहीं मिला: '+a);h=h.split(a).join(b)};
const css=h.match(/<style>([\s\S]*?)<\/style>/)[1];
const icon='<link rel="icon" type="image/svg+xml" href="/logo.svg"><link rel="manifest" href="/manifest.webmanifest"><meta name="theme-color" content="#0b2a6f"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><meta name="apple-mobile-web-app-title" content="नौकरी तक"><script>if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"}).catch(()=>{}))</script>';
const meta=(t,d,u)=>`<meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(d)}"><meta property="og:type" content="website"><meta property="og:site_name" content="नौकरी तक"><meta property="og:locale" content="hi_IN"><meta property="og:image" content="${SITE}/icon-512.png">${SITE?`<link rel="canonical" href="${SITE}/${u}"><meta property="og:url" content="${SITE}/${u}">`:''}${icon}`;
// होम पेज
const HT=`सरकारी नौकरी ${seo.Y}, संविदा और प्राइवेट नौकरी | Naukri Tak`,HD=`नौकरी तक: सरकारी नौकरी (Sarkari Naukri), संविदा और प्राइवेट नौकरी ${seo.Y} के चालू फ़ॉर्म, अंतिम तिथि, एडमिट कार्ड और रिजल्ट हिंदी में।`;
h=h.replace(/<meta name="claude:search".*\n/,'').replace('<title>नौकरी तक</title>',`<title>${HT}</title>`).replace(/<meta name="description".*\n/,`<meta name="description" content="${HD}"><meta name="google-site-verification" content="6b9ykwkblBIXDNpa5RpwGgQE7W3C4XmyvTzMVndr6GI" />${meta(HT,HD,'')}${seo.homeLd}\n`);
swap('href="https://naukritak.online/yojana/','href="yojana/');swap("'#job-'+id","'job/'+id+'.html'");
for(const k in T)swap(`<ul id="b-${k}"></ul>`,`<ul id="b-${k}">${JOBS.filter(j=>j.type===k&&(!j.last||j.last>=today)).sort(seo.near).map(j=>`<li><a href="job/${j.id}.html">${esc(j.title)}</a></li>`).join('')}</ul>`);
for(const k in UPDATES)swap(`<ul id="u-${k}"></ul>`,`<ul id="u-${k}">${UPDATES[k].map(([a,b,u])=>`<li><a href="${esc(u.replace(/^#job-(.+)/,'job/$1.html'))}">${esc(a)}</a>${esc(b)}</li>`).join('')}</ul>`);
swap('<section class="ab in">',seo.home+'<section class="ab in">');
swap('<footer id="ft"></footer>',`<footer id="ft">${window.FOOTER('')}</footer>`);swap('https://naukritak.online/contact.html','contact.html');
fs.writeFileSync(out+'/index.html',h);fs.writeFileSync(out+'/jobs.js','// src/build.js से बनी फ़ाइल, सीधे न बदलें\n'+['CHECKED','JOBS','WHATSAPP','TELEGRAM','SOCIAL','SCHEMES','TILES','UPDATES','EXAMS'].map(k=>`window.${k} = ${JSON.stringify(k==='EXAMS'?(window.EXAMS||[]).map(({id,title,org,kind,when,last})=>({id,title,org,kind,when,last})):window[k]??'',(n,v)=>n==='src'?undefined:v,1)};\n`).join(''));for(const f of['logo.svg','view.js'])fs.copyFileSync(__dirname+'/'+f,out+'/'+f);fs.writeFileSync(out+'/style.css',css);
// बाकी पेज
const page=(p,u,t,d,body,x='')=>fs.writeFileSync(`${out}/${u}`,`<!DOCTYPE html>
<html lang="hi"><head><meta charset="utf-8"><title>${esc(t)}</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${esc(d)}">${meta(t,d,u)}${/^(404|offline)/.test(u)?'<meta name="robots" content="noindex">':''}${x}
<link href="https://fonts.googleapis.com/css2?family=Anek+Devanagari:wght@400;500;600;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="${p}style.css"></head><body>
<header><a class="mast" href="${p}index.html"><img src="${p}logo.svg" width="96" height="96" alt=""><div><b>NAUKRITAK</b><span>NaukriTak.online</span></div></a><div class="bar"><div class="in"><nav class="sn">${[['home','Home'],['jobs','Latest Jobs'],['updates','Admit Card'],['result','Result'],['key','Answer Key'],['sarkari','Sarkari'],['samvida','Samvida'],['private','Private']].map(([k,v])=>`<a href="${p}index.html#${k}">${v}</a>`).join('')}<a href="${p}yojana/cm-kamal.html">Yojana</a></nav></div></div></header>
<main id="detail" class="in">${body}</main>
<footer>${window.FOOTER(p)}</footer></body></html>`);
for(const j of JOBS){
 const name=(j.type==='private'?j.org+' ':'')+j.title,t=`${name}${j.posts?` ${num(j.posts)} पद`:''}: योग्यता, अंतिम तिथि | नौकरी तक`,d=`${name}, ${j.org}। ${j.posts?num(j.posts)+' पद। ':''}योग्यता: ${j.qual}।${j.last?' अंतिम तिथि '+dt(j.last)+'।':''}`;
 page('../',`job/${j.id}.html`,t,d,`<a class="back" href="../${seo.top(j)?seo.top(j).u:'index.html#jobs'}">सभी ${T[j.type]} नौकरियाँ</a><div class="top"><div><span class="k ${j.type}">${T[j.type]}</span><h1>${esc(j.title)}</h1><p>${esc(j.org)}</p></div><div class="d" id="left"></div></div>${window.JOBVIEW(j)}
<script>{const l="${j.last||''}",e=document.getElementById('left');if(l){const n=Math.round((Date.parse(l)-Date.parse(new Date(Date.now()+198e5).toISOString().slice(0,10)))/864e5);e.className='d '+(n>0?'':'w ')+(n<6?'hot':'')+(n===0?' now':'');e.innerHTML=n>0?'<b>'+n+'</b>दिन बाकी':n===0?'<b>आज आखिरी दिन</b>':'<b>आवेदन बंद</b>'}}</script>`,seo.jobLd(j))}
for(const p of seo.pages)page('',p.u,p.t,p.d,p.b,p.ld);
fs.mkdirSync(out+'/yojana',{recursive:true});
const EX=window.EXAMS||[];fs.rmSync(out+'/exam',{recursive:true,force:true});fs.mkdirSync(out+'/exam',{recursive:true});
for(const s of EX)page('../',`exam/${s.id}.html`,`${s.title}: तारीख, पैटर्न, पूरी जानकारी | नौकरी तक`,s.desc,`<a class="back" href="../index.html#sarkari">सभी सरकारी नौकरियाँ</a><span class="k" style="margin-left:14px">${esc(s.kind)}</span><h1>${esc(s.title)}</h1><p class="m">${esc(s.org)}</p>${window.SCHEMEVIEW(s)}`);
for(const s of window.SCHEMES||[])page('../',`yojana/${s.id}.html`,`${s.title}: आवेदन, पात्रता, दस्तावेज़ | नौकरी तक`,`${s.full}: कौन आवेदन कर सकता है, कितना पैसा मिलेगा, ज़रूरी दस्तावेज़ और आवेदन का सीधा सरकारी लिंक।`,`<a class="back" href="../index.html">होम पेज</a><span class="k" style="margin-left:14px">सरकारी योजना</span><h1>${esc(s.title)}</h1><p>${esc(s.full)}</p><p class="m">${esc(s.org)}</p>${window.SCHEMEVIEW(s)}`);
const text=(u,t,ps)=>page('',u,t+' | नौकरी तक',ps[0],`<h1>${t}</h1>${ps.map(p=>`<p style="max-width:70ch;margin-top:14px">${p}</p>`).join('')}`);
text('about.html','हमारे बारे में',['मौका निकले और आप तक ख़बर न पहुँचे, नौकरी तक इसी कमी को दूर करने के लिए बनी है। यहाँ सरकारी, संविदा और प्राइवेट नौकरियों की जानकारी साफ़ हिंदी में मिलती है।','हर भर्ती के साथ विभाग या कंपनी की आधिकारिक वेबसाइट का लिंक दिया जाता है। हम आवेदन नहीं भरवाते और किसी नौकरी के लिए पैसे नहीं लेते।']);
page('','contact.html','संपर्क करें | नौकरी तक','NaukriTak.online में गलती बताने या सुझाव देने का तरीका।',`<h1>Contact / संपर्क करें</h1><p style="max-width:70ch;margin:12px 0">किसी भर्ती की तारीख, पद या लिंक गलत दिखे तो नौकरी का नाम और सही जानकारी लिखकर हमें बताएँ।</p>${WHATSAPP?`<a class="btn" href="${esc(WHATSAPP)}" target="_blank" rel="noopener">WhatsApp पर बताएँ</a>`:''}<p style="max-width:70ch;margin-top:14px">हम किसी का फ़ॉर्म नहीं भरते और नौकरी के लिए पैसे नहीं लेते। आधार नंबर, OTP या बैंक की जानकारी हमें या किसी और को न भेजें।</p>`);
text('disclaimer.html','अस्वीकरण',['नौकरी तक एक स्वतंत्र सूचना वेबसाइट है। यह किसी सरकारी विभाग, आयोग या कंपनी की वेबसाइट नहीं है।','यहाँ की जानकारी समाचार और नौकरी वेबसाइटों तथा विभागों की सूचनाओं से ली जाती है। इसमें गलती हो सकती है या बाद में बदलाव हो सकता है।','आवेदन से पहले तारीख, योग्यता, उम्र और शुल्क मूल विज्ञापन में ज़रूर मिलाएँ। अंतर होने पर मूल विज्ञापन ही मान्य है।']);
text('privacy.html','गोपनीयता नीति',['यह वेबसाइट आपसे नाम, फ़ोन नंबर या ईमेल नहीं माँगती।','आप जो भर्तियाँ सहेजते हैं, उनकी सूची केवल आपके ब्राउज़र में रहती है। ब्राउज़र का डेटा मिटाने पर वह सूची भी मिट जाती है।','अक्षर (फ़ॉन्ट) Google Fonts से आते हैं, इसलिए आपका ब्राउज़र Google के सर्वर से जुड़ता है। बिना इंटरनेट के चलने के लिए देखे हुए पेजों की कॉपी भी आपके फ़ोन में रहती है। होस्टिंग कंपनी भी सामान्य सर्वर लॉग रख सकती है।','बाहरी वेबसाइटों के लिंक खोलने पर उनकी अपनी गोपनीयता नीति लागू होती है।']);
fs.mkdirSync(out+'/.well-known',{recursive:true});fs.copyFileSync(__dirname+'/assetlinks.json',out+'/.well-known/assetlinks.json'); // Android ऐप का सत्यापन
for(const f of fs.readdirSync(__dirname+'/app'))fs.copyFileSync(`${__dirname}/app/${f}`,`${out}/${f}`);
page('','app.html','मोबाइल ऐप इंस्टॉल करें | नौकरी तक','नौकरी तक का मुफ़्त मोबाइल ऐप Android और iPhone पर इंस्टॉल करें।',`<div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap"><img src="icon-192.png" width="96" height="96" alt=""><div><h1>नौकरी तक ऐप</h1><p>मुफ़्त है, बहुत कम जगह लेता है और बिना इंटरनेट के भी आखिरी सूची दिखाता है।</p></div></div>
<p id="done" class="k" hidden style="font-size:17px;margin-top:20px">ऐप इंस्टॉल है। होम स्क्रीन पर "नौकरी तक" का निशान दबाएँ।</p>
<section id="and"><h2 style="margin-top:28px">Android फ़ोन</h2><p style="margin:12px 0"><button class="btn" id="ins" hidden>अभी इंस्टॉल करें</button></p><ol style="padding-left:24px"><li>यह पेज <b>Chrome</b> में खोलें।</li><li>ऊपर दाईं तरफ़ तीन बिंदु (⋮) दबाएँ।</li><li><b>Add to Home screen</b> या <b>Install app</b> चुनें, फिर <b>Install</b> दबाएँ।</li></ol></section>
<section id="ios"><h2 style="margin-top:28px">iPhone और iPad</h2><ol style="padding-left:24px"><li>यह पेज <b>Safari</b> में खोलें।</li><li><b>Share</b> का निशान (ऊपर तीर वाला चौकोर) दबाएँ।</li><li>नीचे जाकर <b>Add to Home Screen</b> चुनें, फिर <b>Add</b> दबाएँ।</li></ol></section>
<p class="m" style="margin-top:24px">WhatsApp या Facebook के अंदर खुला हो तो पहले पेज को Chrome या Safari में खोलें।</p>
<script>{let ev;const b=document.getElementById('ins'),d=document.getElementById('done');addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;b.hidden=false});b.onclick=async()=>{if(!ev)return;ev.prompt();await ev.userChoice;ev=null;b.hidden=true};addEventListener('appinstalled',()=>{d.hidden=false;b.hidden=true});if(matchMedia('(display-mode:standalone)').matches||navigator.standalone)d.hidden=false;if(/iPhone|iPad/.test(navigator.userAgent))document.getElementById('and').before(document.getElementById('ios'))}</script>`);
page('','offline.html','इंटरनेट नहीं है | नौकरी तक','इंटरनेट नहीं है','<h1>इंटरनेट नहीं है</h1><p style="margin:12px 0 20px">यह पेज पहले नहीं खोला गया था। इंटरनेट चालू करके फिर कोशिश करें।</p><a class="btn" href="index.html">होम पेज खोलें</a>');
const root=new URL(SITE+'/').pathname;page(root,'404.html','पेज नहीं मिला | नौकरी तक','यह पेज नहीं मिला',`<h1>यह पेज नहीं मिला</h1><p><a href="${root}index.html">होम पेज पर जाएँ</a></p>`);
// अपना डोमेन हो तो GitHub Pages के लिए CNAME फ़ाइल
const host=new URL(SITE).hostname;if(!host.endsWith('.github.io'))fs.writeFileSync(out+'/CNAME',host+'\n');
fs.writeFileSync(out+'/robots.txt','User-agent: *\nAllow: /\n'+(SITE?`Sitemap: ${SITE}/sitemap.xml\n`:''));
if(SITE)fs.writeFileSync(out+'/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['',...seo.pages.map(p=>p.u),'app.html','about.html','disclaimer.html','privacy.html','contact.html',...(window.SCHEMES||[]).map(s=>`yojana/${s.id}.html`),...(window.EXAMS||[]).map(s=>`exam/${s.id}.html`),...JOBS.map(j=>`job/${j.id}.html`)].map(u=>`<url><loc>${SITE}/${u}</loc>${!u||seo.pages.some(p=>p.u===u)?`<lastmod>${CHECKED}</lastmod>`:''}</url>`).join('')+'</urlset>\n');
console.log('वेबसाइट तैयार:',JOBS.length,'भर्ती पेज');
