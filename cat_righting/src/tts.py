import os,json,base64,sys,urllib.request
env=dict(l.strip().split('=',1) for l in open('/mnt/project-files/knowledge/env.md') if '=' in l)
key=env['GEMINI_API_KEY']
txt=open('/home/user/w25/vo25.txt').read().strip()
style="Read this like an excited young guy telling his friends the craziest true story ever: fast, punchy, high energy, grinning. Keep the pace quick and the pauses between lines very short.\n\n"
model=sys.argv[1]; out=sys.argv[2]
body={"contents":[{"parts":[{"text":style+txt}]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":"Puck"}}}}}
r=urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",json.dumps(body).encode(),{"x-goog-api-key":key,"Content-Type":"application/json"})
try:
    d=json.load(urllib.request.urlopen(r,timeout=180))
    open(out,'wb').write(base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data'])); print('ok')
except Exception as e: print('ERR',str(e)[:200].replace(key,'***'))
