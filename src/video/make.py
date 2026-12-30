#!/usr/bin/env python3
# रोज़ की भर्ती वीडियो। देखें README.md
import sys,os,json,subprocess as sp,hashlib,urllib.request,shutil,pathlib
H=pathlib.Path(__file__).resolve().parent;C=pathlib.Path.home()/'.cache/ntvideo';VE=C/'ve/bin/python'
MODELS={'k.onnx':('kokoro-v1.0.onnx','7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5'),'k.bin':('voices-v1.0.bin','bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d')}
def setup():
    C.mkdir(parents=True,exist_ok=True)
    if not VE.exists():
        sp.run([sys.executable,'-m','venv',str(C/'ve')],check=True);sp.run([str(VE),'-m','pip','install','-q','kokoro-onnx==0.7.0','soundfile','scipy','numpy'],check=True)
    for f,(u,h) in MODELS.items():
        p=C/f
        if not p.exists():urllib.request.urlretrieve('https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'+u,p)
        if hashlib.sha256(p.read_bytes()).hexdigest()!=h:p.unlink();sys.exit('आवाज़ का मॉडल सही नहीं आया: '+f)
if len(sys.argv)<3:sys.exit(__doc__ or 'make.py spec.json out.mp4')
if os.environ.get('NTV')!='1':
    setup();sys.exit(sp.run([str(VE),__file__,*map(os.path.abspath,sys.argv[1:3])],env={**os.environ,'NTV':'1'}).returncode)
import numpy as np,soundfile as sf,tempfile,re,unicodedata as ud
from scipy.signal import butter,sosfilt
from kokoro_onnx import Kokoro
D=json.load(open(sys.argv[1]));D['wide']=bool(os.environ.get('WIDE'));OUT=sys.argv[2];L=D['lines'];W=pathlib.Path(tempfile.mkdtemp(prefix='ntv'));sr=44100
# उच्चारण की सुधार सूची: पहले लिखावट, फिर ध्वनि। नया गलत शब्द मिले तो यहीं जोड़ें
WORD={'आख़िर':'आखिर','प्रमाणपत्र':'प्रमाण पत्र','यू पी ':'यूपी ','तारीख़':'तारीख'}
SOUND={'ˈaːkʰɪɾˌi':'aːkʰˈɪɾiː','nˈɪjmˌɪt':'nˈɪjəmˌɪt','ɟˈʌnəʋɾi':'ɟˈʌnʋəɾˌi','fˈʌɾʋəɾi':'fˈʌɾʋəɾˌi','ɾˌoːɖʋˈeːɟ':'ɾˈoːɖʋeːz','fˈɔrm':'fˈɔːɾm','sˈʌnʋɪd':'sˈʌmʋɪd','bˈaːɾəhˌəʋĩ':'bˈaːɾəʋˌĩː'}
# ढ़/ड़ की ध्वनि (r.h, r.) को न बदलें: बदलने पर "पढ़िए" "पहिए" सुनाई देता है
SOUND={ud.normalize('NFD',a):ud.normalize('NFD',b) for a,b in SOUND.items()}
GAP,STOP=.55,.4   # पंक्तियों के बीच और एक पंक्ति के दो वाक्यों के बीच का ठहराव (सेकंड)
def speak(txt):
    for a,b in WORD.items():txt=txt.replace(a,b)
    o=[]
    for z in filter(None,(x.strip() for x in re.split(r'(?<=[।?!])',txt))):
        p=ud.normalize('NFD',K.tokenizer.phonemize(z,'hi'))
        for a,b in SOUND.items():p=p.replace(a,b)
        a,r=K.create(p,voice=VO,speed=D.get('speed',1.08),lang='hi',is_phonemes=True);k=np.where(abs(a)>.006)[0];a=a[max(0,k[0]-700):k[-1]+2600].copy();a[-1200:]*=np.linspace(1,0,1200);a[:300]*=np.linspace(0,1,300)
        o+=[a/abs(a).max()*.9,np.zeros(int(STOP*r))]
    return np.concatenate(o[:-1]),r
K=Kokoro(str(C/'k.onnx'),str(C/'k.bin'));VO=os.environ.get('NTVOICE') or D.get('voice','hm_psi')
if '+' in VO:VO=sum(K.get_voice_style(v) for v in VO.split('+'))/len(VO.split('+'))   # दो आवाज़ों का मेल: hf_alpha+hf_beta
S=[];t=.6 if D.get('theme')=='rail' else .12;A=[];GAP=D.get('gap',GAP)
AF='aresample=44100:resampler=swr:filter_size=64,highpass=f=70,bass=g=4:f=140,equalizer=f=350:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1.2:g=4,treble=g=1.5:f=9000,acompressor=threshold=-22dB:ratio=3.2:attack=8:release=120:makeup=2,alimiter=limit=0.9'
# महिला आवाज़ के लिए अलग सफ़ाई: भारी bass नहीं, साफ़ और मीठी
if D.get('voice','').startswith('hf') or os.environ.get('WAVS'):AF='aresample=44100:resampler=swr:filter_size=64,highpass=f=110,equalizer=f=220:t=q:w=1:g=1.5,equalizer=f=450:t=q:w=1.2:g=-2,equalizer=f=2600:t=q:w=1.3:g=2.5,equalizer=f=6800:t=q:w=2:g=-2,treble=g=2:f=11000,acompressor=threshold=-20dB:ratio=2.2:attack=12:release=160:makeup=1.6,alimiter=limit=0.9'
for i,l in enumerate(L):
    if os.environ.get('WAVS'):   # बाहर से बनी आवाज़: WAVS=फ़ोल्डर (v00.wav...)
        a,r=sf.read(f"{os.environ['WAVS']}/v{i:02}.wav");k=np.where(abs(a)>.01)[0];a=a[max(0,k[0]-500):k[-1]+2200];a[-1000:]*=np.linspace(1,0,1000)
    else:a,r=speak(l['say'])
    sf.write(W/'a.wav',a,r,subtype='FLOAT');sp.run(['ffmpeg','-v','error','-y','-i',str(W/'a.wav'),'-af',AF,str(W/'b.wav')],check=True)
    a,_=sf.read(W/'b.wav');a=a*.2/np.sqrt((a[abs(a)>.03]**2).mean());S.append(round(t,3));A.append(a);t+=len(a)/sr+GAP
t-=GAP
print('हर पंक्ति की शुरुआत:',S,'बोल खत्म:',round(t,2),flush=True)
if os.environ.get('VOICE'):   # केवल बोल जाँचने के लिए: VOICE=फ़ोल्डर
    for i,a in enumerate(A):sf.write(f"{os.environ['VOICE']}/v{i:02}.wav",a,sr)
    sys.exit()
if t>59.7:sys.exit('बोल 60 सेकंड से लंबे हैं, पंक्तियाँ छोटी करें')
T=60 if t>=54 else int(np.ceil(t+1));N=sr*T
mo,wi=np.zeros(T*30),np.zeros(T*30)   # होंठ: हर फ़्रेम में आवाज़ कितनी तेज़ (खुला) और कितनी पतली (चौड़ा)
for s,a in zip(S,A):
    for f in range(int(s*30),min(T*30,int((s+len(a)/sr)*30)+1)):
        i=int((f/30-s)*sr);z=a[max(0,i-900):max(0,i)+900]
        if len(z)<600:continue
        P=abs(np.fft.rfft(z*np.hanning(len(z))))**2;q_=np.fft.rfftfreq(len(z),1/sr);mo[f]=np.sqrt((z**2).mean());wi[f]=P[(q_>1700)&(q_<4000)].sum()/(P[(q_>200)&(q_<4000)].sum()+1e-9)
mo=np.clip(mo/np.percentile(mo[mo>.02],88),0,1)**.8;mo=np.convolve(mo,[.2,.6,.2],'same');wi=np.convolve(np.clip(wi*4,0,1),[.25,.5,.25],'same')
D.update(S=S+[T],T=T,m=[round(float(x),3) for x in mo],w=[round(float(x),3) for x in wi]);json.dump(D,open(W/'spec.json','w'),ensure_ascii=False)
R=sp.Popen(['node',str(H/'frames.js'),str(W)])
V=np.zeros(N);env=np.ones(N);M=np.zeros(N);F=np.zeros(N);G=np.random.default_rng(3)
def add(b,s,t,g=1):
    i=int(t*sr);n=min(len(s),len(b)-i)
    if n>0:b[i:i+n]+=g*s[:n]
for s,a in zip(S,A):add(V,a,s);p=int(s*sr);env[max(0,p-1500):p+len(a)]=.55
q=lambda d:np.arange(int(d*sr))/sr
def noise(d,lo,hi,dec):x=q(d);return sosfilt(butter(2,[lo,hi],'bandpass',fs=sr,output='sos'),G.normal(size=len(x)))*np.exp(-x*dec)
def whoosh(d=.42):
    n=int(d*sr);x=G.normal(size=n);o=np.zeros(n);w=np.hanning(1024);f=np.fft.rfftfreq(1024,1/sr)
    for i in range(0,n-1024,512):c=180*(4**np.sin(np.pi*i/n*.9));o[i:i+1024]+=np.fft.irfft(np.fft.rfft(x[i:i+1024]*w)*np.exp(-((np.log2((f+1)/c))/.5)**2))
    o*=np.sin(np.pi*np.arange(n)/n)**1.5;return o/abs(o).max()
x=q(.26);kick=np.sin(2*np.pi*(48*x+9*(1-np.exp(-x*32))))*np.exp(-x*13);B=60/108;ns=[110,110,130.81,98]
SOFT=D.get('theme')=='soft'
for b in range(0 if SOFT else int(T/B)):
    z=b*B;f=ns[(b//4)%4];add(M,kick,z,.9);add(M,noise(.04,3000,6000,90),z+B/2,.06)
    if b%2:add(M,noise(.14,500,2200,28),z,.22)
    for h in(0,.5,.75):x=q(.2);add(M,np.tanh(2*np.sin(2*np.pi*f*x))*np.exp(-x*11),z+h*B,.2)
    x=q(.18);add(M,np.sin(2*np.pi*f*4*[1,1.5,2,1.5][b%4]*x)*np.exp(-x*16),z+B/4,.13)
# मीठी धुन (घंटी जैसी) और पीछे हल्का सुर
MEL=[[440,523.25,659.25,523.25,587.33,523.25,440,392],[440,523.25,659.25,783.99,659.25,587.33,523.25,587.33],[659.25,783.99,880,783.99,659.25,587.33,523.25,587.33],[587.33,493.88,392,493.88,587.33,659.25,587.33,493.88]]
for b in range(int(T/B)*2):
    z=b*B/2;c=(b//8)%4
    if b%8==0:
        for f in[(220,261.63,329.63),(220,261.63,349.23),(261.63,329.63,392),(196,246.94,293.66)][c]:x=q(B*4.2);add(M,(np.sin(2*np.pi*f*x)+.3*np.sin(4*np.pi*f*x))*np.sin(np.pi*np.arange(len(x))/len(x))**.6,z,.085)
    f=MEL[c][b%8];x=q(.9);add(M,(np.sin(2*np.pi*f*x)+.4*np.sin(4*np.pi*f*x)*np.exp(-x*5)+.15*np.sin(6*np.pi*f*x)*np.exp(-x*9))*np.exp(-x*5)*np.minimum(1,x/.005),z,.3)
M[-sr//2:]*=np.linspace(1,0,len(M[-sr//2:]));env=np.convolve(np.pad(env,800,'edge'),np.ones(1601)/1601,'valid');wh=whoosh();x=q(.06);ck=(np.sin(2*np.pi*1100*x)+.6*np.sin(2*np.pi*500*x))*np.exp(-x*70)
for s in S[1:]:add(F,wh,max(0,s-.24),.015 if SOFT else .045)
if D.get('theme')=='rail' and not D.get('art'):   # शुरू में रेल का हॉर्न और पहियों की आवाज़
    for z,d in((.05,.38),(.5,.9)):x=q(d);add(F,sum(np.sin(2*np.pi*f*x+.02*np.sin(2*np.pi*6*x)) for f in(311,370,466,622))*np.minimum(1,x/.04)*np.minimum(1,(d-x)/.12),z,.035)
    for z in np.arange(.2,S[1]-.2,.36):
        for o_ in(0,.09):add(F,noise(.05,300,1400,70),z+o_,.05)
for i,l in enumerate(L):
    if l['show'] in('home','bell','allow') or l['show'].startswith('link:'):add(F,ck,D['S'][i+1]-.35,.12)
for s,l in zip(S,L):
    if l['show']=='notif':
        for j,f in enumerate((1318.5,1760)):x=q(.7);add(F,(np.sin(2*np.pi*f*x)+.4*np.sin(4*np.pi*f*x))*np.exp(-x*7),s+.3+j*.13,.13)
y=V+M*env*.17+F;y*=.9/abs(y).max();sf.write(W/'m.wav',y,sr)
if R.wait():sys.exit('तस्वीरें नहीं बनीं')
if os.environ.get('TEST'):   # TEST=1.5,8,20: केवल इन सेकंड की तस्वीरें, वीडियो नहीं
    sp.run(f"ffmpeg -v error -y -pattern_type glob -i '{W}/f*.jpg' -vf scale=400:-1,tile=5x2 -frames:v 1 '{OUT}.png'",shell=True,check=True);sys.exit()
assert len(list(W.glob('f*.jpg')))==T*30
sp.run(['ffmpeg','-v','error','-y','-framerate','30','-i',str(W/'f%04d.jpg'),'-i',str(W/'m.wav'),'-c:v','libx264','-preset','fast','-crf','21','-pix_fmt','yuv420p','-c:a','aac','-ar','48000','-b:a','256k','-t',str(T),'-movflags','+faststart',OUT],check=True)
# जाँच के लिए हर पंक्ति की एक तस्वीर
for i in range(len(L)):shutil.copy(W/('f%04d.jpg'%int((S[i]+(D['S'][i+1]-S[i])*.8)*30)),W/('t%04d.jpg'%i))
sp.run(['ffmpeg','-v','error','-y','-i',str(W/'t%04d.jpg'),'-vf','scale=300:-1,tile=6x2','-frames:v','1',OUT+'.png'],check=True);shutil.rmtree(W);print('बन गई:',OUT,T,'सेकंड; तस्वीरें:',OUT+'.png')
