import sys,json
from faster_whisper import WhisperModel
import soundfile as sf
from scipy.signal import resample_poly
x,sr=sf.read(sys.argv[1],dtype="float32");a,b=float(sys.argv[2]),float(sys.argv[3])
m=WhisperModel("small.en",device="cpu",compute_type="int8")
y=resample_poly(x[int(a*sr):int(b*sr)],2,3).astype("float32")
s,_=m.transcribe(y,word_timestamps=True,language="en",initial_prompt="Carthage, Rome, rowboat.")
print(json.dumps([[w.word.strip(),round(w.start+a,3),round(w.end+a,3)] for g in s for w in g.words]))
