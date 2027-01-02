"""cut.py KEEP TEMPO: snap whisper words to real pauses, trim the pauses, apply the tempo."""
import json,sys,subprocess,numpy as np,soundfile as sf
K=float(sys.argv[1]);TEMPO=float(sys.argv[2])
x,sr=sf.read('audio/a.wav',dtype='float32');h=int(.02*sr)
r=np.array([20*np.log10(np.sqrt(np.mean(x[i*h:(i+1)*h]**2))+1e-6) for i in range(len(x)//h)]);q=r<-42;sil=[];i=0
while i<len(q):
    j=i
    while j<len(q) and q[j]: j+=1
    if j-i>=8: sil.append((i*.02,j*.02))
    i=max(j,i+1)
m=json.load(open('audio/a.json'))
print("sil",[(round(a,2),round(b,2)) for a,b in sil])
for a,b in sil:
    k=min(range(len(m)),key=lambda i:abs(m[i][1]-b)+(.3 if m[i][1]>b+.05 else 0)+(0 if i==0 or m[i-1][0][-1] in '.,?!:' else .7))
    if abs(m[k][1]-b)<.3:
        m[k][1]=b
        if k: m[k-1][2]=a
cuts=[];i=0
while i<len(m):   # 'twenty' + '-foot' is one word in the script
    if m[i][0].startswith('-'):m[i-1][0]+=m[i][0];m[i-1][2]=m[i][2];del m[i]
    else:i+=1
txt=open('vo39.txt').read().split();assert len(m)==len(txt),(len(m),len(txt))
SPECIAL={"Here's":.42,'nothing.':.35,'walk':.38,'Masters':.4}
if m[0][1]>.05:cuts.append((0,m[0][1]-.05))
for i in range(len(m)-1):
    a,b=m[i][2],m[i+1][1];s=[z for z in sil if abs(z[1]-b)<.03]
    if not s:continue
    keep=SPECIAL.get(txt[i+1],K)
    if b-a>keep:cuts.append((a+keep*.5,b-keep*.5))
mp=lambda t:(t-sum(min(b,t)-a for a,b in cuts if t>a))/TEMPO
end=min(len(x)/sr,m[-1][2]+.35);ks=[];p=0
for a,b in cuts+[(end,end)]:
    s=x[int(p*sr):int(a*sr)].copy();f=min(120,len(s)//2)
    if f:s[:f]*=np.linspace(0,1,f);s[-f:]*=np.linspace(1,0,f)
    ks.append(s);p=b
sf.write('audio/cut.wav',np.concatenate(ks),sr)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','audio/cut.wav','-af',f'atempo={TEMPO}','audio/lektor.wav'],check=True)
W=[{'w':txt[i],'s':round(max(0,mp(s)),3),'e':round(mp(e),3)} for i,(t,s,e) in enumerate(m)]
for i,w in enumerate(W[:-1]):
    n=W[i+1]
    if w['e']-w['s']<.08:
        if n['s']-w['s']<.12:w['e']=n['s']=round((w['s']+n['e'])/2,3)
        else:w['e']=round(min(n['s'],w['s']+.25),3)
    if w['e']>n['s']:w['e']=n['s']
PATCH={'Rome,':(2.24,2.68),'260':(2.76,3.36),'nothing.':(18.61,19.0),'walk':(45.56,45.86),'Roman':(50.48,50.98)}
for w in W:
    if w['w'] in PATCH:w['s'],w['e']=PATCH[w['w']]
y,sy=sf.read('audio/lektor.wav');E=lambda a,b:20*np.log10(np.sqrt(np.mean(y[int(a*sy):max(int(b*sy),int(a*sy)+10)]**2))+1e-6)
for i,w in enumerate(W):   # a tiny quiet word: share the time with its louder neighbour
    if E(w['s'],w['e'])<-34 and i<len(W)-1:
        n=W[i+1];p=W[i-1]
        if n['s']-w['e']<.08:w['e']=n['s']=round((w['s']+n['e'])/2,3)
        else:w['s']=p['e']=round((p['s']+w['e'])/2,3)
for w in W:
    if w['w']=='So' and w['s']>52:w['s']=52.95
    if w['w']=='remember...':w['s'],w['e']=55.36,55.85
    if w['w']=='just...':w['e']=min(w['e'],45.46)
for a,b in zip(W,W[1:]):
    if a['e']>b['s']:a['e']=b['s']
json.dump({'words':W},open('scene/words.json','w'))
d=len(sf.read('audio/lektor.wav')[0])/sr;print(round(d,2),round(len(txt)/d*60),' '.join(f"{w['w']}@{w['s']:.2f}" for w in W))
