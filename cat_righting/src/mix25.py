"""#25 stems: lektor, com (comedic), act (action), mus, amb. SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/shorts-media/tools'); import sfx_proc
SR = 48000; DUR = 58.17; N = int(DUR * SR); LIB = '/home/user/shorts-media/sfx'; A = '/home/user/w25/audio'
WD = json.load(open('/home/user/w25/scene/words.json'))['words']
strip = lambda w: w.rstrip('.,?!:').rstrip('.')
def wt(w, n=1, end=False):
    c = 0
    for x in WD:
        if strip(x['w']) == w:
            c += 1
            if c == n: return x['e'] if end else x['s']
    raise SystemExit('no word ' + w)
def load(p):
    tmp = A + '/_t.wav'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p, '-ar', str(SR), '-ac', '2', tmp], check=True)
    x, _ = sf.read(tmp); return x.astype(np.float64)
def rms(x):
    a = np.abs(x).mean(axis=1); v = x[a > a.max() * 0.05]; return np.sqrt(np.mean(v ** 2)) + 1e-12
db = lambda v: 10 ** (v / 20)
_c = {}
def lib(n):
    if n in _c: return _c[n].copy()
    for d in ['effects', 'ambience', 'music']:
        p = f'{LIB}/{d}/{n}.mp3'
        if os.path.exists(p): _c[n] = load(p); return _c[n].copy()
    raise SystemExit('missing ' + n)
def fade(x, fi=0.01, fo=0.05):
    a, b = int(fi * SR), int(fo * SR)
    if a: x[:a] *= np.linspace(0, 1, a)[:, None]
    if b: x[-b:] *= np.linspace(1, 0, b)[:, None]
    return x
def place(buf, x, t):
    s = int(round(t * SR)); e = min(len(buf), s + len(x))
    if e > s >= 0: buf[s:e] += x[:e - s]
lek = load('/home/user/w25/audio/lektor.wav')[:N]; lek = np.pad(lek, ((0, N - len(lek)), (0, 0))); RL = rms(lek)
stem = {k: np.zeros((N, 2)) for k in ['com', 'act', 'mus', 'amb']}
ill = wt('illegal') + 0.15; cant = wt("can't"); fl = wt('photographed') + 0.1; drop = wt('falling') - 0.3; tF = wt('without') + 0.1
SFX = [(0.0, 'boom_slow', 'act', -4, 1.3), (0.6, 'thunk', 'com', 0, None), (1.32, 'slide_whoosh', 'com', -6, None), (1.95, 'boing', 'com', 0, None), (2.02, 'stamp', 'com', -2, None), (2.1, 'crumble', 'act', -6, 0.7),
 (2.3, 'wind_tumble', 'amb', -10, 3.0), (3.1, 'meow_grumpy', 'com', -8, None), (5.5, 'slide_whoosh', 'com', -8, None), (wt('land') - 0.05, 'plop', 'com', -2, None), (wt('land') + 0.05, 'boing', 'com', -8, None),
 (ill - 0.05, 'thunk', 'com', 0, None), (wt('illegal'), 'stamp', 'com', -4, None),
 (11.4, 'squeak', 'com', -8, None), (11.85, 'squeak', 'com', -8, None), (12.3, 'squeak', 'com', -8, None), (cant, 'stamp', 'com', -4, None), (cant + 0.35, 'meow_grumpy', 'com', -6, None),
 (fl - 0.05, 'snap', 'act', -2, None), (fl, 'pfft', 'com', -6, None), (drop, 'slide_whoosh', 'com', -10, None), (drop + 0.5, 'plop', 'com', -6, None),
 (17.5, 'crank', 'act', -10, 3.0), (wt('turned'), 'ding', 'com', -8, None),
 (20.6, 'brrr', 'act', -12, 2.0), (wt('air'), 'pop', 'com', -4, None), (wt('tail'), 'pop', 'com', -4, None), (tF, 'slide_whoosh', 'com', -8, None), (tF + 0.58, 'plop', 'com', -4, None),
 (25.0, 'huh', 'com', -6, None), (27.0, 'ding', 'com', -4, None),
 (28.15, 'scan', 'act', -12, 1.5), (wt("She's") + 0.1, 'pop', 'com', 0, None), (wt('two'), 'stamp', 'com', -4, None), (wt('bendy'), 'boing', 'com', -6, None), (wt('bendy') + 0.3, 'squeak', 'com', -10, None),
 (wt('First') + 0.4, 'pop', 'com', -8, None), (wt('First') + 0.9, 'pop', 'com', -8, None), (wt('small'), 'slide_whoosh', 'com', -6, None), (wt('long') + 0.4, 'tick', 'com', -8, None),
 (wt('Back'), 'pop', 'com', -8, None), (wt('Back') + 0.5, 'pop', 'com', -8, None), (wt('Now'), 'slide_whoosh', 'com', -6, None), (wt('hardly') + 0.2, 'tick', 'com', -8, None),
 (wt('zero', 2), 'stamp', 'com', -4, None), (wt('Paws') + 0.15, 'plop', 'com', -2, None), (wt('Paws') + 0.4, 'yay_small', 'com', -12, None),
 (51.8, 'purr', 'amb', -8, 2.0), (wt('Cats', 2) + 0.3, 'crickets', 'com', -6, 0.5), (wt('Lawyers'), 'fanfare_tiny', 'com', -8, None),
 (56.1, 'tok', 'com', -12, None), (56.4, 'tok', 'com', -12, None), (56.7, 'tok', 'com', -12, None), (57.3, 'slide_whoosh', 'com', -4, None), (57.4, 'meow_cute', 'com', -8, None)]
SFX += [(24.9 + i * 0.25, 'paper', 'com', -10, None) for i in range(7)]
WHIPS = [1.3, 2.25, 8.5, 10.3, 13.4, 17.5, 20.6, 24.4, 28.1, 35.5, 42.85, 48.45, 51.75, 53.85, 56.0]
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
ROOM = [(2.25, 8.5), (10.3, 13.4), (48.45, 53.85), (56.0, DUR)]; STUDIO = [(13.4, 28.1)]; COURT = [(1.3, 2.25), (8.5, 10.3), (53.85, 56.0)]
x = loop(lib('amb_room'), N); x *= RL * db(-14 - 12) / rms(x); stem['amb'] += x * gate(ROOM) + x * 0.6 * gate(STUDIO) + x * 0.4 * gate(COURT)
MT = loop(lib('mus_tense'), N); MT *= RL * db(-20) / rms(MT)
ML = loop(lib('mus_light'), N); ML *= RL * db(-20) / rms(ML)
gT = gate([(0, 1.3), (8.5, 10.3)], 0.05)
stem['mus'] += (MT * gT + ML * (1 - gT)) * (1 - gate([(wt('Cats', 2) + 0.2, wt('Lawyers'))], 0.05))
act = np.zeros(N)
for w in WD: act[int(w['s'] * SR):int((w['e'] + 0.05) * SR)] = 1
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
