import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
sr=44100;S={};t=.7;gap=dict(q0=.45,q1=.35,o0=.22,o1=.22,o2=.22,o3=.45,th=5.3,an=.55,d1=.5,md=.35,d0=.45,d2=.45,d3=.5,rv=.6,en=0)
A={}
for k,_ in json.load(open('say.json')):
    a,_=sf.read(f'v_{k}.wav');A[k]=a;S[k]=[round(t,3),round(t+len(a)/sr,3)];t+=len(a)/sr+gap[k]
T=int(np.ceil(t+1.6));N=T*sr;V,M,F,env=[np.zeros(N) for _ in range(3)]+[np.ones(N)]
def add(b,s,z,g=1):
    i=int(z*sr);n=min(len(s),N-i)
    if n>0:b[i:i+n]+=g*s[:n]
q=lambda d:np.arange(int(d*sr))/sr
for k,a in A.items():
    add(V,a,S[k][0]);p=int(S[k][0]*sr);env[max(0,p-3000):p+len(a)+2000]=.5
rng=np.random.default_rng(2)
# हल्की, चलती हुई धुन (अपनी बनाई): सुर, बूँद जैसी आवाज़ और धीमा ठेका
B=60/112;CH=[(220,261.63,329.63),(174.61,220,261.63),(261.63,329.63,392),(196,246.94,293.66)]
for b in range(int(T/B)):
    c=CH[(b//4)%4];z=b*B
    if b%4==0:
        for f in c:x=q(B*4.3);add(M,(np.sin(2*np.pi*f*x)+.25*np.sin(4*np.pi*f*x))*np.sin(np.pi*np.arange(len(x))/len(x))**.5,z,.1)
    for h in range(2):f=c[(b*2+h)%3]*(4 if (b+h)%4==3 else 2);x=q(.5);add(M,(np.sin(2*np.pi*f*x)+.3*np.sin(6*np.pi*f*x)*np.exp(-x*14))*np.exp(-x*8)*np.minimum(1,x/.004),z+h*B/2,.2)
    x=q(.22);add(M,np.sin(2*np.pi*(50*x+7*(1-np.exp(-x*34))))*np.exp(-x*15),z,.55 if b%2==0 else 0)
    x=q(.05);add(M,sosfilt(butter(2,5000,'highpass',fs=sr,output='sos'),rng.normal(size=len(x)))*np.exp(-x*80),z+B/2,.07)
def whoosh(d=.45):
    n=int(d*sr);x=rng.normal(size=n);o=np.zeros(n);w=np.hanning(1024);f=np.fft.rfftfreq(1024,1/sr)
    for i in range(0,n-1024,512):c=260*(4**np.sin(np.pi*i/n*.9));o[i:i+1024]+=np.fft.irfft(np.fft.rfft(x[i:i+1024]*w)*np.exp(-((np.log2((f+1)/c))/.5)**2))
    o*=np.sin(np.pi*np.arange(n)/n)**1.5;return o/abs(o).max()
wh=whoosh()
for k in('q1','d1','md','d0','d2','d3','rv','en'):add(F,wh,S[k][0]-.3,.06)
for k in('o0','o1','o2','o3'):x=q(.09);add(F,np.sin(2*np.pi*(700+900*x/.09)*x)*np.sin(np.pi*x/.09),S[k][0]-.08,.07)
c0=S['th'][1]+.15
for i in range(5):
    x=q(.05);add(F,(np.sin(2*np.pi*(1250 if i<4 else 1700)*x)+.5*np.sin(2*np.pi*2500*x))*np.exp(-x*75),c0+i,.24);add(F,np.sin(2*np.pi*620*x)*np.exp(-x*80),c0+i+.5,.09)
for j,f in enumerate((783.99,1046.5,1318.5)):x=q(.9);add(F,(np.sin(2*np.pi*f*x)+.35*np.sin(4*np.pi*f*x))*np.exp(-x*5),S['an'][0]-.32+j*.09,.13)
env=np.convolve(np.pad(env,2000,'edge'),np.ones(4001)/4001,'valid')
M[:sr//2]*=np.linspace(0,1,sr//2);M[-2*sr:]*=np.linspace(1,0,2*sr);M/=abs(M).max()
y=V+M*env*.12+F;y*=.89/abs(y).max();sf.write('m.wav',y,sr);json.dump(dict(S=S,T=T,c0=c0),open('time.json','w'));print(T,S,c0)
