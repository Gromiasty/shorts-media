#!/bin/bash
export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome
# usage: draft.sh  (540x960, 15 fps)
mkdir -p out/fr && rm -f out/fr/*
N=$(python3 -c "print(round(55.2*15))")
for w in 0 1 2 3; do
  T=$(python3 -c "print(','.join('%.4f'%(f/15) for f in range($w,$N,4)))")
  node /root/kit/cartoon/make.mjs scene/scene.js out/fr/f.png --at $T > out/fr/log$w.txt 2>&1 &
done
wait
python3 - <<'PY'
import glob,os,re
fs=glob.glob('/root/w37/out/fr/f-*s.png'); fs.sort(key=lambda p: float(re.search(r'f-([\d.]+)s',p).group(1)))
print(len(fs))
for i,p in enumerate(fs): os.rename(p,'/root/w37/out/fr/n%04d.png'%i)
PY
ffmpeg -y -loglevel error -framerate 15 -i out/fr/n%04d.png -i audio/mix.wav -t 55.2 -c:v libx264 -pix_fmt yuv420p -crf 20 -c:a aac -b:a 192k -movflags +faststart out/draft.mp4
ls -la out/draft.mp4
