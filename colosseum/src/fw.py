from faster_whisper import WhisperModel
import json,sys,soundfile as sf
m=WhisperModel("small.en",device="cpu",compute_type="int8")
x,sr=sf.read(sys.argv[1],dtype="float32"); assert sr==16000
segs,_=m.transcribe(x,word_timestamps=True,language="en")
out=[[w.word.strip(),round(w.start,3),round(w.end,3)] for s in segs for w in s.words]
json.dump(out,open(sys.argv[2],'w'));print(len(out));print(' '.join(a for a,b,c in out))
