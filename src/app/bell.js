// "नई भर्ती की सूचना" का बटन। OneSignal की फ़ाइल तभी खुलती है जब व्यक्ति बटन दबाए या पहले से जुड़ा हो
(()=>{const b=document.getElementById('bell'),m=document.getElementById('bellm');if(!b)return;
const K='nt-bell',get=()=>{try{return localStorage.getItem(K)}catch(e){}},set=v=>{try{v?localStorage.setItem(K,1):localStorage.removeItem(K)}catch(e){}};
const say=t=>{m.textContent=t||''},ui=on=>{b.setAttribute('aria-pressed',on);b.querySelector('span').textContent=on?'सूचना चालू है (बंद करें)':'भर्ती और रिजल्ट की सूचना पाएँ'};
const can='Notification'in window&&'serviceWorker'in navigator&&'PushManager'in window;let P;
const load=()=>P=P||new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';s.onerror=()=>{P=null;no(Error('load'))};
 (window.OneSignalDeferred=window.OneSignalDeferred||[]).push(async O=>{try{await O.init({appId:'6203f668-5a03-4290-9e3c-e94bef6f239d',safari_web_id:'web.onesignal.auto.61cc1b76-79db-483e-a0b9-263210abb193',serviceWorkerPath:'push/onesignal/OneSignalSDKWorker.js',serviceWorkerParam:{scope:'/push/onesignal/'},welcomeNotification:{title:'नौकरी तक',message:'सूचना चालू हो गई। नई सरकारी भर्ती या बड़ा रिजल्ट आते ही आपको ख़बर मिलेगी।'}});ok(O)}catch(e){P=null;no(e)}});document.head.append(s)});
const lim=p=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(Error('time')),30000))]);
const on=()=>can&&Notification.permission==='granted'&&!!get();ui(on());
// जुड़ने के बाद बटन हट जाता है (उपयोगकर्ता, 28-12-2026); बंद करने का बटन केवल गोपनीयता पेज पर (data-keep)
const W=b.parentNode,keep='keep'in W.dataset;W.hidden=on()&&!keep;
if(on())load().catch(()=>{});
b.onclick=async()=>{if(!can){say(/iPhone|iPad/.test(navigator.userAgent)?'iPhone में पहले Safari के Share बटन से "Add to Home Screen" चुनें, फिर वहाँ से साइट खोलकर यह बटन दबाएँ।':'इस ब्राउज़र में सूचना नहीं चलती। साइट को Chrome में खोलकर यह बटन दबाएँ।');return}
 b.disabled=true;say('थोड़ा रुकें...');
 try{if(on()){const O=await lim(load());await lim(O.User.PushSubscription.optOut());set(0);ui(false);say('सूचना बंद हो गई।');return}
  const p=await Notification.requestPermission();
  if(p!=='granted'){say(p==='denied'?'सूचना ब्लॉक है। ब्राउज़र में पते के पास वाले निशान से Notifications को Allow करें।':'सूचना चालू करने के लिए Allow दबाएँ।');return}
  const O=await lim(load());await lim(O.User.PushSubscription.optIn());set(1);ui(true);say('सूचना चालू हो गई।');if(!keep)setTimeout(()=>{W.hidden=true},4000)
 }catch(e){say('अभी सूचना चालू नहीं हो पाई। इंटरनेट देखकर दोबारा दबाएँ।')}finally{b.disabled=false}}})();
// लिंक पर उँगली या माउस आते ही पेज पहले से मँगाना, ताकि दबाते ही खुले; धीमे नेटवर्क पर ताज़ा कॉपी आए तो ऊपर वाले पेज को बदलना
{const s=navigator.serviceWorker,d=new Set,g=e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||!s||!s.controller||a.origin!==location.origin||(navigator.connection||{}).saveData)return;const p=a.pathname;if(p===location.pathname||!/(\/|\.html)$/.test(p)||d.has(p))return;d.add(p);setTimeout(()=>d.delete(p),15000);s.controller.postMessage({nt:'lao',u:p})};
// होम के सामने वाले पेज एक बार पीछे से सहेजना, ताकि नेटवर्क रुके तब भी खुलें (डेटा सेवर या धीमे नेटवर्क पर नहीं)
if(s&&/^\/(index\.html)?$/.test(location.pathname)&&!(navigator.connection||{}).saveData&&!/2g|3g/.test((navigator.connection||{}).effectiveType||''))s.ready.then(()=>setTimeout(()=>s.controller&&s.controller.postMessage({nt:'sab',u:[...new Set([...document.querySelectorAll('a[href]')].filter(a=>a.origin===location.origin&&/\.html$/.test(a.pathname)).map(a=>a.pathname))].slice(0,140)}),6000));
addEventListener('touchstart',g,{passive:true});addEventListener('mouseover',g,{passive:true});if(s)s.addEventListener('message',e=>{if(e.data==='nt-naya'&&scrollY<200)location.reload()})}
