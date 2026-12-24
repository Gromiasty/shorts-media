import json,sys,numpy as np,soundfile as sf
K=float(sys.argv[1])
x,sr=sf.read('audio/b.wav',dtype='float32')
m=[]
for t,s,e in json.load(open('audio/b.json')):
    if t=='-pound' and m: m[-1][0]+=t; m[-1][2]=e
    else: m.append([t,s,e])
txt=open('vo30.txt').read().split(); assert len(m)==len(txt),(len(m),len(txt))
special={"Here's":K+0.12}
cuts=[]
if m[0][1]>0.05: cuts.append((0,m[0][1]-0.05))
for i in range(len(m)-1):
    g0,g1=m[i][2],m[i+1][1]; keep=0.45 if (txt[i+1]=='And' and txt[i+2]=='hair.') else special.get(txt[i+1],K)
    if g1-g0>keep: cuts.append((g0+keep*0.5, g1-keep*0.5))
def mp(t): return t-sum(min(b,t)-a for a,b in cuts if t>a)
ks=[];p=0
for a,b in cuts: ks.append(x[int(p*sr):int(a*sr)]); p=b
ks.append(x[int(p*sr):int(min(len(x)/sr,m[-1][2]+0.35)*sr)])
y=np.concatenate(ks)
sf.write('audio/lektor.wav',y,sr)
json.dump({"words":[{"w":txt[i],"s":round(max(0,mp(s)),3),"e":round(mp(e),3)} for i,(t,s,e) in enumerate(m)]},open('scene/words.json','w'))
print(round(len(y)/sr,2), round(len(txt)/(len(y)/sr)*60))
