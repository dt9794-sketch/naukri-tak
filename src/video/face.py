# दो फ़ोटो (मुँह बंद, मुँह खुला; एक ही मुद्रा) से बोलते चेहरे के टुकड़े बनाता है: face/base.webp, mouth.webp, eyes.webp
# चलाना (केवल नई फ़ोटो आने पर): pip install opencv-python-headless; python3 src/video/face.py बंद.png खुला.png
# नीचे के निर्देशांक इसी जोड़ी (756x1344) के हैं; नई फ़ोटो में होंठ और आँख की जगह बदलनी होगी।
import sys,pathlib,cv2,numpy as np
C,O=[cv2.imread(p).astype(np.float32) for p in sys.argv[1:3]];D=pathlib.Path(__file__).parent/'face';D.mkdir(exist_ok=True)
H,W=1190,756;C=C[:H];O=O[:H];Y,X=np.mgrid[0:H,0:W].astype(np.float32)
# पृष्ठभूमि हटाना
g=lambda I:I[...,1]-I[...,2]
s0=((np.abs(C-np.median(C[:140],(0,1)))).max(2)<60)&(g(C)>8)&(Y<800)
n,l=cv2.connectedComponents(s0.astype(np.uint8));bgm=np.isin(l,[l[5,5],l[600,20],l[600,735]])&s0
A=np.stack([np.ones_like(X),X/W,Y/H,(X/W)**2,(Y/H)**2,X*Y/W/H,(X/W)**3,(Y/H)**3],-1)
sure=cv2.erode(bgm.astype(np.uint8),np.ones((9,9)))>0
B=np.stack([A@np.linalg.lstsq(A[sure][::7],C[...,k][sure][::7],rcond=None)[0] for k in range(3)],-1)
fg=cv2.erode((~bgm).astype(np.uint8),np.ones((9,9)))
_,lab=cv2.distanceTransformWithLabels(1-fg,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
m=np.zeros((lab.max()+1,3),np.float32);m[lab[fg>0]]=cv2.blur(C,(5,5))[fg>0];F=m[lab]
def alpha(I):
    a=((I-B)*(F-B)).sum(2)/np.maximum(((F-B)**2).sum(2),1);a=np.clip((a-.10)/.80,0,1);a[fg>0]=1
    far=cv2.dilate((~bgm).astype(np.uint8),np.ones((13,13)))==0;a[far]=0;a[(Y>480)&(a<.3)]=0;return a
al=alpha(C)
# कंधे का गोल किनारा (फ़ोटो वहाँ कटी हुई है)
S=4;mk=np.zeros((H*S,W*S),np.uint8);R=[(560,0),(560,640),(610,705),(680,742),(722,775),(741,840),(747,960),(750,1190)]
def smooth(p):
    p=np.array(p,float);t=np.linspace(0,1,len(p));q=np.linspace(0,1,400);k=np.exp(-((q[:,None]-q[None])/.03)**2);k/=k.sum(1,keepdims=True)
    P=np.stack([np.interp(q,t,p[:,i]) for i in(0,1)],-1);Z=k@P;Z[0]=P[0];Z[-1]=P[-1];return Z
r=smooth(R);lf=r.copy();lf[:,0]=755-lf[:,0];top=np.array([[755,0],[755,640]])
mk[:]=255;out=np.vstack([r,[[W,H],[W,0]]]);cv2.fillPoly(mk,[np.int32(out*S)],0);out=np.vstack([lf,[[0,H],[0,0]]]);cv2.fillPoly(mk,[np.int32(out*S)],0)
mk=cv2.resize(mk,(W,H),interpolation=cv2.INTER_AREA)/255.;mk[:720]=np.where(Y[:720]<700,1,np.maximum(mk[:720],(720-Y[:720])/20))
al=al*mk
def rgba(I,a):
    c=np.where(a[...,None]>.02,(I-(1-a[...,None])*B)/np.maximum(a[...,None],.02),F);c=np.where((mk<1)[...,None],I,c)
    return np.dstack([np.clip(c,0,255),a*255]).round().astype(np.uint8)
def save(n,i,q=95):cv2.imwrite(str(D/n),i,[cv2.IMWRITE_WEBP_QUALITY,q])
save('base.webp',rgba(C,al))
# मुँह: होंठ और ठुड्डी खिसकाकर खुलने के स्तर
x0,y0,w,h=226,486,304,254;K=3;yy,xx=np.mgrid[0:h*K,0:w*K].astype(np.float32);xx=(xx+.5)/K-.5+x0;yy=(yy+.5)/K-.5+y0
cx=379.;rd=lambda I,x,y:cv2.remap(I,x,y,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
sm=lambda v:np.clip(v,0,1)**2*(3-2*np.clip(v,0,1))
def pw(y,d,s):
    r=s[0]+(y-d[0])
    for i in range(len(d)-1):r=np.where(y>=d[i],s[i]+(y-d[i])*(s[i+1]-s[i])/np.maximum(d[i+1]-d[i],1e-3),r)
    return np.where(y>=d[-1],y,r)
def mouth(s,wd):
    # wd: चौड़ाई (1 सामान्य, कम = गोल होंठ)
    dx=xx-cx;e=np.exp(-((yy-562)/34)**2)*np.exp(-(dx/85)**4);x=cx+dx*(1+(1/wd-1)*e)
    u=(x-cx)/64.;ins=np.clip(1-u*u,0,1);G=23*ins**.85;jw=np.exp(-((x-cx)/105)**4)
    U=552.5-1*ins;L=U+G;seam=549+7.5*ins        # खुली फ़ोटो के होंठ, बंद फ़ोटो की रेखा
    k=1-min(s,1);Ud=U+(seam-U)*k;Ld=Ud+G*s
    lb=np.full_like(x,600.);ch=np.full_like(x,664.);sh=(Ld-L)*jw+0*x
    drop=(s-1)*(23 if s<1 else 23)*jw;lbd=lb+drop*.86;chd=ch+drop*.45
    top=np.full_like(x,500.);bot=np.full_like(x,738.)
    ys=np.where(yy<Ud,pw(yy,[top,Ud],[top,U]),pw(yy,[Ld,lbd,chd,bot],[L,lb,ch,bot]))
    ins_=(yy>=Ud)&(yy<Ld)
    d=yy-Ud;yi=U+d
    if s>1:ex=Ld-Ud-G;yi=np.where(d<14.5,U+d,np.where(d>14.5+ex+2,U+d-ex,U+14.5+(d-14.5)*2/(ex+2)))
    ys=np.where(ins_,yi,ys);o=rd(O,x,ys.astype(np.float32))
    if s<.45:
        # बंद फ़ोटो को भी उतना ही खोलकर मिलाना
        g0=G*s;yc=np.where(yy<Ud,yy,pw(yy,[Ld,580+20*s*.86*jw,655+10*s*jw,bot],[seam,np.full_like(x,580.),np.full_like(x,655.),bot]))
        c=rd(C,x,yc.astype(np.float32));q=1-sm(s/.45);q=np.where(ins_,0,q)[...,None];q=cv2.GaussianBlur(q.astype(np.float32),(0,0),1.2)[...,None];o=o*(1-q)+c*q
    o=cv2.resize(o,(w,h),interpolation=cv2.INTER_AREA);b=C[y0:y0+h,x0:x0+w]
    ex=np.minimum.reduce([X[y0:y0+h,x0:x0+w]-x0,x0+w-1-X[y0:y0+h,x0:x0+w],Y[y0:y0+h,x0:x0+w]-y0,y0+h-1-Y[y0:y0+h,x0:x0+w]]);f=sm(ex/14)[...,None]
    I=C.copy();I[y0:y0+h,x0:x0+w]=b*(1-f)+o*f;return rgba(I,al)[y0:y0+h,x0:x0+w]
LV=[0,.12,.25,.4,.55,.7,.85,1,1.06,1.12];WD=[.88,1,1.05]
if __name__=='__main__':
    save('mouth.webp',np.vstack([np.hstack([mouth(s,v) for s in LV]) for v in WD]))
    # पलक: ऊपर की त्वचा नीचे खींचकर
    ex0,ey0,ew,eh=262,378,232,64;y,x=np.mgrid[0:eh*K,0:ew*K].astype(np.float32);x=(x+.5)/K-.5+ex0;y=(y+.5)/K-.5+ey0;out=[]
    for b in(.55,1):
        ys=y.copy()
        for c0,hw in((311.5,33.),(444.5,33.)):
            v=(x-c0)/hw;i=np.clip(1-v*v,0,1);up=421-18.5*i**.75;lo=421+4*i**.8;ln=up+(lo-up)*b;on=i>0
            bt=np.full_like(x,388.);r=np.where(y<ln-2,pw(y,[bt,ln-2],[bt,up-2]),np.where(y<ln+2,up+(y-ln),y));ys=np.where(on&(y>388),r,ys)
        o=cv2.resize(rd(C,x,ys.astype(np.float32)),(ew,eh),interpolation=cv2.INTER_AREA);out.append(np.dstack([np.clip(o,0,255),np.full((eh,ew),255)]).astype(np.uint8))
    save('eyes.webp',np.hstack(out))
