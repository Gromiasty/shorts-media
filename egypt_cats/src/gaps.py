import json,numpy as np,soundfile as sf
x,sr=sf.read('t1.wav'); w=json.load(open('t1.fw.json'))
pk=np.abs(x).max(); keep=np.ones(len(x),bool); cut=0
for i in range(1,len(w)):
    a,b=w[i-1][2],w[i][1]
    if b-a<=0.24 or not w[i-1][0][-1] in '.,?!:': continue
    s,e=int(a*sr),int(b*sr); seg=x[s:e]
    # frame energy 10ms; find quiet frames
    f=int(0.01*sr); n=len(seg)//f
    en=np.array([np.sqrt(np.mean(seg[k*f:(k+1)*f]**2)) for k in range(n)])
    q=en<pk*10**(-38/20)
    # longest quiet run
    best=(0,0);r=0
    for k in range(n):
        r=r+1 if q[k] else 0
        if r>best[1]-best[0]: best=(k-r+1,k+1)
    run=(best[1]-best[0])*0.01; tgt=0.2 if i!=83 else 0.45
    if w[i-1][0]=='Optional.': tgt=0.3
    if run>tgt:
        drop=run-tgt; c0=s+best[0]*f+int(tgt/2*sr); keep[c0:c0+int(drop*sr)]=False; cut+=drop
y=x[keep]; sf.write('t1cut.wav',y,sr); print('cut',round(cut,2),'len',len(y)/sr)
