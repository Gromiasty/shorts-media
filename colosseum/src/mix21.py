"""#21 stems: lektor, com (comedic), act (action), mus, amb. Rules: SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/tmp/w21/tools'); import sfx_proc
SR = 48000; DUR = 53.7; N = int(DUR * SR); LIB = '/home/user/shorts-media/sfx'; A = '/tmp/w21/audio'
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
# (time, file, stem, dB, length)
SFX = [(0.0, 'slide_whoosh', 'com', -8, None), (0.15, 'boing', 'com', -3, None), (0.2, 'splash', 'com', -4, None), (0.9, 'boing', 'com', -10, None),
       (1.86, 'plop', 'com', -3, None), (1.95, 'mud_gloop', 'act', -8, 0.8), (2.0, 'huh', 'com', -10, 0.6),
       (3.4, 'tweet', 'com', -16, 0.8), (5.5, 'water_rush', 'act', -6, 1.3), (5.62, 'gasp', 'com', -8, 0.5), (6.56, 'stamp', 'com', -2, None),
       (8.6, 'squelch', 'act', -6, None), (9.05, 'mud_gloop', 'act', -8, 0.8), (9.3, 'ow', 'com', -12, 0.5),
       (10.4, 'rope_creak', 'act', -10, 1.0), (10.9, 'thud', 'act', -6, None), (11.1, 'mud_gloop', 'act', -4, 1.2), (11.6, 'bubble', 'com', -8, None), (11.62, 'gasp', 'com', -12, 0.5),
       (13.4, 'wood_rattle', 'act', -8, 1.4), (14.0, 'crowd_ooh', 'com', -10, 1.2), (14.9, 'squelch', 'act', -8, None),
       (15.5, 'pour', 'act', -6, 1.6), (17.1, 'ding', 'com', -12, None), (19.98, 'clatter', 'act', -6, None), (20.05, 'ding', 'com', -12, None),
       (21.0, 'tok', 'com', -10, None), (21.3, 'tok', 'com', -12, None), (23.1, 'slide_whoosh', 'com', -10, None),
       (24.4, 'thunk', 'act', -6, None), (25.3, 'thunk', 'act', -6, None), (26.9, 'heave', 'com', -8, 0.8), (28.3, 'trowel', 'act', -10, 1.0),
       (30.75, 'pop', 'com', -10, None), (31.7, 'pop', 'com', -10, None), (34.0, 'thud', 'act', -6, None),
       (37.2, 'clack', 'com', -4, None), (37.25, 'click', 'com', -8, None), (38.6, 'chisel', 'act', -6, 1.8), (40.1, 'coins', 'com', -10, 0.5),
       (40.45, 'crickets', 'com', -6, 1.7), (42.4, 'crank', 'act', -8, 2.0), (44.3, 'ding', 'com', -10, None),
       (45.0, 'march', 'act', -10, 2.0), (47.64, 'stamp', 'com', -2, None), (47.85, 'crowd_ooh', 'com', -12, 0.9),
       (49.9, 'yay_small', 'com', -10, 1.0), (50.1, 'paper', 'com', -8, None), (52.2, 'coo', 'com', -14, 0.8)]
LABELT = [3.0, 5.2, 13.44, 17.08, 26.98, 28.22, 30.42, 36.96, 38.34, 42.6, 45.04]
WHIPS = [1.3, 2.55, 7.7, 12.4, 15.3, 20.5, 24.15, 35.65, 42.3, 44.65, 48.45, 51.0]
for t, f, st, d, ln in SFX:
    x = lib(f); x = x * (RL * db(-14) / rms(x)) * db(d)
    if ln: x = fade(x[:int(ln * SR)].copy(), 0.02, 0.15)
    place(stem[st], fade(x), t)
ev = [{'t': w - 0.2, 'type': 'whoosh', 'gain': 0.5, 'd': 0.4} for w in WHIPS] + [{'t': t, 'type': 'pop', 'gain': 0.35} for t in LABELT] + [{'t': 32.6, 'type': 'rumble', 'gain': 0.4, 'd': 2.6}]
x = sfx_proc.render([e for e in ev if e['type'] != 'rumble'], DUR)[:N]; x = np.pad(x, ((0, N - len(x)), (0, 0))); stem['com'] += x * (RL * db(-14) / rms(x)) * 0.8
x = sfx_proc.render([e for e in ev if e['type'] == 'rumble'], DUR)[:N]; x = np.pad(x, ((0, N - len(x)), (0, 0))); stem['act'] += x * (RL * db(-16) / rms(x))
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
BEDS = [('amb_forest', [(0, 1.3), (2.55, 7.7), (51.0, DUR)], -10), ('amb_field', [(1.3, 2.55), (7.7, 20.5), (35.65, 40.4)], -8),
        ('amb_room', [(20.5, 24.15), (48.45, 51.0)], -10), ('amb_yard', [(24.15, 35.65), (42.3, 44.65)], -8), ('chatter', [(44.65, 48.45)], -12)]
for f, spans, d in BEDS:
    x = loop(lib(f), N, 1.0); x *= RL * db(-14 + d) / rms(x); stem['amb'] += x * gate(spans)
mus = loop(lib('mus_roman'), N, 1.0); mus *= RL * db(-20) / rms(mus)
stem['mus'] += mus * (1 - gate([(40.4, 42.0)], 0.06))
W = json.load(open(A + '/words.json'))['words']; act = np.zeros(N)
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
