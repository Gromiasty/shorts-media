#!/bin/bash
cd /root/w39; export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome; rm -rf out/patch; mkdir -p out/patch
for w in 0 1 2 3; do T=$(python3 -c "import json;print(','.join('%.4f'%(f/30) for f in json.load(open('out/ch.json'))[$w::4]))"); node /root/kit/cartoon/make.mjs scene/scene.js out/patch/f.png --at $T > out/patch/log$w.txt 2>&1 & done; wait
python3 - <<'P'
import glob,re,json,shutil
ch=json.load(open('out/ch.json')); fs=sorted(glob.glob('out/patch/f-*s.png'),key=lambda p:float(re.search(r'f-([\d.]+)s',p).group(1))); assert len(fs)==len(ch),(len(fs),len(ch))
for f,p in zip(ch,fs): shutil.copy(p,'out/full/n%04d.png'%f)
print('patched',len(ch))
P
ffmpeg -y -loglevel error -framerate 30 -i out/full/n%04d.png -i audio/mix.wav -t 56.6 -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -r 30 -c:a aac -b:a 256k -ar 48000 -movflags +faststart out/final.mp4; echo ENCODED
