const{chromium}=require('playwright'),fs=require('fs');(async()=>{const o=JSON.parse(fs.readFileSync('time.json')),[a,b,s,out]=process.argv.slice(2);const ts=out?null:a.split(',').map(Number);
const br=await chromium.launch({args:['--allow-file-access-from-files']}),p=await br.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>{console.log(e.message);process.exit(1)});await p.goto('file://'+__dirname+'/f.html');await p.evaluate(o=>go(o),o);
if(ts){for(const[i,t]of ts.entries()){await p.evaluate(t=>R(t),t);await p.screenshot({path:`t${String(i).padStart(2,0)}.jpg`,type:'jpeg',quality:85})}}
else for(let f=+a;f<o.T*30;f+=+s){await p.evaluate(t=>R(t),f/30);await p.screenshot({path:`${out}/f${String(f).padStart(5,0)}.jpg`,type:'jpeg',quality:93})}
await br.close()})()
