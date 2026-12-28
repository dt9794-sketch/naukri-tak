// वीडियो का प्रस्तुतकर्ता: उपयोगकर्ता की दी हुई AI फ़ोटो (काल्पनिक चेहरा), टुकड़े face.py से बने। hostHTML() canvas देता है,
// hostMove(el,t,खुला,चौड़ा,इशारा) होंठ, पलक और सिर हिलाता है। चलाने से पहले await hostReady ज़रूरी है।
const FI={},hostReady=Promise.all(Object.entries(FACE).map(async([k,v])=>{const i=new Image;i.src=v;await i.decode();FI[k]=i})),FB=document.createElement('canvas');FB.width=756;FB.height=1190;
const LV=[0,.12,.25,.4,.55,.7,.85,1,1.06,1.12];
function hostHTML(){return '<canvas width="756" height="1190"></canvas>'}
function hostMove(e,t,o,w,pt){if(!FI.base)return;const b=FB.getContext('2d'),s=Math.min(1.12,o*1.2);let k=0;LV.forEach((v,i)=>{if(Math.abs(v-s)<Math.abs(LV[k]-s))k=i});const r=w<.33?0:w<.7?1:2;
b.clearRect(0,0,756,1190);b.drawImage(FI.base,0,0);b.clearRect(226,486,304,254);b.drawImage(FI.mouth,k*304,r*254,304,254,226,486,304,254);
const q=(t+.6)%3.4,c=q<.05||q>.13&&q<.19?0:q<.13?1:-1;if(c>=0)b.drawImage(FI.eyes,c*232,0,232,64,262,378,232,64);
const g=e.querySelector('canvas').getContext('2d'),A=9*Math.sin(t*1.25)+5*Math.sin(t*2.9)+(pt?7:0),N=3*Math.sin(t*2.3)+4*o,Z=1.5*Math.sin(t*1.9);g.clearRect(0,0,756,1190);
for(let y=0;y<1190;y+=2){let u=Math.max(0,Math.min(1,(780-y)/560));u=u*u*(3-2*u);g.drawImage(FB,0,y,756,2,A*u,y+N*u+Z,756,2.6)}}
