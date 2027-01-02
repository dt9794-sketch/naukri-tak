// होम की तैयार झलक: बने हुए पेज को एक बार ब्राउज़र में चलाकर ऊपर के डिब्बे, बैनर, LIVE पट्टी और सूचियाँ सीधे HTML में लिख देता है,
// ताकि फ़ोन पर पेज jobs.js का इंतज़ार किए बिना तुरंत दिखे। jobs.js आने पर वही चीज़ें ताज़ा हो जाती हैं
const path=require('path'),{execSync}=require('child_process');
(async()=>{const{chromium}=(()=>{try{return require('playwright')}catch{return require((execSync('npm root -g')+'').trim()+'/playwright')}})();
const b=await chromium.launch().catch(()=>chromium.launch({channel:'chrome'})),p=await b.newPage({viewport:{width:390,height:844}});
await p.route(/^https?:/,r=>r.abort());
await p.goto('file://'+path.resolve(process.argv[2]),{waitUntil:'load'});
const o=await p.evaluate(()=>{const r={};for(const e of document.querySelectorAll('#tiles,#yj,#tk,.boxes ul')){e.querySelectorAll('li').forEach(l=>{l.removeAttribute('style');l.hidden=false});r[e.id]={h:e.innerHTML,c:e.className}}r.t=document.getElementById('live').getAttribute('style')||'';return r});
await b.close();process.stdout.write(JSON.stringify(o))})().catch(e=>{console.error(e.message);process.exit(1)});
