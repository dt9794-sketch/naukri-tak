// भर्ती का पूरा ब्योरा (होम पेज और बने हुए भर्ती पेज, दोनों यही इस्तेमाल करते हैं)
{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),num=n=>Number(n).toLocaleString('en-IN');
const M='जनवरी,फ़रवरी,मार्च,अप्रैल,मई,जून,जुलाई,अगस्त,सितंबर,अक्टूबर,नवंबर,दिसंबर'.split(','),isD=s=>/^\d{4}-\d\d-\d\d$/.test(s||''),dt=s=>{const[y,m,d]=s.split('-');return +d+' '+M[m-1]+' '+y};
const T={sarkari:'सरकारी',samvida:'संविदा',private:'प्राइवेट'},safe=u=>/^https:\/\//.test(u||'')?u:'';
const HOW={
online:['नीचे "Apply Online Link" के सामने Click Here दबाएँ।','नया पंजीकरण (Registration) करें या अपने खाते से login करें।','नाम, पता और योग्यता वही भरें जो प्रमाणपत्र में लिखी है।','माँगे गए दस्तावेज़, फ़ोटो और हस्ताक्षर अपलोड करें।','शुल्क लगता हो तो केवल इसी आधिकारिक पोर्टल पर जमा करें।','फ़ॉर्म जमा करके उसका प्रिंट या PDF सँभालकर रखें।'],
offline:['नीचे के लिंक से विज्ञापन और आवेदन फ़ॉर्म डाउनलोड करें।','फ़ॉर्म साफ़ अक्षरों में भरें और फ़ोटो लगाएँ।','प्रमाणपत्रों की स्व-सत्यापित कॉपी साथ लगाएँ।','विज्ञापन में लिखे पते पर अंतिम तिथि से पहले पहुँचाएँ।','डाक की रसीद या प्राप्ति सँभालकर रखें।'],
walkin:['नीचे के लिंक से विज्ञापन खोलकर जगह और समय देखें।','पहले से पंजीकरण या फ़ॉर्म माँगा हो तो उसे भर लें।','सभी मूल प्रमाणपत्र और उनकी कॉपी साथ रखें।','तय तारीख को समय से पहले पहुँचें।'],
email:['नीचे के लिंक से विज्ञापन और आवेदन फ़ॉर्म खोलें।','नीचे ऑनलाइन फ़ॉर्म का लिंक दिया हो तो उसे भी भरें।','फ़ॉर्म या Resume और प्रमाणपत्र एक PDF में बनाएँ।','विज्ञापन में दिए ईमेल पते पर पद का नाम लिखकर भेजें।','भेजे गए ईमेल की कॉपी सँभालकर रखें।'],
check:['नीचे के लिंक से विभाग की वेबसाइट खोलें।','भर्ती (Recruitment) वाले हिस्से में यह विज्ञापन खोजें।','आवेदन ऑनलाइन है या डाक से, यह विज्ञापन में देखें।','विज्ञापन में बताए तरीके से अंतिम तिथि से पहले आवेदन करें।'],
private:['नीचे "Apply Online Link" के सामने Click Here दबाएँ।','कंपनी के पेज पर Apply दबाकर खाता बनाएँ।','अपना नया Resume (PDF) अपलोड करें।','सही ईमेल और मोबाइल नंबर भरें, बुलावा उसी पर आएगा।','नौकरी के लिए किसी को पैसे न दें।']};
const DOC={gov:['आधार कार्ड या दूसरा पहचान पत्र','10वीं और 12वीं की मार्कशीट','पद के लिए माँगी गई डिग्री या प्रमाणपत्र','जाति, आय या निवास प्रमाणपत्र (लागू हो तो)','पासपोर्ट साइज़ फ़ोटो और हस्ताक्षर','चालू मोबाइल नंबर और ईमेल'],private:['Resume (PDF)','पहचान पत्र','डिग्री और मार्कशीट','चालू मोबाइल नंबर और ईमेल']};
const box=(c,t,b,w)=>b?`<section class="vb ${c}${w?' w':''}"><h2>${t}</h2><div>${b}</div></section>`:'';
const ul=a=>{a=a.filter(Boolean);return a.length?`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`:''},kv=(k,v)=>v?`${k}: <b>${esc(v)}</b>`:'',parts=s=>String(s).split(/।\s*|;\s*/).filter(Boolean).map(esc);
const link=(t,u,l)=>safe(u)?`<tr><th scope="row">${t}</th><td><a href="${esc(u)}" target="_blank" rel="noopener">${l}</a></td></tr>`:'';
const comm=(t,u)=>`${link(/chat\.whatsapp/.test(window.WHATSAPP)?'Join WhatsApp Group':'Join WhatsApp Channel',window.WHATSAPP,'Click Here')}${link('Join Telegram Channel',window.TELEGRAM,'Click Here')}${link('YouTube Channel',(window.SOCIAL||{}).youtube,'Click Here')}${link('Instagram Page',(window.SOCIAL||{}).instagram,'Click Here')}${link('Share on WhatsApp','https://wa.me/?text='+encodeURIComponent(t+'\n'+u),'Click Here')}`;
// 10वीं वाला कॉलम: जिस भर्ती के पद 10वीं/ITI वालों के हों और जिसमें स्नातक या PG वाले पद न मिले हों
window.TENTH=j=>j.type!=='private'&&(j.edu||[]).includes('10')&&!j.edu.some(e=>e==='grad'||e==='pg');
// UPDATES का क्रम: रिजल्ट और उत्तर कुंजी में सबसे नई ऊपर (उपयोगकर्ता का नियम, 28-12-2026), एडमिट कार्ड में सबसे पास की परीक्षा ऊपर। साल न लिखा हो तो सूची की तारीख के सबसे पास वाला साल
// हर सूची में सबसे नया ऊपर (उपयोगकर्ता का नियम, 28-12-2026)। नौकरी: शुरू की तारीख; वह पता न हो तो add (साइट पर जुड़ने की तारीख)। जिनका फ़ॉर्म अभी नहीं खुला वे आखिर में, खुलने के दिन अपने आप ऊपर
// क्रम (उपयोगकर्ता, 29-12-2026): ऊपर 3 दिन के अंदर शुरू होने वाली, फिर कल, आज और बीती तारीखें घटते क्रम में। 3 दिन से आगे वाली सबसे नीचे, पास की पहले
window.NEWF=t=>{const m=new Date(Date.parse(t)+3*864e5).toISOString().slice(0,10),far=j=>(j.start||'')>m,n=j=>j.start||j.add||'';return(a,b)=>far(a)-far(b)||(far(a)?n(a).localeCompare(n(b)):n(b).localeCompare(n(a)))||(b.posts||0)-(a.posts||0)};
// होम पर एडमिट कार्ड, रिजल्ट, उत्तर कुंजी, एडमिशन में केवल तारीखें (उपयोगकर्ता, 29-12-2026): [[नाम,तारीख],...]। बाकी ब्योरा अंदर के पेज पर
window.UPD=(k,x)=>{if(k==='admission')return x[5]||null;if(!['admit','result','key'].includes(k))return null;const C=window.CHECKED||'2027-01-01',pd=m=>{if(!m)return '';const f=y=>new Date(Date.UTC(y,M.indexOf(m[2]),+m[1])).toISOString().slice(0,10),y=+C.slice(0,4);return m[3]?f(+m[3]):[y-1,y,y+1].map(f).sort((a,b)=>Math.abs(Date.parse(a)-Date.parse(C))-Math.abs(Date.parse(b)-Date.parse(C)))[0]},mo='('+M.join('|')+')(?: (\\d{4}))?',b=x[1]||'',r=x[4]||pd(new RegExp('(\\d{1,2}) '+mo).exec(b)),l=k==='admit'?'':pd(new RegExp('(\\d{1,2}) '+mo+'(?: रात [\\d:]+| शाम \\d+ बजे)? तक').exec(b));return[...(r?[['जारी',r]]:[]),...(l&&l!==r?[['अंतिम',l]]:[])]};
window.UPSORT=up=>{const C=window.CHECKED||'2027-01-01',d=b=>{const m=new RegExp('(\\d{1,2})\\D[^।]*?('+M.join('|')+')(?: (\\d{4}))?').exec(b||'');if(!m)return Infinity;const f=y=>Date.UTC(y,M.indexOf(m[2]),+m[1]),c=Date.parse(C),y=+C.slice(0,4);return m[3]?f(+m[3]):[y-1,y,y+1].map(f).sort((a,b)=>Math.abs(a-c)-Math.abs(b-c))[0]};const hot=x=>+(Date.parse(C)-x[0]<=5*864e5&&/(^|[^A-Z])(UPSSSC|UPPSC|SSC|MPPSC|BPSC)(?![A-Z])|(UP|MP|बिहार) PCS/.test(x[1][0]));/* हॉट परीक्षा का रिजल्ट 5 दिन सबसे ऊपर (उपयोगकर्ता, 02-01-2027) */for(const k of['admit','result','key','admission'])if(up[k])up[k]=up[k].map(x=>[x[4]?Date.parse(x[4]):k==='result'||k==='key'?d(x[1]):Infinity,x]).sort((a,b)=>a[0]===b[0]?0:a[0]===Infinity?1:b[0]===Infinity?-1:(k==='result'?hot(b)-hot(a):0)||b[0]-a[0]).map(x=>x[1])};
// योजना का पेज: steps का पाठ हमारा अपना है, उसमें <b> चलता है
window.SCHEMEVIEW=s=>`<p class="say">${s.say}</p><div class="vg">${s.steps.map(([t,a,o,w],i)=>box('c'+(i%6+1),t,typeof a==='string'?a:`<${o?'ol':'ul'}>${a.map(x=>`<li>${x}</li>`).join('')}</${o?'ol':'ul'}>`,w)).join('')}</div>${s.josh?`<div class="josh"><p>${esc(s.josh)}</p></div>`:''}<table class="lk"><caption>ज़रूरी लिंक (Important Links)</caption><tbody>${s.links.map(([t,u,w])=>u?link(t,u,'Click Here'+(w?`<small>${w}</small>`:'')):`<tr><th scope="row">${t}</th><td class="wt">${w}</td></tr>`).join('')}${comm(s.title,'https://naukritak.online/'+(s.sec?'info/':s.kind?'exam/':'yojana/')+s.id+'.html')}</tbody></table>`;
// सबसे नीचे का हिस्सा। p = होम पेज तक का रास्ता। जिस चैनल का लिंक न हो, वह नहीं दिखता
window.FOOTER=p=>{const o=(t,u,q)=>safe(u)?`<a href="${esc(u)}" target="_blank" rel="noopener">NaukriTak @${t}</a>`:'',S=window.SOCIAL||{},site='https%3A%2F%2Fnaukritak.online',C=window.CHECKED||'';
return `<div class="cn"><h2>Connect With Us</h2><div>${o(/chat\.whatsapp/.test(window.WHATSAPP)?'WhatsApp Group':'WhatsApp',window.WHATSAPP)}${o('Telegram',window.TELEGRAM)}${o('YouTube',S.youtube)}${o('X',S.x)}${o('Instagram',S.instagram)}${o('Facebook',S.facebook)}<a href="${p}app.html">NaukriTak @Mobile App</a><a href="https://wa.me/?text=${site}" target="_blank" rel="noopener">Share on WhatsApp</a><a href="https://t.me/share/url?url=${site}" target="_blank" rel="noopener">Share on Telegram</a></div></div>
<div class="fb"><div class="in"><p>Copyright © ${C.slice(0,4)} | <b>NaukriTak.online</b><br>${isD(C)?`सूची ${dt(C)} को जाँची गई`:''}</p><p class="fl"><a href="${p}index.html">Home</a><a href="${p}about.html">About Us</a><a href="${p}contact.html">Contact Us</a><a href="${p}privacy.html">Privacy Policy</a><a href="${p}disclaimer.html">Disclaimer</a><a href="${p}terms.html">Terms &amp; Conditions</a><a href="${p}editorial-policy.html">Editorial Policy</a><a href="${p}feedback.html">Feedback</a></p></div></div>`};
// वर्गवार टेबल। पदों का जोड़ कुल पदों से न मिले तो पद वाला खाना नहीं दिखता
const CN={UR:'सामान्य (UR)',EWS:'EWS',OBC:'OBC',EBC:'अति पिछड़ा (EBC)',BC:'पिछड़ा (BC)',BCW:'पिछड़ा वर्ग महिला',SC:'SC',ST:'ST',W:'महिला (सभी वर्ग)',PH:'दिव्यांग',EX:'पूर्व सैनिक'};
const cats=j=>{const c=j.cat,d='<i>विज्ञापन देखें</i>';if(!c)return '<p class="m">इस भर्ती का वर्गवार ब्योरा अभी नहीं मिला। इसे विभाग के विज्ञापन में देखें।</p>';
const sum=Object.values(c.p||{}).reduce((a,b)=>a+b,0),q=c.p&&sum===Number(j.posts),A=c.a||c.m,K=Object.keys(CN).filter(k=>[q&&c.p,c.f,A].some(o=>o&&k in o)),has=(o,k)=>o&&k in o;
const cell=(o,k,f)=>`<td>${has(o,k)?f(o[k]):d}</td>`;
return `<table class="ct"><thead><tr><th scope="col">वर्ग</th>${q?'<th scope="col">पद</th>':''}${c.f?'<th scope="col">शुल्क</th>':''}${A?`<th scope="col">${c.m?'अधिकतम उम्र':'उम्र में छूट'}</th>`:''}</tr></thead><tbody>${K.map(k=>`<tr><th scope="row">${CN[k]}</th>${q?(/^(W|PH|EX)$/.test(k)?'<td>-</td>':cell(c.p,k,v=>'<b>'+num(v)+'</b>')):''}${c.f?cell(c.f,k,v=>v===0?'शुल्क नहीं':typeof v==='number'?'₹'+num(v):esc(v)):''}${A?cell(A,k,v=>v===0?'छूट नहीं':typeof v==='number'?v+' वर्ष':esc(v)):''}</tr>`).join('')}${q&&K.length>1?`<tr class="tt"><th scope="row">कुल</th><td><b>${num(sum)}</b></td>${c.f?'<td></td>':''}${A?'<td></td>':''}</tr>`:''}</tbody></table>${c.n?`<p class="m">${esc(c.n)}।</p>`:''}`};
// हौसले की पंक्तियाँ: होम पेज पर रोज़ एक नई। सब हमारी अपनी लिखी हुई हैं, किसी और की पंक्ति यहाँ न डालें
window.JOSH=['आज भरा एक फ़ॉर्म, कल की पहली तनख़्वाह बन सकता है।','भीड़ बड़ी है तो क्या, आपकी मेहनत भी छोटी नहीं।','पिछली बार दो नंबर से रुके थे? इस बार तैयारी उन्हीं दो नंबरों की है।','नौकरी की ख़बर सबसे पहले माँ को सुनानी है। चलिए, तैयारी शुरू करते हैं।','घर की उम्मीद आप हैं, और आपकी उम्मीद आपकी तैयारी।','किताब खुली रखिए, मौका रास्ते में है।','रात की पढ़ाई का हिसाब, रिजल्ट वाली सुबह देती है।','एक रिजल्ट आपको नहीं तौल सकता। अगला फ़ॉर्म भरिए।','गाँव हो या शहर, प्रश्नपत्र सबके लिए एक ही आता है।','आपके नाम के आगे पद जुड़ना बाकी है। कलम उठाइए।'];
// इसी भर्ती का एडमिट कार्ड या रिजल्ट: [तारीख, लिंक]। रिजल्ट न आया हो तो लिंक की जगह हाल लिखा जाता है, किसी और भर्ती का रिजल्ट कभी नहीं
const own=(t,v)=>v?link(t,v[1],'Click Here'+(v[0]?`<small>${esc(v[0])}</small>`:'')):'';
const wait=j=>{const t=new Date(Date.now()+198e5).toISOString().slice(0,10);return isD(j.start)&&j.start>t?'अभी नहीं आया<small>फ़ॉर्म अभी शुरू नहीं हुआ है</small>':isD(j.last)&&j.last<t?'अभी यहाँ नहीं जुड़ा<small>नीचे Official Website पर देखें</small>':'अभी नहीं आया<small>अभी फ़ॉर्म भरे जा रहे हैं</small>'};
const cheer=j=>{const t=new Date(Date.now()+198e5).toISOString().slice(0,10);if(isD(j.last)&&j.last<t)return '';if(j.josh)return esc(j.josh);const n=+j.posts||0;
return isD(j.start)&&j.start>t?`फ़ॉर्म ${dt(j.start)} से खुलेगा। तब तक कागज़ और तैयारी, दोनों पक्के कर लीजिए।`:j.mode==='walkin'?'कागज़ पूरे रखिए, नज़र सीधी रखिए और समय से पहले पहुँचिए।':j.basis==='प्रतिनियुक्ति'?'अनुभव आपके पास है, अब उसे नई ज़िम्मेदारी दीजिए।':n===1?'पद एक ही है। तैयारी ऐसी कीजिए कि नाम आपका आए।':n?`पद ${num(n)} हैं, आपको बस एक चाहिए। फ़ॉर्म भरिए और तैयारी में जुट जाइए।`:j.type==='private'?'आपसे पहले आपका Resume कंपनी पहुँचता है। उसे दमदार बनाकर भेजिए।':'योग्यता मिलती है तो सोच में मत पड़िए, फ़ॉर्म भर दीजिए।'};
// j.tb=[[शीर्षक,[कॉलम],[[पंक्ति],...],नोट?]]: ऊँचाई, सीना, दौड़, परीक्षा पैटर्न, सिलेबस। j.sy = सिलेबस का सरकारी लिंक (उपयोगकर्ता, 29-12-2026: सभी भर्तियों में)
const TB=(H,R)=>`<table class="ct"><thead><tr>${H.map(x=>`<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${R.map(r=>`<tr>${r.map((x,i)=>i?`<td>${esc(String(x))}</td>`:`<th scope="row">${esc(x)}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
window.JOBVIEW=(j,app)=>{
 const nu=j.pdf||j.url,A=(u,t)=>safe(u)?`<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`:t,see=(a,b)=>j.type==='private'?'':`${a}: ${A(nu,j.pdf?b||'विज्ञापन देखें':'विभाग की वेबसाइट पर देखें')}`,ex=/परीक्षा|CBT|टेस्ट/.test(j.sel||'');
 const soon=isD(j.start)&&j.start>new Date(Date.now()+198e5).toISOString().slice(0,10)?`<small>Link जल्द चालू होगा, ${dt(j.start)} से</small>`:'';
 const p=j.type==='private',mode=HOW[j.mode]?j.mode:'online',walk=mode==='walkin',last=isD(j.last)?dt(j.last)+(j.time?', '+j.time:''):'',nm=(p?j.org+' ':'')+j.title;
 const say=`${esc(j.org)} ने ${esc(j.title)} के ${j.posts?`<b>${num(j.posts)} पदों</b> पर`:'पद पर'} भर्ती निकाली है। योग्यता: <b>${esc(j.qual)}</b>। ${last?`${walk?'इंटरव्यू की तारीख':'आवेदन की अंतिम तिथि'} <b>${last}</b> है।`:'अंतिम तिथि नहीं दी गई है, यानी पद कभी भी भर सकते हैं। देर मत कीजिए।'}`;
 return `<p class="say">${say}</p><div class="vg">
${box('c1','महत्वपूर्ण तिथियाँ',ul([isD(j.start)&&kv(p?'नौकरी निकली':'आवेदन शुरू',dt(j.start)),kv(walk?'इंटरव्यू की तारीख':'अंतिम तिथि',last||'नहीं दी गई'),...(j.dates||[]).map(([a,b])=>kv(esc(a),b)),p?'':`तारीख मिलाएँ: ${A(j.url,'विभाग की वेबसाइट')}`]))}
${box('c2','आवेदन शुल्क',ul([...(j.fee?parts(j.fee):p?['कोई शुल्क नहीं। पैसे माँगे जाएँ तो न दें।']:[]),see('शुल्क के नियम')]))}
${box('c3','उम्र सीमा',ul([...(j.age?parts(j.age):p?['विज्ञापन में देखें']:[]),p?'':`<mark>${see('उम्र में छूट','Official Notification में देखें')}</mark>`]))}
${box('c4','कुल पद',`<p class="big">${j.posts?num(j.posts)+' पद':'संख्या नहीं दी गई'}</p>`)}
${p?'':box('c1','वर्गवार जानकारी (Category Wise)',cats(j),1)}
${box('c5','कौन आवेदन कर सकता है',ul([...parts(j.qual),see('पूरी योग्यता')]))}
${box('c6','वेतन और जगह',ul([kv('नौकरी का प्रकार',j.basis),kv('वेतन',j.pay||'विज्ञापन में देखें'),kv('राज्य',j.state)]))}
${box('c3','चयन कैसे होगा',j.sel&&ul(parts(j.sel)),1)}
${(j.tb||[]).map(([t,H,R,n],i)=>box('c'+[2,5,4,6][i%4],t,TB(H,R)+(n?`<p class="m">${esc(n)}</p>`:''),1)).join('')}
${box('c1','ज़रूरी बात',j.note&&ul(parts(j.note)),1)}
${box('c6',walk?'इंटरव्यू में कैसे जाएँ':'फ़ॉर्म कैसे भरें',`<ol>${(p?HOW.private:HOW[mode]).map(x=>`<li>${x}</li>`).join('')}</ol>`)}
${box('c4','ये दस्तावेज़ तैयार रखें',ul(DOC[p?'private':'gov'])+'<p class="m">यह सामान्य सूची है। पूरी सूची विज्ञापन में देखें।</p>')}
</div>${(c=>c?`<div class="josh"><p>${c}</p></div>`:'')(cheer(j))}<table class="lk"><caption>ज़रूरी लिंक (Important Links)</caption><tbody>
${link(p||mode==='online'?'Apply Online Link':walk?'Walk-in Details':'Apply Link',j.apply||(mode==='online'||mode==='check'||p?j.url:j.pdf||j.url),j.apply||p||mode==='online'?'Click Here'+soon:{offline:'Offline: फ़ॉर्म देखें',email:'Email से: तरीका देखें',walkin:'जगह और समय देखें',check:'वेबसाइट पर देखें'}[mode])}
${p?'':link('Check Official Notification',j.pdf||j.url,j.pdf?'Click Here':'वेबसाइट पर देखें')}
${p||!(ex||j.sy)?'':link('Check Syllabus &amp; Exam Pattern',j.sy||nu,'Click Here'+(j.sy?'':`<small>${j.pdf?'विज्ञापन':'वेबसाइट'} में देखें</small>`))}
${own('Admit Card',j.admit)}${j.result?own('Check Result',j.result):p||walk?'':`<tr><th scope="row">Check Result</th><td class="wt">${wait(j)}</td></tr>`}
${link((p?esc(j.org)+' ':'')+'Official Website',j.url,'Click Here')}
${link(/chat\.whatsapp/.test(window.WHATSAPP)?'Join WhatsApp Group':'Join WhatsApp Channel',window.WHATSAPP,'Click Here')}
${link('Join Telegram Channel',window.TELEGRAM,'Click Here')}${link('YouTube Channel',(window.SOCIAL||{}).youtube,'Click Here')}${link('Instagram Page',(window.SOCIAL||{}).instagram,'Click Here')}
${link('Share on WhatsApp','https://wa.me/?text='+encodeURIComponent(nm+(last?'\nअंतिम तिथि: '+last:'')+'\nhttps://naukritak.online/job/'+j.id+'.html'),'Click Here')}
${link('Mobile App','https://naukritak.online/app.html','Click Here')}
</tbody></table>`}
}
