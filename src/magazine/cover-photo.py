# कवर फ़ोटो से गुलाबी झलक हटाना: python3 cover-photo.py अंदर.jpg बाहर.jpg (सिर्फ़ रंग बदलता है, दृश्य नहीं)
import cv2,sys,numpy as np
i=cv2.imread(sys.argv[1]);L,a,b=[c.astype(np.float32) for c in cv2.split(cv2.cvtColor(i,cv2.COLOR_BGR2LAB))]
a-=128;b-=128
warm=cv2.GaussianBlur(np.clip((a+b*.6-3)/9,0,1),(0,0),5)
hot=cv2.GaussianBlur(np.clip((L-216)/14,0,1),(0,0),2)
sky=(1-warm)*np.clip((L-120)/50,0,1)*(1-hot)
a2=np.where(a>0,a*.12,a);b2=b+warm*np.clip(a,0,30)*.8
a2=a2-sky*5;b2=b2-sky*17
b2=b2+hot*9
L2=np.clip((L-128)*1.12+128-sky*16,0,255)
o=cv2.cvtColor(cv2.merge([np.clip(x,0,255).astype(np.uint8) for x in(L2,a2+128,b2+128)]),cv2.COLOR_LAB2BGR)
cv2.imwrite(sys.argv[2],o,[1,92])
