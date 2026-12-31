#!/bin/bash
export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome
mkdir -p out/full && rm -f out/full/*
N=$(python3 -c "print(round(55.2*30))")
for w in 0 1 2 3; do
  T=$(python3 -c "print(','.join('%.4f'%(f/30) for f in range($w,$N,4)))")
  node /root/kit/cartoon/make.mjs scene/scene.js out/full/f.png --at $T > out/full/log$w.txt 2>&1 &
done
wait
echo DONE > out/full/done.txt
