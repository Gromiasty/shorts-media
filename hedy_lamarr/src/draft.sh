#!/bin/bash
N=$(python3 -c "print(round(58.67*15))")
for w in 0 1 2 3; do
  T=$(python3 -c "print(','.join('%.4f'%(f/15) for f in range($w,$N,4)))")
  node /home/user/kit/cartoon/make.mjs scene/scene.js out/fr/f.png --at $T > out/fr/log$w.txt 2>&1 &
done
wait
