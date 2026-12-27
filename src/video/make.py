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
import numpy as np,soundfile as sf,tempfile
from scipy.signal import butter,sosfilt
from kokoro_onnx import Kokoro
D=json.load(open(sys.argv[1]));OUT=sys.argv[2];L=D['lines'];W=pathlib.Path(tempfile.mkdtemp(prefix='ntv'));sr=44100
K=Kokoro(str(C/'k.onnx'),str(C/'k.bin'));S=[];t=.12;A=[]
AF='aresample=44100:resampler=swr:filter_size=64,highpass=f=70,bass=g=2.5:f=150,equalizer=f=350:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1.2:g=3,treble=g=1.5:f=9000,acompressor=threshold=-20dB:ratio=2.2:attack=12:release=140:makeup=1.6,alimiter=limit=0.9'
for i,l in enumerate(L):
    a,r=K.create(l['say'],voice='hm_psi',speed=1.08,lang='hi');k=np.where(abs(a)>.01)[0];a=a[max(0,k[0]-500):k[-1]+1500];a[-700:]*=np.linspace(1,0,700)
    sf.write(W/'a.wav',a/abs(a).max()*.9,r,subtype='FLOAT');sp.run(['ffmpeg','-v','error','-y','-i',str(W/'a.wav'),'-af',AF,str(W/'b.wav')],check=True)
    a,_=sf.read(W/'b.wav');a=a*.2/np.sqrt((a[abs(a)>.03]**2).mean());S.append(round(t,3));A.append(a);t+=len(a)/sr+.12
print('हर पंक्ति की शुरुआत:',S,'बोल खत्म:',round(t,2),flush=True)
if t>59.7:sys.exit('बोल 60 सेकंड से लंबे हैं, पंक्तियाँ छोटी करें')
T=60 if t>=54 else int(np.ceil(t+1));N=sr*T
D.update(S=S+[T],T=T);json.dump(D,open(W/'spec.json','w'),ensure_ascii=False)
R=sp.Popen(['node',str(H/'frames.js'),str(W)])
V=np.zeros(N);env=np.ones(N);M=np.zeros(N);F=np.zeros(N);G=np.random.default_rng(3)
def add(b,s,t,g=1):
    i=int(t*sr);n=min(len(s),len(b)-i)
    if n>0:b[i:i+n]+=g*s[:n]
for s,a in zip(S,A):add(V,a,s);p=int(s*sr);env[max(0,p-1500):p+len(a)]=.3
q=lambda d:np.arange(int(d*sr))/sr
def noise(d,lo,hi,dec):x=q(d);return sosfilt(butter(2,[lo,hi],'bandpass',fs=sr,output='sos'),G.normal(size=len(x)))*np.exp(-x*dec)
def whoosh(d=.42):
    n=int(d*sr);x=G.normal(size=n);o=np.zeros(n);w=np.hanning(1024);f=np.fft.rfftfreq(1024,1/sr)
    for i in range(0,n-1024,512):c=180*(4**np.sin(np.pi*i/n*.9));o[i:i+1024]+=np.fft.irfft(np.fft.rfft(x[i:i+1024]*w)*np.exp(-((np.log2((f+1)/c))/.5)**2))
    o*=np.sin(np.pi*np.arange(n)/n)**1.5;return o/abs(o).max()
x=q(.26);kick=np.sin(2*np.pi*(48*x+9*(1-np.exp(-x*32))))*np.exp(-x*13);B=60/108;ns=[110,110,130.81,98]
for b in range(int(T/B)):
    z=b*B;f=ns[(b//4)%4];add(M,kick,z,.9);add(M,noise(.04,3000,6000,90),z+B/2,.06)
    if b%2:add(M,noise(.14,500,2200,28),z,.22)
    for h in(0,.5,.75):x=q(.2);add(M,np.tanh(2*np.sin(2*np.pi*f*x))*np.exp(-x*11),z+h*B,.2)
    x=q(.18);add(M,np.sin(2*np.pi*f*4*[1,1.5,2,1.5][b%4]*x)*np.exp(-x*16),z+B/4,.13)
M[-sr//2:]*=np.linspace(1,0,len(M[-sr//2:]));env=np.convolve(np.pad(env,800,'edge'),np.ones(1601)/1601,'valid');wh=whoosh();x=q(.06);ck=(np.sin(2*np.pi*1100*x)+.6*np.sin(2*np.pi*500*x))*np.exp(-x*70)
for s in S[1:]:add(F,wh,max(0,s-.24),.045)
for i,l in enumerate(L):
    if l['show']=='home' or l['show'].startswith('link:'):add(F,ck,D['S'][i+1]-.35,.12)
y=V+M*env*.2+F;y*=.9/abs(y).max();sf.write(W/'m.wav',y,sr)
if R.wait():sys.exit('तस्वीरें नहीं बनीं')
assert len(list(W.glob('f*.jpg')))==T*30
sp.run(['ffmpeg','-v','error','-y','-framerate','30','-i',str(W/'f%04d.jpg'),'-i',str(W/'m.wav'),'-c:v','libx264','-preset','fast','-crf','21','-pix_fmt','yuv420p','-c:a','aac','-ar','48000','-b:a','256k','-t',str(T),'-movflags','+faststart',OUT],check=True)
# जाँच के लिए हर पंक्ति की एक तस्वीर
for i in range(len(L)):shutil.copy(W/('f%04d.jpg'%int((S[i]+(D['S'][i+1]-S[i])*.8)*30)),W/('t%04d.jpg'%i))
sp.run(['ffmpeg','-v','error','-y','-i',str(W/'t%04d.jpg'),'-vf','scale=300:-1,tile=6x2','-frames:v','1',OUT+'.png'],check=True);shutil.rmtree(W);print('बन गई:',OUT,T,'सेकंड; तस्वीरें:',OUT+'.png')
