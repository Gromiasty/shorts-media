#!/bin/bash
# patch.sh from to: render only these frames again over out/full/nNNNN.png
cd /root/w39; export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome; rm -rf out/patch; mkdir -p out/patch
for w in 0 1 2 3; do T=$(python3 -c "print(','.join('%.4f'%(f/30) for f in range($1+$w,$2,4)))"); node /root/kit/cartoon/make.mjs scene/scene.js out/patch/f.png --at $T > out/patch/log$w.txt 2>&1 & done; wait
python3 - $1 $2 <<'P'
import glob,re,sys,shutil
a,b=map(int,sys.argv[1:]); fs=sorted(glob.glob('/root/w39/out/patch/f-*s.png'),key=lambda p:float(re.search(r'f-([\d.]+)s',p).group(1))); assert len(fs)==b-a,(len(fs),b-a)
for i,p in enumerate(fs): shutil.copy(p,'/root/w39/out/full/n%04d.png'%(a+i))
print('patched',b-a)
P
