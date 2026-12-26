#!/bin/bash
cd /root/w32
python3 - <<'P'
import glob,os,re
fs=glob.glob('/root/w32/out/full/f-*s.png'); fs.sort(key=lambda p: float(re.search(r'f-([\d.]+)s',p).group(1)))
print('frames',len(fs),'expected',round(56.2*30)); assert len(fs)==round(56.2*30)
for i,p in enumerate(fs): os.rename(p,'/root/w32/out/full/n%04d.png'%i)
P
[ $? = 0 ] || exit 1
ffmpeg -y -loglevel error -framerate 30 -i out/full/n%04d.png -i audio/mix.wav -t 56.2 -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -r 30 -c:a aac -b:a 256k -ar 48000 -movflags +faststart out/final.mp4
ls -la out/final.mp4
