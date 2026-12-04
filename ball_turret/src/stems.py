"""Pięć stemów Shorta #15 (lektor, efekty komediowe, akcja, muzyka, tło) — 48 kHz stereo WAV + MP3 do podglądu."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sfx_proc
SR = 48000
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
J = json.load(open(os.path.join(D, 'audio/scene_events.json')))
W = json.load(open(os.path.join(D, 'audio/words.json')))
DUR = W['dur']; N = int(round(DUR * SR)); LIB = sys.argv[1]
def load(p):
    tmp = os.path.join(D, 'audio/_tmp.wav')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p, '-ar', str(SR), '-ac', '2', tmp], check=True)
    x, _ = sf.read(tmp); os.remove(tmp); return x.astype(np.float64)
def rms(x):
    a = np.abs(x).mean(axis=1) if x.ndim > 1 else np.abs(x)
    v = x[a > a.max() * 0.05] if a.max() > 0 else x
    return np.sqrt(np.mean(v ** 2)) + 1e-12
def db(v): return 10 ** (v / 20)
def fade(x, fi=0.01, fo=0.05):
    a = int(fi * SR); b = int(fo * SR)
    if a: x[:a] *= np.linspace(0, 1, a)[:, None]
    if b: x[-b:] *= np.linspace(1, 0, b)[:, None]
    return x
def place(buf, x, t):
    s = int(round(t * SR)); e = min(len(buf), s + len(x))
    if e > s and s >= 0: buf[s:e] += x[:e - s]
lib = {e['name']: e for e in json.load(open(os.path.join(LIB, 'library.json')))}
def path(name):
    e = lib.get(name, {}); f = e.get('file') or e.get('path')
    for c in [f, os.path.join('effects', name + '.mp3'), os.path.join('ambience', name + '.mp3'), os.path.join('music', name + '.mp3')]:
        if c and os.path.exists(os.path.join(LIB, c)): return os.path.join(LIB, c)
        if c and os.path.exists(os.path.join(os.path.dirname(LIB), c)): return os.path.join(os.path.dirname(LIB), c)
    raise FileNotFoundError(name)
lek = load(os.path.join(D, 'audio/lektor.wav'))[:N]; lek = np.pad(lek, ((0, N - len(lek)), (0, 0)))
R_L = rms(lek); CACHE = {}
def fx(name):
    if name not in CACHE: CACHE[name] = load(path(name))
    x = CACHE[name].copy(); return x * (R_L * db(-14) / rms(x))
stem = {k: np.zeros((N, 2)) for k in ['com', 'act', 'mus', 'amb']}
for e in J['SFX']:
    if e['f'] == 'BUZZ':
        x = sfx_proc.buzz(); x = np.stack([x, x], 1); x *= R_L * db(-14) / rms(x) * db(e.get('db', 0))
        place(stem[e['stem']], fade(x), e['t']); continue
    x = fx(e['f']) * db(e.get('db', 0))
    if 'len' in e: x = fade(x[:int(e['len'] * SR)].copy(), 0.02, 0.15)
    place(stem[e['stem']], fade(x), e['t'])
ui = [e for e in J['EV'] if e['type'] in ('pen', 'ruler', 'letter', 'stamp', 'paper', 'tick', 'pop', 'whoosh', 'ding', 'click')]
mc = [e for e in J['EV'] if e not in ui]
for lst, k in [(ui, 'com'), (mc, 'act')]:
    if not lst: continue
    x = sfx_proc.render(lst, DUR)[:N]; x = np.pad(x, ((0, N - len(x)), (0, 0)))
    stem[k] += x * (R_L * db(-14) / rms(x)) * 0.9
# ambience: forest outdoors (radio post), quiet room for hut/office/hall, low under blueprints
segs = J['SEGS']; on = {k: np.zeros(N) for k in ['field', 'room', 'sky', 'cab']}
FIELD = {'5', '6', '30'}; CAB = {'8', '9', '11'}
for s in segs:
    a, b = int(s['s'] * SR), int(s['e'] * SR)
    if s['mode'] == 'bp': on['room'][a:b] = 0.25; on['sky'][a:b] = 0.25
    elif s['id'] in FIELD: on['field'][a:b] = 1
    elif s['id'] in CAB: on['cab'][a:b] = 1
    else: on['sky'][a:b] = 1
def smooth(v, sec=0.12):
    k = int(sec * SR); c = np.cumsum(np.concatenate([[0], v])); out = (c[k:] - c[:-k]) / k
    return np.concatenate([out, np.full(len(v) - len(out), out[-1])])
def loop(x, n, xf=1.0):
    k = int(xf * SR); out = np.zeros((n, 2)); pos = 0; step = len(x) - k
    while pos < n:
        seg = x.copy(); seg[:k] *= np.linspace(0, 1, k)[:, None]; seg[-k:] *= np.linspace(1, 0, k)[:, None]
        e = min(n, pos + len(seg)); out[pos:e] += seg[:e - pos]; pos += step
    return out
for k, f, g in [('field', 'amb_field', -6), ('room', 'amb_room', -8)]:
    stem['amb'] += loop(fx(f), N, 1.5) * db(g) * smooth(on[k], 0.2)[:, None]
# four radial engines: procedural drone (no sample in the library), muffled version inside the cabin
from scipy.signal import butter, sosfilt
tt = np.arange(N) / SR; rng = np.random.default_rng(16)
eng = np.zeros(N)
for f0, ph in [(38.0, 0), (38.6, 1.3), (39.3, 2.1), (37.4, 0.7)]:
    fm = f0 * (1 + 0.004 * np.sin(2 * np.pi * 0.23 * tt + ph))
    p = 2 * np.pi * np.cumsum(fm) / SR
    eng += sum(np.sin(k * p + ph * k) / k ** 1.1 for k in range(1, 14))
eng += sosfilt(butter(2, [80, 900], 'band', fs=SR, output='sos'), rng.standard_normal(N)) * 0.6
eng = sosfilt(butter(2, 1800, 'low', fs=SR, output='sos'), eng)
engm = sosfilt(butter(2, 400, 'low', fs=SR, output='sos'), eng)
for x, k, g in [(eng, 'sky', -8), (engm, 'cab', -6)]:
    x = np.stack([x, x], 1); x = x * (R_L * db(-14) / rms(x))
    stem['amb'] += x * db(g) * smooth(on[k], 0.2)[:, None]
mus = loop(load(path('mus_light')), N, 1.0); mus *= R_L * db(-20) / rms(mus)
gate = np.ones(N); P0, P1 = J['PAUSE']; gate[int((P0 - 0.05) * SR):int((P1 + 0.25) * SR)] = 0
stem['mus'] += mus * smooth(gate, 0.06)[:, None]
act = np.zeros(N)
for w in W['W']: act[int(w[1] * SR):int((w[2] + 0.05) * SR)] = 1
act = smooth(act, 0.08)
for k in ['com', 'act']: stem[k] *= (1 - act * (1 - db(-6)))[:, None]
stem['mus'] *= (1 - act * (1 - db(-5)))[:, None]
os.makedirs(os.path.join(D, 'audio/stems'), exist_ok=True)
for k, x in {'lek': lek, **stem}.items():
    p = os.path.join(D, f'audio/stems/{k}.wav'); sf.write(p, x.astype(np.float32), SR)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p, '-b:a', '128k', p[:-4] + '.mp3'], check=True)
    print(k, 'peak %.2f' % np.abs(x).max(), 'rms dB %.1f' % (20 * np.log10(rms(x))))
