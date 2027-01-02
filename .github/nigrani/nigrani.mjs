// हर साइट के लिंक पढ़ता है और पिछली बार से मिलाता है। TLS की जाँच बंद नहीं होती; न खुले तो "नहीं खुली" लिखता है।
import fs from'node:fs';import{execFile}from'node:child_process';
const dir=process.argv[2],sites=JSON.parse(fs.readFileSync(new URL('sites.json',import.meta.url)));
const sf=dir+'/seen.json',first=!fs.existsSync(sf),seen=first?{}:JSON.parse(fs.readFileSync(sf));
const KW=/recruit|vacanc|advt|advertis|notif|notice|result|admit|hall ticket|answer key|score|merit|select|exam|interview|document verif|corrigend|extension|apply|cut.?off|call letter|भर्ती|विज्ञा|सूचना|परिणाम|प्रवेश पत्र|उत्तर कुंजी|परीक्षा|साक्षात्कार|चयन|आवेदन|अभिलेख|शुद्धि|रिक्त/i;
const get=u=>new Promise(r=>execFile('curl',['-sSL','--compressed','-m','40','--connect-timeout','20','-A','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36','-w','\n%{http_code}','--',u],{maxBuffer:3e7},(e,o,er)=>{const i=o.lastIndexOf('\n'),c=o.slice(i+1);r(e?{err:(er||e.message).trim().split('\n').pop().slice(0,120)}:c!=='200'?{err:'HTTP '+c}:{html:o.slice(0,i)})}));
const ent=s=>s.replace(/&#x([0-9a-f]+);/gi,(m,h)=>{try{return String.fromCodePoint(parseInt(h,16))}catch{return' '}}).replace(/&#(\d+);/g,(m,d)=>{try{return String.fromCodePoint(+d)}catch{return' '}}).replace(/&nbsp;/g,' ').replace(/&quot;/g,'"').replace(/&lt;|&gt;/g,' ').replace(/&amp;/g,'&');
const txt=s=>ent(s.replace(/<[^>]*>/g,' ')).replace(/\s+/g,' ').trim();
const links=(h,base)=>{const m=new Map();h=h.replace(/<(script|style)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->/gi,' ');
const add=(t,href)=>{t=t.replace(/^\d{1,5}[.)]?\s+(?=\D)/,'').replace(/\s*(Read More|Click Here|Download|View)\s*$/i,'').slice(0,220);// क्रम संख्या हटाओ, वरना नया नोटिस जुड़ते ही सब नए दिखेंगे
if(t.length<12||!KW.test(t)||m.has(t))return;let u=base;try{const x=new URL(ent(href),base);if(/^https?:$/.test(x.protocol))u=x.href}catch{}m.set(t,u)};
for(const r of h.match(/<(tr|li)\b[\s\S]*?<\/\1>/gi)||[]){const a=r.match(/<a\b[^>]*?href\s*=\s*["']([^"']*)["']/i);if(a&&(r.match(/<a\b/gi)||[]).length<=3)add(txt(r),a[1])}
const rows=[...m.keys()];for(const a of h.matchAll(/<a\b[^>]*?href\s*=\s*["']([^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi)){const t=txt(a[2]);if(!rows.some(r=>r.includes(t)))add(t,a[1])}return m};
const safe=s=>s.replace(/[\\`*_\[\]<>()#|!~]/g,' ').replace(/@/g,'(at)').replace(/https?:\S+|www\.\S+/gi,'').replace(/\s+/g,' ').trim();
const url=u=>encodeURI(decodeURI(u)).replace(/[()<>\s]/g,c=>'%'+c.charCodeAt(0).toString(16));const U=u=>{try{return url(u)}catch{return u.replace(/[()<>\s]/g,'')}};
const res=new Array(sites.length);let k=0;
await Promise.all(Array.from({length:12},async()=>{while(k<sites.length){const i=k++,[n,u]=sites[i];let r=await get(u);if(r.err){await new Promise(x=>setTimeout(x,4000));r=await get(u)}res[i]={n,u,err:r.err,m:r.err?null:links(r.html,u)};if(!r.err&&!res[i].m.size)res[i].err='खुली, पर नोटिस सूची नहीं मिली'}}));
const now=new Date().toISOString().slice(0,16)+'Z',fresh=[];
for(const r of res){if(r.err)continue;const old=seen[r.n],now=[...r.m.keys()];
if(old){const S=new Set(old),x=now.filter(t=>!S.has(t));if(x.length)fresh.push([r,x])}
seen[r.n]=[...new Set([...now,...(old||[])])].slice(0,now.length+1000)}
const ok=res.filter(r=>!r.err),bad=res.filter(r=>r.err),rep=`खुलीं (${ok.length}):\n${ok.map(r=>`- ${r.n}: ${r.m.size} नोटिस`).join('\n')}\n\nनहीं खुलीं (${bad.length}):\n${bad.map(r=>`- ${r.n}: ${safe(r.err)}`).join('\n')}\n`;
fs.writeFileSync(sf,JSON.stringify(seen,null,1));fs.writeFileSync(dir+'/status.md',`# आखिरी जाँच ${now}\n\n${rep}`);console.log(rep);
let b='',t='';if(first){t='निगरानी शुरू';b='अब हर आधे घंटे में ये साइटें देखी जाएँगी। नया नोटिस मिलने पर यहीं issue बनेगा।\n\n'+rep}
else if(fresh.length){const c=fresh.reduce((a,x)=>a+x[1].length,0);t=`${c} नए नोटिस: ${fresh.map(x=>x[0].n).join(', ')}`.slice(0,180);b='ये आयोगों की साइट पर नए दिखे हैं। जाँच के बाद ही पोर्टल पर डालें।\n\n'+fresh.map(([r,x])=>`### ${r.n}\n${x.slice(0,15).map(y=>`- [${safe(y)||'नोटिस'}](${U(r.m.get(y))})`).join('\n')}${x.length>15?`\n- और ${x.length-15}: ${U(r.u)}`:''}`).join('\n\n')}
if(b){fs.writeFileSync('/tmp/s-issue.md',b.slice(0,60000));fs.writeFileSync('/tmp/s-title.txt',t)}
