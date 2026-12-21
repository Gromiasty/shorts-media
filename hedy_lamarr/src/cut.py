import json,sys,numpy as np,soundfile as sf
K=float(sys.argv[1])
x,sr=sf.read('t2.wav',dtype='float32')
w=json.load(open('w2.json')); m=[]
for t,s,e in w:
    if t.startswith('-') and m: m[-1][0]+=t; m[-1][2]=e
    else: m.append([t,s,e])
txt=open('vo26.txt').read().split(); assert len(m)==len(txt)
special={"Here's":K+0.15,"Navy.":K+0.1,"Never":K+0.1}
cuts=[]  # (start,end) removed
if m[0][1]>0.05: cuts.append((0,m[0][1]-0.05))
for i in range(len(m)-1):
    g0,g1=m[i][2],m[i+1][1]; keep=special.get(txt[i+1],K)
    if g1-g0>keep: c=(g0+keep*0.5, g1-keep*0.5); cuts.append(c)
def mp(t):
    return t-sum(min(b,t)-a for a,b in cuts if t>a)
keepsegs=[];p=0
for a,b in cuts: keepsegs.append(x[int(p*sr):int(a*sr)]); p=b
keepsegs.append(x[int(p*sr):int((m[-1][2]+0.3)*sr)])
y=np.concatenate(keepsegs)
# short fades at cut joins avoided: cuts are in silence
sf.write('lektor.wav',y,sr); sf.write('lektor_raw.wav',x,sr)
json.dump({"words":[{"w":txt[i],"s":round(mp(s),3),"e":round(mp(e),3)} for i,(t,s,e) in enumerate(m)]},open('words.json','w'))
print(round(len(y)/sr,2), round(len(txt)/(len(y)/sr)*60))
