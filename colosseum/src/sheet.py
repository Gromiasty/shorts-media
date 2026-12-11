import sys, json, subprocess, glob, os
from PIL import Image, ImageDraw
shots = json.load(open(sys.argv[1])); out = sys.argv[2]; per = int(sys.argv[3]) if len(sys.argv) > 3 else 2
ts = []
for i, (a, b) in enumerate(shots):
    for f in ([0.5] if per == 1 else [0.15, 0.85]): ts.append((i + 1, round(a + (b - a) * f, 2)))
subprocess.run(['rm', '-rf', '/tmp/w21/out/sh']); os.makedirs('/tmp/w21/out/sh')
subprocess.run(['node', '/tmp/w21/kit/cartoon/make.mjs', '/tmp/w21/scene/scene.js', '/tmp/w21/out/sh/f.png', '--at', ','.join(f'{t:.2f}' for _, t in ts)], check=True, capture_output=True)
ims = []
for n, t in ts:
    p = f'/tmp/w21/out/sh/f-{t:.2f}s.png'; im = Image.open(p).convert('RGB'); im = im.resize((180, 320)); d = ImageDraw.Draw(im); d.rectangle([0, 0, 80, 14], fill='white'); d.text((2, 1), f'#{n} {t:.1f}s', fill='black'); ims.append(im)
cols = 10; rows = (len(ims) + cols - 1) // cols; S = Image.new('RGB', (cols * 180, rows * 320), 'white')
for i, im in enumerate(ims): S.paste(im, ((i % cols) * 180, (i // cols) * 320))
S.save(out); print(len(ims), 'frames ->', out)
