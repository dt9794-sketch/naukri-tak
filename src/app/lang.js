// हिंदी / English का बटन (उपयोगकर्ता ने 01-01-2027 को माँगा)। साइट हिंदी में ही लिखी है; English दबाने पर Google Translate की फ़ाइल तभी खुलती है
(()=>{const w=document.getElementById('lg');if(!w)return;const B=[...w.querySelectorAll('button')],m=document.getElementById('lgm'),K='nt-lang',D=document;
const get=()=>{try{return localStorage.getItem(K)}catch(e){}},set=v=>{try{v?localStorage.setItem(K,v):localStorage.removeItem(K)}catch(e){}};
const ck=v=>{const h=location.hostname;['','; domain='+h,'; domain=.'+h].forEach((d,i)=>{if(!v||!i)D.cookie='googtrans='+(v||'')+'; path=/'+d+(v?'':'; expires=Thu, 01 Jan 1970 00:00:00 GMT')})};
const ui=en=>{B[0].setAttribute('aria-pressed',!en);B[1].setAttribute('aria-pressed',!!en)},say=t=>{m.textContent=t;m.hidden=!t};
const on=()=>{ui(1);ck('/hi/en');say('Loading English…');const fail=()=>{set();ck();ui(0);say('English अभी नहीं खुली। इंटरनेट देखकर दोबारा दबाएँ।')};
window.ntTr=()=>{new google.translate.TranslateElement({pageLanguage:'hi',includedLanguages:'en',autoDisplay:false},'lgt')};
const s=D.createElement('script');s.src='https://translate.google.com/translate_a/element.js?cb=ntTr';s.onerror=fail;D.head.append(s);let n=0;
const t=setInterval(()=>{if(/translated/.test(D.documentElement.className)){clearInterval(t);say('English by Google Translate. Please check dates and eligibility in the official notification.')}else if(++n>60){clearInterval(t);fail()}},250)};
B[0].onclick=()=>{if(!get())return;set();ck();location.reload()};B[1].onclick=()=>{if(get()&&!m.hidden)return;set('en');on()};
if(get()==='en')on();else ck()})();
