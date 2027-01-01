import json,soundfile as sf,numpy as np
y,sr=sf.read('audio/lektor.wav');h=int(.01*sr);r=np.array([20*np.log10(np.sqrt(np.mean(y[i*h:(i+1)*h]**2))+1e-6) for i in range(len(y)//h)]);q=r<-40
W=json.load(open('scene/words.json'))['words'];sil=[];i=0
while i<len(q):
    j=i
    while j<len(q) and q[j]:j+=1
    if j-i>=8:sil.append((i/100,j/100))
    i=max(j,i+1)
for a,b in sil:
    k=min(range(len(W)),key=lambda i:abs(W[i]['s']-b));p=W[k-1]
    print(a,b,'|',p['w'],p['e'],'->',W[k]['w'],W[k]['s'],'' if abs(W[k]['s']-b)<.06 else '<<<')
