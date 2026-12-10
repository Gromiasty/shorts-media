"""#20 stems: lektor, com (comedic), act (action), mus, amb. Rules: SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/tmp/w20/tools'); import sfx_proc
SR = 48000; DUR = 56.8; N = int(DUR * SR); LIB = '/home/user/gromiasty/shorts-media/sfx'
def load(p):
    tmp = '/tmp/w20/_t.wav'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p, '-ar', str(SR), '-ac', '2', tmp], check=True)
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
lek = load('/tmp/w20/audio/lektor.wav')[:N]; lek = np.pad(lek, ((0, N - len(lek)), (0, 0))); RL = rms(lek)
stem = {k: np.zeros((N, 2)) for k in ['com', 'act', 'mus', 'amb']}
# (time, file, stem, dB, length)
SFX = [(0.0, 'slide_whoosh', 'com', -8, None), (0.76, 'splash', 'com', -2, None), (0.86, 'boing', 'com', -6, None), (1.2, 'plop', 'com', -8, None),
       (3.75, 'bonk', 'com', -6, None), (5.2, 'ding', 'com', -8, None), (7.3, 'huh', 'com', -8, 0.6), (13.9, 'gasp', 'com', -10, 0.5), (15.4, 'bubble', 'com', -10, None),
       (18.7, 'brrr', 'act', -10, 2.5), (19.8, 'crank', 'act', -8, 1.2), (21.5, 'water_rush', 'act', -12, 1.5), (23.3, 'brrr', 'act', -8, 1.7),
       (25.35, 'crunch', 'com', -4, None), (25.6, 'snap', 'com', -6, None), (26.5, 'drip', 'act', -6, None), (27.0, 'drip', 'act', -6, None), (27.4, 'drip', 'act', -8, None),
       (28.6, 'heave', 'com', -10, 0.5), (29.04, 'stamp', 'com', -2, None), (29.5, 'pour', 'act', -8, 1.5), (30.4, 'scrape', 'act', -10, 1.0), (31.3, 'steam_hiss', 'act', -10, 0.8),
       (33.2, 'sand', 'act', -12, 1.2), (36.4, 'thunk', 'com', -4, None), (37.7, 'march', 'act', -10, 1.8),
       (41.0, 'blast1', 'act', -4, 0.7), (41.08, 'crash_pots', 'act', -4, None), (41.6, 'crowd_ooh', 'com', -10, 1.2),
       (44.2, 'blast1', 'act', -4, 0.6), (44.28, 'twang', 'com', -2, None), (44.5, 'whistle', 'com', -10, 0.4), (44.55, 'gasp', 'com', -8, 0.5), (44.6, 'clatter', 'act', -4, None),
       (46.82, 'stamp', 'com', -2, None), (47.7, 'tweet', 'com', -14, 0.8), (52.9, 'paper', 'com', -8, None), (55.6, 'ding', 'com', -10, None)]
LABELT = [9.3, 11.9, 13.3, 16.9, 22.0, 33.6, 38.4]
WHIPS = [2.4, 8.1, 12.95, 16.25, 23.05, 25.05, 37.55, 48.85, 51.45, 54.2]
for t, f, st, d, ln in SFX:
    x = lib(f); x = x * (RL * db(-14) / rms(x)) * db(d)
    if ln: x = fade(x[:int(ln * SR)].copy(), 0.02, 0.15)
    place(stem[st], fade(x), t)
ev = [{'t': w - 0.2, 'type': 'whoosh', 'gain': 0.5, 'd': 0.4} for w in WHIPS] + [{'t': t, 'type': 'pop', 'gain': 0.35} for t in LABELT] + [{'t': 48.9, 'type': 'rumble', 'gain': 0.4, 'd': 2.6}]
x = sfx_proc.render([e for e in ev if e['type'] != 'rumble'], DUR)[:N]; x = np.pad(x, ((0, N - len(x)), (0, 0))); stem['com'] += x * (RL * db(-14) / rms(x)) * 0.8
x = sfx_proc.render([e for e in ev if e['type'] == 'rumble'], DUR)[:N]; x = np.pad(x, ((0, N - len(x)), (0, 0))); stem['act'] += x * (RL * db(-16) / rms(x))
# ambience beds per place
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
BEDS = [('amb_yard', [(0, 2.4)], -8), ('amb_room', [(2.4, 8.1), (25.05, 37.55), (51.45, 54.2)], -10), ('sea_amb', [(8.1, 12.95), (23.05, 25.05), (47.6, 51.45), (54.2, DUR)], -6),
        ('gulls', [(8.1, 12.95), (47.6, 49.0), (54.2, DUR)], -12), ('bath_amb', [(12.95, 16.25)], -8), ('amb_forest', [(16.25, 23.05)], -8), ('amb_field', [(37.55, 47.6)], -8)]
for f, spans, d in BEDS:
    x = loop(lib(f), N, 1.0); x *= RL * db(-14 + d) / rms(x); stem['amb'] += x * gate(spans)
mus = loop(lib('mus_light'), N, 1.0); mus *= RL * db(-20) / rms(mus)
stem['mus'] += mus * (1 - gate([(42.45, 44.15)], 0.06))
# ducking under the voice
W = json.load(open('/tmp/w20/audio/words.json'))['words']; act = np.zeros(N)
for w in W: act[int(w['s'] * SR):int((w['e'] + 0.05) * SR)] = 1
k = int(0.08 * SR); c = np.cumsum(np.concatenate([[0], act])); a = (c[k:] - c[:-k]) / k; act = np.concatenate([a, np.full(N - len(a), a[-1])])
for s_ in ['com', 'act']: stem[s_] *= (1 - act * (1 - db(-6)))[:, None]
stem['mus'] *= (1 - act * (1 - db(-5)))[:, None]
os.makedirs('/tmp/w20/audio/stems', exist_ok=True)
for k_, x in {'lek': lek, **stem}.items():
    sf.write(f'/tmp/w20/audio/stems/{k_}.wav', x.astype(np.float32), SR); print(k_, 'peak %.2f' % np.abs(x).max(), 'rms dB %.1f' % (20 * np.log10(rms(x) if np.abs(x).max() > 0 else 1e-9)))
# default mixer gains (lektor 0, com 0, act +7, mus +7, amb 0)
G = {'lek': 0, 'com': 0, 'act': 7, 'mus': 7, 'amb': 0}
mix = sum(sf.read(f'/tmp/w20/audio/stems/{k_}.wav')[0] * db(g) for k_, g in G.items())
sf.write('/tmp/w20/audio/mix.wav', mix.astype(np.float32), SR); print('mix peak %.2f' % np.abs(mix).max())
