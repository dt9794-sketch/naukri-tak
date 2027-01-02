// service account को साइट का पक्का मालिक बनाता है (Site Verification API, FILE तरीका), ताकि Search Console में हाथ से Owner न जोड़ना पड़े
// node malik.mjs file -> google*.html बनाता है; node malik.mjs pakka -> फ़ाइल लाइव होने पर पुष्टि। चाबी केवल GitHub secret में
import fs from 'node:fs';import {createSign} from 'node:crypto';
const S='https://naukritak.online/',key=process.env.GOOGLE_INDEXING_KEY||'',A='https://www.googleapis.com/siteVerification/v1/',site={type:'SITE',identifier:S},bye=(m,c=1)=>{console.log(m);process.exit(c)};
if(!key)bye('चाबी अभी नहीं लगी',0);let k;try{k=JSON.parse(key);if(!k.client_email||!k.private_key)throw 0}catch{bye('::error::GOOGLE_INDEXING_KEY में पूरी JSON फ़ाइल का पाठ नहीं है')}
const b=o=>Buffer.from(JSON.stringify(o)).toString('base64url'),t=Math.floor(Date.now()/1000),h=b({alg:'RS256',typ:'JWT'})+'.'+b({iss:k.client_email,scope:'https://www.googleapis.com/auth/siteverification',aud:'https://oauth2.googleapis.com/token',iat:t,exp:t+3600});
const r=await(await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:h+'.'+createSign('RSA-SHA256').update(h).sign(k.private_key,'base64url')})})).json();
if(!r.access_token)bye('::error::Google ने चाबी नहीं मानी: '+(r.error||'')+' '+(r.error_description||''));
const api=async(p,o)=>{const x=await fetch(A+p,{method:o?'POST':'GET',headers:{Authorization:'Bearer '+r.access_token,'Content-Type':'application/json'},body:o&&JSON.stringify(o)}),j=await x.json().catch(()=>({}));if(!x.ok)bye('::error::पुष्टि रुकी '+x.status+': '+String(j.error?.message||'').slice(0,250));return j};
if(((await api('webResource')).items||[]).some(i=>i.site?.identifier===S))bye('पहले से मालिक है',0);
const f=(await api('token',{site,verificationMethod:'FILE'})).token;if(!/^google[0-9a-f]+\.html$/.test(f))bye('::error::टोकन का रूप अलग है');const body='google-site-verification: '+f;
if(process.argv[2]==='file'){fs.writeFileSync(f,body+'\n');bye('फ़ाइल बनी: '+f,0)}
for(let i=0;i<40;i++){const x=await fetch(S+f+'?t='+Date.now());if(x.ok&&(await x.text()).trim()===body)break;await new Promise(z=>setTimeout(z,6000))}
await api('webResource?verificationMethod=FILE',{site});console.log('मालिक की पुष्टि हो गई');
