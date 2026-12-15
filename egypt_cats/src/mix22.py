"""#22 stems: lektor, com (comedic), act (action), mus, amb. Rules: SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/tmp/w22/tools'); import sfx_proc
SR = 48000; DUR = 49.0; N = int(DUR * SR); LIB = '/home/user/shorts-media/sfx'; A = '/tmp/w22/audio'
def load(p):
    tmp = A + '/_t.wav'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p, '-ar', str(SR), '-ac', '2', tmp], check=True)
    x, _ = sf.read(tmp); return x.astype(np.float64)
def rms(x):
    a = np.abs(x).mean(axis=1); v = x[a > a.max() * 0.05]; return np.sqrt(np.mean(v ** 2)) + 1e-12
db = lambda v: 10 ** (v / 20)
def lib(n):
    if os.path.exists(f'/tmp/w22/gen/{n}.mp3'): return load(f'/tmp/w22/gen/{n}.mp3')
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
SFX = [(0.0, 'fanfare_tiny', 'com', -8, None), (0.05, 'slide_whoosh', 'com', -10, None), (0.77, 'boing', 'com', -2, None), (0.85, 'meow_grumpy', 'com', -6, None), (1.08, 'meow_cute', 'com', -6, None), (1.5, 'purr', 'com', -8, 0.85), (1.85, 'tok', 'com', -14, None), (2.15, 'tok', 'com', -14, None), (2.55, 'crowd_aww', 'com', -10, None), (3.1, 'meow_happy', 'com', -6, None), (5.0, 'gasp', 'com', -8, 0.5), (5.05, 'meow_grumpy', 'com', -4, None), (5.7, 'thunk', 'act', -8, None), (6.7, 'fire_burst', 'act', -6, 1.2), (7.4, 'meow_cute', 'com', -8, None), (8.5, 'pop', 'com', -12, None), (9.1, 'pop', 'com', -12, None), (9.4, 'meow_happy', 'com', -6, None), (9.7, 'pop', 'com', -12, None), (10.3, 'pop', 'com', -12, None), (11.58, 'crumble', 'act', -4, 1.2), (11.6, 'crash_pots', 'act', -10, 0.8), (11.95, 'purr', 'com', -8, 0.8), (12.6, 'splash', 'act', -12, None), (13.9, 'meow_grumpy', 'com', -8, None), (14.12, 'stamp', 'com', -2, None), (15.2, 'click', 'com', -10, None), (15.6, 'whistle', 'com', -14, 0.8), (16.9, 'meow_happy', 'com', -6, None), (17.3, 'yay_small', 'com', -10, 1.0), (20.2, 'meow_cute', 'com', -8, None), (20.8, 'kitten_mew', 'com', -8, None), (21.95, 'crowd_aww', 'com', -8, None), (22.75, 'wood_rattle', 'act', -6, 1.0), (23.25, 'meow_happy', 'com', -10, None), (24.2, 'tok', 'com', -12, None), (25.25, 'ship_horn', 'act', -8, None), (26.0, 'rope_creak', 'act', -10, 1.0), (26.6, 'thud', 'act', -8, None), (27.35, 'sand', 'act', -10, 0.8), (27.75, 'pop', 'com', -6, None), (27.76, 'stamp', 'com', -3, None), (28.28, 'crickets', 'com', -6, 0.6), (28.95, 'meow_cute', 'com', -6, None), (30.6, 'thud', 'act', -8, None), (31.6, 'squeak', 'com', -8, None), (32.15, 'hiss_cartoon', 'com', -6, None), (32.3, 'gasp', 'com', -10, 0.5), (33.3, 'slide_whoosh', 'com', -10, None), (34.28, 'meow_grumpy', 'com', -3, None), (34.4, 'squeak', 'com', -6, None), (34.5, 'hiss_cartoon', 'com', -8, None), (34.7, 'slide_whoosh', 'com', -12, None), (35.52, 'stamp', 'com', -2, None), (36.4, 'purr', 'com', -8, 1.6), (37.0, 'paper', 'com', -8, None), (38.7, 'crowd_ooh', 'com', -10, 1.0), (40.85, 'ding', 'com', -10, None), (41.6, 'kitten_mew', 'com', -6, None), (43.5, 'purr', 'com', -10, 1.2), (44.3, 'yawn', 'com', -8, None), (45.9, 'fanfare_tiny', 'com', -10, None), (47.8, 'huh', 'com', -10, 0.6), (48.3, 'boing', 'com', -4, None), (48.45, 'meow_cute', 'com', -6, None)]
LABELT = [5.7, 7.98, 15.04, 20.36, 26.2, 30.56, 36.58, 40.8]
WHIPS = [1.38, 2.36, 6.62, 12.35, 18.08, 21.48, 23.68, 25.2, 27.3, 28.78, 29.95, 36.1, 38.32, 43.28, 45.85]
for t, f, st, d, ln in SFX:
    x = lib(f); x = x * (RL * db(-14) / rms(x)) * db(d)
    if ln: x = fade(x[:int(ln * SR)].copy(), 0.02, 0.15)
    place(stem[st], fade(x), t)
ev = [{'t': w - 0.2, 'type': 'whoosh', 'gain': 0.5, 'd': 0.4} for w in WHIPS] + [{'t': t, 'type': 'pop', 'gain': 0.35} for t in LABELT] + [{'t': 18.1, 'type': 'rumble', 'gain': 0.3, 'd': 3.3}]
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
BEDS = [('amb_room', [(0, 1.38), (23.68, 25.2), (38.32, 45.85), (45.85, DUR)], -12), ('amb_desert', [(1.38, 23.68), (28.78, 38.32)], -8),
        ('fire_loop', [(6.62, 12.35)], -8), ('sea_amb', [(12.35, 18.08)], -10), ('gulls', [(25.2, 27.3)], -10), ('amb_field', [(27.3, 28.78)], -8)]
for f, spans, d in BEDS:
    x = loop(lib(f), N, 1.0); x *= RL * db(-14 + d) / rms(x); stem['amb'] += x * gate(spans)
mus = loop(lib('mus_egypt'), N, 1.0); mus *= RL * db(-20) / rms(mus)
stem['mus'] += mus * (1 - gate([(25.2, 28.8)], 0.06))
m2 = loop(lib('mus_harbor'), N, 1.0); m2 *= RL * db(-20) / rms(m2)
stem['mus'] += m2 * gate([(25.2, 28.26)], 0.06)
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
