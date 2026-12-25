"""#31 stems: lek, com (comedic), act (action), mus, amb. SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice. Library first, proc whooshes on the cuts."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/shorts-media/tools'); import sfx_proc
SR = 48000; A = '/root/w31/audio'; LIB = '/home/user/shorts-media/sfx'
WD = json.load(open('/root/w31/scene/words.json'))['words']; DUR = 57.0; N = int(DUR * SR)
strip = lambda w: w.strip('.,?!:"').lower()
def wt(w, n=1, near=None):
    c = [x for x in WD if strip(x['w']) == w.lower()]
    if near is not None: return min(c, key=lambda x: abs(x['s'] - near))['s']
    return c[n - 1]['s']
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
    a, b = min(int(fi * SR), len(x) // 4), min(int(fo * SR), len(x) // 2)
    if a: x[:a] *= np.linspace(0, 1, a)[:, None]
    if b: x[-b:] *= np.linspace(1, 0, b)[:, None]
    return x
def place(buf, x, t):
    s = int(round(t * SR)); e = min(len(buf), s + len(x))
    if e > s >= 0: buf[s:e] += x[:e - s]
lek = load(A + '/lektor.wav')[:N]; lek = np.pad(lek, ((0, N - len(lek)), (0, 0))); RL = rms(lek)
stem = {k: np.zeros((N, 2)) for k in ['com', 'act', 'mus', 'amb']}
def put(st, x, t, d=0): x = fade(x.copy()); place(stem[st], x * (RL * db(-14) / rms(x)) * db(d), t)
w = lambda a, n=1, near=None: wt(a, n, near)
SFX = [  # (time, library name, stem, dB, max length)
 (0.0, 'whistle', 'com', -4, 0.25), (0.2, 'crash_pots', 'act', 0, 0.9), (0.22, 'thud', 'act', 2, None), (0.3, 'boing', 'com', -1, None), (0.6, 'boing', 'com', -5, None),
 (1.1, 'tick', 'com', -4, None), (1.68, 'tock', 'com', -4, None), (w('rock') + 0.1, 'yay_small', 'com', -7, 0.6),
 (w('sinking'), 'rope_creak', 'act', -3, 1.2), (w('tower'), 'crowd_ooh', 'com', -7, 0.6),
 (w('battery') + 0.12, 'stamp', 'com', -2, None), (w('spring') + 0.02, 'boing', 'com', -1, None), (w('spring') + 0.12, 'stamp', 'com', -4, None),
 (w('even'), 'pop', 'com', -4, None), (w('even') + 0.14, 'pop', 'com', -4, None), (w('even') + 0.28, 'pop', 'com', -4, None), (w('face'), 'huh', 'com', -4, None),
 (w('rang') + 0.6, 'gasp', 'com', -7, 0.6), (w('word') - 0.1, 'paper', 'com', -5, 0.8), (w('bell', 2), 'ding', 'com', -2, None),
 (w('first'), 'crickets', 'com', -6, 1.6), (w('hours'), 'yawn', 'com', -5, 0.8), (w('Every'), 'grumble', 'com', -4, 1.0),
 (w('problem'), 'ding', 'com', -5, None), (w('problem') + 0.15, 'gasp', 'com', -6, 0.5),
 (w('Falling'), 'whistle', 'com', -2, 1.4), (w('up'), 'ow', 'com', -7, 0.4), (w('drop'), 'slide_whoosh', 'act', -2, 0.4), (w('drop') + 0.3, 'thud', 'act', 3, None), (w('drop') + 0.34, 'crumble', 'act', -3, 0.5),
 (w('day', 2) - 0.1, 'slide_whoosh', 'act', -3, 0.7), (w('over'), 'crickets', 'com', -5, 0.9), (w('seconds'), 'gasp', 'com', -5, 0.6),
 (w('how') - 0.05, 'flap', 'act', -4, 0.6), (w('slowly'), 'wind_tumble', 'act', -8, 0.8), (w('all'), 'pop', 'com', -5, None), (w('all') + 0.12, 'pop', 'com', -5, None), (w('all') + 0.24, 'pop', 'com', -5, None),
 (w('not', 2), 'scrape', 'act', -2, 0.6), (w('friction') + 0.15, 'stamp', 'com', -2, None), (w('friction') + 0.05, 'steam_hiss', 'act', -7, 0.6), (w('rope') + 0.05, 'stamp', 'com', -3, None),
 (w('trick'), 'ding', 'com', -3, None), (w('allowed'), 'rope_creak', 'act', 0, 0.8), (w('allowed') + 0.2, 'heave', 'com', -4, 0.7),
 (w('ask') - 0.25, 'pop', 'com', -3, None), (w('ask') + 0.28, 'bonk', 'com', 0, None),
 (w('turns'), 'crank', 'act', -1, 1.0), (w('teeth'), 'ding', 'com', -5, None), (w('crown') - 0.02, 'fanfare_tiny', 'com', -3, 0.7),
 (w('metal'), 'ding', 'com', -5, None), (w('flags') + 0.1, 'ding', 'com', -5, None), (w('block'), 'clack', 'act', -2, None), (w('teeth', 2), 'clack', 'act', -2, None),
 (w('tooth') + 0.12, 'slide_whoosh', 'act', -5, 0.4), (w('slip'), 'squeak', 'com', -4, 0.4), (w('slams') + 0.04, 'thunk', 'act', 3, None), (w('slams') + 0.06, 'clatter', 'act', -4, 0.5),
 (w('swings'), 'slide_whoosh', 'act', -2, 0.6), (w('then'), 'slide_whoosh', 'act', -2, 0.6), (w('drops') + 0.05, 'thunk', 'act', -2, None), (w('tiny'), 'thunk', 'act', -2, None), (w('bit'), 'thunk', 'act', -2, None), (w('stops'), 'stamp', 'com', -2, None),
 (w('Tick'), 'tick', 'com', 6, None), (w('Tock'), 'tok', 'com', 6, None), (w('sound') + 0.05, 'huh', 'com', -4, None),
 (w('rock', 6), 'snap', 'com', 0, None), (w('caught'), 'snap', 'com', 1, None), (w('caught') + 0.05, 'stamp', 'com', -3, None), (w('caught') + 0.2, 'crowd_aww', 'com', -6, 0.6),
 (w('engineers'), 'ding', 'com', -4, None), (w('fashionably') + 0.1, 'fanfare_tiny', 'com', -4, 0.8), (w('late') + 0.1, 'grumble', 'com', -6, 0.6),
 (w('late', 2), 'gasp', 'com', -5, 0.7), (w('remember'), 'tick', 'com', 2, None), (w('remember') + 0.3, 'tok', 'com', 2, None)]
SFX = [(t, 'tok' if f == 'tock' else f, *r) for t, f, *r in SFX]
for t, f, st, d, ln in SFX:
    x = lib(f)
    if ln: x = x[:int(ln * SR)].copy(); x = fade(x, 0.02, 0.15)
    put(st, x, t, d)
# whooshes on the cuts that start with a whip
cuts = [0.95, w('One'), w('No'), w('Often'), w('It'), w('The'), w('And'), w('But'), w('Falling'), w('and', 2), w('So'), w('all'), w("It's"), w("Here's"), w('It', 2), w('Its'), w('Two', 2), w('Above'), w('Every', 2), w('So', 2), w("It's", 2), w('Medieval'), w('Masters'), w('So', 3)]
ev = [{'t': c - 0.3, 'type': 'whoosh', 'gain': 0.5, 'd': 0.4} for c in cuts]
ev[0]['t'] = 0.6
x = sfx_proc.render(ev, DUR)[:N]; x = np.pad(x, ((0, N - len(x)), (0, 0))); stem['com'] += x * (RL * db(-14) / rms(x)) * 0.8
def pluckn(f, d=1.1, seed=1):
    n = int(SR / f); r = np.random.default_rng(seed); q = r.uniform(-1, 1, n); out = np.zeros(int(d * SR))
    for i in range(0, len(out), n):
        out[i:i + n] = q[:len(out) - i]; q = 0.994 * 0.5 * (q + np.roll(q, 1))
    return fade(np.stack([out, out], 1), 0.002, 0.3)
def bellhit(f=330, d=2.2):
    t = np.arange(int(d * SR)) / SR; x = sum(g * np.sin(2 * np.pi * f * r * t) * np.exp(-t * k) for r, g, k in ((0.5, .5, 1.2), (1, 1, 1.8), (1.2, .6, 2.4), (1.5, .4, 3), (2, .6, 3.5), (2.7, .3, 5), (4.1, .15, 8)))
    return fade(np.stack([x, x], 1), 0.002, 0.4)
put('com', bellhit(294), w('rang'), 5); put('com', bellhit(294), w('rang') + 0.7, 2)
for i in range(3): put('com', bellhit(247, 1.4), w('first') + i * 0.7, -4)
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
ROOM = [(0.95, w('One') - 0.1), (w('No') - 0.1, w('Often') - 0.1), (w('Every') - 0.1, w('Falling') - 0.1), (w('all') - 0.1, w('Every', 2) - 0.1), (w('Tick') - 0.1, w('Masters') - 0.1), (w('So', 3) - 0.1, DUR)]; SEA = [(0, 0.01)]
gr, gs = gate(ROOM), gate(SEA)
for nm, g_, lv in (('amb_field', 1 - np.clip(gr + gs, 0, 1), -14), ('amb_room', gr, -13), ('sea_amb', gs, -10)):
    x = loop(lib(nm), N); x *= RL * db(-14 + lv) / rms(x); stem['amb'] += x * g_
ML = loop(lib('mus_medieval'), N); ML *= RL * db(-20) / rms(ML)
quiet = gate([(w('fall', 2) + 0.2, w('ask') + 0.6), (w('stops') + 0.2, w('So', 2))], 0.1)
stem['mus'] += ML * (1 - 0.7 * quiet)
act = np.zeros(N)
for x_ in WD: act[int(x_['s'] * SR):int((x_['e'] + 0.05) * SR)] = 1
k = int(0.08 * SR); c = np.cumsum(np.concatenate([[0], act])); a = (c[k:] - c[:-k]) / k; act = np.concatenate([a, np.full(N - len(a), a[-1])])
for s_ in ['com', 'act']: stem[s_] *= (1 - act * (1 - db(-6)))[:, None]
stem['mus'] *= (1 - act * (1 - db(-5)))[:, None]
os.makedirs(A + '/stems', exist_ok=True)
for k_, x in {'lek': lek, **stem}.items():
    sf.write(f'{A}/stems/{k_}.wav', x.astype(np.float32), SR); print(k_, 'peak %.2f' % np.abs(x).max())
G = {'lek': 0, 'com': 0, 'act': 3, 'mus': 7, 'amb': 0}
mix = sum(sf.read(f'{A}/stems/{k_}.wav')[0] * db(g) for k_, g in G.items())
pk = np.abs(mix).max(); mix = mix / max(1, pk / 0.95)
sf.write(A + '/mix.wav', mix.astype(np.float32), SR); print('mix peak %.2f' % pk, 'dur %.2f' % DUR)
