from PIL import Image, ImageDraw, ImageFont
import glob
im=Image.open('/root/w29/out/thumb/f.png' if glob.glob('/root/w29/out/thumb/f.png') else glob.glob('/root/w29/out/thumb/f*.png')[0]).convert('RGB')
W,H=im.size
# crop closer on the smith, the bent sword and the melon
w=int(W);h=int(w*16/9);x=0;y=0
im=im.crop((x,y,x+w,y+h)).resize((1080,1920),Image.LANCZOS)
d=ImageDraw.Draw(im)
from fontTools.ttLib import TTFont
f=TTFont('/root/w29/scene/fonts/archivo.woff2');f.flavor=None;f.save('/root/w29/out/archivo.ttf')
F=lambda s:ImageFont.truetype('/root/w29/out/archivo.ttf',s)
for t,yy,c in (('WORSE METAL.',1330,'#ffffff'),('IT WON.',1490,'#e6b543')):
    s=170
    while d.textlength(t,font=F(s))>960: s-=4
    d.text((540,yy),t,font=F(s),fill=c,anchor='mm',stroke_width=20,stroke_fill='#000')
im.save('/root/w29/out/thumb.png'); im.resize((270,480)).save('/root/w29/out/thumb.jpg')
