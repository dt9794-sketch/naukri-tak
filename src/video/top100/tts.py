import json,re,sys,ast,numpy as np,soundfile as sf,unicodedata as ud,pathlib,subprocess as sp
from kokoro_onnx import Kokoro
src=open('/home/user/naukri-tak/src/video/make.py').read()
WORD=ast.literal_eval(re.search(r'^WORD=(\{.*\})',src,re.M)[1]);SOUND={ud.normalize('NFD',a):ud.normalize('NFD',b) for a,b in ast.literal_eval(re.search(r'^SOUND=(\{.*\})',src,re.M)[1]).items()}
C=pathlib.Path.home()/'.cache/ntvideo';K=Kokoro(str(C/'k.onnx'),str(C/'k.bin'));VO=sum(K.get_voice_style(v) for v in('hf_alpha','hf_beta'))/2
AF=re.findall(r"AF='([^']+)'",src)[1];sr=44100
only=sys.argv[1:]
for i,(k,t) in enumerate(json.load(open('say.json'))):
    if only and k not in only:continue
    for a,b in WORD.items():t=t.replace(a,b)
    o=[]
    for z in filter(None,(x.strip() for x in re.split(r'(?<=[।?!])',t))):
        p=ud.normalize('NFD',K.tokenizer.phonemize(z,'hi'))
        for a,b in SOUND.items():p=p.replace(a,b)
        a,r=K.create(p,voice=VO,speed=1.17,lang='hi',is_phonemes=True);n=np.where(abs(a)>.006)[0];a=a[max(0,n[0]-700):n[-1]+2600].copy();a[-1200:]*=np.linspace(1,0,1200);o+=[a/abs(a).max()*.9,np.zeros(int(.26*r))]
    sf.write('/tmp/a_.wav',np.concatenate(o[:-1]),r,subtype='FLOAT');sp.run(['ffmpeg','-v','error','-y','-i','/tmp/a_.wav','-af',AF,'v_%s.wav'%k],check=True)
    a,_=sf.read('v_%s.wav'%k);a=a*.2/np.sqrt((a[abs(a)>.03]**2).mean());sf.write('v_%s.wav'%k,a,sr,subtype='FLOAT');print(k,round(len(a)/sr,2),p[:0])
