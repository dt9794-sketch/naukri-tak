// एडमिन पेज (admin.html) से तुरंत डाली चीज़ें: src/turant.json। build.js और notify.js jobs.js के ऊपर इन्हें लगाते हैं।
// {"up":{"result":[],"admit":[],"key":[]},"jobs":[],"last":{"id":"YYYY-MM-DD"},"hide":{"jobs":[],"up":[["result","नाम"]]}}
// तय अपडेट में जाँचकर इन्हें jobs.js में पूरे ब्योरे के साथ मिला दें और यहाँ से हटा दें
const fs=require('fs'),F=__dirname+'/turant.json';
module.exports=w=>{const t=fs.existsSync(F)?JSON.parse(fs.readFileSync(F,'utf8')):{},H=new Set((t.hide||{}).jobs||[]),hu=((t.hide||{}).up||[]).map(x=>x.join('|')),ref=u=>/^#job-/.test(u||'')&&H.has(u.slice(5));
 for(const j of t.jobs||[])if(!w.JOBS.some(x=>x.id===j.id))w.JOBS.unshift(j);
 w.JOBS=w.JOBS.filter(j=>!H.has(j.id));for(const j of w.JOBS){const l=(t.last||{})[j.id];if(l&&l!==j.last){j.last=l;delete j.time;if(j.dates)j.dates=j.dates.filter(d=>!/अंतिम|आखिरी/.test(d[0]))}}
 if(w.HOT)w.HOT=w.HOT.filter(i=>!H.has(i));if(w.TILES)w.TILES=w.TILES.filter(x=>!ref(x[2]));
 for(const k of['admit','result','key']){const L=w.UPDATES[k]||[],N=((t.up||{})[k]||[]).filter(x=>!L.some(y=>y[0]===x[0]||y[2]===x[2]));w.UPDATES[k]=[...N,...L].filter(x=>!hu.includes(k+'|'+x[0])&&!ref(x[2]))}
 return (t.jobs||[]).length+['admit','result','key'].reduce((n,k)=>n+((t.up||{})[k]||[]).length,0)+Object.keys(t.last||{}).length+H.size+hu.length};
