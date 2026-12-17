"""#24 stems: lektor, com (comedic), act (action), mus, amb. Rules: SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/shorts-media/tools'); import sfx_proc
SR = 48000; DUR = 49.81; N = int(DUR * SR); LIB = '/home/user/shorts-media/sfx'; A = '/home/user/w24/audio'
def load(p):
    tmp = A + '/_t.wav'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p, '-ar', str(SR), '-ac', '2', tmp], check=True)
    x, _ = sf.read(tmp); return x.astype(np.float64)
def rms(x):
    a = np.abs(x).mean(axis=1); v = x[a > a.max() * 0.05]; return np.sqrt(np.mean(v ** 2)) + 1e-12
db = lambda v: 10 ** (v / 20)
def lib(n):
    for d in ['effects', 'ambience', 'music']:
        p = f'{LIB}/{d}/{n}.mp3'
        if os.path.exists(p): return load(p)
    raise SystemExit('missing ' + n)
def fade(x, fi=0.01, fo=0.05):
    a, b = int(fi * SR), int(fo * SR)
    if a: x[:a] *= np.linspace(0, 1, a)[:, None]
    if b: x[-b:] *= np.linspace(1, 0, b)[:, None]
    return x
def place(buf, x, t):
    s = int(round(t * SR)); e = min(len(buf), s + len(x))
    if e > s >= 0: buf[s:e] += x[:e - s]
lek = load(A + '/lektor.wav')[:N]; lek = np.pad(lek, ((0, N - len(lek)), (0, 0))); RL = rms(lek)
stem = {k: np.zeros((N, 2)) for k in ['com', 'act', 'mus', 'amb']}
SFX = [(0.0, 'boom_slow', 'act', -2, 1.45), (0.05, 'brrr', 'act', -6, 1.4), (1.42, 'boing', 'com', 0, None), (2.7, 'heave', 'com', -8, None), (3.0, 'pop', 'com', -8, None),
 (4.15, 'hiss_cartoon', 'com', -6, 1.2), (4.6, 'squeak', 'com', -10, None), (5.62, 'pop', 'com', -8, None), (6.1, 'scrape', 'act', -12, 0.7), (7.4, 'pop', 'com', -8, None), (9.0, 'pop', 'com', -8, None),
 (14.4, 'pop', 'com', -8, None), (16.3, 'pop', 'com', -6, None), (17.45, 'brrr', 'act', -8, 1.7), (17.5, 'wind_tumble', 'amb', -10, 1.7), (19.3, 'click', 'act', 0, None), (19.88, 'tok', 'com', -6, None),
 (21.88, 'boing', 'com', -2, None), (22.24, 'stamp', 'com', -4, None), (23.35, 'huh', 'com', -6, None), (25.0, 'ding', 'com', -8, None), (26.25, 'pop', 'com', -8, None), (26.6, 'pop', 'com', -8, None), (26.95, 'pop', 'com', -8, None),
 (27.95, 'crank', 'act', -8, 2.6), (28.0, 'brrr', 'act', -10, 2.6), (28.3, 'pop', 'com', -8, None), (31.0, 'boom_slow', 'act', -6, 1.2), (31.85, 'clatter', 'act', -6, None), (32.6, 'brrr', 'act', -8, 1.4), (32.9, 'pop', 'com', -8, None),
 (35.0, 'pop', 'com', -8, None), (38.2, 'pop', 'com', -8, None), (38.3, 'whisper', 'com', -6, None), (39.0, 'gasp', 'com', -8, None), (39.6, 'paper', 'com', -8, None),
 (41.0, 'pop', 'com', -8, None), (41.3, 'slide_whoosh', 'com', -8, None), (43.75, 'drawer', 'act', -8, None), (44.95, 'stamp', 'com', -2, None), (45.8, 'crickets', 'com', -6, 0.45), (46.4, 'stamp', 'com', -4, None), (46.25, 'march', 'act', -12, 1.35)]
SFX += [(12.15 + i * 0.12, 'pop', 'com', -10, None) for i in range(13)]
SFX += [(14.3 + i * 0.15, 'pop', 'com', -16, None) for i in range(10)]
WHIPS = [1.45, 5.55, 8.8, 11.45, 13.95, 17.45, 20.62, 24.15, 27.9, 30.62, 34.2, 37.4, 40.75, 43.7, 47.62]
for t, f, st, d, ln in SFX:
    x = lib(f); x = x * (RL * db(-14) / rms(x)) * db(d)
    if ln: x = fade(x[:int(ln * SR)].copy(), 0.02, 0.15)
    place(stem[st], fade(x), t)
ev = [{'t': w - 0.2, 'type': 'whoosh', 'gain': 0.5, 'd': 0.4} for w in WHIPS]
x = sfx_proc.render(ev, DUR)[:N]; x = np.pad(x, ((0, N - len(x)), (0, 0))); stem['com'] += x * (RL * db(-14) / rms(x)) * 0.8
# Morse beeps (synth, 750 Hz) under the radio shot
rng = np.random.default_rng(24); t0 = 34.4; beeps = np.zeros(N)
while t0 < 37.2:
    d = 0.06 if rng.random() < 0.6 else 0.18; n = int(d * SR); tt = np.arange(n) / SR
    b = np.sin(2 * np.pi * 750 * tt) * np.minimum(1, np.minimum(tt, d - tt) / 0.005); s0 = int(t0 * SR); beeps[s0:s0 + n] += b[:max(0, min(n, N - s0))]; t0 += d + 0.07 + (0.15 if rng.random() < 0.2 else 0)
bb = np.stack([beeps, beeps], 1); stem['act'] += bb * (RL * db(-14 - 6) / rms(bb))
def loop(x, n, xf=1.0):
    k = int(xf * SR); out = np.zeros((n, 2)); pos = 0; step = len(x) - k
    while pos < n:
        seg = x.copy(); seg[:k] *= np.linspace(0, 1, k)[:, None]; seg[-k:] *= np.linspace(1, 0, k)[:, None]
        e = min(n, pos + len(seg)); out[pos:e] += seg[:e - pos]; pos += step
    return out
def gate(spans, sec=0.1):
    g = np.zeros(N)
    for a, b in spans: g[int(a * SR):int(b * SR)] = 1
    k = int(sec * SR); c = np.cumsum(np.concatenate([[0], g])); o = (c[k:] - c[:-k]) / k
    return np.concatenate([o, np.full(N - len(o), o[-1])])[:, None]
FIELD = [(1.45, 13.95), (17.45, 27.9), (46.2, DUR)]; NIGHT = [(27.9, 34.2)]; ROOM = [(34.2, 40.75)]; BARS = [(37.4, 40.75)]
x = loop(lib('amb_field'), N); x *= RL * db(-14 - 12) / rms(x); stem['amb'] += x * gate(FIELD) + x * 0.5 * gate(NIGHT)
x = loop(lib('amb_room'), N); x *= RL * db(-14 - 12) / rms(x); stem['amb'] += x * gate(ROOM + [(40.75, 46.2)])
x = loop(lib('chatter'), N); x *= RL * db(-14 - 14) / rms(x); stem['amb'] += x * gate(BARS)
MT = loop(lib('mus_tense'), N); MT *= RL * db(-20) / rms(MT)
ML = loop(lib('mus_light'), N); ML *= RL * db(-20) / rms(ML)
gT = gate([(0, 1.45), (27.9, 43.7)], 0.05)
stem['mus'] += (MT * gT + ML * (1 - gT)) * (1 - gate([(45.75, 46.2)], 0.05))
W = json.load(open('/home/user/w24/scene/words.json'))['words']; act = np.zeros(N)
for w in W: act[int(w['s'] * SR):int((w['e'] + 0.05) * SR)] = 1
k = int(0.08 * SR); c = np.cumsum(np.concatenate([[0], act])); a = (c[k:] - c[:-k]) / k; act = np.concatenate([a, np.full(N - len(a), a[-1])])
for s_ in ['com', 'act']: stem[s_] *= (1 - act * (1 - db(-6)))[:, None]
stem['mus'] *= (1 - act * (1 - db(-5)))[:, None]
os.makedirs(A + '/stems', exist_ok=True)
for k_, x in {'lek': lek, **stem}.items():
    sf.write(f'{A}/stems/{k_}.wav', x.astype(np.float32), SR); print(k_, 'peak %.2f' % np.abs(x).max())
G = {'lek': 0, 'com': 0, 'act': 5, 'mus': 7, 'amb': 0}
mix = sum(sf.read(f'{A}/stems/{k_}.wav')[0] * db(g) for k_, g in G.items())
pk = np.abs(mix).max(); mix = mix / max(1, pk / 0.95)
sf.write(A + '/mix.wav', mix.astype(np.float32), SR); print('mix peak %.2f' % pk)
