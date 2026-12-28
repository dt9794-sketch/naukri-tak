// वीडियो का प्रस्तुतकर्ता: उपयोगकर्ता की दी हुई AI फ़ोटो (काल्पनिक इंसान), पूरा शरीर। टुकड़े face.py और body.py से बने। hostHTML() canvas देता है,
// hostMove(el,t,खुला,चौड़ा,इशारा) होंठ, पलक, सिर और हाथ हिलाता है। चलाने से पहले await hostReady ज़रूरी है।
const FI={},hostReady=Promise.all(Object.entries(FACE).map(async([k,v])=>{const i=new Image;i.src=v;await i.decode();FI[k]=i})),mk=()=>Object.assign(document.createElement('canvas'),{width:756,height:760}),FB=mk(),FC=mk();
const LV=[0,.12,.25,.4,.55,.7,.85,1,1.06,1.12];
function hostHTML(){return '<canvas width="824" height="1880"></canvas>'}
function hostMove(e,t,o,w,pt){if(Object.keys(FI).length<Object.keys(FACE).length)return;const b=FB.getContext('2d'),f=FC.getContext('2d'),s=Math.min(1.12,o*1.2);let k=0;LV.forEach((v,i)=>{if(Math.abs(v-s)<Math.abs(LV[k]-s))k=i});const r=w<.33?0:w<.7?1:2;
b.clearRect(0,0,756,760);b.drawImage(FI.base,0,0);b.clearRect(226,486,304,254);b.drawImage(FI.mouth,k*304,r*254,304,254,226,486,304,254);
const q=(t+.6)%3.4,c=q<.05||q>.13&&q<.19?0:q<.13?1:-1;if(c>=0)b.drawImage(FI.eyes,c*232,0,232,64,262,378,232,64);
b.globalCompositeOperation='destination-in';b.drawImage(FI.mask,0,0);b.globalCompositeOperation='source-over';
const A=8*Math.sin(t*1.25)+4*Math.sin(t*2.9)+(pt?7:0),N=3*Math.sin(t*2.3)+4*o;f.clearRect(0,0,756,760);
for(let y=0;y<760;y+=2){let u=Math.max(0,Math.min(1,(720-y)/500));u=u*u*(3-2*u);f.drawImage(FB,0,y,756,2,A*u,y+N*u,756,2.5)}
const g=e.querySelector('canvas').getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,824,1880);
const h=g.createRadialGradient(0,0,0,0,0,1);h.addColorStop(0,'#4a200066');h.addColorStop(1,'#4a200000');g.save();g.translate(300,1812);g.scale(270,34);g.fillStyle=h;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore();
const W=.0045*Math.sin(t*1.1);g.setTransform(1,0,-W,1,W*1800,0);
const v=3.2*Math.sin(t*1.7)+1.8*Math.sin(t*3.7)+1.5*o,a=Math.max(0,Math.min(6,(v+6)/2)),n=Math.round(a);
g.drawImage(FI.body,0,0);g.clearRect(313,300,511,470);g.drawImage(FI.arm,n*512+1,0,510,470,313,300,510,470);
const z=.338*1.6;g.drawImage(FC,0,0,756,760,(249.1-190+379*(.338-.3448)+.4)*1.6,(104-140)*1.6-1.2,756*.3448*1.6,760*z)}
