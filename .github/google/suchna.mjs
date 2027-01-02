// नई, बदली या हटी भर्ती के पेज की खबर Google को (Indexing API, उपयोगकर्ता की हाँ 02-01-2027)। नियम: केवल JobPosting वाले पेज, दिन में 200 तक।
// चाबी केवल GitHub secret GOOGLE_INDEXING_KEY में रहती है, यहाँ या log में कभी न लिखें। --dry केवल सूची दिखाता है
import {execFileSync as x} from 'node:child_process';import fs from 'node:fs';import {createSign} from 'node:crypto';
const S='https://naukritak.online/',dry=process.argv.includes('--dry'),B=process.env.BEFORE||'',key=process.env.GOOGLE_INDEXING_KEY||'';
const g=(...a)=>x('git',a,{encoding:'utf8',maxBuffer:1e8,stdio:['ignore','pipe','ignore']});
const ld=s=>(/<script type="application\/ld\+json">(\{[^<]*"@type":"JobPosting"[^<]*)<\/script>/.exec(s)||[])[1]||'';
const now=f=>fs.existsSync(f)?ld(fs.readFileSync(f,'utf8')):'',old=f=>{try{return ld(g('show',`${B}:${f}`))}catch{return ''}};
let ok=/^[0-9a-f]{40}$/.test(B)&&!/^0+$/.test(B);if(ok)try{g('cat-file','-e',B+'^{commit}')}catch{ok=false}
const ch=ok?g('diff','--name-only','--no-renames',B,'HEAD').split('\n'):[];
const all=!ok||process.env.ALL==='1'||ch.some(f=>f.startsWith('.github/google/')||f==='.github/workflows/google.yml');
const L=[];
for(const f of all?fs.readdirSync('job').filter(f=>f.endsWith('.html')).map(f=>'job/'+f):ch.filter(f=>/^job\/[\w-]+\.html$/.test(f))){
 const n=now(f),o=ok?old(f):'';
 if(!fs.existsSync(f)){if(o)L.push([f,'URL_DELETED',0])}else if(n&&(all||n!==o))L.push([f,'URL_UPDATED',o?1:0,+(JSON.parse(n).totalJobOpenings||0)]);else if(!n&&o)L.push([f,'URL_UPDATED',2])}
L.sort((a,b)=>a[2]-b[2]||(b[3]||0)-(a[3]||0));const Q=L.slice(0,190);
console.log(`${Q.length} पेज`+(L.length>190?`, ${L.length-190} सीमा के कारण छोड़े`:''));if(dry||!Q.length){console.log(Q.map(q=>q[1]+' '+q[0]).join('\n'));process.exit()}
if(!key){console.log('चाबी अभी नहीं लगी, कुछ नहीं भेजा');process.exit()}
let k;try{k=JSON.parse(key);if(!k.client_email||!k.private_key)throw 0}catch{console.log('::error::GOOGLE_INDEXING_KEY में पूरी JSON फ़ाइल का पाठ नहीं है');process.exit(1)}
const b=o=>Buffer.from(JSON.stringify(o)).toString('base64url'),t=Math.floor(Date.now()/1000),h=b({alg:'RS256',typ:'JWT'})+'.'+b({iss:k.client_email,scope:'https://www.googleapis.com/auth/indexing',aud:'https://oauth2.googleapis.com/token',iat:t,exp:t+3600});
const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:h+'.'+createSign('RSA-SHA256').update(h).sign(k.private_key,'base64url')})}),j=await r.json();
if(!j.access_token){console.log('::error::Google ने चाबी नहीं मानी: '+(j.error||r.status)+' '+(j.error_description||''));process.exit(1)}
let good=0,bad=0;for(const[f,type]of Q){const a=await fetch('https://indexing.googleapis.com/v3/urlNotifications:publish',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+j.access_token},body:JSON.stringify({url:S+f,type})});
 if(a.ok)good++;else{bad++;const m=((await a.json().catch(()=>({}))).error||{});console.log(`नहीं गया ${a.status} ${f}: ${String(m.message||'').slice(0,160)}`);if([401,403,429].includes(a.status)){console.log(a.status===403?'::error::API चालू नहीं है, या Search Console में service account को Owner नहीं बनाया':'::error::Google ने रोका '+a.status);break}}await new Promise(r=>setTimeout(r,250))}
console.log(`भेजे ${good}, नहीं गए ${bad}`);if(bad)process.exit(1);
// पहली बार चाबी के साथ चलाया: 02-01-2027
