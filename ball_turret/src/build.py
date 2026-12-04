import sys, os, json, base64, re
D=os.path.dirname(os.path.abspath(__file__)); mode=sys.argv[1]
rd=lambda f: open(os.path.join(D,f)).read()
W=json.load(open(os.path.join(D,'audio/words.json'))); DUR=W['dur']
head=rd('eng/head.html')
head=re.sub(r'<title>[^<]*</title>','<title>Ball Turret Short</title>',head)
head=re.sub(r'<h1>[^<]*</h1>','<h1>Ball Turret · podgląd</h1>',head,count=1)
head=re.sub(r'<p class="sub">How It Works #15.*?</p>',f'<p class="sub">How It Works #16 (wieżyczka kulista B-17). Voxel + blueprint, kamera 2b w ujęciach świata. Lektor Gemini Puck ({DUR:.1f} s, 166 słów). Kliknij ujęcie albo przesuń suwak; mikser na dole.</p>',head,flags=re.S)
head=re.sub(r'max="[0-9.]+" step="0.01"',f'max="{DUR}" step="0.01"',head)
assert '#16' in head, 'sub'
libs_cdn=re.findall(r'<script src="https://[^"]+"></script>',head)
F='node_modules/@fontsource/'
fonts=''.join("@font-face{font-family:'%s';font-weight:%d;src:url(data:font/woff2;base64,%s) format('woff2')}"%(n,w,base64.b64encode(open(os.path.join(D,F+p),'rb').read()).decode())
  for n,w,p in [('Archivo Black',400,'archivo-black/files/archivo-black-latin-400-normal.woff2'),('Silkscreen',400,'silkscreen/files/silkscreen-latin-400-normal.woff2'),('Silkscreen',700,'silkscreen/files/silkscreen-latin-700-normal.woff2')])
if mode=='render':
    for l in libs_cdn: head=head.replace(l+'\n','').replace(l,'')
    head=re.sub(r'<link rel="stylesheet" href="https://fonts.googleapis.com[^>]*>','',head)
    head=head.replace('</style>','</style><style>'+fonts+'</style>',1)
    libs=''.join(f'<script src="node_modules/three/{p}"></script>\n' for p in ['build/three.min.js']+[f'examples/js/lines/{x}.js' for x in ['LineSegmentsGeometry','LineGeometry','LineMaterial','LineSegments2','Line2']])
    stems=''
else:
    libs=''; st={}
    for k in ['lek','com','act','mus','amb']:
        p=os.path.join(D,f'audio/stems/{k}.mp3')
        if os.path.exists(p): st[k]=base64.b64encode(open(p,'rb').read()).decode()
    stems='<script>window.STEMS='+json.dumps(st)+';</script>\n' if st else ''
words=f'<script>window.WORDS={json.dumps(W["W"])};window.DUR_TOTAL={DUR};window.PAUSE0={json.dumps(W["PAUSE"])};</script>\n'
core=rd('eng/core.js').replace("n('#15')","n('#16')")
page=(head+'\n'+libs+stems+rd('eng/tools.html')+'\n'+words+core+'\n'+rd('scene.js')+'\n'+rd('shots.js')+'\n'+rd('eng/tail.html'))
if mode=='render': page=page.replace('// ---------- UI ----------',rd('tools/framecheck.js')+'\n// ---------- UI ----------',1)
out='render.html' if mode=='render' else 'artifact.html'
open(os.path.join(D,out),'w').write(page); print('ok',out,len(page))
