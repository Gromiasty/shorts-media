#!/bin/bash
# concatenate the scene pieces; usage: build.sh [full]
D=$(dirname "$0"); O=/root/w31/scene; mkdir -p $O/fonts
cat $D/head.js $D/sets.js $D/shots.js $D/tail.js > $O/scene.js
[ "$1" = full ] && sed -i 's/globalThis.DRAFT_SIZE ?? true/false/' $O/scene.js
cp $D/props.js $O/props.js
F=/root/kit/web/node_modules/@fontsource
cp $F/archivo-black/files/archivo-black-latin-400-normal.woff2 $O/fonts/archivo.woff2; cp $F/silkscreen/files/silkscreen-latin-700-normal.woff2 $O/fonts/silk.woff2
echo built
