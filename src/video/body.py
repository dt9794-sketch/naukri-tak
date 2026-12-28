# पूरे शरीर वाली फ़ोटो से face/body.webp (सिर के बिना), arm.webp (हाथ के 7 कोण), mask.webp बनाता है। सिर face.py वाली पास की फ़ोटो से आता है।
# चलाना (केवल नई फ़ोटो आने पर): python3 src/video/body.py पूरा-शरीर.png ; निर्देशांक इसी फ़ोटो (756x1344) के हैं
import sys,pathlib,cv2,numpy as np
D=pathlib.Path(__file__).parent/'face';I=cv2.imread(sys.argv[1]).astype(np.float32);H,W=I.shape[:2];Y,X=np.mgrid[0:H,0:W].astype(np.float32)
grn=I[...,1]-np.maximum(I[...,2],I[...,0]);s=(grn>9)&(I[...,1]>55);s=cv2.morphologyEx(s.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3)))
n,l,st,_=cv2.connectedComponentsWithStats(s);bg=np.isin(l,[i for i in range(1,n) if st[i,4]>250]);bg[1190:1260,600:670]=1
sure=cv2.erode(bg.astype(np.uint8),np.ones((7,7))).astype(np.float32)
num=cv2.GaussianBlur(I*sure[...,None],(0,0),9);den=cv2.GaussianBlur(sure,(0,0),9);n2=cv2.GaussianBlur(I*sure[...,None],(0,0),60);d2=cv2.GaussianBlur(sure,(0,0),60)
q=np.clip(den*8,0,1)[...,None];B=q*num/np.maximum(den,1e-4)[...,None]+(1-q)*n2/np.maximum(d2,1e-4)[...,None]
fg=cv2.erode((~bg).astype(np.uint8),np.ones((5,5)));_,lab=cv2.distanceTransformWithLabels(1-fg,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
m=np.zeros((lab.max()+1,3),np.float32);m[lab[fg>0]]=I[fg>0];F=cv2.blur(m[lab],(3,3))
a=((I-B)*(F-B)).sum(2)/np.maximum(((F-B)**2).sum(2),1);a=np.clip((a-.12)/.76,0,1);a[fg>0]=1;a[cv2.dilate((~bg).astype(np.uint8),np.ones((7,7)))==0]=0
n,l,st,_=cv2.connectedComponentsWithStats((a>.3).astype(np.uint8));k=1+st[1:,4].argmax();a*=cv2.dilate((l==k).astype(np.uint8),np.ones((3,3)))
a[Y<319]*=(X[Y<319]>560)          # सिर हटाना, हाथ रहे
c=np.where(a[...,None]>.03,(I-(1-a[...,None])*B)/np.maximum(a[...,None],.03),F);c=np.clip(c,0,255)
# हरी झलक हटाना
c[...,1]=np.minimum(c[...,1],np.maximum(c[...,0],c[...,2])+2)
P=np.dstack([c*a[...,None],a*255]).astype(np.float32);S=1.6;ox,oy,cw,ch=190,140,515,1150;w,h=int(cw*S),int(ch*S)
yy,xx=np.mgrid[0:h,0:w].astype(np.float32);xx=(xx+.5)/S-.5+ox;yy=(yy+.5)/S-.5+oy
def draw(x,y):
    o=cv2.remap(P,x,y,cv2.INTER_CUBIC);o=np.clip(o+.35*(o-cv2.GaussianBlur(o,(0,0),1.6)),0,255);A=o[...,3:];return np.dstack([np.clip(o[...,:3]/np.maximum(A,1)*255,0,255),A]).round().astype(np.uint8)
save=lambda n,i:cv2.imwrite(str(D/n),i,[cv2.IMWRITE_WEBP_QUALITY,94])
save('body.webp',draw(xx,yy))
# हाथ: कोहनी से घुमाना
ax,ay,aw,ah=[int(v) for v in(312,300,512,470)];px,py=540.,572.;u=np.array([640-px,470-py]);u/=np.hypot(*u);sm=lambda v:np.clip(v,0,1)**2*(3-2*np.clip(v,0,1));out=[]
gx,gy=xx[ay:ay+ah,ax:ax+aw],yy[ay:ay+ah,ax:ax+aw]
for g in(-8,-6.5,-5,-3.5,-2,-.5,1):
    r=np.deg2rad(g)*sm(((gx-px)*u[0]+(gy-py)*u[1]+10)/70)*sm((gx-546)/45);dx,dy=gx-px,gy-py;out.append(draw((px+dx*np.cos(r)+dy*np.sin(r)).astype(np.float32),(py-dx*np.sin(r)+dy*np.cos(r)).astype(np.float32)))
save('arm.webp',np.hstack(out))
# सिर वाली फ़ोटो का कितना हिस्सा दिखे
y,x=np.mgrid[0:1190,0:756].astype(np.float32);e=sm((131-abs(x-379))/8)*(1-sm((y-690)/42));k=np.where(y<636,1,np.where(y<644,1-(1-e)*(y-636)/8,e))
save('mask.webp',np.dstack([np.zeros((1190,756,3)),k*255]).astype(np.uint8)[:760])
