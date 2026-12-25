import json,sys,numpy as np,soundfile as sf
K=float(sys.argv[1]); TEMPO=float(sys.argv[2])
import subprocess
x,sr=sf.read('audio/a.wav',dtype='float32')
m=[]
for t,s,e in json.load(open('audio/a.json')):
    if t=='-pound' and m: m[-1][0]+=t; m[-1][2]=e
    else: m.append([t,s,e])
txt=open('vo31.txt').read().split(); assert len(m)==len(txt),(len(m),len(txt))
special={"Here's":K+0.12}
cuts=[]
if m[0][1]>0.05: cuts.append((0,m[0][1]-0.05))
for i in range(len(m)-1):
    g0,g1=m[i][2],m[i+1][1]; keep=0.45 if (txt[i+1]=='It' and txt[i+2]=='has') else special.get(txt[i+1],K)
    if g1-g0>keep: cuts.append((g0+keep*0.5, g1-keep*0.5))
def mp(t): return t-sum(min(b,t)-a for a,b in cuts if t>a)
ks=[];p=0
for a,b in cuts: ks.append(x[int(p*sr):int(a*sr)]); p=b
ks.append(x[int(p*sr):int(min(len(x)/sr,m[-1][2]+0.35)*sr)])
y=np.concatenate(ks)
sf.write('audio/cut.wav',y,sr)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','audio/cut.wav','-af',f'atempo={TEMPO}','audio/lektor.wav'],check=True)
y=sf.read('audio/lektor.wav')[0]
_mp=mp
def mp(t): return _mp(t)/TEMPO
json.dump({"words":[{"w":txt[i],"s":round(max(0,mp(s)),3),"e":round(mp(e),3)} for i,(t,s,e) in enumerate(m)]},open('scene/words.json','w'))
print(round(len(y)/sr,2), round(len(txt)/(len(y)/sr)*60))
# whisper sometimes gives a word no length: hand it a real span between its neighbours
d=json.load(open('scene/words.json')); a=d['words']
for i,w in enumerate(a[:-1]):
    if w['e']-w['s']<0.06:
        n=a[i+1]; w['s']=round(max(a[i-1]['e'] if i else 0,w['s']),3)
        if n['s']-w['s']<0.12: w['e']=n['s']=round((w['s']+n['e'])/2,3)
        else: w['e']=round(min(n['s'],w['s']+0.25),3)
json.dump(d,open('scene/words.json','w'))
# measured by ear/RMS: "Nobody's" really starts after the pause at 28.45 s (whisper glued it to "friction.")
for i,w in enumerate(a):
    if w['w']=="Nobody's": w['s']=28.45; a[i-1]['e']=28.27
json.dump(d,open('scene/words.json','w'))
