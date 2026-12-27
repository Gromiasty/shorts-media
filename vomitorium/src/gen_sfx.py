import json,urllib.request,sys
env=dict(l.strip().split('=',1) for l in open('/mnt/project-files/knowledge/env.md') if '=' in l)
k=env['ELEVENLABS_API_KEY_OLD']; L='/home/user/shorts-media/sfx/effects/'
from concurrent.futures import ThreadPoolExecutor as X
def g(a):
    n,p,d=a
    r=urllib.request.Request('https://api.elevenlabs.io/v1/sound-generation',json.dumps({'text':p,'duration_seconds':d,'prompt_influence':.5}).encode(),{'xi-api-key':k,'Content-Type':'application/json'})
    try: open(L+n+'.mp3','wb').write(urllib.request.urlopen(r,timeout=90).read()); print(n,'ok')
    except Exception as e: print(n,'ERR',str(e)[:100].replace(k,'***'))
list(X(4).map(g,[('burp_big','huge funny cartoon monster burp, long, comedic, dry',1.4),('burp_small','short cute cartoon burp, single, comedic, dry',.6),('crowd_cheer','large stadium crowd cheering happily, burst',2.0),('creak_puff','cartoon balloon being inflated, stretching rubber squeak, rising pitch',1.2)]))
