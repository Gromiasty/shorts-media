#!/bin/bash
# still.sh out t1 t2 ... : stills in 4 parallel workers + a sheet
cd /root/w31; export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome; o=$1; shift; rm -rf out/$o; mkdir -p out/$o; a=("$@"); n=${#a[@]}
for w in 0 1 2 3; do T=""; for ((i=w;i<n;i+=4)); do T="$T,${a[$i]}"; done; [ -n "$T" ] && node /root/kit/cartoon/make.mjs scene/scene.js out/$o/f.png --at ${T:1},${T:1} > out/$o/log$w.txt 2>&1 & done; wait
python3 - $o <<'P'
import glob,re,sys
from PIL import Image
fs=sorted(glob.glob(f'/root/w31/out/{sys.argv[1]}/f*.png'),key=lambda p:float(re.search(r'f-?([\d.]*)s?\.png',p).group(1) or 0))
ims=[Image.open(f).convert('RGB').resize((270,480)) for f in fs];n=len(ims)
if n:
    c=min(7,n);S=Image.new('RGB',(270*c,480*((n+c-1)//c)))
    for k,i in enumerate(ims):S.paste(i,(k%c*270,k//c*480))
    S.save(f'/root/w31/out/{sys.argv[1]}.jpg',quality=88)
print(n)
P
tail -n 3 out/$o/log0.txt | cut -c1-600
