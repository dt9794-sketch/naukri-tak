// फ़ैक्ट शीट और अभ्यास सवाल: ank-NN-fact.txt पढ़ता है (README देखें)
const fs=require('fs'),path=require('path');
const N={p:'परिचय',a:'आँकड़े',v:'प्रावधान',l:'लाभ',r:'महत्व',c:'चुनौती'},K='pavlrc';
const SDG={1:'गरीबी खत्म',2:'भूख खत्म',3:'अच्छा स्वास्थ्य',4:'अच्छी शिक्षा',5:'लैंगिक समानता',6:'स्वच्छ जल',7:'स्वच्छ ऊर्जा',8:'रोज़गार और विकास',9:'उद्योग और नवाचार',10:'असमानता में कमी',11:'टिकाऊ शहर',12:'टिकाऊ खपत',13:'जलवायु',14:'समुद्री जीवन',15:'थल जीवन',16:'शांति और न्याय',17:'साझेदारी'};
const ST=['केवल 1','केवल 2','1 और 2 दोनों','न तो 1, न ही 2'];
module.exports=(id,D,X)=>{const T=D.sec.flatMap(s=>s.i),V=D.sec.flatMap(s=>s.i.map(()=>/रक्षा|विज्ञान/.test(s.t)?'खासियत':/दुनिया|उत्तर प्रदेश/.test(s.t)?'मुख्य बातें':/संस्कृति|नियुक्ति/.test(s.t)?'खास बात':N.v)),R=(D.fact||fs.readFileSync(path.join(__dirname,id+'-fact.txt'),'utf8')).split(/^@/m).slice(1),bad=(m)=>{throw Error('fact: '+m)};
if(R.length!==T.length)bad('विषय '+T.length+', शीट '+R.length);
const key=(o,t)=>{const k=Object.keys(o).find(k=>t.startsWith(k));return(k&&o[k])||[]};let seed=7;const cnt=[0,0,0,0],rnd=n=>(seed=(seed*1103515245+12345)%2147483648)%n;
const out=new Map(),qs=[];R.forEach((b,i)=>{const L=b.trim().split('\n'),H=L.shift(),big=/^\d+!/.test(H),h=H.replace(/^\d+!? /,''),t=T[i];if(!t[0].startsWith(h))bad(`"${h}" की जगह "${t[0]}"`);
const f={big,li:[],sdg:null,y:null,q:[]},g={},add=(k,x)=>(g[k]=g[k]||[]).push(x);
const S=[t[1],...key(X.x,t[0])].filter(Boolean).join(' ').split(/(?<=।)\s+/);
for(const l of L){const k=l.split(' ')[0],r=l.slice(k.length+1);
if(l[0]==='='){const n=l.indexOf(': ');f.li.push([l.slice(1,n),l.slice(n+2)])}
else if(k==='L'){if(r.length!==S.length)bad(`${t[0]}: वाक्य ${S.length}, निशान ${r.length}\n`+S.join('\n'));[...r].forEach((c,j)=>add(c,S[j]))}
else if(k==='r'){const[a,c]=r.split('चुनौती: ');if(a)add('r',a.trim());if(c)add('c',c)}else if(N[k])add(k,r);
else if(k==='SDG')f.sdg=r.split(' ').map(n=>[n,SDG[n]||bad('SDG '+n)]);
else if(k==='Y')f.y=r.split(' | ');
else if(k==='P2'){const[a,c,n,w]=r.split(' | ');if(!ST[n-1]||(+n!==3&&!w))bad('P2 '+t[0]);f.q.push({u:1,t:a,c,o:ST,a:n-1,w:w||''})}
else if(k==='S'){const[q,...o]=r.split(' | ');if(o.length!==4||new Set(o).size!==4)bad('S '+t[0]);const m=Math.min(...cnt),P=[0,1,2,3].filter(j=>cnt[j]===m),p=P[rnd(P.length)];cnt[p]++;const z=o.slice(1);z.splice(p,0,o[0]);f.q.push({t:q,o:z,a:p,w:''})}
else bad(l)}
if(!f.li.length)f.li=g.p||Object.keys(g).length?[...K].filter(k=>g[k]).map(k=>[k==='v'?V[i]:N[k],g[k].join(' ')]):S.map(x=>['',x]);
if(f.q.length!==(big?2:0)||(big&&!f.y))bad('बड़े विषय में 2 सवाल और 3 तथ्य चाहिए, छोटे में सवाल नहीं: '+t[0]);f.q.forEach(q=>{q.n=qs.length+1;qs.push(q)});out.set(t[0],f)});return{out,qs}};
