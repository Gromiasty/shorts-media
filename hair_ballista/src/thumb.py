from PIL import Image, ImageDraw, ImageFont
import glob
from fontTools.ttLib import TTFont
R='/root/w30/'
im=Image.open(glob.glob(R+'out/thumb/f*.png')[0]).convert('RGB'); W,H=im.size
w=int(W*0.86); h=int(w*16/9); x=(W-w)//2; y=int(H*0.05)
im=im.crop((x,y,x+w,y+h)).resize((1080,1920),Image.LANCZOS); d=ImageDraw.Draw(im)
f=TTFont(R+'scene/fonts/archivo.woff2'); f.flavor=None; f.save(R+'out/archivo.ttf')
F=lambda s:ImageFont.truetype(R+'out/archivo.ttf',s)
for t,yy,c in (('IT RUNS',1310,'#ffffff'),('ON HAIR.',1480,'#e6b543')):
    s=190
    while d.textlength(t,font=F(s))>960: s-=4
    d.text((540,yy),t,font=F(s),fill=c,anchor='mm',stroke_width=20,stroke_fill='#000')
im.save(R+'out/thumb.png'); im.resize((405,720)).save(R+'out/thumb.jpg')
