// नई सरकारी भर्ती और रिजल्ट की सूचना (OneSignal)। अपडेट लाइव होने के बाद:
//   node src/notify.js         सिर्फ़ दिखाता है कि क्या जाएगा
//   node src/notify.js --send  भेजता है और src/notified.json में लिखता है (फिर commit करें)
//   node src/notify.js --test <subscription id>  जाँच सूचना केवल उसी फ़ोन पर
//   --result <पेज id> --send --pdf  वही रिजल्ट दोबारा, जब उपयोगकर्ता कहें (PDF अपनी साइट पर आने पर)
// API key यहाँ कभी न लिखें: network proxy खुद लगाता है। केवल केंद्र, UP, MP, दिल्ली, बिहार की सरकारी भर्तियाँ जाती हैं
const fs=require('fs'),{execFileSync}=require('child_process');global.window={};eval(fs.readFileSync(__dirname+'/jobs.js','utf8'));require('./turant.js')(window);
const F=__dirname+'/notified.json',done=fs.existsSync(F)?JSON.parse(fs.readFileSync(F)):[],arg=process.argv[2];
const T='nt'+Date.now().toString(36); // हर सूचना का अलग topic, वरना नई सूचना पुरानी को हटाकर उसकी जगह बैठ जाती है
const today=new Date(Date.now()+198e5).toISOString().slice(0,10),S=['पूरे भारत में','उत्तर प्रदेश','मध्य प्रदेश','दिल्ली','बिहार'];
const ap=j=>+/अप्रेंटिस/.test(j.basis); // अप्रेंटिस ट्रेनिंग सबसे बाद में, और उसे "सरकारी भर्ती" न लिखें
const live=window.JOBS.filter(j=>j.type==='sarkari'&&(S.includes(j.state)||j.kendra)&&(!j.last||j.last>=today)&&(!j.start||j.start<=today)).sort((a,b)=>ap(a)-ap(b)||(+b.posts||0)-(+a.posts||0));
const M=['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर'],E={10:'10वीं पास',12:'12वीं पास',iti:'ITI/डिप्लोमा',grad:'स्नातक',pg:'स्नातकोत्तर'};
if(arg==='--test'&&!process.argv[3])throw Error('subscription id दें');
if(arg==='--seed'){fs.writeFileSync(F,JSON.stringify(window.JOBS.map(j=>j.id),null,1)+'\n');console.log('पुरानी भर्तियाँ दर्ज');process.exit()}
if(arg==='--result'){const x=(window.EXAMS||[]).find(e=>e.id===process.argv[3]&&e.kind==='रिजल्ट'),k='result:'+(x&&x.id);if(!x)throw Error('EXAMS में रिजल्ट का पेज नहीं है');const pdf=process.argv.includes('--pdf');if(done.includes(k)&&!pdf){console.log('यह सूचना पहले जा चुकी है');process.exit()}
 const u=`https://naukritak.online/exam/${x.id}.html`,q={app_id:'6203f668-5a03-4290-9e3c-e94bef6f239d',target_channel:'push',included_segments:['Total Users'],headings:{en:(pdf?'रिजल्ट की PDF अब यहाँ खुलेगी: ':'रिजल्ट आ गया: ')+x.title},contents:{en:pdf?'अपना रोल नंबर देखने के लिए दबाएँ':x.when+' | देखने के लिए दबाएँ'},web_url:u,ttl:172800,web_push_topic:T};console.log(q.headings.en+'\n'+q.contents.en+'\n'+u);
 if(process.argv[4]==='--send'){const r=JSON.parse(execFileSync('curl',['-sS','-m','40','https://api.onesignal.com/notifications','-H','Content-Type: application/json','-H','Authorization: Key placeholder','--data-binary','@-'],{input:JSON.stringify(q)}));console.log(JSON.stringify(r));if(!r.id)process.exit(1);fs.writeFileSync(F,JSON.stringify([...new Set([...done,k])],null,1)+'\n')}process.exit()}
const test=arg==='--test',N=test?live.slice(0,1):live.filter(j=>!done.includes(j.id));if(!N.length){console.log('कोई नई भर्ती नहीं, सूचना नहीं जाएगी');process.exit()}
const j=N[0],title=(ap(j)?'नई अप्रेंटिस ट्रेनिंग: ':'नई सरकारी भर्ती: ')+(j.short||j.title),body=[j.posts&&(+j.posts).toLocaleString('en-IN')+' पद',(e=>e[0]=='10'&&e[1]=='iti'?'10वीं और ITI':E[e[0]])(j.edu||[]),j.last&&'अंतिम तिथि '+(+j.last.slice(8))+' '+M[j.last.slice(5,7)-1]].filter(Boolean).join(' | ')+(N.length>1?`\nऔर ${N.length-1} नई भर्तियाँ`:'');
const url=`https://naukritak.online/job/${j.id}.html`;console.log(title+'\n'+body+'\n'+url+'\nसूची: '+N.map(x=>x.id).join(', '));
if(arg==='--send'||test){const q=JSON.stringify({app_id:'6203f668-5a03-4290-9e3c-e94bef6f239d',target_channel:'push',...(test?{include_subscription_ids:process.argv.slice(3)}:{included_segments:['Total Users']}),headings:{en:title},contents:{en:body},web_url:url,ttl:172800,web_push_topic:T});
 const r=JSON.parse(execFileSync('curl',['-sS','-m','40','https://api.onesignal.com/notifications','-H','Content-Type: application/json','-H','Authorization: Key placeholder','--data-binary','@-'],{input:q}));console.log(JSON.stringify(r));
 if(!r.id){console.log('नहीं गई, notified.json नहीं बदला');process.exit(1)}
 if(!test)fs.writeFileSync(F,JSON.stringify([...new Set([...done,...N.map(x=>x.id)])],null,1)+'\n')}
