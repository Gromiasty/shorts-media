import json,sys,numpy as np,soundfile as sf
K=float(sys.argv[1])
x,sr=sf.read('audio/t1.wav',dtype='float32')
w=json.load(open('audio/w1.json')); m=[]
for t,s,e in w:
    if t.strip('.').upper()=='C' and m and m[-1][0].upper().startswith('B'): m[-1][0]='B.C.'; m[-1][2]=e
    else: m.append([t,s,e])
txt=open('vo27.txt').read().split(); assert len(m)==len(txt),(len(m),len(txt))
special={"Here's":K+0.1,"Engineers.":K+0.1,"And":0.45,"Stuck.":K+0.1}
cuts=[]
if m[0][1]>0.05: cuts.append((0,m[0][1]-0.05))
for i in range(len(m)-1):
    g0,g1=m[i][2],m[i+1][1]; keep=special.get(txt[i+1],K)
    if g1-g0>keep: cuts.append((g0+keep*0.5, g1-keep*0.5))
def mp(t): return t-sum(min(b,t)-a for a,b in cuts if t>a)
ks=[];p=0
for a,b in cuts: ks.append(x[int(p*sr):int(a*sr)]); p=b
ks.append(x[int(p*sr):int((m[-1][2]+0.35)*sr)])
y=np.concatenate(ks)
sf.write('audio/lektor.wav',y,sr); sf.write('audio/lektor_raw.wav',x,sr)
json.dump({"words":[{"w":txt[i],"s":round(mp(s),3),"e":round(mp(e),3)} for i,(t,s,e) in enumerate(m)]},open('scene/words.json','w'))
print(round(len(y)/sr,2), round(len(txt)/(len(y)/sr)*60))
