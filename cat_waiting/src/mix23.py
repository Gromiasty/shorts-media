"""#23 stems: lektor, com (comedic), act (action), mus, amb. Rules: SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/gromiasty/shorts-media/tools'); import sfx_proc
SR = 48000; DUR = 55.3; N = int(DUR * SR); LIB = '/home/user/gromiasty/shorts-media/sfx'; A = '/home/user/w23/audio'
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

SFX = [(0.0, 'fanfare_tiny', 'com', -8, 1.3), (0.7, 'boom_slow', 'act', -4, 0.7), (1.38, 'boing', 'com', -2, None), (1.45, 'purr', 'amb', -8, 0.65), (2.6, 'click', 'act', -2, None), (4.0, 'pfft', 'com', -6, None),
 (4.9, 'stamp', 'com', -4, None), (5.25, 'meow_grumpy', 'com', -8, None), (6.55, 'pop', 'com', -8, None), (10.55, 'click', 'act', -6, None), (11.0, 'ding', 'com', -8, None), (12.65, 'pop', 'com', -8, None), (12.95, 'squeak', 'com', -8, None),
 (14.7, 'slide_whoosh', 'com', -8, None), (15.75, 'ding', 'com', -6, None), (17.0, 'tok', 'com', -4, None), (18.3, 'pop', 'com', -8, None), (18.35, 'brrr', 'act', -12, 0.5), (18.8, 'pop', 'com', -8, None), (18.85, 'tick', 'act', -6, 0.4),
 (19.3, 'pop', 'com', -8, None), (19.35, 'drip', 'act', -6, None), (21.0, 'kitten_mew', 'com', -8, None), (21.9, 'huh', 'com', -8, None), (22.1, 'crickets', 'com', -6, 0.95), (26.1, 'stamp', 'com', -6, None),
 (28.6, 'pop', 'com', -8, None), (29.1, 'scan', 'act', -10, 1.8), (31.65, 'pop', 'com', -8, None), (38.5, 'squeak', 'com', -8, None), (40.6, 'boing', 'com', -6, None), (41.3, 'gasp', 'com', -8, None),
 (43.1, 'whistle', 'com', -8, 1.3), (44.25, 'yawn', 'com', -8, None), (45.85, 'click', 'act', -2, None), (46.3, 'click', 'act', -4, None), (46.8, 'rope_creak', 'act', -8, 0.7), (47.05, 'meow_happy', 'com', -6, None),
 (47.95, 'stamp', 'com', -6, None), (49.4, 'kitten_mew', 'com', -8, None), (50.3, 'purr', 'amb', -4, 2.7), (54.95, 'click', 'act', -2, None), (55.05, 'thud', 'act', -8, None)]
WHIPS = [1.38, 3.2, 6.0, 14.3, 28.5, 37.4, 39.4, 53.0]
LABELT = [6.55, 12.65, 28.6, 31.65]
for t, f, st, d, ln in SFX:
    x = lib(f); x = x * (RL * db(-14) / rms(x)) * db(d)
    if ln: x = fade(x[:int(ln * SR)].copy(), 0.02, 0.15)
    place(stem[st], fade(x), t)
ev = [{'t': w - 0.2, 'type': 'whoosh', 'gain': 0.5, 'd': 0.4} for w in WHIPS]
x = sfx_proc.render(ev, DUR)[:N]; x = np.pad(x, ((0, N - len(x)), (0, 0))); stem['com'] += x * (RL * db(-14) / rms(x)) * 0.8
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
x = loop(lib('amb_room'), N, 1.0); x *= RL * db(-14 - 12) / rms(x); stem['amb'] += x
x = loop(lib('water_rush'), N, 1.0); x *= RL * db(-14 - 16) / rms(x); stem['amb'] += x * gate([(0, 1.4)], 0.1)
M1 = loop(lib('mus_light'), N, 1.0); M1 *= RL * db(-20) / rms(M1)
M2 = loop(lib('mus_somber'), N, 1.0); M2 *= RL * db(-20) / rms(M2)
g2 = gate([(23.0, 45.4)], 0.6)
stem['mus'] += M1 * (1 - g2) + M2 * g2
W = json.load(open('/home/user/w23/scene/words.json'))['words']; act = np.zeros(N)
for w in W: act[int(w['s'] * SR):int((w['e'] + 0.05) * SR)] = 1
k = int(0.08 * SR); c = np.cumsum(np.concatenate([[0], act])); a = (c[k:] - c[:-k]) / k; act = np.concatenate([a, np.full(N - len(a), a[-1])])
for s_ in ['com', 'act']: stem[s_] *= (1 - act * (1 - db(-6)))[:, None]
stem['mus'] *= (1 - act * (1 - db(-5)))[:, None]
os.makedirs(A + '/stems', exist_ok=True)
for k_, x in {'lek': lek, **stem}.items():
    sf.write(f'{A}/stems/{k_}.wav', x.astype(np.float32), SR); print(k_, 'peak %.2f' % np.abs(x).max())
G = {'lek': 0, 'com': 0, 'act': 7, 'mus': 7, 'amb': 0}
mix = sum(sf.read(f'{A}/stems/{k_}.wav')[0] * db(g) for k_, g in G.items())
sf.write(A + '/mix.wav', mix.astype(np.float32), SR); print('mix peak %.2f' % np.abs(mix).max())
