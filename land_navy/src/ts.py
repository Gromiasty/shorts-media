import sys,json,re
from faster_whisper import WhisperModel
import soundfile as sf
from scipy.signal import resample_poly
m=WhisperModel("small.en",device="cpu",compute_type="int8")
x,sr=sf.read(sys.argv[1],dtype="float32")
x=resample_poly(x,2,3).astype("float32") if sr==24000 else x
segs,_=m.transcribe(x,word_timestamps=True,language="en",condition_on_previous_text=False,initial_prompt=open('/root/w39/vo39.txt').read().replace('\n',' '))
out=[[w.word.strip(),round(w.start,3),round(w.end,3)] for s in segs for w in s.words]
json.dump(out,open(sys.argv[2],'w'));print(len(out))
