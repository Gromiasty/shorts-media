import sys,glob
from PIL import Image
fs=sys.argv[2:]; out=sys.argv[1]
ims=[Image.open(f).convert('RGB') for f in fs]; w,h=ims[0].size; s=270/w
ims=[i.resize((270,int(h*s))) for i in ims]; n=len(ims); c=min(n,6); r=(n+c-1)//c
S=Image.new('RGB',(270*c,ims[0].size[1]*r),'white')
for k,i in enumerate(ims): S.paste(i,((k%c)*270,(k//c)*ims[0].size[1]))
S.save(out)
